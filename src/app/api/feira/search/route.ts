import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

const API = 'https://services.vipcommerce.com.br/api-admin/v1';
const DOMAIN = 'cambuisupermercados.com.br';
const ORGANIZATION_ID = '22';
const BRANCH_ID = '1';
const COROA_VERMELHA_CENTER_ID = '3';
const PUBLIC_DOMAIN_KEY = 'df072f85df9bf7dd71b6811c34bdbaa4f219d98775b56cff9dfa5f8ca1bf8469';

let cachedToken = '';
let tokenExpiresAt = 0;

type VipProduct = {
  produto_id?: number;
  descricao?: string;
  imagem?: string | null;
  disponivel?: boolean;
  preco?: string | number;
  link?: string;
  unidade_sigla?: string;
  em_oferta?: boolean;
  oferta?: { preco_oferta?: string | number; preco_antigo?: string | number; nome?: string } | null;
};

async function getToken() {
  if (cachedToken && tokenExpiresAt > Date.now() + 30_000) return cachedToken;

  const response = await fetch(`${API}/org/${ORGANIZATION_ID}/auth/loja/login`, {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      Authorization: 'Bearer',
      'sessao-id': '',
      referer: 'https://www.cambuisupermercados.com.br/',
      domainkey: DOMAIN,
      organizationid: ORGANIZATION_ID
    },
    body: JSON.stringify({
      domain: DOMAIN,
      username: 'loja',
      key: PUBLIC_DOMAIN_KEY
    }),
    cache: 'no-store',
    signal: AbortSignal.timeout(12_000)
  });

  const payload = await response.json().catch(() => null);
  if (!response.ok || payload?.success !== true || typeof payload?.data !== 'string') {
    throw new Error('O Cambuí não autorizou a consulta pública do catálogo.');
  }

  cachedToken = payload.data;
  tokenExpiresAt = Date.now() + 4 * 60_000;
  return cachedToken;
}

export async function POST(request: NextRequest) {
  const checkedAt = new Date().toISOString();

  try {
    const body = await request.json();
    const query = typeof body.query === 'string' ? body.query.trim() : '';

    if (!query || query.length > 100) {
      return NextResponse.json({ offers: [], error: 'Informe um produto válido para pesquisar.' }, { status: 400 });
    }

    const token = await getToken();
    const session = crypto.randomUUID();
    const url = `${API}/org/${ORGANIZATION_ID}/filial/${BRANCH_ID}/centro_distribuicao/${COROA_VERMELHA_CENTER_ID}/loja/buscas/produtos/termo/${encodeURIComponent(query)}/rapida?session=${session}`;

    const response = await fetch(url, {
      headers: {
        Accept: 'application/json',
        Authorization: `Bearer ${token}`,
        'sessao-id': '',
        referer: 'https://www.cambuisupermercados.com.br/',
        domainkey: DOMAIN,
        organizationid: ORGANIZATION_ID
      },
      cache: 'no-store',
      signal: AbortSignal.timeout(12_000)
    });

    const payload = await response.json().catch(() => null);
    if (!response.ok || payload?.success !== true) {
      return NextResponse.json({
        offers: [],
        source: 'Cambuí Coroa Vermelha',
        checkedAt,
        error: 'Não foi possível consultar o catálogo do Cambuí agora.'
      }, { status: 502 });
    }

    const products: VipProduct[] = Array.isArray(payload?.data?.produtos) ? payload.data.produtos : [];
    const offers = products
      .filter(product => Number.isFinite(Number(product.produto_id)) && Number(product.produto_id) > 0)
      .slice(0, 8)
      .map(product => {
        const productId = Number(product.produto_id);
        const price = Number(product.preco);
        const imageFile = typeof product.imagem === 'string' ? product.imagem : '';
        const slug = typeof product.link === 'string' && product.link ? product.link : '';
        return {
          title: String(product.descricao || 'Produto sem descrição').slice(0, 240),
          price: Number.isFinite(price) ? price : null,
          image: imageFile
            ? `https://produto-assets-vipcommerce-com-br.br-se1.magaluobjects.com/250x250/${encodeURIComponent(imageFile)}`
            : '',
          url: `https://www.cambuisupermercados.com.br/produto/${productId}/${slug}`,
          seller: 'Cambuí Supermercados · Coroa Vermelha',
          source: 'Cambuí Supermercados',
          available: product.disponivel === true,
          unit: String(product.unidade_sigla || 'UN'),
          productId,
          onSale: product.em_oferta === true,
          offerName: product.oferta?.nome || ''
        };
      });

    return NextResponse.json({
      offers,
      source: 'Cambuí Coroa Vermelha',
      location: 'Rodovia BR-367, 77, Km 77, Coroa Vermelha, Santa Cruz Cabrália, BA',
      checkedAt,
      error: offers.length ? undefined : 'O catálogo não retornou produtos para esse termo.'
    }, {
      headers: { 'Cache-Control': 'no-store, max-age=0' }
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : '';
    return NextResponse.json({
      offers: [],
      source: 'Cambuí Coroa Vermelha',
      checkedAt,
      error: message.includes('timeout')
        ? 'A consulta ao catálogo do Cambuí excedeu o tempo limite.'
        : message || 'Não foi possível consultar o catálogo do Cambuí agora.'
    }, { status: 502 });
  }
}

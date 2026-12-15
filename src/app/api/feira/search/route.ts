import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

const jsonHeaders = { 'Cache-Control': 'no-store, max-age=0' };
const searchUrl = (query: string) =>
  'https://lista.mercadolivre.com.br/' + encodeURIComponent(query).replace(/%20/g, '-');

export async function POST(request: NextRequest) {
  const checkedAt = new Date().toISOString();

  try {
    const body = await request.json();
    const query = typeof body.query === 'string' ? body.query.trim() : '';

    if (!query || query.length > 120) {
      return NextResponse.json(
        { offers: [], error: 'Informe um nome de produto válido.' },
        { status: 400, headers: jsonHeaders }
      );
    }

    const fallbackUrl = searchUrl(query);
    const url = new URL('https://api.mercadolibre.com/sites/MLB/search');
    url.searchParams.set('q', query);
    url.searchParams.set('limit', '5');

    const response = await fetch(url, {
      headers: { Accept: 'application/json' },
      cache: 'no-store',
      signal: AbortSignal.timeout(10000)
    });

    if (response.status === 403) {
      // A 403 is an access/policy denial, not a transient failure.
      // Do not retry automatically or fabricate prices.
      return NextResponse.json({
        offers: [],
        source: 'Mercado Livre',
        checkedAt,
        providerStatus: 403,
        fallbackUrl,
        error: 'O Mercado Livre recusou a consulta automática (HTTP 403). Isso indica bloqueio de acesso ou permissão da API, não falta de produtos. Não vamos repetir a chamada automaticamente. Abra a busca oficial para consultar os anúncios.'
      }, { headers: jsonHeaders });
    }

    if (!response.ok) {
      return NextResponse.json({
        offers: [],
        source: 'Mercado Livre',
        checkedAt,
        providerStatus: response.status,
        fallbackUrl,
        error: response.status === 401
          ? 'A consulta ao Mercado Livre não foi autorizada (HTTP 401). A autenticação da integração precisa ser revisada.'
          : 'O Mercado Livre respondeu com HTTP ' + response.status + '. Tente novamente mais tarde ou abra a busca oficial.'
      }, { headers: jsonHeaders });
    }

    const data = await response.json();
    const offers = (Array.isArray(data.results) ? data.results : [])
      .slice(0, 5)
      .map((item: any) => ({
        title: String(item.title || 'Produto sem título').slice(0, 240),
        price: Number.isFinite(Number(item.price)) ? Number(item.price) : null,
        image: typeof item.thumbnail === 'string' ? item.thumbnail.replace(/^http:/, 'https:') : '',
        url: typeof item.permalink === 'string' ? item.permalink : '',
        seller: item.seller?.nickname ? String(item.seller.nickname) : 'Mercado Livre',
        source: 'Mercado Livre'
      }))
      .filter((item: any) => item.url);

    return NextResponse.json({
      offers,
      source: 'Mercado Livre',
      checkedAt,
      fallbackUrl,
      error: offers.length ? undefined : 'A consulta foi concluída, mas não retornou anúncios com link válido. Você pode conferir a busca diretamente no Mercado Livre.'
    }, { headers: jsonHeaders });
  } catch (error) {
    const message = error instanceof Error ? error.message : '';
    const isTimeout = message.toLowerCase().includes('timeout');
    return NextResponse.json({
      offers: [],
      source: 'Mercado Livre',
      checkedAt,
      fallbackUrl: 'https://www.mercadolivre.com.br/',
      error: isTimeout
        ? 'A consulta ao Mercado Livre excedeu o tempo limite. Tente novamente mais tarde.'
        : 'Não foi possível consultar o Mercado Livre agora. Confira a conexão ou abra o site oficial.'
    }, { headers: jsonHeaders });
  }
}

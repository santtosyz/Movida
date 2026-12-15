import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

type CatalogProduct = { id?:string; name?:string; permalink?:string; pictures?:Array<{url?:string}> };
type CatalogWinner = { item_id?:string; price?:number; currency_id?:string; seller?:{nickname?:string}; shipping?:{free_shipping?:boolean}; seller_address?:{city?:{name?:string};state?:{name?:string}} };
type CatalogDetail = CatalogProduct & { buy_box_winner?:CatalogWinner|null };

const jsonHeaders={'Cache-Control':'no-store, max-age=0'};
const searchUrl=(query:string)=>'https://lista.mercadolivre.com.br/'+encodeURIComponent(query).replace(/%20/g,'-');

export async function POST(request:NextRequest){
  try{
    const body=await request.json();
    const query=typeof body.query==='string'?body.query.trim():'';
    if(!query||query.length>120)return NextResponse.json({error:'Informe um nome de produto válido.'},{status:400,headers:jsonHeaders});

    const fallbackUrl=searchUrl(query);
    const token=process.env.MERCADOLIVRE_ACCESS_TOKEN;
    if(!token){
      return NextResponse.json({
        offers:[],source:'Mercado Livre',checkedAt:new Date().toISOString(),fallbackUrl,
        error:'A busca automática da API de anúncios está bloqueada (HTTP 403). O acesso alternativo ao catálogo exige um token oficial do Mercado Livre configurado como segredo MERCADOLIVRE_ACCESS_TOKEN na Vercel. Enquanto isso, você pode abrir a busca oficial no site.'
      },{headers:jsonHeaders});
    }

    const url=new URL('https://api.mercadolibre.com/products/search');
    url.searchParams.set('site_id','MLB');
    url.searchParams.set('status','active');
    url.searchParams.set('q',query);
    url.searchParams.set('limit','8');
    const response=await fetch(url,{
      headers:{Accept:'application/json',Authorization:'Bearer '+token},
      cache:'no-store',
      signal:AbortSignal.timeout(12000)
    });
    if(!response.ok){
      const message=response.status===403
        ?'O Mercado Livre também bloqueou a busca de catálogo para esta aplicação (HTTP 403). Use a busca oficial enquanto o acesso é regularizado.'
        :response.status===401
        ?'O token oficial do Mercado Livre está inválido ou expirou. Atualize o segredo na Vercel.'
        :'A busca de catálogo do Mercado Livre respondeu com HTTP '+response.status+'.';
      return NextResponse.json({offers:[],source:'Mercado Livre',checkedAt:new Date().toISOString(),fallbackUrl,error:message},{headers:jsonHeaders});
    }

    const data=await response.json();
    const products=(Array.isArray(data.results)?data.results:[]).filter((item:CatalogProduct)=>typeof item.id==='string').slice(0,6) as CatalogProduct[];
    const details=await Promise.all(products.map(async product=>{
      try{
        const detailResponse=await fetch('https://api.mercadolibre.com/products/'+encodeURIComponent(product.id!),{
          headers:{Accept:'application/json',Authorization:'Bearer '+token},
          cache:'no-store',signal:AbortSignal.timeout(9000)
        });
        if(!detailResponse.ok)return null;
        return await detailResponse.json() as CatalogDetail;
      }catch{return null}
    }));
    const offers=details.flatMap((detail,index)=>{
      const winner=detail?.buy_box_winner;
      const product=detail||products[index];
      if(!winner||!Number.isFinite(Number(winner.price))||Number(winner.price)<=0)return [];
      const id=product.id||products[index].id||'';
      return [{
        title:product.name||products[index].name||'Produto do catálogo Mercado Livre',
        price:Number(winner.price),currency:winner.currency_id||'BRL',
        image:product.pictures?.[0]?.url||products[index].pictures?.[0]?.url||'',
        url:product.permalink||products[index].permalink||'https://www.mercadolivre.com.br/p/'+id,
        seller:winner.seller?.nickname||'Vendedor do catálogo',
        location:[winner.seller_address?.city?.name,winner.seller_address?.state?.name].filter(Boolean).join(' · '),
        freeShipping:winner.shipping?.free_shipping===true,
        source:'Mercado Livre · catálogo'
      }];
    }).slice(0,6);
    return NextResponse.json({
      offers,source:'Mercado Livre · catálogo',checkedAt:new Date().toISOString(),total:offers.length,fallbackUrl,
      error:offers.length?undefined:'O catálogo encontrou produtos, mas não retornou preço de oferta para eles. Abra a busca oficial para conferir anúncios disponíveis.'
    },{headers:jsonHeaders});
  }catch(error){
    const message=error instanceof Error?error.message:'Falha temporária na pesquisa.';
    return NextResponse.json({offers:[],error:message.includes('timeout')?'A pesquisa demorou demais e foi interrompida. Tente novamente.':'Não foi possível consultar o Mercado Livre agora. Tente novamente.',source:'Mercado Livre',checkedAt:new Date().toISOString(),fallbackUrl:'https://www.mercadolivre.com.br/'},{headers:jsonHeaders});
  }
}

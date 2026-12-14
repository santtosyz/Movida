import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

type MercadoLivreItem = {
  id?:string;
  title?:string;
  price?:number;
  currency_id?:string;
  thumbnail?:string;
  permalink?:string;
  seller?:{nickname?:string};
  seller_address?:{city?:{name?:string};state?:{name?:string}};
  condition?:string;
  shipping?:{free_shipping?:boolean};
};

export async function POST(request:NextRequest){
  try{
    const body=await request.json();
    const query=typeof body.query==='string'?body.query.trim():'';
    if(!query||query.length>120)return NextResponse.json({error:'Informe um nome de produto válido.'},{status:400});
    const url=new URL('https://api.mercadolibre.com/sites/MLB/search');
    url.searchParams.set('q',query);
    url.searchParams.set('limit','10');
    url.searchParams.set('sort','relevance');
    const response=await fetch(url,{
      headers:{Accept:'application/json','User-Agent':'MOVIDA/0.9.1 (price comparison)'},
      cache:'no-store',
      signal:AbortSignal.timeout(12000)
    });
    if(!response.ok){
      return NextResponse.json({offers:[],error:'Mercado Livre respondeu com HTTP '+response.status+'. Tente novamente em instantes.',source:'Mercado Livre',checkedAt:new Date().toISOString()},{headers:{'Cache-Control':'no-store, max-age=0'}});
    }
    const data=await response.json();
    const offers=(Array.isArray(data.results)?data.results:[])
      .map((item:MercadoLivreItem)=>({
        title:String(item.title||'Produto sem título').slice(0,240),
        price:Number.isFinite(Number(item.price))&&Number(item.price)>0?Number(item.price):null,
        currency:typeof item.currency_id==='string'?item.currency_id:'BRL',
        image:typeof item.thumbnail==='string'?item.thumbnail.replace(/^http:/,'https:').replace(/-I\.(jpg|webp)$/i,'-F.$1'):'',
        url:typeof item.permalink==='string'?item.permalink:'',
        seller:item.seller?.nickname?String(item.seller.nickname):'Mercado Livre',
        location:[item.seller_address?.city?.name,item.seller_address?.state?.name].filter(Boolean).join(' · '),
        condition:item.condition==='new'?'Novo':item.condition==='used'?'Usado':'',
        freeShipping:item.shipping?.free_shipping===true,
        source:'Mercado Livre'
      }))
      .filter((item:any)=>item.url&&item.price!==null)
      .slice(0,8);
    return NextResponse.json({offers,source:'Mercado Livre',checkedAt:new Date().toISOString(),total:offers.length},{headers:{'Cache-Control':'no-store, max-age=0'}});
  }catch(error){
    const message=error instanceof Error?error.message:'Falha temporária na pesquisa.';
    return NextResponse.json({offers:[],error:message.includes('timeout')?'A pesquisa demorou demais e foi interrompida. Tente novamente.':'Não foi possível consultar o Mercado Livre agora. Tente novamente.',source:'Mercado Livre',checkedAt:new Date().toISOString()},{status:200,headers:{'Cache-Control':'no-store, max-age=0'}});
  }
}

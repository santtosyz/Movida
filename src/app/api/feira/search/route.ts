import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export async function POST(request:NextRequest){
  try{
    const body=await request.json();
    const query=typeof body.query==='string'?body.query.trim():'';
    if(!query||query.length>120)return NextResponse.json({error:'Informe um nome de produto válido.'},{status:400});
    const url=new URL('https://api.mercadolibre.com/sites/MLB/search');
    url.searchParams.set('q',query);
    url.searchParams.set('limit','5');
    const response=await fetch(url,{headers:{Accept:'application/json'},cache:'no-store',signal:AbortSignal.timeout(10000)});
    if(!response.ok)return NextResponse.json({offers:[],error:'O catálogo público do Mercado Livre não respondeu nesta consulta.'});
    const data=await response.json();
    const offers=(Array.isArray(data.results)?data.results:[]).slice(0,5).map((item:any)=>({
      title:String(item.title||'Produto sem título').slice(0,240),
      price:Number.isFinite(Number(item.price))?Number(item.price):null,
      image:typeof item.thumbnail==='string'?item.thumbnail.replace(/^http:/,'https:'):'',
      url:typeof item.permalink==='string'?item.permalink:'',
      seller:item.seller?.nickname?String(item.seller.nickname):'Mercado Livre',
      source:'Mercado Livre'
    })).filter((item:any)=>item.url);
    return NextResponse.json({offers,checkedAt:new Date().toISOString()},{headers:{'Cache-Control':'no-store, max-age=0'}});
  }catch(error){
    return NextResponse.json({offers:[],error:error instanceof Error?error.message:'Falha temporária na pesquisa.'},{status:200});
  }
}

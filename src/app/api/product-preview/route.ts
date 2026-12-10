import { NextRequest, NextResponse } from 'next/server';

const allowed = [
  'shopee.com.br','amazon.com.br','amazon.com','amzn.to',
  'mercadolivre.com.br','mercadolivre.com','magazineluiza.com.br','magalu.com.br','magalu.com',
  'mobly.com.br','aliexpress.com','aliexpress.us'
];
function allowedHost(host:string){return allowed.some(domain=>host===domain||host.endsWith('.'+domain))}
function meta(html:string, keys:string[]){
  for(const key of keys){
    const escaped=key.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
    const patterns=[
      new RegExp(`<meta[^>]+(?:property|name)=["']${escaped}["'][^>]+content=["']([^"']+)["']`,'i'),
      new RegExp(`<meta[^>]+content=["']([^"']+)["'][^>]+(?:property|name)=["']${escaped}["']`,'i')
    ];
    for(const re of patterns){const m=html.match(re);if(m?.[1])return decode(m[1])}
  }
  return '';
}
function decode(s:string){return s.replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;|&#x27;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&#x([0-9a-f]+);/gi,(_,n)=>String.fromCodePoint(parseInt(n,16))).replace(/&#(\d+);/g,(_,n)=>String.fromCodePoint(Number(n)))}
function safeUrl(raw:string){const u=new URL(raw);if(!['http:','https:'].includes(u.protocol)||!allowedHost(u.hostname)||u.username||u.password)throw new Error('Use um link de Mercado Livre, Amazon, Shopee, Magazine Luiza, Mobly ou AliExpress.');return u}
export async function POST(req:NextRequest){
 try{
  const body=await req.json();if(typeof body.url!=='string'||body.url.length>2048)return NextResponse.json({error:'Link inválido.'},{status:400});
  let current=safeUrl(body.url.trim());let response:Response|undefined;
  for(let i=0;i<6;i++){
   response=await fetch(current.toString(),{redirect:'manual',signal:AbortSignal.timeout(9000),headers:{'User-Agent':'Mozilla/5.0 (compatible; MorivaProductPreview/1.0)','Accept':'text/html,application/xhtml+xml'}});
   if([301,302,303,307,308].includes(response.status)){
    const location=response.headers.get('location');if(!location)break;current=safeUrl(new URL(location,current).toString());continue;
   }break;
  }
  if(!response||!response.ok)return NextResponse.json({error:'A loja não permitiu a leitura automática deste link. Você pode preencher os dados manualmente.'},{status:422});
  const html=(await response.text()).slice(0,1500000);
  const title=meta(html,['og:title','twitter:title'])||decode(html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]||'').trim();
  const description=meta(html,['og:description','description','twitter:description']);
  const imageRaw=meta(html,['og:image','twitter:image']);
  const image=imageRaw?new URL(imageRaw,current).toString():'';
  const rawPrice=meta(html,['product:price:amount','og:price:amount','price']);
  const priceMatch=rawPrice.replace(',','.').match(/[0-9]+(?:\.[0-9]{1,2})?/);
  return NextResponse.json({title:title.slice(0,240),description:description.slice(0,600),image,price:priceMatch?Number(priceMatch[0]):null,source:current.hostname});
 }catch(e){const message=e instanceof Error?e.message:'Não foi possível analisar o link.';return NextResponse.json({error:message.includes('Invalid URL')?'Link inválido.':message},{status:422})}
}

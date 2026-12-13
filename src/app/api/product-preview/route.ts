import { NextRequest, NextResponse } from 'next/server';

const allowed = [
  'shopee.com.br','amazon.com.br','amazon.com','amzn.to',
  'mercadolivre.com.br','mercadolivre.com','magazineluiza.com.br','magalu.com.br','magalu.com',
  'mobly.com.br','aliexpress.com','aliexpress.us'
];
const MAX_HTML_BYTES = 5_000_000;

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
function safeUrl(raw:string){const u=new URL(raw);if(u.protocol!=='https:'||!allowedHost(u.hostname)||u.username||u.password)throw new Error('Use um link HTTPS de Mercado Livre, Amazon, Shopee, Magazine Luiza, Mobly ou AliExpress.');return u}
function parsePrice(raw:string):number|null{
  const cleaned=raw.replace(/[^0-9,.-]/g,'');
  if(!cleaned||!/[0-9]/.test(cleaned))return null;
  let normalized=cleaned;
  if(normalized.includes(','))normalized=normalized.replace(/\./g,'').replace(',','.');
  else{
    const parts=normalized.split('.');
    if(parts.length>2||(parts.length===2&&parts[1].length===3))normalized=parts.join('');
  }
  const value=Number(normalized);
  return Number.isFinite(value)&&value>=0?value:null;
}
async function readLimited(response:Response):Promise<string>{
  const reader=response.body?.getReader();
  if(!reader)return '';
  const chunks:Uint8Array[]=[];
  let total=0;
  while(true){
    const {done,value}=await reader.read();
    if(done)break;
    total+=value.byteLength;
    if(total>MAX_HTML_BYTES){await reader.cancel();throw new Error('A página da loja excede o limite de 5 MB para análise automática.');}
    chunks.push(value);
  }
  const bytes=new Uint8Array(total);
  let offset=0;
  for(const chunk of chunks){bytes.set(chunk,offset);offset+=chunk.byteLength;}
  return new TextDecoder().decode(bytes);
}
export async function POST(req:NextRequest){
  try{
    const body=await req.json();
    if(typeof body.url!=='string'||body.url.length>2048)return NextResponse.json({error:'Link inválido.'},{status:400});
    let current=safeUrl(body.url.trim());
    let response:Response|undefined;
    for(let i=0;i<6;i++){
      response=await fetch(current.toString(),{redirect:'manual',signal:AbortSignal.timeout(9000),headers:{'User-Agent':'Mozilla/5.0 (compatible; MorivaProductPreview/1.0)','Accept':'text/html,application/xhtml+xml'}});
      if([301,302,303,307,308].includes(response.status)){
        const location=response.headers.get('location');
        if(!location)break;
        current=safeUrl(new URL(location,current).toString());
        continue;
      }
      break;
    }
    if(!response||!response.ok)return NextResponse.json({error:'A loja não permitiu a leitura automática deste link. Você pode preencher os dados manualmente.'},{status:422});
    const contentType=response.headers.get('content-type')||'';
    if(!contentType.includes('text/html')&&!contentType.includes('application/xhtml+xml'))return NextResponse.json({error:'A página não retornou conteúdo HTML compatível.'},{status:422});
    const declaredLength=Number(response.headers.get('content-length')||0);
    if(declaredLength>MAX_HTML_BYTES)return NextResponse.json({error:'A página da loja é grande demais para análise automática.'},{status:413});
    const html=await readLimited(response);
    // Prefer Open Graph metadata, then structured Product JSON-LD when stores expose it.
    const scripts=[...html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)].map(m=>m[1]);
    const objects:any[]=[];
    for(const raw of scripts){try{const parsed=JSON.parse(decode(raw.trim()));objects.push(...(Array.isArray(parsed)?parsed:[parsed]));}catch{}}
    const flatten=(v:any):any[]=>v&&typeof v==='object'?[v,...Object.values(v).flatMap(x=>Array.isArray(x)?x.flatMap(flatten):flatten(x))]:[];
    const graph=objects.flatMap(flatten);
    const product=graph.find(x=>String(x['@type']||'').toLowerCase().includes('product'))||{};
    const offers=Array.isArray(product.offers)?product.offers[0]:product.offers||{};
    const title=meta(html,['og:title','twitter:title'])||String(product.name||'')||decode(html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]||'').trim();
    const description=meta(html,['og:description','description','twitter:description'])||String(product.description||'');
    const imageTag=[...html.matchAll(/<img\b[^>]*>/gi)].map(m=>m[0]).find(tag=>/id=["']landingImage["']/i.test(tag))||'';
    const imageAttr=(name:string)=>imageTag.match(new RegExp(name+'=["\']([^"\']+)["\']','i'))?.[1]||'';
    let amazonImage=imageAttr('data-old-hires')||imageAttr('src');
    if(!amazonImage){
      const dynamic=imageAttr('data-a-dynamic-image');
      if(dynamic){try{amazonImage=Object.keys(JSON.parse(decode(dynamic)))[0]||''}catch{}}
    }
    const imageValue=meta(html,['og:image','twitter:image'])||product.image?.url||product.image?.[0]||product.image||amazonImage||'';
    let image='';
    if(typeof imageValue==='string'){try{const parsedImage=new URL(imageValue.replace(/\\\//g,'/'),current);if(parsedImage.protocol==='https:')image=parsedImage.toString()}catch{}}
    let amazonPrice='';
    if(current.hostname.endsWith('amazon.com.br')||current.hostname.endsWith('amazon.com')){
      const priceRegion=html.match(/id=["'](?:corePriceDisplay_desktop_feature_div|corePrice_feature_div|priceblock_ourprice|priceblock_dealprice)["'][\s\S]{0,7000}/i)?.[0]||'';
      amazonPrice=priceRegion.match(/<span[^>]*class=["'][^"']*a-offscreen[^"']*["'][^>]*>([\s\S]*?)<\/span>/i)?.[1]||'';
      if(!amazonPrice){
        const whole=priceRegion.match(/<span[^>]*class=["'][^"']*a-price-whole[^"']*["'][^>]*>([\s\S]*?)<\/span>/i)?.[1]||'';
        const fraction=priceRegion.match(/<span[^>]*class=["'][^"']*a-price-fraction[^"']*["'][^>]*>([\s\S]*?)<\/span>/i)?.[1]||'00';
        if(whole)amazonPrice=whole.replace(/<[^>]+>/g,'').trim()+','+fraction.replace(/<[^>]+>/g,'').trim();
      }
    }
    const rawPrice=meta(html,['product:price:amount','og:price:amount','price'])||String(offers.price||offers.lowPrice||'')||decode(amazonPrice.replace(/<[^>]+>/g,'').trim());
    const asin=current.pathname.match(/\/(?:dp|gp\/product)\/([A-Z0-9]{10})/i)?.[1]||null;
    return NextResponse.json({title:title.slice(0,240),description:description.slice(0,600),image,price:parsePrice(rawPrice),source:current.hostname,asin});
  }catch(e){
    const message=e instanceof Error?e.message:'Não foi possível analisar o link.';
    return NextResponse.json({error:message.includes('Invalid URL')?'Link inválido.':message},{status:422});
  }
}

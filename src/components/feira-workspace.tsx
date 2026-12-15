'use client';
import { useEffect, useMemo, useState } from 'react';
import { Search, MapPin, ExternalLink, RefreshCw, CalendarDays, Wallet, ShoppingBasket, AlertCircle, CheckCircle2 } from 'lucide-react';

type ItemStatus = 'tenho' | 'nao_tenho' | 'preciso_comprar';
type FeiraItem = { id:string; name:string; category:string; unit:string; status?:ItemStatus; need?:boolean; quantity:number; searchTerm?:string };
type FeiraOffer = { title:string; price:number|null; image:string; url:string; seller:string; source:string; location?:string; condition?:string; freeShipping?:boolean };
type FeiraPricePoint = { price:number; title:string; source:string; url:string; checkedAt:string };
type FeiraResult = { query:string; offers:FeiraOffer[]; checkedAt:string; error?:string; fallbackUrl?:string; priceHistory?:FeiraPricePoint[] };
export type FeiraData = { cep:string; purchaseDay:string; budget:number; items:FeiraItem[]; results:Record<string,FeiraResult>; lastSearch?:string };
type Props = { value?:FeiraData; onChange:(value:FeiraData)=>void };

const catalog:FeiraItem[] = [
  ...['Arroz','Feijão carioca','Feijão preto','Macarrão','Farinha de trigo','Farinha de mandioca','Fubá','Açúcar','Sal','Óleo de soja','Azeite','Vinagre','Café','Leite','Molho de tomate','Extrato de tomate','Milho em conserva','Ervilha','Atum ou sardinha','Biscoito','Pão de forma','Aveia','Fermento','Tempero pronto','Alho','Cebola'].map(name=>({name,category:'Mercearia',unit:'unidade',status:'nao_tenho' as ItemStatus,quantity:1})),
  ...['Frango','Carne bovina','Ovos','Linguiça','Peixe'].map(name=>({name,category:'Proteínas',unit:'kg / bandeja',need:false,quantity:1})),
  ...['Tomate','Batata','Cenoura','Alface','Banana','Maçã','Laranja','Limão'].map(name=>({name,category:'Hortifruti',unit:'kg / unidade',need:false,quantity:1})),
  ...['Queijo','Margarina','Manteiga','Iogurte','Requeijão'].map(name=>({name,category:'Laticínios',unit:'unidade',need:false,quantity:1})),
  ...['Detergente','Esponja','Sabão em pó','Amaciante','Água sanitária','Desinfetante','Desengordurante','Saco de lixo','Papel-toalha','Papel higiênico'].map(name=>({name,category:'Limpeza',unit:'unidade',need:false,quantity:1})),
  ...['Creme dental','Sabonete','Shampoo','Condicionador','Desodorante','Fio dental','Absorvente'].map(name=>({name,category:'Higiene',unit:'unidade',need:false,quantity:1}))
].map((item,i)=>({...item,id:'feira-'+(i+1)}));

const initial:FeiraData = { cep:'45807-000', purchaseDay:'15', budget:0, items:catalog, results:{} };
const brl=(value:number)=>value.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const categoryImages:Record<string,string>={
  'Mercearia':'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=240&q=75',
  'Proteínas':'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?auto=format&fit=crop&w=240&q=75',
  'Hortifruti':'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=240&q=75',
  'Laticínios':'https://images.unsplash.com/photo-1628088062854-d1870b4553da?auto=format&fit=crop&w=240&q=75',
  'Limpeza':'https://images.unsplash.com/photo-1563453392212-326f5e854473?auto=format&fit=crop&w=240&q=75',
  'Higiene':'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=240&q=75'
};
const mapsUrl=(query:string)=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(query);
const searchUrl=(store:string,query:string)=>{
  const q=encodeURIComponent(query);
  if(store==='Amazon')return 'https://www.amazon.com.br/s?k='+q;
  if(store==='Shopee')return 'https://shopee.com.br/search?keyword='+q;
  if(store==='Mercado Livre')return 'https://lista.mercadolivre.com.br/'+q;
  if(store==='Cambuí')return 'https://www.cambuisupermercados.com.br/';
  return 'https://www.google.com/search?q='+encodeURIComponent(query+' '+store+' preço');
};
const localStores=['Cambuí'];

export default function FeiraWorkspace({value,onChange}:Props){
  const data=value||initial;
  const [filter,setFilter]=useState('Todos');
  const [statusFilter,setStatusFilter]=useState<ItemStatus>('preciso_comprar');
  const [search,setSearch]=useState('');
  const [busy,setBusy]=useState(false);
  const [progress,setProgress]=useState({done:0,total:0});
  const [notice,setNotice]=useState('');
  useEffect(()=>{if(!value)onChange(initial)},[value,onChange]);
  const items=useMemo(()=>data.items.map(item=>({...item,status:item.status||(item.need?'preciso_comprar':'nao_tenho')} as FeiraItem)),[data.items]);
  const categories=useMemo(()=>['Todos',...Array.from(new Set(items.map(x=>x.category)))], [items]);
  const visible=items.filter(item=>item.status===statusFilter&&(filter==='Todos'||item.category===filter)&&item.name.toLocaleLowerCase('pt-BR').includes(search.toLocaleLowerCase('pt-BR')));
  const needed=items.filter(item=>item.status==='preciso_comprar');
  const statusCounts={tenho:items.filter(item=>item.status==='tenho').length,nao_tenho:items.filter(item=>item.status==='nao_tenho').length,preciso_comprar:needed.length};
  const update=(patch:Partial<FeiraData>)=>onChange({...data,...patch});
  const changeItem=(id:string,patch:Partial<FeiraItem>)=>update({items:items.map(item=>item.id===id?{...item,...patch,need:undefined}:item)});
  async function searchAll(){
    if(!needed.length){setNotice('Coloque primeiro algum produto na situação Preciso comprar.');return}
    setBusy(true);setNotice('');setProgress({done:0,total:needed.length});
    const next={...data.results};
    let cursor=0;
    const workers=Array.from({length:Math.min(4,needed.length)},async()=>{
      while(cursor<needed.length){
        const index=cursor++;
        const item=needed[index];
        try{
          const response=await fetch('/api/feira/search',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({query:item.searchTerm?.trim()||item.name,unit:item.unit}),cache:'no-store'});
          const payload=await response.json();
          if(!response.ok)throw new Error(payload.error||'Fonte temporariamente indisponível.');
          const checkedAt=typeof payload.checkedAt==='string'?payload.checkedAt:new Date().toISOString();
          const offers=Array.isArray(payload.offers)?payload.offers as FeiraOffer[]:[];
          const previous=next[item.id]?.priceHistory||[];
          const points=offers.filter(offer=>typeof offer.price==='number'&&offer.price>0).map(offer=>({price:offer.price as number,title:offer.title,source:offer.source||'Mercado Livre',url:offer.url,checkedAt}));
          next[item.id]={query:item.searchTerm?.trim()||item.name,offers,checkedAt,error:payload.error,fallbackUrl:typeof payload.fallbackUrl==='string'?payload.fallbackUrl:undefined,priceHistory:[...previous,...points].slice(-60)};
        }catch(error){
          next[item.id]={...next[item.id],query:item.searchTerm?.trim()||item.name,offers:[],checkedAt:new Date().toISOString(),error:error instanceof Error?error.message:'Falha na consulta.'};
        }
        setProgress(p=>({...p,done:p.done+1}));
        update({results:{...next}});
      }
    });
    await Promise.all(workers);
    update({results:next,lastSearch:new Date().toISOString()});
    setBusy(false);
    const found=needed.filter(item=>(next[item.id]?.offers||[]).length>0).length;
    setNotice('Pesquisa concluída: '+found+' de '+needed.length+' itens tiveram ofertas com preço encontradas no Mercado Livre. Os valores exibidos são de anúncios do marketplace, não de supermercados locais.');
  }
  const offersCount=needed.reduce((sum,item)=>sum+(data.results[item.id]?.offers.length||0),0);
  const statusMeta={tenho:{hint:'Produtos disponíveis em casa',icon:'✓'},nao_tenho:{hint:'Itens que ainda não estão em casa',icon:'−'},preciso_comprar:{hint:'Itens escolhidos para a próxima compra',icon:'＋'}};
  const currentStatus=statusMeta[statusFilter];
  return <section className="panel feira-workspace">
    <div className="section-title"><div><p className="eyebrow">COMPRAS DO MÊS</p><h2>Feira da Casa</h2></div><span><ShoppingBasket size={16}/> Comparador</span></div>
    <p className="muted">Organize cada produto em Tenho, Não tenho ou Preciso comprar. O MOVIDA pesquisa os itens da aba de compra em sequência e reúne ofertas encontradas, links de consulta e locais próximos. Não há carrinho nem pagamento dentro do aplicativo.</p>
    <div className="feira-settings">
      <div><label><MapPin size={14}/> CEP de referência</label><input value={data.cep} onChange={e=>update({cep:e.target.value})} maxLength={9} placeholder="45807-000"/></div>
      <div><label><CalendarDays size={14}/> Dia da compra</label><input type="number" min="1" max="31" value={data.purchaseDay} onChange={e=>update({purchaseDay:e.target.value})}/></div>
      <div><label><Wallet size={14}/> Orçamento (R$)</label><input type="number" min="0" step="0.01" value={data.budget||''} onChange={e=>update({budget:Number(e.target.value)})} placeholder="Opcional"/></div>
    </div>
    <div className="feira-summary">
      <div><strong>{items.length}</strong><small>itens no catálogo</small></div>
      <div><strong>{needed.length}</strong><small>preciso comprar</small></div>
      <div><strong>{offersCount}</strong><small>ofertas encontradas</small></div>
    </div>
    <div className="feira-status-tabs" role="tablist" aria-label="Filtrar itens por situação">
      {([{id:'tenho',label:'Tenho',count:statusCounts.tenho},{id:'nao_tenho',label:'Não tenho',count:statusCounts.nao_tenho},{id:'preciso_comprar',label:'Preciso comprar',count:statusCounts.preciso_comprar}] as const).map(tab=><button type="button" role="tab" aria-selected={statusFilter===tab.id} key={tab.id} className={statusFilter===tab.id?'selected':''} onClick={()=>setStatusFilter(tab.id)}><span className="feira-tab-icon">{statusMeta[tab.id].icon}</span><span className="feira-tab-copy"><strong>{tab.label}</strong><small>{statusMeta[tab.id].hint}</small></span><b>{tab.count}</b></button>)}
    </div>
    <div className="feira-list-toolbar"><div className="feira-list-heading"><div><strong>{currentStatus.icon} {statusFilter==='tenho'?'O que já tenho':statusFilter==='nao_tenho'?'O que não tenho':'O que preciso comprar'}</strong><small>{currentStatus.hint}</small></div><span>{visible.length} {visible.length===1?'produto':'produtos'}</span></div><div className="feira-searchbar"><Search size={16}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Buscar arroz, detergente, creme dental..."/></div></div>
    <div className="feira-filters">{categories.map(category=><button type="button" key={category} className={filter===category?'selected':''} onClick={()=>setFilter(category)}>{category}</button>)}</div>
    <div className="feira-list">
      {visible.map(item=>{
        const result=data.results[item.id];
        return <article className="feira-item" key={item.id}>
          <div className="feira-item-main"><img className="feira-item-image" src={categoryImages[item.category]||categoryImages.Mercearia} alt={item.name} loading="lazy"/><div className="feira-item-info"><b>{item.name}</b><small>{item.category} · {item.unit}</small><label className="feira-search-detail">Busca específica<input value={item.searchTerm||''} onChange={e=>changeItem(item.id,{searchTerm:e.target.value})} placeholder="Marca, peso, tamanho ou versão"/></label></div><div className="feira-item-actions"><label className="feira-status-select">Situação <select value={item.status} onChange={e=>changeItem(item.id,{status:e.target.value as ItemStatus})}><option value="tenho">Tenho</option><option value="nao_tenho">Não tenho</option><option value="preciso_comprar">Preciso comprar</option></select></label><label>Qtd. <input type="number" min="1" max="99" value={item.quantity} onChange={e=>changeItem(item.id,{quantity:Math.max(1,Number(e.target.value)||1)})}/></label></div></div>
          {result&&<div className="feira-results">
            <div className="feira-result-heading"><span>{result.offers.length?result.offers.length+' oferta(s) no Mercado Livre':'Nenhuma oferta confirmada'}</span><small>Consulta: {new Date(result.checkedAt).toLocaleString('pt-BR')}</small></div>
            {result.offers.map((offer,index)=><div className="feira-offer" key={offer.url+'-'+index}>
              {offer.image?<img src={offer.image} alt="" loading="lazy"/>:<span className="feira-no-image">📦</span>}
              <div><b>{offer.title}</b><small>{[offer.seller||offer.source,offer.location,offer.condition,offer.freeShipping?'Frete grátis':null].filter(Boolean).join(' · ')}</small>{offer.price!==null&&<strong>{brl(offer.price)}</strong>}<a href={offer.url} target="_blank" rel="noreferrer">Ver anúncio <ExternalLink size={12}/></a></div>
            </div>)}
            {result.error&&<div className="feira-error-block"><small className="feira-error">{result.error}</small>{result.fallbackUrl&&<a href={result.fallbackUrl} target="_blank" rel="noreferrer">Abrir busca oficial no Mercado Livre <ExternalLink size={12}/></a>}</div>}
            {result.priceHistory && result.priceHistory.length > 0 ? (
              <details className="feira-price-history">
                <summary>Histórico de preços ({result.priceHistory.length} registros)</summary>
                {result.priceHistory.slice().reverse().map((point,index) => (
                  <div key={point.url + '-' + point.checkedAt + '-' + index}>
                    <b>{brl(point.price)}</b>
                    <span>{point.source} · {new Date(point.checkedAt).toLocaleString('pt-BR')}</span>
                  </div>
                ))}
              </details>
            ) : null}
          </div>}
          {item.status==='preciso_comprar'&&<div className="feira-source-links"><span>Pesquisar também:</span>{['Amazon','Shopee','Mercado Livre'].map(store=><a key={store} href={searchUrl(store,item.name)} target="_blank" rel="noreferrer">{store} <ExternalLink size={11}/></a>)}{localStores.map(store=><a key={store} href={searchUrl(store,item.name)} target="_blank" rel="noreferrer">{store} <ExternalLink size={11}/></a>)}</div>}
        </article>
      })}
      {!visible.length&&<div className="feira-empty"><span>🧺</span><strong>Nenhum produto por aqui</strong><small>{search?'Tente outro nome ou limpe a busca.':'Mude a categoria ou escolha outra aba para ver seus produtos.'}</small></div>}
    </div>
    <div className="feira-actions">
      <button className="primary" type="button" onClick={searchAll} disabled={busy}>{busy?<><RefreshCw size={16} className="feira-spin"/> Pesquisando {progress.done}/{progress.total}</>:<><Search size={16}/> Pesquisar todos os itens marcados ({needed.length})</>}</button>
      <small>Consulta automática de ofertas do Mercado Livre. Preços de Amazon, Shopee e supermercados locais dependem de acesso oficial aos catálogos dessas lojas.</small>
    </div>
    {busy&&<div className="feira-progress"><i style={{width:(progress.total?progress.done/progress.total*100:0)+'%'}}/></div>}
    {notice&&<p className="notice">{notice}</p>}
    <div className="feira-locations">
      <h3><MapPin size={17}/> Mercados para consultar perto do CEP {data.cep||'informado'}</h3>
      <p className="muted">O Cambuí é a primeira loja em validação. O preço só aparecerá como integrado quando a consulta automática estiver funcionando e a fonte for confirmada. O endereço abaixo foi exibido pelo próprio catálogo na tela do produto enviada.</p>
      <div>{localStores.map(store=><a key={store} href={mapsUrl('Cambuí Supermercados, Rodovia BR-367, 77, Santa Cruz Cabrália, Bahia')} target="_blank" rel="noreferrer"><b>{store}</b><span>Rodovia BR-367, 77 · Ver mapa <ExternalLink size={12}/></span></a>)}</div>
    </div>
    {data.lastSearch&&<small className="feira-last-search"><CheckCircle2 size={13}/> Última pesquisa geral: {new Date(data.lastSearch).toLocaleString('pt-BR')}</small>}
    <details className="feira-guide">
      <summary>Como ativar mais fontes de preços</summary>
      <div className="feira-guide-content">
        <article><b>Mercado Livre</b><span>Pesquisa pública já conectada nesta versão. Não precisa criar aplicação nem informar chave para consultar anúncios públicos.</span><a href="https://developers.mercadolivre.com.br/" target="_blank" rel="noreferrer">Documentação para desenvolvedores <ExternalLink size={11}/></a></article>
        <article><b>Amazon</b><span>Para exibir preços diretamente no MOVIDA, é necessário ter acesso aprovado à API de associados/Creators API. Depois da aprovação, as credenciais devem ser cadastradas na Vercel, nunca compartilhadas no chat.</span><a href="https://associados.amazon.com.br/" target="_blank" rel="noreferrer">Amazon Associados <ExternalLink size={11}/></a></article>
        <article><b>Shopee</b><span>O link de pesquisa já está disponível. A consulta automática de catálogo depende de acesso autorizado às ferramentas/API de parceiros ou afiliados. Cadastro de afiliado, sozinho, não garante acesso à API.</span><a href="https://affiliate.shopee.com.br/" target="_blank" rel="noreferrer">Shopee Afiliados <ExternalLink size={11}/></a></article>
        <article><b>Cambuí</b><span>Primeiro catálogo em validação. O site exibe nome, preço, imagem e endereço da unidade, mas a captura automática ainda depende de identificar como o catálogo entrega esses dados ao navegador. Não exibimos preço local sem validação.</span><a href="https://www.cambuisupermercados.com.br/produto/176/macarrao-instataneo-nissin-74g-nosso-sabor-carne" target="_blank" rel="noreferrer">Abrir produto de teste <ExternalLink size={11}/></a></article>
        <p>Quando uma plataforma aprovar o acesso, o próximo passo é cadastrar suas credenciais em Vercel → projeto MOVIDA → Settings → Environment Variables e fazer um novo deploy. Nunca coloque chaves secretas no navegador.</p>
      </div>
    </details>
    <div className="feira-disclaimer"><AlertCircle size={15}/><span>As imagens do catálogo são ilustrativas por categoria até haver imagem específica da fonte. Os preços do Mercado Livre são anúncios de marketplace, não preços de supermercado. O histórico registra as consultas realizadas pelo MOVIDA; compare marca, tamanho, vendedor, frete e disponibilidade. O MOVIDA não realiza compras.</span></div>
  </section>;
}

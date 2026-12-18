'use client';
import { useEffect, useMemo, useState } from 'react';
import { Search, MapPin, ExternalLink, CalendarDays, Wallet, ShoppingBasket, AlertCircle } from 'lucide-react';

type FeiraItem = { id:string; name:string; category:string; unit:string; need:boolean; status?:'have'|'buy'|'missing'; quantity:number };
type FeiraOffer = { title:string; price:number|null; image:string; url:string; seller:string; source:string; available:boolean; unit:string; productId:number; onSale:boolean; offerName:string };
type FeiraResult = { query:string; offers:FeiraOffer[]; checkedAt:string; error?:string };
export type FeiraData = { cep:string; purchaseDay:string; budget:number; items:FeiraItem[]; cambuiResults?:Record<string,FeiraResult>; lastSearch?:string };
type Props = { value?:FeiraData; onChange:(value:FeiraData)=>void; inventoryItems?:{id:string;name:string;room:string;quantity?:number;needed?:number}[] };

const catalog:FeiraItem[] = [
  ...['Arroz','Feijão carioca','Feijão preto','Macarrão','Farinha de trigo','Farinha de mandioca','Fubá','Açúcar','Sal','Óleo de soja','Azeite','Vinagre','Café','Leite','Molho de tomate','Extrato de tomate','Milho em conserva','Ervilha','Atum ou sardinha','Biscoito','Pão de forma','Aveia','Fermento','Tempero pronto','Alho','Cebola'].map(name=>({name,category:'Mercearia',unit:'unidade',need:false,quantity:1})),
  ...['Frango','Carne bovina','Ovos','Linguiça','Peixe'].map(name=>({name,category:'Proteínas',unit:'kg / bandeja',need:false,quantity:1})),
  ...['Tomate','Batata','Cenoura','Alface','Banana','Maçã','Laranja','Limão'].map(name=>({name,category:'Hortifruti',unit:'kg / unidade',need:false,quantity:1})),
  ...['Queijo','Margarina','Manteiga','Iogurte','Requeijão'].map(name=>({name,category:'Laticínios',unit:'unidade',need:false,quantity:1})),
  ...['Detergente','Esponja','Sabão em pó','Amaciante','Água sanitária','Desinfetante','Desengordurante','Saco de lixo','Papel-toalha','Papel higiênico'].map(name=>({name,category:'Limpeza',unit:'unidade',need:false,quantity:1})),
  ...['Creme dental','Sabonete','Shampoo','Condicionador','Desodorante','Fio dental','Absorvente'].map(name=>({name,category:'Higiene',unit:'unidade',need:false,quantity:1}))
].map((item,i)=>({...item,id:'feira-'+(i+1)}));

const initial:FeiraData = { cep:'45807-000', purchaseDay:'15', budget:0, items:catalog, cambuiResults:{} };
const mapsUrl=(query:string)=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(query);
const getStatus=(item:FeiraItem):'have'|'buy'|'missing'=>item.status||(item.need?'buy':'have');

export default function FeiraWorkspace({value,onChange,inventoryItems=[]}:Props){
  const data=value||initial;
  const [filter,setFilter]=useState('Todos');
  const [search,setSearch]=useState('');
  const [busy,setBusy]=useState(false);
  const [progress,setProgress]=useState({done:0,total:0});
  const [notice,setNotice]=useState('');

  useEffect(()=>{if(!value)onChange(initial)},[value,onChange]);
  const categories=useMemo(()=>['Todos',...Array.from(new Set(data.items.map(x=>x.category)))], [data.items]);
  const visible=data.items.filter(item=>(filter==='Todos'||item.category===filter)&&item.name.toLocaleLowerCase('pt-BR').includes(search.toLocaleLowerCase('pt-BR')));
  const needed=data.items.filter(item=>item.need);
  const update=(patch:Partial<FeiraData>)=>onChange({...data,...patch});
  const changeItem=(id:string,patch:Partial<FeiraItem>)=>update({items:data.items.map(item=>item.id===id?{...item,...patch,...(patch.status?{need:patch.status==='buy'}:{})}:item)});
  async function searchAll(){
    if(!needed.length){setNotice('Marque primeiro os produtos que precisa comprar.');return}
    setBusy(true);setNotice('');setProgress({done:0,total:needed.length});
    const next={...(data.cambuiResults||{})};
    let cursor=0;
    const workers=Array.from({length:Math.min(3,needed.length)},async()=>{
      while(cursor<needed.length){
        const index=cursor++;
        const item=needed[index];
        try{
          const response=await fetch('/api/feira/search',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({query:item.name,unit:item.unit}),cache:'no-store'});
          const payload=await response.json();
          if(!response.ok)throw new Error(payload.error||'Fonte temporariamente indisponível.');
          next[item.id]={query:item.name,offers:Array.isArray(payload.offers)?payload.offers:[],checkedAt:payload.checkedAt||new Date().toISOString(),error:payload.error};
        }catch(error){
          next[item.id]={query:item.name,offers:[],checkedAt:new Date().toISOString(),error:error instanceof Error?error.message:'Falha na consulta.'};
        }
        setProgress(p=>({...p,done:p.done+1}));
        update({cambuiResults:{...next}});
      }
    });
    await Promise.all(workers);
    update({cambuiResults:next,lastSearch:new Date().toISOString()});
    setBusy(false);
    const found=needed.filter(item=>(next[item.id]?.offers||[]).length>0).length;
    setNotice('Consulta concluída: '+found+' de '+needed.length+' produtos retornaram resultados no catálogo do Cambuí.');
  }
  const offersCount=needed.reduce((sum,item)=>sum+(data.cambuiResults?.[item.id]?.offers.length||0),0);
  const importMissing=()=>{const additions=inventoryItems.filter(x=>(x.needed??1)>(x.quantity??0)&&!data.items.some(y=>y.name.toLocaleLowerCase('pt-BR')===x.name.toLocaleLowerCase('pt-BR'))).map(x=>({id:'inventory-'+x.id,name:x.name,category:'Casa',unit:'unidade',need:true,status:'buy' as const,quantity:Math.max(1,(x.needed??1)-(x.quantity??0))}));if(!additions.length){setNotice('Não há novos itens faltantes para importar do inventário.');return}update({items:[...data.items,...additions]});setNotice(additions.length+' itens faltantes adicionados à Feira da Casa.');};
  return <section className="panel feira-workspace mv-feira">
    <div className="mv-page-intro"><span className="mv-kicker">04 · ABASTECIMENTO INTELIGENTE</span><h2>Uma lista clara, uma compra mais leve.</h2><p>Organize o que está acabando, defina quantidades e consulte ofertas do catálogo disponível sem sair do planejamento da casa.</p></div>
    <div className="section-title"><div><p className="eyebrow">LISTA DE ABASTECIMENTO</p><h2>Feira da Casa</h2></div><span><ShoppingBasket size={16}/> Comparador</span></div>
    <p className="muted">Marque o que precisa comprar e consulte o catálogo público do Cambuí. O MOVIDA não realiza compras nem pagamentos.</p>
    <div className="feira-settings">
      <div><label><MapPin size={14}/> CEP de referência</label><input value={data.cep} onChange={e=>update({cep:e.target.value})} maxLength={9} placeholder="45807-000"/></div>
      <div><label><CalendarDays size={14}/> Dia da compra</label><input type="number" min="1" max="31" value={data.purchaseDay} onChange={e=>update({purchaseDay:e.target.value})}/></div>
      <div><label><Wallet size={14}/> Orçamento (R$)</label><input type="number" min="0" step="0.01" value={data.budget||''} onChange={e=>update({budget:Number(e.target.value)})} placeholder="Opcional"/></div>
    </div>
    <div className="feira-summary">
      <div><strong>{data.items.length}</strong><small>itens no catálogo</small></div>
      <div><strong>{needed.length}</strong><small>preciso comprar</small></div>
      <div><strong>{offersCount}</strong><small>resultados Cambuí</small></div>
    </div>
    <div className="mv-feira-sync"><div><b>Conectar ao inventário</b><small>Importe automaticamente os itens da casa que estão abaixo da quantidade desejada.</small></div><button type="button" className="secondary" onClick={importMissing}>Importar faltantes</button></div>
    <div className="feira-searchbar"><Search size={16}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Buscar arroz, detergente, creme dental..."/></div>
    <div className="feira-filters">{categories.map(category=><button type="button" key={category} className={filter===category?'selected':''} onClick={()=>setFilter(category)}>{category}</button>)}</div>
    <div className="feira-list">
      {visible.map(item=>{
        return <article className="feira-item" key={item.id}>
          <div className="feira-item-main"><div><b>{item.name}</b><small>{item.category} · {item.unit}</small></div><div className="feira-item-actions"><div className="feira-status-actions"><button type="button" className={getStatus(item)==='have'?'feira-need active':'feira-need'} onClick={()=>changeItem(item.id,{status:'have',need:false})}>Tenho</button><button type="button" className={getStatus(item)==='buy'?'feira-need active':'feira-need'} onClick={()=>changeItem(item.id,{status:'buy',need:true})}>Preciso comprar</button><button type="button" className={getStatus(item)==='missing'?'feira-need active':'feira-need'} onClick={()=>changeItem(item.id,{status:'missing',need:false})}>Não tenho</button></div><label>Qtd. <input type="number" min="1" max="99" value={item.quantity} onChange={e=>changeItem(item.id,{quantity:Math.max(1,Number(e.target.value)||1)})}/></label></div></div>
          {data.cambuiResults?.[item.id]&&<div className="feira-results">
            <div className="feira-result-heading"><span>{data.cambuiResults[item.id].offers.length?data.cambuiResults[item.id].offers.length+' resultado(s) no Cambuí':'Nenhum produto encontrado'}</span><small>Consulta: {new Date(data.cambuiResults[item.id].checkedAt).toLocaleString('pt-BR')}</small></div>
            {data.cambuiResults[item.id].offers.map((offer,index)=><div className="feira-offer" key={offer.productId+'-'+index}>
              {offer.image?<img src={offer.image} alt={offer.title} loading="lazy"/>:<span className="feira-no-image">📦</span>}
              <div><b>{offer.title}</b><small>{offer.seller} · {offer.available?'Disponível':'Indisponível'}{offer.onSale?' · '+(offer.offerName||'Em oferta'):''}</small>{offer.price!==null&&<strong>{offer.price.toLocaleString('pt-BR',{style:'currency',currency:'BRL'})} / {offer.unit}</strong>}<a href={offer.url} target="_blank" rel="noreferrer">Ver no Cambuí <ExternalLink size={12}/></a></div>
            </div>)}
            {data.cambuiResults[item.id].error&&<small className="feira-error">{data.cambuiResults[item.id].error}</small>}
          </div>}

        </article>
      })}
    </div>
    <div className="feira-actions">
      <button className="primary" type="button" onClick={searchAll} disabled={busy}>{busy?'Consultando Cambuí '+progress.done+'/'+progress.total:'Pesquisar preços no Cambuí ('+needed.length+' itens)'}</button>
      <small>Consulta o catálogo online da unidade Coroa Vermelha. Preços e estoque podem mudar.</small>
    </div>
    {busy&&<div className="feira-progress"><i style={{width:(progress.total?progress.done/progress.total*100:0)+'%'}}/></div>}
    {notice&&<p className="notice">{notice}</p>}
    {data.lastSearch&&<small className="feira-last-search">Última consulta: {new Date(data.lastSearch).toLocaleString('pt-BR')}</small>}
    <div className="feira-locations">
      <h3><MapPin size={17}/> Cambuí perto do CEP {data.cep||'informado'}</h3>
      <p className="muted">Consulte a unidade do Cambuí e confirme o endereço e o horário antes de ir.</p>
      <div><a href={mapsUrl('Cambuí Supermercados Coroa Vermelha '+data.cep+', Santa Cruz Cabrália, Bahia')} target="_blank" rel="noreferrer"><b>Cambuí Supermercados</b><span>Ver endereço e rota <ExternalLink size={12}/></span></a></div>
    </div>
    <details className="feira-guide">
      <summary>Sobre a consulta de preços</summary>
      <div className="feira-guide-content">
        <article><b>Cambuí Supermercados</b><span>O MOVIDA está sendo preparado para consultar o catálogo público do Cambuí. A consulta já usa o catálogo online da unidade Coroa Vermelha. Os preços e o estoque são os publicados pelo Cambuí no momento da consulta.</span><a href="https://www.cambuisupermercados.com.br/" target="_blank" rel="noreferrer">Abrir loja online <ExternalLink size={11}/></a></article>
      </div>
    </details>
    <div className="feira-disclaimer"><AlertCircle size={15}/><span>Os preços são os publicados no catálogo online do Cambuí em Coroa Vermelha e podem mudar. O MOVIDA apenas consulta informações e não realiza compras.</span></div>
  </section>;
}

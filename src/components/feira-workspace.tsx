'use client';
import { useEffect, useMemo, useState } from 'react';
import { Search, MapPin, ExternalLink, CalendarDays, Wallet, ShoppingBasket, AlertCircle } from 'lucide-react';

type FeiraItem = { id:string; name:string; category:string; unit:string; need:boolean; quantity:number };
export type FeiraData = { cep:string; purchaseDay:string; budget:number; items:FeiraItem[]; results?:Record<string,unknown>; lastSearch?:string };
type Props = { value?:FeiraData; onChange:(value:FeiraData)=>void };

const catalog:FeiraItem[] = [
  ...['Arroz','Feijão carioca','Feijão preto','Macarrão','Farinha de trigo','Farinha de mandioca','Fubá','Açúcar','Sal','Óleo de soja','Azeite','Vinagre','Café','Leite','Molho de tomate','Extrato de tomate','Milho em conserva','Ervilha','Atum ou sardinha','Biscoito','Pão de forma','Aveia','Fermento','Tempero pronto','Alho','Cebola'].map(name=>({name,category:'Mercearia',unit:'unidade',need:false,quantity:1})),
  ...['Frango','Carne bovina','Ovos','Linguiça','Peixe'].map(name=>({name,category:'Proteínas',unit:'kg / bandeja',need:false,quantity:1})),
  ...['Tomate','Batata','Cenoura','Alface','Banana','Maçã','Laranja','Limão'].map(name=>({name,category:'Hortifruti',unit:'kg / unidade',need:false,quantity:1})),
  ...['Queijo','Margarina','Manteiga','Iogurte','Requeijão'].map(name=>({name,category:'Laticínios',unit:'unidade',need:false,quantity:1})),
  ...['Detergente','Esponja','Sabão em pó','Amaciante','Água sanitária','Desinfetante','Desengordurante','Saco de lixo','Papel-toalha','Papel higiênico'].map(name=>({name,category:'Limpeza',unit:'unidade',need:false,quantity:1})),
  ...['Creme dental','Sabonete','Shampoo','Condicionador','Desodorante','Fio dental','Absorvente'].map(name=>({name,category:'Higiene',unit:'unidade',need:false,quantity:1}))
].map((item,i)=>({...item,id:'feira-'+(i+1)}));

const initial:FeiraData = { cep:'45807-000', purchaseDay:'15', budget:0, items:catalog, results:{} };
const mapsUrl=(query:string)=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(query);
const cambuiSearchUrl=(query:string)=>'https://www.google.com/search?q='+encodeURIComponent('site:cambuisupermercados.com.br '+query);

export default function FeiraWorkspace({value,onChange}:Props){
  const data=value||initial;
  const [filter,setFilter]=useState('Todos');
  const [search,setSearch]=useState('');

  useEffect(()=>{if(!value)onChange(initial)},[value,onChange]);
  const categories=useMemo(()=>['Todos',...Array.from(new Set(data.items.map(x=>x.category)))], [data.items]);
  const visible=data.items.filter(item=>(filter==='Todos'||item.category===filter)&&item.name.toLocaleLowerCase('pt-BR').includes(search.toLocaleLowerCase('pt-BR')));
  const needed=data.items.filter(item=>item.need);
  const update=(patch:Partial<FeiraData>)=>onChange({...data,...patch});
  const changeItem=(id:string,patch:Partial<FeiraItem>)=>update({items:data.items.map(item=>item.id===id?{...item,...patch}:item)});
  return <section className="panel feira-workspace">
    <div className="section-title"><div><p className="eyebrow">COMPRAS DO MÊS</p><h2>Feira da Casa</h2></div><span><ShoppingBasket size={16}/> Comparador</span></div>
    <p className="muted">Marque os produtos que precisa comprar e consulte o catálogo público do Cambuí. O MOVIDA não realiza compras nem pagamentos.</p>
    <div className="feira-settings">
      <div><label><MapPin size={14}/> CEP de referência</label><input value={data.cep} onChange={e=>update({cep:e.target.value})} maxLength={9} placeholder="45807-000"/></div>
      <div><label><CalendarDays size={14}/> Dia da compra</label><input type="number" min="1" max="31" value={data.purchaseDay} onChange={e=>update({purchaseDay:e.target.value})}/></div>
      <div><label><Wallet size={14}/> Orçamento (R$)</label><input type="number" min="0" step="0.01" value={data.budget||''} onChange={e=>update({budget:Number(e.target.value)})} placeholder="Opcional"/></div>
    </div>
    <div className="feira-summary">
      <div><strong>{data.items.length}</strong><small>itens no catálogo</small></div>
      <div><strong>{needed.length}</strong><small>preciso comprar</small></div>
      <div><strong>1</strong><small>loja consultada</small></div>
    </div>
    <div className="feira-searchbar"><Search size={16}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Buscar arroz, detergente, creme dental..."/></div>
    <div className="feira-filters">{categories.map(category=><button type="button" key={category} className={filter===category?'selected':''} onClick={()=>setFilter(category)}>{category}</button>)}</div>
    <div className="feira-list">
      {visible.map(item=>{
        return <article className="feira-item" key={item.id}>
          <div className="feira-item-main"><div><b>{item.name}</b><small>{item.category} · {item.unit}</small></div><div className="feira-item-actions"><button type="button" className={item.need?'feira-need active':'feira-need'} onClick={()=>changeItem(item.id,{need:!item.need})}>{item.need?'Preciso comprar':'Tenho / não preciso'}</button><label>Qtd. <input type="number" min="1" max="99" value={item.quantity} onChange={e=>changeItem(item.id,{quantity:Math.max(1,Number(e.target.value)||1)})}/></label></div></div>
          {item.need&&<div className="feira-source-links"><span>Fonte de consulta:</span><a href={cambuiSearchUrl(item.name)} target="_blank" rel="noreferrer">Buscar no catálogo do Cambuí <ExternalLink size={11}/></a></div>}
        </article>
      })}
    </div>
    <div className="feira-actions">
      <p className="muted">A integração automática de preços do Cambuí está em investigação. Este atalho pesquisa o produto no domínio público da loja, mas ainda não confirma preço ou estoque.</p>
    </div>
    <div className="feira-locations">
      <h3><MapPin size={17}/> Cambuí perto do CEP {data.cep||'informado'}</h3>
      <p className="muted">Consulte a unidade do Cambuí e confirme o endereço e o horário antes de ir.</p>
      <div><a href={mapsUrl('Cambuí Supermercados Coroa Vermelha '+data.cep+', Santa Cruz Cabrália, Bahia')} target="_blank" rel="noreferrer"><b>Cambuí Supermercados</b><span>Ver endereço e rota <ExternalLink size={12}/></span></a></div>
    </div>
    <details className="feira-guide">
      <summary>Sobre a consulta de preços</summary>
      <div className="feira-guide-content">
        <article><b>Cambuí Supermercados</b><span>O MOVIDA está sendo preparado para consultar o catálogo público do Cambuí. Até validar a consulta automática, os atalhos não representam preços confirmados nem disponibilidade em loja.</span><a href="https://www.cambuisupermercados.com.br/" target="_blank" rel="noreferrer">Abrir loja online <ExternalLink size={11}/></a></article>
      </div>
    </details>
    <div className="feira-disclaimer"><AlertCircle size={15}/><span>Os preços e a disponibilidade precisam ser confirmados no catálogo do Cambuí. O MOVIDA apenas consulta informações e não realiza compras.</span></div>
  </section>;
}

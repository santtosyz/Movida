'use client';

import { useMemo, useState } from 'react';
import { Archive, ArrowDownRight, ArrowUpRight, Check, ChevronRight, CircleDollarSign, Clock3, Package, Plus, Search, ShoppingBag, ShoppingCart, Sparkles, TrendingDown, Wallet } from 'lucide-react';

export type WorkspaceItem = {
  id: string; name: string; room: string; emoji?: string; low?: number; high?: number;
  estimate: number; priority?: string; bought: boolean; owned?: boolean; quantity?: number;
  needed?: number; category?: string; condition?: string; location?: string; notes?: string;
};
export type WorkspaceProduct = {
  id: string; name: string; link: string; store: string; price: number; image: string;
  description: string; status?: string; priceHistory?: {price:number;checkedAt:string;source:string}[];
};
const money = (value:number) => Number(value||0).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const percent = (value:number) => Math.max(0,Math.min(100,Math.round(value)));
const clean = (value:string) => value.normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').toLowerCase();

export function HomeDashboard({items,products,budget,tasks,onNavigate}:{items:WorkspaceItem[];products:WorkspaceProduct[];budget:number;tasks:{id:string;title:string;dueDate:string;done:boolean;room:string}[];onNavigate:(tab:string)=>void}) {
  const acquired=items.filter(x=>x.bought).length;
  const quantityOwned=items.reduce((s,x)=>s+(x.quantity??(x.bought?1:0)),0);
  const pending=items.filter(x=>!x.bought);
  const spent=items.filter(x=>x.bought).reduce((s,x)=>s+x.estimate,0);
  const planned=pending.reduce((s,x)=>s+x.estimate,0);
  const due=tasks.filter(x=>!x.done).sort((a,b)=>a.dueDate.localeCompare(b.dueDate)).slice(0,3);
  const completion=items.length?percent(acquired/items.length*100):0;
  return <div className="mv-dashboard">
    <section className="mv-welcome">
      <div><span className="mv-kicker">PAINEL DA CASA · VISÃO GERAL</span><h2>Uma casa bem cuidada começa com clareza.</h2><p>Veja o que você tem, o que falta e o que merece atenção agora.</p></div>
      <div className="mv-welcome-mark">⌂</div>
      <div className="mv-welcome-actions"><button onClick={()=>onNavigate('checklist')}>Abrir inventário <ChevronRight size={15}/></button><button onClick={()=>onNavigate('budget')}>Ver orçamento <ChevronRight size={15}/></button></div>
    </section>
    <section className="mv-metric-grid">
      <article className="mv-metric"><span><Package size={16}/> INVENTÁRIO</span><strong>{items.length}</strong><small>{acquired} itens já adquiridos</small><div className="mv-meter"><i style={{width:completion+'%'}}/></div><b>{completion}% organizado</b></article>
      <article className="mv-metric"><span><ShoppingCart size={16}/> A COMPRAR</span><strong>{pending.length}</strong><small>Estimativa restante</small><b>{money(planned)}</b></article>
      <article className="mv-metric"><span><Wallet size={16}/> JÁ INVESTIDO</span><strong>{money(spent)}</strong><small>Valor estimado dos itens adquiridos</small><b>{budget>0?money(Math.max(0,budget-spent))+' disponíveis':'Defina seu orçamento'}</b></article>
      <article className="mv-metric"><span><ShoppingBag size={16}/> PRODUTOS</span><strong>{products.length}</strong><small>{products.filter(p=>p.status==='Comprado'||p.status==='Recebido').length} comprados ou recebidos</small><b>Preços acompanhados</b></article>
    </section>
    <section className="mv-dashboard-grid">
      <article className="mv-surface mv-priorities"><div className="mv-section-heading"><div><span className="mv-kicker">PRÓXIMOS PASSOS</span><h3>O que merece atenção</h3></div><button onClick={()=>onNavigate('checklist')}>Ver tudo <ChevronRight size={14}/></button></div>
        {pending.slice(0,4).map(item=><div className="mv-priority-row" key={item.id}><span className="mv-item-icon">{item.emoji||'📦'}</span><div><b>{item.name}</b><small>{item.room} · {item.priority||'Planejado'}</small></div><strong>{money(item.estimate)}</strong></div>)}
        {!pending.length&&<p className="mv-empty">Seu inventário está em dia. Aproveite para revisar os detalhes da casa.</p>}
      </article>
      <article className="mv-surface"><div className="mv-section-heading"><div><span className="mv-kicker">CUIDADO CONTÍNUO</span><h3>Manutenção próxima</h3></div><button onClick={()=>onNavigate('maintenance')}>Agenda <ChevronRight size={14}/></button></div>
        {due.map(task=><div className="mv-task-row" key={task.id}><span><Clock3 size={16}/></span><div><b>{task.title}</b><small>{task.room} · {task.dueDate}</small></div></div>)}
        {!due.length&&<p className="mv-empty">Nenhuma tarefa pendente. Sua agenda está tranquila.</p>}
        <div className="mv-quick-links"><button onClick={()=>onNavigate('feira')}><ShoppingCart size={16}/> Feira da Casa</button><button onClick={()=>onNavigate('assistant')}><Sparkles size={16}/> Conversar com assistente</button></div>
      </article>
    </section>
  </div>;
}

export function InventoryWorkspace({items,rooms,onAddItem,onQuantity,onEstimate,onPatchItem}:{items:WorkspaceItem[];rooms:string[];onAddItem:(name:string,room:string)=>void;onQuantity:(id:string,value:number)=>void;onEstimate:(item:WorkspaceItem)=>void;onPatchItem:(id:string,patch:Partial<WorkspaceItem>)=>void}) {
  const [query,setQuery]=useState(''); const [filter,setFilter]=useState('Todos'); const [room,setRoom]=useState('Todos');
  const [name,setName]=useState(''); const [newRoom,setNewRoom]=useState(rooms[0]||'Casa');
  const filtered=useMemo(()=>items.filter(item=>(filter==='Todos'||(filter==='Tenho'?(item.quantity??(item.bought?1:0))>0:filter==='Preciso comprar'?(item.needed??1)>(item.quantity??0):!item.bought))&&(room==='Todos'||item.room===room)&&(!query||clean(item.name+' '+item.room+' '+(item.category||'')).includes(clean(query)))),[items,filter,room,query]);
  const have=items.reduce((s,x)=>s+(x.quantity??(x.bought?1:0)),0);
  const need=items.reduce((s,x)=>s+(x.needed??1),0);
  const lacking=items.filter(x=>(x.needed??1)>(x.quantity??(x.bought?1:0))).length;
  function submit(e:React.FormEvent){e.preventDefault();if(!name.trim())return;onAddItem(name.trim(),newRoom);setName('')}
  return <div className="mv-workspace">
    <section className="mv-page-intro"><span className="mv-kicker">01 · INVENTÁRIO VIVO</span><h2>Conheça tudo o que existe na sua casa.</h2><p>Quantidades reais, localização, estado de conservação e necessidades de reposição em um só lugar.</p></section>
    <section className="mv-inventory-overview"><div><span>ITENS CADASTRADOS</span><strong>{items.length}</strong><small>entre todos os ambientes</small></div><div><span>UNIDADES QUE VOCÊ TEM</span><strong>{have}</strong><small>de {need} unidades planejadas</small></div><div><span>PRECISAM DE ATENÇÃO</span><strong>{lacking}</strong><small>itens abaixo da quantidade desejada</small></div></section>
    <section className="mv-surface mv-add-row"><form onSubmit={submit}><div><label>Novo item</label><input value={name} onChange={e=>setName(e.target.value)} placeholder="Ex.: extensão elétrica, jogo de copos..." required/></div><div><label>Ambiente</label><select value={newRoom} onChange={e=>setNewRoom(e.target.value)}>{rooms.map(r=><option key={r}>{r}</option>)}</select></div><button className="mv-primary" type="submit"><Plus size={16}/> Adicionar</button></form></section>
    <section className="mv-surface mv-inventory-list"><div className="mv-section-heading"><div><span className="mv-kicker">SEU PATRIMÔNIO DOMÉSTICO</span><h3>Inventário</h3></div><span className="mv-count">{filtered.length} resultados</span></div>
      <div className="mv-tools"><label className="mv-search"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Buscar item, categoria ou ambiente"/></label><select value={room} onChange={e=>setRoom(e.target.value)}><option>Todos</option>{rooms.map(r=><option key={r}>{r}</option>)}</select></div>
      <div className="mv-filter-tabs">{['Todos','Tenho','Preciso comprar','Não tenho'].map(v=><button key={v} className={filter===v?'active':''} onClick={()=>setFilter(v)}>{v}</button>)}</div>
      <div className="mv-item-table">{filtered.map(item=>{const qty=item.quantity??(item.bought?1:0);const target=item.needed??1;const deficit=Math.max(0,target-qty);return <article className="mv-inventory-item" key={item.id}><span className="mv-item-icon">{item.emoji||'📦'}</span><div className="mv-inventory-main"><b>{item.name}</b><small>{item.room}{item.category?' · '+item.category:''}{item.condition?' · '+item.condition:''}</small><div className="mv-inline-progress"><i style={{width:percent(qty/Math.max(1,target)*100)+'%'}}/></div></div><div className="mv-quantity"><button onClick={()=>onQuantity(item.id,qty-1)} aria-label={'Diminuir '+item.name}>−</button><strong>{qty}<small> / {target}</small></strong><button onClick={()=>onQuantity(item.id,qty+1)} aria-label={'Aumentar '+item.name}>+</button></div><div className="mv-item-status"><span className={deficit?'needs':'ok'}>{deficit?deficit+' faltando':'Completo'}</span><button onClick={()=>onEstimate(item)}>{money(item.estimate)} ✎</button></div><details className="mv-item-details"><summary>Detalhes</summary><div><label>Categoria</label><input value={item.category||''} onChange={e=>onPatchItem(item.id,{category:e.target.value})} placeholder="Ex.: eletrodoméstico"/><label>Localização</label><input value={item.location||''} onChange={e=>onPatchItem(item.id,{location:e.target.value})} placeholder="Onde fica?"/><label>Estado</label><select value={item.condition||''} onChange={e=>onPatchItem(item.id,{condition:e.target.value})}><option value="">Não informado</option>{['Novo','Bom estado','Uso regular','Precisa de reparo','Substituir'].map(x=><option key={x}>{x}</option>)}</select><label>Observações</label><textarea value={item.notes||''} onChange={e=>onPatchItem(item.id,{notes:e.target.value})}/></div></details></article>})}
      {!filtered.length&&<p className="mv-empty">Nenhum item corresponde a esses filtros. Tente outra busca.</p>}</div>
    </section>
  </div>;
}

export function ProductsWorkspace({products,productUrl,setProductUrl,productName,setProductName,productPrice,setProductPrice,productImage,setProductImage,productDescription,setProductDescription,extracting,onExtract,onAdd,onStatus,onRecordPrice,onRemove}:{products:WorkspaceProduct[];productUrl:string;setProductUrl:(v:string)=>void;productName:string;setProductName:(v:string)=>void;productPrice:string;setProductPrice:(v:string)=>void;productImage:string;setProductImage:(v:string)=>void;productDescription:string;setProductDescription:(v:string)=>void;extracting:boolean;onExtract:()=>void;onAdd:(e:React.FormEvent)=>void;onStatus:(id:string,status:string)=>void;onRecordPrice:(id:string)=>void;onRemove:(id:string)=>void}) {
  const [query,setQuery]=useState(''); const [filter,setFilter]=useState('Todos');
  const visible=products.filter(p=>(filter==='Todos'||(p.status||'Na lista')===filter)&&(!query||clean(p.name+' '+p.store).includes(clean(query))));
  const histories=products.flatMap(p=>(p.priceHistory||[]).map(h=>({...h,name:p.name})));
  const avg=histories.length?histories.reduce((s,h)=>s+h.price,0)/histories.length:0;
  return <div className="mv-workspace"><section className="mv-page-intro"><span className="mv-kicker">02 · INTELIGÊNCIA DE PREÇOS</span><h2>Compre melhor, não apenas mais barato.</h2><p>Guarde produtos, acompanhe variações de preço e compare o valor atual com o histórico que você registrou.</p></section>
    <div className="mv-product-insights"><article><span>PRODUTOS SALVOS</span><strong>{products.length}</strong></article><article><span>REGISTROS DE PREÇO</span><strong>{histories.length}</strong></article><article><span>MÉDIA DOS REGISTROS</span><strong>{money(avg)}</strong></article><article><span>JÁ COMPRADOS</span><strong>{products.filter(p=>p.status==='Comprado'||p.status==='Recebido').length}</strong></article></div>
    <section className="mv-surface mv-product-form"><div className="mv-section-heading"><div><span className="mv-kicker">CAPTURAR PRODUTO</span><h3>Adicionar à sua coleção</h3></div><span className="mv-ai-label"><Sparkles size={14}/> Leitura assistida</span></div><form onSubmit={onAdd}><label>Link da loja</label><div className="mv-url-row"><input type="url" value={productUrl} onChange={e=>setProductUrl(e.target.value)} placeholder="Cole o link do produto"/><button className="mv-secondary" type="button" disabled={extracting||!productUrl} onClick={onExtract}>{extracting?'Lendo...':'Identificar produto'}</button></div><div className="mv-form-grid"><div><label>Nome</label><input value={productName} onChange={e=>setProductName(e.target.value)} placeholder="Nome do produto" required/></div><div><label>Preço atual (R$)</label><input value={productPrice} onChange={e=>setProductPrice(e.target.value)} placeholder="0,00" inputMode="decimal"/></div><div><label>Imagem (URL)</label><input value={productImage} onChange={e=>setProductImage(e.target.value)} placeholder="https://..."/></div></div><label>Notas do produto</label><textarea value={productDescription} onChange={e=>setProductDescription(e.target.value)} placeholder="Modelo, cor, tamanho, características..."/><button className="mv-primary" type="submit"><Plus size={16}/> Salvar produto</button></form></section>
    <section className="mv-surface"><div className="mv-section-heading"><div><span className="mv-kicker">BIBLIOTECA DE COMPRAS</span><h3>Produtos e histórico</h3></div><span className="mv-count">{visible.length} produtos</span></div><div className="mv-tools"><label className="mv-search"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Buscar produto ou loja"/></label><select value={filter} onChange={e=>setFilter(e.target.value)}>{['Todos','Pesquisando','Na lista','Comprado','Recebido','Devolvido'].map(x=><option key={x}>{x}</option>)}</select></div>
      <div className="mv-product-grid">{visible.map(p=>{const history=(p.priceHistory||[]).slice().sort((a,b)=>a.checkedAt.localeCompare(b.checkedAt));const min=history.length?Math.min(...history.map(h=>h.price)):p.price;const max=history.length?Math.max(...history.map(h=>h.price)):p.price;return <article className="mv-product-card" key={p.id}>{p.image?<img src={p.image} alt="" onError={e=>{e.currentTarget.style.display='none'}}/>:<div className="mv-product-placeholder">🛍️</div>}<div className="mv-product-content"><div className="mv-product-top"><small>{p.store}</small><select value={p.status||'Na lista'} onChange={e=>onStatus(p.id,e.target.value)}>{['Pesquisando','Na lista','Comprado','Recebido','Devolvido'].map(x=><option key={x}>{x}</option>)}</select></div><h4>{p.name}</h4><strong className="mv-product-price">{p.price?money(p.price):'Preço não informado'}</strong><div className="mv-price-range"><span>Menor {money(min)}</span><span>Maior {money(max)}</span></div><div className="mv-history-bars">{history.slice(-8).map((h,i)=><span key={i} title={money(h.price)+' · '+new Date(h.checkedAt).toLocaleDateString('pt-BR')} style={{height:Math.max(8,Math.round(h.price/Math.max(max,1)*42))+'px'}}/>)}</div><small>{history.length} registros de preço</small>{history.slice(-3).reverse().map((h,i)=><small key={i} className="mv-history-entry">{money(h.price)} · {new Date(h.checkedAt).toLocaleDateString('pt-BR')} · {h.source}</small>)}<div className="mv-product-actions"><button onClick={()=>onRecordPrice(p.id)}><TrendingDown size={14}/> Registrar preço</button>{p.link&&<a href={p.link} target="_blank" rel="noreferrer">Abrir loja ↗</a>}</div><button className="mv-remove" onClick={()=>onRemove(p.id)}>Remover produto</button></div></article>})}{!visible.length&&<p className="mv-empty">Sua coleção ainda está vazia para esse filtro.</p>}</div>
    </section></div>;
}

export function BudgetWorkspace({items,products,budget,monthly,onBudget,onMonthly}:{items:WorkspaceItem[];products:WorkspaceProduct[];budget:number;monthly:number;onBudget:(v:number)=>void;onMonthly:(v:number)=>void}) {
  const expected=items.filter(x=>!x.bought).reduce((s,x)=>s+x.estimate*Math.max(0,(x.needed??1)-(x.quantity??0)),0);
  const invested=items.filter(x=>x.bought).reduce((s,x)=>s+x.estimate,0);
  const actualProducts=products.filter(p=>p.status==='Comprado'||p.status==='Recebido').reduce((s,p)=>s+p.price,0);
  const committed=invested+actualProducts;
  const remaining=budget-committed;
  const usage=budget>0?percent(committed/budget*100):0;
  const gap=Math.max(0,expected);
  return <div className="mv-workspace"><section className="mv-page-intro"><span className="mv-kicker">03 · PLANEJAMENTO FINANCEIRO</span><h2>O dinheiro da casa precisa de um plano.</h2><p>Separe intenção de gasto real, acompanhe o que já foi comprometido e entenda quanto falta para concluir seu projeto.</p></section>
    <section className="mv-budget-hero"><div><span>ORÇAMENTO DISPONÍVEL</span><strong>{money(remaining)}</strong><small>{budget>0?'Saldo após os valores já registrados':'Defina seu limite para acompanhar o saldo'}</small></div><div className="mv-budget-ring" style={{'--mv-progress':usage+'%'} as React.CSSProperties}><b>{usage}%</b><small>utilizado</small></div></section>
    <section className="mv-budget-inputs"><label><span>Orçamento total</span><div>R$ <input type="number" min="0" step="0.01" value={budget||''} onChange={e=>onBudget(Number(e.target.value))} placeholder="0,00"/></div></label><label><span>Meta de reserva mensal</span><div>R$ <input type="number" min="0" step="0.01" value={monthly||''} onChange={e=>onMonthly(Number(e.target.value))} placeholder="0,00"/></div></label></section>
    <section className="mv-budget-grid"><article><span><CircleDollarSign size={16}/> JÁ COMPROMETIDO</span><strong>{money(committed)}</strong><small>Itens adquiridos + produtos comprados</small></article><article><span><ArrowDownRight size={16}/> AINDA PLANEJADO</span><strong>{money(gap)}</strong><small>Estimativa para completar o inventário</small></article><article><span><ArrowUpRight size={16}/> META MENSAL</span><strong>{money(monthly)}</strong><small>{monthly>0?'Em 12 meses: '+money(monthly*12):'Configure uma reserva mensal'}</small></article></section>
    <section className="mv-surface"><div className="mv-section-heading"><div><span className="mv-kicker">DISTRIBUIÇÃO DO PLANO</span><h3>Para onde o dinheiro está indo</h3></div></div><div className="mv-budget-track"><i style={{width:usage+'%'}}/></div><div className="mv-budget-legend"><span><i/> Comprometido <b>{money(committed)}</b></span><span><i/> Saldo <b>{money(Math.max(0,remaining))}</b></span></div><div className="mv-budget-note">{budget>0&&remaining<0?'Seu planejamento ultrapassou o orçamento. Revise prioridades e preços antes de novas compras.':budget>0?'Você ainda está dentro do limite definido.':'Seu orçamento começa quando você definir um limite.'}</div></section>
  </div>;
}

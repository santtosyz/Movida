'use client';
import { useEffect, useMemo, useState } from 'react';
import { Home, Plus, Check, Trash2, Wallet, ListChecks } from 'lucide-react';

type Item = { id: string; name: string; room: string; price: number; bought: boolean };
const KEY = 'moriva.v1.workspace';
const initial: Item[] = [
  { id: 'a1', name: 'Geladeira', room: 'Cozinha', price: 2199, bought: false },
  { id: 'a2', name: 'Jogo de panelas', room: 'Cozinha', price: 289, bought: true },
  { id: 'a3', name: 'Cama e colchão', room: 'Quarto', price: 1250, bought: false },
];
const brl = (v:number) => v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});

export default function HomePage() {
  const [items,setItems] = useState<Item[]>(initial);
  const [budget,setBudget] = useState(8500);
  const [name,setName] = useState('');
  const [room,setRoom] = useState('Cozinha');
  const [price,setPrice] = useState('');
  const [ready,setReady] = useState(false);
  useEffect(()=>{ try { const raw=localStorage.getItem(KEY); if(raw){const d=JSON.parse(raw);setItems(d.items??initial);setBudget(d.budget??8500);} } catch {} setReady(true); },[]);
  useEffect(()=>{if(ready)localStorage.setItem(KEY,JSON.stringify({items,budget}));},[items,budget,ready]);
  const bought=useMemo(()=>items.filter(x=>x.bought).reduce((s,x)=>s+x.price,0),[items]);
  const pending=useMemo(()=>items.filter(x=>!x.bought).reduce((s,x)=>s+x.price,0),[items]);
  function add(e:React.FormEvent){e.preventDefault();if(!name.trim()||!price)return;setItems(v=>[...v,{id:crypto.randomUUID(),name:name.trim(),room,price:Number(price),bought:false}]);setName('');setPrice('');}
  return <main className="shell">
    <header className="top"><div className="brand"><span className="mark"><Home size={20}/></span><div><b>moriva</b><small>SEU LAR, NO SEU RITMO</small></div></div><span className="private">ESPAÇO PESSOAL</span></header>
    <section className="hero"><p className="eyebrow">PLANEJAMENTO DA CASA</p><h1>Seu lar começa<br/>com um bom plano.</h1><p>Organize o que falta, acompanhe suas compras e mantenha o orçamento sob controle.</p></section>
    <section className="stats">
      <article><span><Wallet size={17}/> ORÇAMENTO</span><strong>{brl(budget)}</strong><label>Limite planejado</label><input aria-label="Orçamento" type="number" value={budget} onChange={e=>setBudget(Number(e.target.value))}/></article>
      <article><span><Check size={17}/> JÁ ADQUIRIDO</span><strong>{brl(bought)}</strong><label>Compras concluídas</label></article>
      <article><span><ListChecks size={17}/> A COMPRAR</span><strong>{brl(pending)}</strong><label>Valor estimado pendente</label></article>
    </section>
    <section className="panel"><div className="section-title"><div><p className="eyebrow">SEU PLANEJAMENTO</p><h2>Lista da casa</h2></div><span>{items.length} itens</span></div>
      <form className="add" onSubmit={add}><input placeholder="O que você precisa?" value={name} onChange={e=>setName(e.target.value)} required/><select value={room} onChange={e=>setRoom(e.target.value)}><option>Cozinha</option><option>Quarto</option><option>Sala</option><option>Banheiro</option><option>Lavanderia</option><option>Outros</option></select><input type="number" min="0" step="0.01" placeholder="Valor R$" value={price} onChange={e=>setPrice(e.target.value)} required/><button className="primary" type="submit"><Plus size={17}/> Adicionar</button></form>
      <div className="items">{items.map(item=><div className={'item '+(item.bought?'bought':'')} key={item.id}><button className="check" aria-label="Alternar adquirido" onClick={()=>setItems(v=>v.map(x=>x.id===item.id?{...x,bought:!x.bought}:x))}>{item.bought?<Check size={16}/>:null}</button><div className="item-name"><b>{item.name}</b><small>{item.room}</small></div><strong>{brl(item.price)}</strong><button className="remove" aria-label="Remover item" onClick={()=>setItems(v=>v.filter(x=>x.id!==item.id))}><Trash2 size={16}/></button></div>)}</div>
      {!items.length&&<p className="empty">Sua lista está vazia. Adicione o primeiro item acima.</p>}
    </section>
    <footer>Moriva · Seus dados ficam salvos neste navegador. Não há sincronização entre dispositivos nesta versão.</footer>
  </main>;
}
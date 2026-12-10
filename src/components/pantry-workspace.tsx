'use client';

import { useState } from 'react';

export type PantryItem = {
  id:string;
  name:string;
  quantity:number;
  unit:string;
  minQuantity:number;
  expiresAt:string;
  location:string;
  category:string;
  notes:string;
};

type Props = {
  items:PantryItem[];
  rooms:string[];
  onAdd:(item:Omit<PantryItem,'id'>)=>void;
  onChange:(id:string,patch:Partial<PantryItem>)=>void;
  onDelete:(id:string)=>void;
  onAddToShopping:(item:PantryItem)=>void;
  message?:string;
};

function localDate(){const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
function dateAfter(days:number){const d=new Date();d.setDate(d.getDate()+days);return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}

export default function PantryWorkspace({items,rooms,onAdd,onChange,onDelete,onAddToShopping,message}:Props){
  const [name,setName]=useState('');
  const [quantity,setQuantity]=useState('1');
  const [unit,setUnit]=useState('un');
  const [minQuantity,setMinQuantity]=useState('1');
  const [expiresAt,setExpiresAt]=useState('');
  const [location,setLocation]=useState('');
  const [category,setCategory]=useState('Alimentos');
  const [notes,setNotes]=useState('');
  const today=localDate(),soon=dateAfter(7);
  const low=items.filter(x=>x.quantity<=x.minQuantity);
  const expired=items.filter(x=>x.expiresAt&&x.expiresAt<today);
  const expiring=items.filter(x=>x.expiresAt&&x.expiresAt>=today&&x.expiresAt<=soon);
  const ordered=[...items].sort((a,b)=>(a.expiresAt||'9999').localeCompare(b.expiresAt||'9999'));

  function submit(event:React.FormEvent){
    event.preventDefault();
    const amount=Number(quantity),minimum=Number(minQuantity);
    if(!name.trim()||!Number.isFinite(amount)||amount<0||!Number.isFinite(minimum)||minimum<0)return;
    onAdd({name:name.trim(),quantity:amount,unit,minQuantity:minimum,expiresAt,location:location||rooms[0]||'Casa',category,notes:notes.trim()});
    setName('');setQuantity('1');setUnit('un');setMinQuantity('1');setExpiresAt('');setNotes('');
  }

  return <section className="panel pantry-workspace">
    <div className="section-title"><div><p className="eyebrow">ESTOQUE DA CASA</p><h2>Despensa e consumo</h2></div><span>{items.length} registros</span></div>
    <div className="pantry-alerts">
      <div><b>{low.length}</b><small>estoque baixo</small></div>
      <div><b>{expiring.length}</b><small>vence em 7 dias</small></div>
      <div><b>{expired.length}</b><small>fora da validade</small></div>
    </div>
    <form className="pantry-form" onSubmit={submit}>
      <h3>Adicionar à despensa</h3>
      <label>Produto ou insumo</label><input value={name} onChange={e=>setName(e.target.value)} placeholder="Ex.: arroz, detergente, ração..." required/>
      <div className="two">
        <div><label>Quantidade atual</label><input type="number" min="0" step="0.01" value={quantity} onChange={e=>setQuantity(e.target.value)}/></div>
        <div><label>Unidade</label><select value={unit} onChange={e=>setUnit(e.target.value)}>{['un','pacote','caixa','kg','g','L','ml','rolo','fardo'].map(x=><option key={x}>{x}</option>)}</select></div>
      </div>
      <div className="two">
        <div><label>Alerta de reposição em</label><input type="number" min="0" step="0.01" value={minQuantity} onChange={e=>setMinQuantity(e.target.value)}/></div>
        <div><label>Validade (opcional)</label><input type="date" value={expiresAt} onChange={e=>setExpiresAt(e.target.value)}/></div>
      </div>
      <div className="two">
        <div><label>Categoria</label><select value={category} onChange={e=>setCategory(e.target.value)}>{['Alimentos','Bebidas','Limpeza','Higiene','Pet','Outros'].map(x=><option key={x}>{x}</option>)}</select></div>
        <div><label>Onde fica</label><select value={location} onChange={e=>setLocation(e.target.value)}><option value="">Selecionar</option>{rooms.map(x=><option key={x}>{x}</option>)}</select></div>
      </div>
      <label>Observações</label><textarea value={notes} onChange={e=>setNotes(e.target.value)} placeholder="Marca, tamanho, preferências..."/>
      <button className="primary" type="submit" disabled={!name.trim()}>Salvar na despensa</button>
    </form>
    {message&&<p className="notice">{message}</p>}
    <div className="pantry-list">
      <h3>Estoque atual</h3>
      {ordered.map(item=>{
        const isExpired=!!item.expiresAt&&item.expiresAt<today;
        const isExpiring=!!item.expiresAt&&item.expiresAt>=today&&item.expiresAt<=soon;
        const isLow=item.quantity<=item.minQuantity;
        return <article className="pantry-item" key={item.id}>
          <div className="pantry-item-main"><div><b>{item.name}</b><small>{item.category} · {item.location}</small></div><strong>{item.quantity} {item.unit}</strong></div>
          <div className="pantry-item-status">{isExpired&&<span className="task-overdue">Validade vencida · {item.expiresAt}</span>}{!isExpired&&isExpiring&&<span className="task-today">Vence em breve · {item.expiresAt}</span>}{isLow&&<span className="task-overdue">Abaixo do mínimo ({item.minQuantity} {item.unit})</span>}</div>
          <div className="pantry-item-actions">
            <button type="button" className="secondary" onClick={()=>onChange(item.id,{quantity:Math.max(0,Number((item.quantity-1).toFixed(2)))})}>−</button>
            <button type="button" className="secondary" onClick={()=>onChange(item.id,{quantity:Number((item.quantity+1).toFixed(2))})}>+</button>
            <button type="button" className="secondary" onClick={()=>onAddToShopping(item)}>Adicionar à lista</button>
            <button type="button" className="remove-product" onClick={()=>onDelete(item.id)}>Remover</button>
          </div>
          {item.notes&&<small className="muted">{item.notes}</small>}
        </article>;
      })}
      {!items.length&&<p className="empty">Sua despensa está vazia. Adicione os primeiros itens para acompanhar estoque e validade.</p>}
    </div>
  </section>;
}

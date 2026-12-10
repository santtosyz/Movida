'use client';

import { useEffect, useState } from 'react';
import { parseBrazilianCurrency } from '@/lib/household-utils';

export type HouseholdExpense = {
  id:string;
  description:string;
  amount:number;
  category:string;
  room:string;
  date:string;
  kind:'Planejado'|'Realizado';
};

type Props = {
  budget:number;
  monthly:number;
  pendingValue:number;
  expenses:HouseholdExpense[];
  rooms:string[];
  onBudgetChange:(value:number)=>void;
  onMonthlyChange:(value:number)=>void;
  onAdd:(expense:Omit<HouseholdExpense,'id'>)=>void;
  onDelete:(id:string)=>void;
};

function localDate(){const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
const brl=(value:number)=>Number(value||0).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});

export default function BudgetWorkspace({budget,monthly,pendingValue,expenses,rooms,onBudgetChange,onMonthlyChange,onAdd,onDelete}:Props){
  const [description,setDescription]=useState('');
  const [amount,setAmount]=useState('');
  const [category,setCategory]=useState('Móveis');
  const [room,setRoom]=useState('');
  const [date,setDate]=useState(localDate());
  const [kind,setKind]=useState<'Planejado'|'Realizado'>('Realizado');
  const [error,setError]=useState('');
  const [budgetText,setBudgetText]=useState(budget?budget.toLocaleString('pt-BR'):'');
  const [monthlyText,setMonthlyText]=useState(monthly?monthly.toLocaleString('pt-BR'):'');
  useEffect(()=>setBudgetText(budget?budget.toLocaleString('pt-BR'):''),[budget]);
  useEffect(()=>setMonthlyText(monthly?monthly.toLocaleString('pt-BR'):''),[monthly]);
  function commitBudget(){const value=budgetText.trim()?parseBrazilianCurrency(budgetText):0;if(value===null){setError('Informe um orçamento válido em reais.');return}onBudgetChange(value);setError('')}
  function commitMonthly(){const value=monthlyText.trim()?parseBrazilianCurrency(monthlyText):0;if(value===null){setError('Informe uma meta mensal válida em reais.');return}onMonthlyChange(value);setError('')}
  const planned=expenses.filter(x=>x.kind==='Planejado').reduce((sum,x)=>sum+x.amount,0);
  const actual=expenses.filter(x=>x.kind==='Realizado').reduce((sum,x)=>sum+x.amount,0);
  const remaining=budget-actual;

  function submit(event:React.FormEvent){
    event.preventDefault();
    const value=parseBrazilianCurrency(amount);
    if(!description.trim()||value===null||!date){setError('Confira a descrição, o valor e a data.');return}
    onAdd({description:description.trim(),amount:value,category,room,date,kind});
    setDescription('');setAmount('');setError('');
  }

  return <section className="panel budget-workspace">
    <p className="eyebrow">CONTROLE FINANCEIRO DA CASA</p><h2>Orçamento doméstico</h2>
    <div className="two budget-targets">
      <div><label>Orçamento total (R$)</label><input type="text" inputMode="decimal" value={budgetText} onChange={e=>setBudgetText(e.target.value)} onBlur={commitBudget} placeholder="Ex.: 12.500,00"/></div>
      <div><label>Meta de reserva mensal (R$)</label><input type="text" inputMode="decimal" value={monthlyText} onChange={e=>setMonthlyText(e.target.value)} onBlur={commitMonthly} placeholder="Ex.: 500,00"/></div>
    </div>
    <div className="budget-summary">
      <div><small>Estimativa pendente do inventário</small><b>{brl(pendingValue)}</b></div>
      <div><small>Despesas planejadas</small><b>{brl(planned)}</b></div>
      <div><small>Gastos realizados</small><b>{brl(actual)}</b></div>
      <div><small>Saldo do orçamento</small><b>{brl(remaining)}</b></div>
    </div>
    {budget>0&&<div className="budget-progress"><i style={{width:Math.min(100,Math.max(0,actual/budget*100))+'%'}}/><small>{Math.round(actual/budget*100)}% do orçamento já realizado</small></div>}
    <form className="expense-form" onSubmit={submit}>
      <h3>Registrar despesa</h3>
      <label>Descrição</label><input value={description} onChange={e=>setDescription(e.target.value)} placeholder="Ex.: compra de panelas" required/>
      <div className="two">
        <div><label>Valor (R$)</label><input value={amount} onChange={e=>setAmount(e.target.value)} inputMode="decimal" placeholder="Ex.: 249,90" required/></div>
        <div><label>Tipo</label><select value={kind} onChange={e=>setKind(e.target.value as 'Planejado'|'Realizado')}><option>Realizado</option><option>Planejado</option></select></div>
      </div>
      <div className="two">
        <div><label>Categoria</label><select value={category} onChange={e=>setCategory(e.target.value)}>{['Móveis','Eletrodomésticos','Utensílios','Mercado','Limpeza','Manutenção','Contas','Decoração','Outros'].map(x=><option key={x}>{x}</option>)}</select></div>
        <div><label>Ambiente</label><select value={room} onChange={e=>setRoom(e.target.value)}><option value="">Casa toda</option>{rooms.map(x=><option key={x}>{x}</option>)}</select></div>
      </div>
      <label>Data</label><input type="date" value={date} onChange={e=>setDate(e.target.value)}/>
      {error&&<p className="notice">{error}</p>}
      <button className="primary" type="submit" disabled={!description.trim()||!amount.trim()}>Salvar despesa</button>
    </form>
    <div className="expense-list"><h3>Histórico</h3>
      {[...expenses].sort((a,b)=>b.date.localeCompare(a.date)).map(expense=><article className="expense-row" key={expense.id}>
        <div><b>{expense.description}</b><small>{expense.date} · {expense.category} · {expense.room||'Casa toda'} · {expense.kind}</small></div>
        <strong>{brl(expense.amount)}</strong><button className="remove-product" type="button" onClick={()=>onDelete(expense.id)}>Remover</button>
      </article>)}
      {!expenses.length&&<p className="empty">Registre despesas planejadas ou realizadas para acompanhar os custos da casa.</p>}
    </div>
  </section>;
}

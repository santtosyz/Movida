'use client';
import { useMemo, useState } from 'react';
import { CalendarCheck, CalendarClock, Check, Clock3, Plus, RotateCcw, Wrench } from 'lucide-react';

export type MaintenanceTask={id:string;title:string;room:string;asset:string;dueDate:string;frequency:string;notes:string;done:boolean;createdAt:string;completedAt?:string;lastCompletedAt?:string};
type Asset={id:string;name:string;room:string};
type Props={rooms:string[];assets:Asset[];tasks:MaintenanceTask[];onAdd:(task:Omit<MaintenanceTask,'id'|'createdAt'|'done'>)=>void;onToggle:(id:string)=>void;onDelete:(id:string)=>void};
const frequencies=['Única','Mensal','Trimestral','Semestral','Anual'];
function localDate(){const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
function addDays(date:string,days:number){const d=new Date(date+'T12:00:00');d.setDate(d.getDate()+days);return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}

export default function MaintenanceWorkspace({rooms,assets,tasks,onAdd,onToggle,onDelete}:Props){
 const [title,setTitle]=useState(''),[room,setRoom]=useState(''),[asset,setAsset]=useState(''),[dueDate,setDueDate]=useState(''),[frequency,setFrequency]=useState('Única'),[notes,setNotes]=useState(''),[filter,setFilter]=useState('Abertas');
 const today=localDate(),week=addDays(today,7);
 const active=useMemo(()=>tasks.filter(t=>!t.done).sort((a,b)=>a.dueDate.localeCompare(b.dueDate)),[tasks]);
 const completed=useMemo(()=>tasks.filter(t=>t.done).sort((a,b)=>(b.completedAt||'').localeCompare(a.completedAt||'')),[tasks]);
 const overdue=active.filter(t=>t.dueDate<today),soon=active.filter(t=>t.dueDate>=today&&t.dueDate<=week);
 const visible=filter==='Abertas'?active:filter==='Atrasadas'?overdue:filter==='Próximas'?soon:completed;
 function submit(e:React.FormEvent){e.preventDefault();if(!title.trim()||!dueDate)return;onAdd({title:title.trim(),room:room||rooms[0]||'Casa',asset,dueDate,frequency,notes:notes.trim()});setTitle('');setAsset('');setDueDate('');setFrequency('Única');setNotes('')}
 function label(task:MaintenanceTask){if(task.dueDate<today)return 'Atrasada';if(task.dueDate===today)return 'Hoje';const delta=Math.round((new Date(task.dueDate+'T12:00:00').getTime()-new Date(today+'T12:00:00').getTime())/86400000);return delta<=7?'Em '+delta+' dias':'Agendada'}
 return <div className="mv-workspace mv-maintenance">
  <section className="mv-page-intro"><span className="mv-kicker">05 · CUIDADO PREVENTIVO</span><h2>Manter é mais barato do que consertar.</h2><p>Transforme tarefas domésticas em uma rotina clara. Vincule cada cuidado a um ambiente ou equipamento e deixe os ciclos recorrentes organizados.</p></section>
  <section className="mv-maintenance-summary"><article><span><Wrench size={16}/> EM ABERTO</span><strong>{active.length}</strong><small>tarefas para resolver</small></article><article className="alert"><span><CalendarClock size={16}/> ATRASADAS</span><strong>{overdue.length}</strong><small>precisam de atenção</small></article><article><span><CalendarCheck size={16}/> PRÓXIMOS 7 DIAS</span><strong>{soon.length}</strong><small>cuidados programados</small></article></section>
  <section className="mv-surface"><div className="mv-section-heading"><div><span className="mv-kicker">NOVA ROTINA</span><h3>Agendar manutenção</h3></div><span className="mv-ai-label"><RotateCcw size={13}/> Ciclos automáticos</span></div>
   <form className="mv-maintenance-form" onSubmit={submit}><div className="wide"><label>O que precisa ser feito?</label><input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Ex.: limpar o filtro do ar-condicionado" required/></div><div><label>Ambiente</label><select value={room} onChange={e=>setRoom(e.target.value)}><option value="">Selecionar ambiente</option>{rooms.map(x=><option key={x}>{x}</option>)}</select></div><div><label>Equipamento ou item</label><select value={asset} onChange={e=>setAsset(e.target.value)}><option value="">Sem vínculo</option>{assets.map(x=><option key={x.id} value={x.name}>{x.name} · {x.room}</option>)}</select></div><div><label>Próxima data</label><input type="date" min={today} value={dueDate} onChange={e=>setDueDate(e.target.value)} required/></div><div><label>Repetição</label><select value={frequency} onChange={e=>setFrequency(e.target.value)}>{frequencies.map(x=><option key={x}>{x}</option>)}</select></div><div className="wide"><label>Instruções e observações</label><textarea value={notes} onChange={e=>setNotes(e.target.value)} placeholder="Materiais, profissional, cuidados específicos..."/></div><button className="mv-primary wide" type="submit" disabled={!title.trim()||!dueDate}><Plus size={15}/> Criar tarefa</button></form>
  </section>
  <section className="mv-surface"><div className="mv-section-heading"><div><span className="mv-kicker">AGENDA DA CASA</span><h3>Plano de cuidados</h3></div><span className="mv-count">{visible.length} tarefas</span></div><div className="mv-filter-tabs">{['Abertas','Atrasadas','Próximas','Concluídas'].map(x=><button type="button" className={filter===x?'active':''} key={x} onClick={()=>setFilter(x)}>{x}</button>)}</div>
   <div className="mv-maintenance-list">{visible.map(task=><article className={'mv-maintenance-task '+(task.dueDate<today&&!task.done?'overdue':'')} key={task.id}><button className={'mv-maintenance-check '+(task.done?'done':'')} onClick={()=>onToggle(task.id)} aria-label={task.done?'Reabrir tarefa':'Concluir tarefa'}>{task.done?<Check size={16}/>:null}</button><div><b>{task.title}</b><small>{task.room}{task.asset?' · '+task.asset:''} · {task.frequency}</small><span>{task.done?'Concluída '+(task.completedAt||''):label(task)+' · '+task.dueDate}</span>{task.lastCompletedAt&&<small>Última execução: {task.lastCompletedAt}</small>}{task.notes&&<p>{task.notes}</p>}</div><button className="mv-remove" onClick={()=>onDelete(task.id)}>Remover</button></article>)}{!visible.length&&<p className="mv-empty">{filter==='Concluídas'?'Ainda não há tarefas concluídas.':'Nenhuma tarefa nesta categoria. Aproveite para planejar a próxima rotina.'}</p>}</div>
  </section>
 </div>;
}

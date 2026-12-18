'use client';

import { AlertTriangle, ArrowRight, CalendarClock, CheckCircle2, CircleDollarSign, PackageCheck, ShieldCheck, Sparkles, ShoppingBag, Wrench } from 'lucide-react';

type HouseholdItem = { id:string; name:string; room:string; bought:boolean; priority:string; warrantyUntil?:string; quantity?:number; needed?:number };
type HouseholdTask = { id:string; title:string; room:string; dueDate:string; done:boolean };
type HouseholdProduct = { id:string; name:string; status?:string };
type Props = { items:HouseholdItem[]; tasks:HouseholdTask[]; products:HouseholdProduct[]; budget:number; pendingValue:number; onNavigate:(tab:string)=>void; onCreateWarrantyTasks:()=>void; message?:string };
function localDate(){const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
function addDays(date:string,days:number){const d=new Date(date+'T12:00:00');d.setDate(d.getDate()+days);return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}

export default function AssistantWorkspace({items,tasks,products,budget,pendingValue,onNavigate,onCreateWarrantyTasks,message}:Props){
 const today=localDate(),limit=addDays(today,30),start=addDays(today,-30);
 const essentials=items.filter(x=>!x.bought&&x.priority==='Essencial');
 const overdue=tasks.filter(x=>!x.done&&x.dueDate<today);
 const dueSoon=tasks.filter(x=>!x.done&&x.dueDate>=today&&x.dueDate<=addDays(today,7));
 const warranties=items.filter(x=>!!x.warrantyUntil&&x.warrantyUntil>=start&&x.warrantyUntil<=limit);
 const shopping=products.filter(x=>['Pesquisando','Na lista'].includes(x.status||'Na lista'));
 const overBudget=budget>0&&pendingValue>budget;
 const recommendations=[
  {id:'maintenance',icon:Wrench,title:'Manutenções atrasadas',count:overdue.length,detail:overdue.length?'Existem tarefas vencidas. Resolver agora evita que pequenos cuidados virem problemas maiores.':'Nenhuma tarefa atrasada.',tab:'maintenance',cta:'Organizar manutenção',level:overdue.length?'urgent':'calm'},
  {id:'essentials',icon:PackageCheck,title:'Essenciais que ainda faltam',count:essentials.length,detail:essentials.length?'Priorize os itens que fazem a casa funcionar antes das compras secundárias.':'Os itens essenciais estão cobertos.',tab:'checklist',cta:'Revisar inventário',level:essentials.length?'attention':'calm'},
  {id:'warranty',icon:ShieldCheck,title:'Garantias no radar',count:warranties.length,detail:warranties.length?'Confira condições e comprovantes antes do fim da garantia.':'Nenhuma garantia perto do vencimento.',tab:'house',cta:'Ver itens e garantias',level:warranties.length?'attention':'calm'},
  {id:'shopping',icon:ShoppingBag,title:'Decisões de compra abertas',count:shopping.length,detail:shopping.length?'Compare histórico e orçamento antes de fechar uma compra.':'Nenhum produto aguardando decisão.',tab:'purchases',cta:'Revisar produtos',level:shopping.length?'attention':'calm'},
  {id:'budget',icon:CircleDollarSign,title:'Saúde do orçamento',count:overBudget?1:0,detail:overBudget?'A estimativa pendente ultrapassa o limite informado. Reordene prioridades ou revise valores.':'O orçamento não apresenta excesso identificado.',tab:'budget',cta:'Abrir planejamento',level:overBudget?'urgent':'calm'}
 ];
 const alerts=overdue.length+essentials.length+(overBudget?1:0)+warranties.length;
 return <div className="mv-workspace mv-assistant">
  <section className="mv-assistant-hero"><div><span className="mv-kicker">06 · CENTRAL DE INTELIGÊNCIA</span><h2>O que sua casa está tentando dizer?</h2><p>Seu assistente cruza inventário, manutenção, garantias, compras e orçamento para transformar dados em próximos passos.</p></div><div className="mv-assistant-orb"><Sparkles size={30}/></div></section>
  <section className="mv-assistant-summary"><div><span>ALERTAS QUE PEDEM ATENÇÃO</span><strong>{alerts}</strong><small>{alerts?'Há pontos para revisar':'Tudo em ordem por enquanto'}</small></div><div><span>MANUTENÇÕES EM 7 DIAS</span><strong>{dueSoon.length}</strong><small>tarefas próximas do prazo</small></div><div><span>COMPRAS EM AVALIAÇÃO</span><strong>{shopping.length}</strong><small>produtos ainda não concluídos</small></div></section>
  <section className="mv-surface"><div className="mv-section-heading"><div><span className="mv-kicker">LEITURA DA CASA</span><h3>Recomendações priorizadas</h3></div><span className="mv-ai-label"><Sparkles size={14}/> Análise local</span></div>
   <div className="mv-recommendation-list">{recommendations.map(item=>{const Icon=item.icon;return <article className={'mv-recommendation '+item.level} key={item.id}><span className="mv-rec-icon"><Icon size={19}/></span><div className="mv-rec-copy"><div><b>{item.title}</b><span className={'mv-rec-count '+item.level}>{item.count}</span></div><p>{item.detail}</p><button onClick={()=>item.id==='warranty'&&warranties.length?onNavigate('house'):onNavigate(item.tab)}>{item.cta}<ArrowRight size={14}/></button>{item.id==='warranty'&&warranties.length>0&&<button className="mv-rec-secondary" onClick={onCreateWarrantyTasks}>Criar lembretes de garantia</button>}</div></article>})}</div>
  </section>
  <section className="mv-assistant-footer"><AlertTriangle size={17}/><div><b>Transparência primeiro</b><p>As sugestões são geradas por regras locais com base nos dados cadastrados. O assistente não inventa preços, não executa compras e não substitui sua decisão. A camada de IA generativa poderá ser conectada futuramente, mediante consentimento.</p></div></section>
  {message&&<p className="notice">{message}</p>}
 </div>;
}

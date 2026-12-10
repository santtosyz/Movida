'use client';

import { useEffect, useState } from 'react';

type HouseholdItem = { id:string; name:string; room:string; bought:boolean; priority:string; warrantyUntil?:string };
type HouseholdTask = { id:string; title:string; room:string; dueDate:string; done:boolean };
type HouseholdProduct = { id:string; name:string; status?:string };
type PantryStock = {id:string;name:string;quantity:number;minQuantity:number;expiresAt:string};
type Expense = {id:string;amount:number;kind:'Planejado'|'Realizado'};
type Props = {
  items: HouseholdItem[];
  tasks: HouseholdTask[];
  products: HouseholdProduct[];
  pantryItems: PantryStock[];
  expenses: Expense[];
  budget: number;
  pendingValue: number;
  onNavigate: (tab:string) => void;
  onCreateWarrantyTasks: () => void;
  message?: string;
  aiAnswer:string;
  aiError:string;
  aiLoading:boolean;
  onAskAi:()=>void;
};

function todayLocal() {
  const d = new Date();
  return [d.getFullYear(), String(d.getMonth()+1).padStart(2,'0'), String(d.getDate()).padStart(2,'0')].join('-');
}
function addDays(date:string, days:number) {
  const d = new Date(date+'T12:00:00');
  d.setDate(d.getDate()+days);
  return [d.getFullYear(), String(d.getMonth()+1).padStart(2,'0'), String(d.getDate()).padStart(2,'0')].join('-');
}

export default function AssistantWorkspace({ items, tasks, products, pantryItems, expenses, budget, pendingValue, onNavigate, onCreateWarrantyTasks, message, aiAnswer, aiError, aiLoading, onAskAi }:Props) {
  const [consent,setConsent] = useState(false);
  const [aiConfigured,setAiConfigured] = useState<boolean|null>(null);
  useEffect(()=>{if(!aiLoading)setConsent(false)},[aiLoading]);
  useEffect(()=>{fetch('/api/household-assistant').then(response=>response.json()).then(result=>setAiConfigured(Boolean(result.configured))).catch(()=>setAiConfigured(false))},[]);
  const today = todayLocal();
  const warrantyLimit = addDays(today, 30);
  const warrantyStart = addDays(today, -30);
  const essentials = items.filter((item) => !item.bought && item.priority === 'Essencial');
  const overdue = tasks.filter((task) => !task.done && task.dueDate < today);
  const warranties = items.filter((item) => !!item.warrantyUntil && item.warrantyUntil >= warrantyStart && item.warrantyUntil <= warrantyLimit);
  const shopping = products.filter((product) => ['Pesquisando','Na lista'].includes(product.status || 'Na lista'));
  const lowStock = pantryItems.filter((item) => item.quantity <= item.minQuantity);
  const expiredStock = pantryItems.filter((item) => !!item.expiresAt && item.expiresAt < today);
  const actualExpenses = expenses.filter((expense) => expense.kind === 'Realizado').reduce((sum, expense) => sum + expense.amount, 0);
  const overBudget = budget > 0 && (pendingValue + actualExpenses > budget);
  const recommendations = [
    { id:'essentials', title:'Itens essenciais pendentes', count:essentials.length, detail:essentials.length ? 'Priorize o que faz a casa funcionar antes de compras secundárias.' : 'Nenhum item essencial pendente no inventário.', tab:'checklist', action:'Ver inventário', active:essentials.length>0 },
    { id:'maintenance', title:'Manutenções atrasadas', count:overdue.length, detail:overdue.length ? 'Há cuidados com prazo vencido que merecem atenção.' : 'Nenhuma tarefa de manutenção está atrasada.', tab:'maintenance', action:'Abrir manutenção', active:overdue.length>0 },
    { id:'warranty', title:'Garantias próximas do vencimento', count:warranties.length, detail:warranties.length ? 'Confira comprovantes e condições antes do fim da garantia.' : 'Nenhuma garantia vence nos próximos 30 dias.', tab:'house', action:'Ver itens', active:warranties.length>0 },
    { id:'shopping', title:'Compras ainda em avaliação', count:shopping.length, detail:shopping.length ? 'Revise prioridades e preços antes de concluir novas compras.' : 'Nenhum produto está aguardando decisão.', tab:'purchases', action:'Revisar produtos', active:shopping.length>0 },
    { id:'pantry', title:'Estoque abaixo do mínimo', count:lowStock.length, detail:lowStock.length ? 'Alguns itens da despensa precisam de reposição.' : 'Nenhum item está abaixo do estoque mínimo.', tab:'pantry', action:'Abrir despensa', active:lowStock.length>0 },
    { id:'expiry', title:'Validade vencida', count:expiredStock.length, detail:expiredStock.length ? 'Confira os produtos vencidos antes de consumir ou descartar.' : 'Nenhum produto vencido foi registrado.', tab:'pantry', action:'Conferir validade', active:expiredStock.length>0 },
    { id:'budget', title:'Orçamento da casa', count:overBudget?1:0, detail:overBudget ? 'Gastos realizados somados às estimativas pendentes ultrapassam o orçamento informado.' : 'Os gastos e estimativas estão dentro do orçamento ou ainda não há um limite definido.', tab:'budget', action:'Revisar orçamento', active:overBudget }
  ];

  return <section className="panel assistant-workspace">
    <div className="section-title"><div><p className="eyebrow">ANÁLISE PROATIVA</p><h2>Assistente da casa</h2></div><span>Atualizado agora</span></div>
    <div className="assistant-privacy"><span>🔒</span><p><b>Análise local e privada</b><small>As recomendações automáticas são locais. A análise generativa só envia um resumo à OpenAI depois do seu consentimento explícito.</small></p></div>
    <p className="muted">O assistente observa inventário, manutenção, garantias, compras e orçamento para destacar o que merece sua atenção. Você decide o que fazer.</p>
    <div className="assistant-ai-panel">
      <div><b>Análise generativa opcional</b><p>Ao autorizar e clicar, o Moriva envia à OpenAI apenas um resumo da residência, sem links de documentos, notas livres ou dados de conta. A resposta não executa ações nem altera seu inventário.</p></div>
      {!aiConfigured&&<small className="assistant-ai-setup">Para ativar, adicione OPENAI_API_KEY nas variáveis de ambiente da Vercel e publique novamente. A chave não deve usar o prefixo NEXT_PUBLIC_.</small>}
      <label className="assistant-consent"><input type="checkbox" checked={consent} onChange={(event)=>setConsent(event.target.checked)} disabled={!aiConfigured}/> Concordo em enviar esse resumo à OpenAI para esta análise.</label>
      <button className="primary" type="button" onClick={onAskAi} disabled={!consent||aiLoading||!aiConfigured}>{aiLoading?'Analisando...':'Analisar com IA'}</button>
      {aiError&&<p className="notice">{aiError}</p>}
      {aiAnswer&&<div className="assistant-ai-answer"><b>Análise da IA</b><p>{aiAnswer}</p></div>}
    </div>
    <div className="assistant-recommendations">
      {recommendations.map((item) => <article className={item.active?'assistant-card assistant-card-active':'assistant-card'} key={item.id}>
        <div className="assistant-card-top"><div><b>{item.title}</b><small>{item.detail}</small></div><strong>{item.count}</strong></div>
        <button className="secondary" type="button" onClick={()=>item.id==='warranty'&&item.active?onNavigate('house'):onNavigate(item.tab)}>{item.action}</button>
        {item.id==='warranty'&&item.active&&<button className="primary assistant-create-task" type="button" onClick={onCreateWarrantyTasks}>Criar lembretes de garantia</button>}
      </article>)}
    </div>
    {message && <p className="notice">{message}</p>}
    <div className="assistant-note"><b>Como funciona</b><p>As regras são transparentes: prazos vencidos, garantias próximas, itens essenciais não adquiridos, produtos em avaliação e diferença entre estimativa e orçamento. A camada de IA generativa poderá ser conectada depois, com chave de API e consentimento explícito para compartilhar um resumo da casa.</p></div>
  </section>;
}

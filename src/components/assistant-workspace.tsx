'use client';

type HouseholdItem = { id:string; name:string; room:string; bought:boolean; priority:string; warrantyUntil?:string };
type HouseholdTask = { id:string; title:string; room:string; dueDate:string; done:boolean };
type HouseholdProduct = { id:string; name:string; status?:string };
type Props = {
  items: HouseholdItem[];
  tasks: HouseholdTask[];
  products: HouseholdProduct[];
  budget: number;
  pendingValue: number;
  onNavigate: (tab:string) => void;
  onCreateWarrantyTasks: () => void;
  message?: string;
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

export default function AssistantWorkspace({ items, tasks, products, budget, pendingValue, onNavigate, onCreateWarrantyTasks, message }:Props) {
  const today = todayLocal();
  const warrantyLimit = addDays(today, 30);
  const warrantyStart = addDays(today, -30);
  const essentials = items.filter((item) => !item.bought && item.priority === 'Essencial');
  const overdue = tasks.filter((task) => !task.done && task.dueDate < today);
  const warranties = items.filter((item) => !!item.warrantyUntil && item.warrantyUntil >= warrantyStart && item.warrantyUntil <= warrantyLimit);
  const shopping = products.filter((product) => ['Pesquisando','Na lista'].includes(product.status || 'Na lista'));
  const overBudget = budget > 0 && pendingValue > budget;
  const recommendations = [
    { id:'essentials', title:'Itens essenciais pendentes', count:essentials.length, detail:essentials.length ? 'Priorize o que faz a casa funcionar antes de compras secundárias.' : 'Nenhum item essencial pendente no inventário.', tab:'checklist', action:'Ver inventário', active:essentials.length>0 },
    { id:'maintenance', title:'Manutenções atrasadas', count:overdue.length, detail:overdue.length ? 'Há cuidados com prazo vencido que merecem atenção.' : 'Nenhuma tarefa de manutenção está atrasada.', tab:'maintenance', action:'Abrir manutenção', active:overdue.length>0 },
    { id:'warranty', title:'Garantias próximas do vencimento', count:warranties.length, detail:warranties.length ? 'Confira comprovantes e condições antes do fim da garantia.' : 'Nenhuma garantia vence nos próximos 30 dias.', tab:'house', action:'Ver itens', active:warranties.length>0 },
    { id:'shopping', title:'Compras ainda em avaliação', count:shopping.length, detail:shopping.length ? 'Revise prioridades e preços antes de concluir novas compras.' : 'Nenhum produto está aguardando decisão.', tab:'purchases', action:'Revisar produtos', active:shopping.length>0 },
    { id:'budget', title:'Orçamento da casa', count:overBudget?1:0, detail:overBudget ? 'A estimativa pendente está acima do orçamento total informado.' : 'A estimativa pendente está dentro do orçamento ou ainda não há um limite definido.', tab:'budget', action:'Revisar orçamento', active:overBudget }
  ];

  return <section className="panel assistant-workspace"><div className="moriva-section-banner banner-assistant"><span className="section-banner-icon">✦</span><div><small>VISÃO INTELIGENTE DO SEU LAR</small><h2>O próximo passo fica mais claro.</h2><p>Recomendações baseadas no seu inventário, rotina e planejamento.</p></div></div>
    <div className="section-title"><div><p className="eyebrow">ANÁLISE PROATIVA</p><h2>Assistente da casa</h2></div><span>Atualizado agora</span></div>
    <div className="assistant-privacy"><span>🔒</span><p><b>Análise local e privada</b><small>As recomendações usam os dados já salvos no Moriva. Nesta versão, nenhuma informação é enviada a serviços externos.</small></p></div>
    <p className="muted">O assistente observa inventário, manutenção, garantias, compras e orçamento para destacar o que merece sua atenção. Você decide o que fazer.</p>
    <div className="assistant-recommendations">
      {recommendations.map((item) => <article className={item.active?'assistant-card assistant-card-active':'assistant-card'} key={item.id}>
        <div className="assistant-card-top"><div><b>{item.title}</b><small>{item.detail}</small></div><strong>{item.count}</strong></div>
        <button className="secondary" type="button" onClick={()=>item.id==='warranty'&&item.active?onNavigate('house'):onNavigate(item.tab)}>{item.action}</button>
        {item.id==='warranty'&&item.active&&<button className="primary assistant-create-task" type="button" onClick={onCreateWarrantyTasks}>Criar lembretes de garantia</button>}
      </article>)}
    </div>
    {message && <p className="notice">{message}</p>}
    <div className="assistant-note"><b>Como funciona</b><p>As regras são transparentes: prazos vencidos, garantias próximas, itens essenciais não adquiridos, produtos em avaliação e diferença entre estimativa e orçamento. A camada atual funciona localmente, sem enviar os dados da casa a um modelo externo.</p></div>
    <div className="assistant-roadmap"><div><p className="eyebrow">PRÓXIMAS EVOLUÇÕES</p><h3>O que vem depois</h3></div><div className="roadmap-grid"><article><span>FUTURA</span><b>Assistente com IA generativa</b><small>Respostas conversacionais e planos personalizados, com consentimento antes de compartilhar dados.</small></article><article><span>FUTURA</span><b>Casa compartilhada</b><small>Convites, papéis de acesso, colaboração e histórico de quem alterou cada informação.</small></article><article><span>FUTURA</span><b>Comparação automática de preços</b><small>Integrações confiáveis com lojas e atualização de preços sem depender de registros manuais.</small></article><article><span>FUTURA</span><b>Scanner de comprovantes</b><small>Captura de imagens, OCR e armazenamento privado de documentos de compra.</small></article></div></div>
  </section>;
}

'use client';

import { useState } from 'react';

export type MaintenanceTask = {
  id: string;
  title: string;
  room: string;
  asset: string;
  dueDate: string;
  frequency: string;
  notes: string;
  done: boolean;
  createdAt: string;
  completedAt?: string;
  lastCompletedAt?: string;
};

type Asset = { id: string; name: string; room: string };
type Props = {
  rooms: string[];
  assets: Asset[];
  tasks: MaintenanceTask[];
  onAdd: (task: Omit<MaintenanceTask, 'id' | 'createdAt' | 'done'>) => void;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
};

const frequencies = ['Única', 'Mensal', 'Trimestral', 'Semestral', 'Anual'];

function localDate() {
  const d = new Date();
  return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-');
}

export default function MaintenanceWorkspace({ rooms, assets, tasks, onAdd, onToggle, onDelete }: Props) {
  const [title, setTitle] = useState('');
  const [room, setRoom] = useState('');
  const [asset, setAsset] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [frequency, setFrequency] = useState('Única');
  const [notes, setNotes] = useState('');
  const today = localDate();
  const active = tasks.filter((task) => !task.done).sort((a, b) => a.dueDate.localeCompare(b.dueDate));
  const completed = tasks.filter((task) => task.done).sort((a, b) => (b.completedAt || '').localeCompare(a.completedAt || ''));

  function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!title.trim() || !dueDate) return;
    onAdd({ title: title.trim(), room: room || rooms[0] || 'Casa', asset, dueDate, frequency, notes: notes.trim() });
    setTitle('');
    setAsset('');
    setDueDate('');
    setFrequency('Única');
    setNotes('');
  }

  function dueLabel(task: MaintenanceTask) {
    if (task.dueDate < today) return 'Atrasada';
    if (task.dueDate === today) return 'Vence hoje';
    const delta = Math.round((new Date(task.dueDate + 'T12:00:00').getTime() - new Date(today + 'T12:00:00').getTime()) / 86400000);
    if (delta <= 7) return `Em ${delta} dias`;
    return 'Agendada';
  }

  return <section className="panel maintenance-workspace"><div className="moriva-section-banner banner-maintenance"><span className="section-banner-icon">✳</span><div><small>ROTINA DE CUIDADO</small><h2>Uma casa bem cuidada, o ano todo.</h2><p>Agende tarefas, acompanhe prazos e mantenha tudo em dia.</p></div></div>
    <div className="section-title"><div><p className="eyebrow">CUIDADO CONTÍNUO</p><h2>Manutenção da casa</h2></div><span>{active.length} em aberto</span></div>
    <p className="muted">Organize limpezas, revisões, pequenos reparos e cuidados recorrentes. Ao concluir uma tarefa recorrente, a próxima data é calculada automaticamente.</p>
    <form className="maintenance-form" onSubmit={submit}>
      <label>O que precisa ser feito?</label>
      <input value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Ex.: limpar filtro do ar-condicionado" required/>
      <div className="two">
        <div><label>Ambiente</label><select value={room} onChange={(event) => setRoom(event.target.value)}><option value="">Selecionar</option>{rooms.map((name) => <option key={name} value={name}>{name}</option>)}</select></div>
        <div><label>Equipamento ou item (opcional)</label><select value={asset} onChange={(event) => setAsset(event.target.value)}><option value="">Sem vínculo</option>{assets.map((item) => <option key={item.id} value={item.name}>{item.name} · {item.room}</option>)}</select></div>
      </div>
      <div className="two">
        <div><label>Próxima data</label><input type="date" value={dueDate} onChange={(event) => setDueDate(event.target.value)} required/></div>
        <div><label>Frequência</label><select value={frequency} onChange={(event) => setFrequency(event.target.value)}>{frequencies.map((value) => <option key={value}>{value}</option>)}</select></div>
      </div>
      <label>Observações</label>
      <textarea value={notes} onChange={(event) => setNotes(event.target.value)} placeholder="Materiais, instruções, profissional, garantia..."/>
      <button className="primary" type="submit" disabled={!title.trim() || !dueDate}>Adicionar tarefa</button>
    </form>
    <div className="maintenance-list">
      <h3>Próximas tarefas</h3>
      {active.map((task) => <article className="maintenance-task" key={task.id}>
        <button className="check" type="button" onClick={() => onToggle(task.id)} aria-label="Concluir tarefa">✓</button>
        <div className="maintenance-task-body">
          <b>{task.title}</b>
          <small>{task.room}{task.asset ? ` · ${task.asset}` : ''} · {task.frequency}</small>
          <span className={task.dueDate < today ? 'task-overdue' : task.dueDate === today ? 'task-today' : 'task-date'}>{dueLabel(task)} · {task.dueDate}</span>
          {task.lastCompletedAt && <small>Última conclusão: {task.lastCompletedAt}</small>}
          {task.notes && <p>{task.notes}</p>}
        </div>
        <button className="remove-product" type="button" onClick={() => onDelete(task.id)}>Remover</button>
      </article>)}
      {!active.length && <p className="empty">Nenhuma manutenção agendada. Cadastre a primeira tarefa acima.</p>}
    </div>
    {completed.length > 0 && <details className="maintenance-completed">
      <summary>Histórico de tarefas únicas ({completed.length})</summary>
      {completed.map((task) => <article className="maintenance-task completed-task" key={task.id}>
        <button className="check checked" type="button" onClick={() => onToggle(task.id)} aria-label="Reabrir tarefa">✓</button>
        <div className="maintenance-task-body"><b>{task.title}</b><small>{task.room} · concluída {task.completedAt || ''}</small></div>
        <button className="remove-product" type="button" onClick={() => onDelete(task.id)}>Remover</button>
      </article>)}
    </details>}
  </section>;
}

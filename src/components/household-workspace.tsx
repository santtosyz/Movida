'use client';

import { useState } from 'react';

export type RoomDetail = {
  room: string;
  area?: string;
  length?: string;
  width?: string;
  ceilingHeight?: string;
  notes?: string;
  photoUrl?: string;
};

type HouseholdItem = {
  id: string;
  name: string;
  room: string;
  category?: string;
  condition?: string;
  location?: string;
  notes?: string;
  purchaseDate?: string;
  warrantyUntil?: string;
  manualUrl?: string;
  invoiceUrl?: string;
};

type Props = {
  rooms: string[];
  roomDetails: RoomDetail[];
  items: HouseholdItem[];
  onRoomChange: (room: string, patch: Partial<RoomDetail>) => void;
  onItemChange: (id: string, patch: Partial<HouseholdItem>) => void;
  onAddRoom: (name: string) => void;
};

const categories = ['Móveis', 'Eletrodomésticos', 'Utensílios', 'Limpeza', 'Têxteis', 'Ferramentas', 'Decoração', 'Segurança', 'Outros'];
const conditions = ['Não informado', 'Novo', 'Bom estado', 'Uso regular', 'Precisa de reparo', 'Substituir'];

export default function HouseholdWorkspace({ rooms, roomDetails, items, onRoomChange, onItemChange, onAddRoom }: Props) {
  const [newRoom, setNewRoom] = useState('');
  const [filterRoom, setFilterRoom] = useState('Todos');
  const visibleItems = items.filter((item) => filterRoom === 'Todos' || item.room === filterRoom);

  function addRoom() {
    const name = newRoom.trim();
    if (!name || rooms.some((room) => room.toLocaleLowerCase('pt-BR') === name.toLocaleLowerCase('pt-BR'))) return;
    onAddRoom(name);
    setNewRoom('');
  }

  return <section className="panel home-workspace"><div className="moriva-section-banner banner-house"><span className="section-banner-icon">⌂</span><div><small>MAPA E MEMÓRIA DA RESIDÊNCIA</small><h2>Conheça cada canto da sua casa.</h2><p>Registre ambientes, medidas, fotos e detalhes importantes do seu inventário.</p></div></div>
    <div className="section-title">
      <div><p className="eyebrow">CADASTRO DA RESIDÊNCIA</p><h2>Minha casa por dentro</h2></div>
      <span>{rooms.length} ambientes</span>
    </div>
    <p className="muted">Registre medidas, fotos de referência e observações. Cada ambiente fica ligado ao inventário, sem alterar o que você já cadastrou.</p>
    <div className="room-grid">
      {rooms.map((room) => {
        const detail = roomDetails.find((entry) => entry.room === room) || { room };
        const count = items.filter((item) => item.room === room).length;
        const photo = detail.photoUrl?.startsWith('https://') ? detail.photoUrl : '';
        return <article className="room-detail-card" key={room}>
          <div className="room-detail-head"><div><span>🏡</span><div><h3>{room}</h3><small>{count} itens vinculados</small></div></div></div>
          {photo && <img className="room-reference-photo" src={photo} alt={`Referência de ${room}`} loading="lazy"/>}
          <label>Área aproximada (m²)</label>
          <input value={detail.area || ''} onChange={(event) => onRoomChange(room, { area: event.target.value })} placeholder="Ex.: 12,5" inputMode="decimal"/>
          <div className="room-measures">
            <div><label>Comprimento (m)</label><input value={detail.length || ''} onChange={(event) => onRoomChange(room, { length: event.target.value })} placeholder="Ex.: 4,0" inputMode="decimal"/></div>
            <div><label>Largura (m)</label><input value={detail.width || ''} onChange={(event) => onRoomChange(room, { width: event.target.value })} placeholder="Ex.: 3,0" inputMode="decimal"/></div>
            <div><label>Pé-direito (m)</label><input value={detail.ceilingHeight || ''} onChange={(event) => onRoomChange(room, { ceilingHeight: event.target.value })} placeholder="Ex.: 2,7" inputMode="decimal"/></div>
          </div>
          <label>Foto de referência (URL HTTPS)</label>
          <input value={detail.photoUrl || ''} onChange={(event) => onRoomChange(room, { photoUrl: event.target.value })} placeholder="https://..."/>
          <label>Observações do ambiente</label>
          <textarea value={detail.notes || ''} onChange={(event) => onRoomChange(room, { notes: event.target.value })} placeholder="Medidas, tomadas, iluminação, necessidades..."/>
        </article>;
      })}
    </div>
    <div className="add-room-row">
      <input value={newRoom} onChange={(event) => setNewRoom(event.target.value)} placeholder="Adicionar outro ambiente..."/>
      <button className="secondary" type="button" onClick={addRoom} disabled={!newRoom.trim()}>Adicionar ambiente</button>
    </div>
    <div className="section-title inventory-detail-title">
      <div><p className="eyebrow">ORGANIZAÇÃO DO INVENTÁRIO</p><h2>Detalhes dos itens</h2></div>
      <span>{items.length} itens</span>
    </div>
    <p className="muted">Classifique cada item, registre o estado de conservação e indique onde ele fica dentro do ambiente.</p>
    <select className="inventory-room-select" value={filterRoom} onChange={(event) => setFilterRoom(event.target.value)}>
      <option value="Todos">Todos os ambientes</option>
      {rooms.map((room) => <option key={room} value={room}>{room}</option>)}
    </select>
    <div className="inventory-detail-list">
      {visibleItems.map((item) => <details className="inventory-detail" key={item.id}>
        <summary><span>{item.name}</span><small>{item.room} · {item.condition || 'Estado não informado'}</small></summary>
        <div className="inventory-detail-fields">
          <label>Categoria</label>
          <select value={item.category || ''} onChange={(event) => onItemChange(item.id, { category: event.target.value })}>
            <option value="">Selecionar categoria</option>
            {categories.map((category) => <option key={category} value={category}>{category}</option>)}
          </select>
          <label>Estado de conservação</label>
          <select value={item.condition || 'Não informado'} onChange={(event) => onItemChange(item.id, { condition: event.target.value })}>
            {conditions.map((condition) => <option key={condition} value={condition}>{condition}</option>)}
          </select>
          <label>Localização dentro do ambiente</label>
          <input value={item.location || ''} onChange={(event) => onItemChange(item.id, { location: event.target.value })} placeholder="Ex.: armário superior, gaveta da direita..."/>
          <label>Observações</label>
          <textarea value={item.notes || ''} onChange={(event) => onItemChange(item.id, { notes: event.target.value })} placeholder="Marca, modelo, medidas, cuidados..."/>
          <div className="two">
            <div><label>Data da compra</label><input type="date" value={item.purchaseDate || ''} onChange={(event) => onItemChange(item.id, { purchaseDate: event.target.value })}/></div>
            <div><label>Garantia até</label><input type="date" value={item.warrantyUntil || ''} onChange={(event) => onItemChange(item.id, { warrantyUntil: event.target.value })}/></div>
          </div>
          <label>Manual do fabricante (URL HTTPS)</label>
          <input value={item.manualUrl || ''} onChange={(event) => onItemChange(item.id, { manualUrl: event.target.value })} placeholder="https://..."/>
          <label>Nota fiscal ou comprovante (URL HTTPS)</label>
          <input value={item.invoiceUrl || ''} onChange={(event) => onItemChange(item.id, { invoiceUrl: event.target.value })} placeholder="https://..."/>
          <div className="item-reference-links">
            {item.manualUrl?.startsWith('https://') && <a href={item.manualUrl} target="_blank" rel="noreferrer">Abrir manual</a>}
            {item.invoiceUrl?.startsWith('https://') && <a href={item.invoiceUrl} target="_blank" rel="noreferrer">Abrir comprovante</a>}
          </div>
        </div>
      </details>)}
      {!visibleItems.length && <p className="empty">Nenhum item neste ambiente ainda.</p>}
    </div>
  </section>;
}

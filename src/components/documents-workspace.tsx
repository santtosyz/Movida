'use client';

import { useState } from 'react';

export type HomeDocument = {
  id:string;
  title:string;
  category:string;
  room:string;
  relatedItemId:string;
  url:string;
  notes:string;
  createdAt:string;
};

type Asset = {id:string;name:string;room:string};
type Props = {
  documents:HomeDocument[];
  rooms:string[];
  items:Asset[];
  onAdd:(document:Omit<HomeDocument,'id'|'createdAt'>)=>void;
  onDelete:(id:string)=>void;
};

export default function DocumentsWorkspace({documents,rooms,items,onAdd,onDelete}:Props){
  const [title,setTitle]=useState('');
  const [category,setCategory]=useState('Nota fiscal');
  const [room,setRoom]=useState('');
  const [relatedItemId,setRelatedItemId]=useState('');
  const [url,setUrl]=useState('');
  const [notes,setNotes]=useState('');
  const [error,setError]=useState('');

  function submit(event:React.FormEvent){
    event.preventDefault();
    if(!title.trim())return;
    let safeUrl='';
    try{const parsed=new URL(url.trim());if(parsed.protocol!=='https:')throw new Error('Use um endereço HTTPS para manter o link seguro.');safeUrl=parsed.toString()}catch(e){setError(e instanceof Error?e.message:'Informe um link válido.');return}
    onAdd({title:title.trim(),category,room,relatedItemId,url:safeUrl,notes:notes.trim()});
    setTitle('');setUrl('');setNotes('');setRelatedItemId('');setError('');
  }

  return <section className="panel documents-workspace">
    <div className="section-title"><div><p className="eyebrow">ARQUIVO DA RESIDÊNCIA</p><h2>Documentos da casa</h2></div><span>{documents.length} registros</span></div>
    <p className="muted">Organize notas fiscais, garantias, manuais, contratos e plantas por ambiente ou equipamento. Nesta versão, os arquivos ficam em um endereço HTTPS que você já controla.</p>
    <form className="documents-form" onSubmit={submit}>
      <label>Nome do documento</label><input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Ex.: Nota fiscal da geladeira" required/>
      <div className="two">
        <div><label>Tipo</label><select value={category} onChange={e=>setCategory(e.target.value)}>{['Nota fiscal','Garantia','Manual','Contrato','Planta','Laudo','Comprovante','Outro'].map(x=><option key={x}>{x}</option>)}</select></div>
        <div><label>Ambiente</label><select value={room} onChange={e=>setRoom(e.target.value)}><option value="">Casa toda</option>{rooms.map(x=><option key={x}>{x}</option>)}</select></div>
      </div>
      <label>Vincular a um item (opcional)</label><select value={relatedItemId} onChange={e=>setRelatedItemId(e.target.value)}><option value="">Nenhum item</option>{items.map(x=><option key={x.id} value={x.id}>{x.name} · {x.room}</option>)}</select>
      <label>Link HTTPS do arquivo</label><input type="url" value={url} onChange={e=>setUrl(e.target.value)} placeholder="https://drive.google.com/... ou outro link seguro" required/>
      <label>Observações</label><textarea value={notes} onChange={e=>setNotes(e.target.value)} placeholder="Vencimento, número do documento, fornecedor..."/>
      {error&&<p className="notice">{error}</p>}
      <button className="primary" type="submit" disabled={!title.trim()||!url.trim()}>Salvar referência</button>
    </form>
    <div className="documents-list">
      {documents.map(document=>{
        const asset=items.find(item=>item.id===document.relatedItemId);
        return <article className="document-card" key={document.id}>
          <div><b>{document.title}</b><small>{document.category} · {document.room||'Casa toda'}{asset?' · '+asset.name:''}</small>{document.notes&&<p>{document.notes}</p>}</div>
          <div className="document-actions"><a href={document.url} target="_blank" rel="noreferrer">Abrir documento ↗</a><button type="button" className="remove-product" onClick={()=>onDelete(document.id)}>Remover referência</button></div>
        </article>;
      })}
      {!documents.length&&<p className="empty">Nenhum documento cadastrado.</p>}
    </div>
  </section>;
}

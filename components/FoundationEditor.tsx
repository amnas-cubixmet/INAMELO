'use client';

import { useState } from 'react';
import Link from 'next/link';
import { areas } from '../lib/activities.mjs';
import { defaultModule, lessonEditorSchema, type ModuleContent } from '../lib/foundation/editor';

const editable = areas.filter(area => defaultModule(area.id));
const fields = ['objective','steps','correction','assessment'] as const;
const labels = ['Learning objective','Teaching sequence','Correction guidance','Independent assessment'];
type Draft = { content: ModuleContent; revision: number; published: number | null; note: string };

export function FoundationEditor() {
  const [token,setToken] = useState('');
  const [module,setModule] = useState(editable[0].id);
  const [draft,setDraft] = useState<Draft>();
  const [content,setContent] = useState<ModuleContent>();
  const [message,setMessage] = useState('');
  const [note,setNote] = useState('');
  const [busy,setBusy] = useState(false);
  const [preview,setPreview] = useState(false);
  const changed = JSON.stringify(content) !== JSON.stringify(draft?.content);

  async function submit(task: 'load' | 'save' | 'publish') {
    setBusy(true); setMessage('');
    try {
      const api = await fetch(`/api/admin/foundation/${module}`, {
        method: task === 'load' ? 'GET' : 'PUT',
        headers: { Authorization: `Bearer ${token.trim()}`, 'Content-Type': 'application/json' },
        body: task === 'load' ? undefined : JSON.stringify({ action:task, revision:draft?.revision, content, review:note }),
      });
      const data = await api.json();
      if (!api.ok) throw new Error(data.error);
      if (task === 'load') {
        setDraft(data); setContent(data.content); setNote(data.note); setPreview(false);
        setMessage('Draft loaded.');
      } else if (content && draft) {
        setDraft({ content, revision:data.revision, published:data.published, note:task === 'publish' ? note : draft.note });
        setMessage(task === 'save' ? 'Draft saved.' : 'Reviewed revision published.');
      }
    } catch (error) { setMessage(error instanceof Error ? error.message : 'The request failed.'); }
    finally { setBusy(false); }
  }

  return <section className="panel studio">
    <div className="actions"><Link href="/admin/audio">Audio and missing recordings</Link><Link href="/admin/stories">Story editor</Link></div>
    <form className="actions" onSubmit={event => { event.preventDefault(); void submit('load'); }}>
      <label className="field">Staff token <input type="password" autoComplete="off" disabled={busy} value={token} onChange={event => {
        setToken(event.target.value); setDraft(undefined); setContent(undefined);
      }}/></label>
      <label className="field">Module <select value={module} disabled={busy} onChange={event => {
        setModule(event.target.value); setDraft(undefined); setContent(undefined);
      }}>{editable.map(item => <option value={item.id} key={item.id}>{item.name}</option>)}</select></label>
      <button type="submit" disabled={!token.trim() || busy}>Load lesson draft</button>
    </form>
    <p role="status">{busy ? 'Working…' : message}</p>
    {content && draft && <fieldset disabled={busy}>
      <legend>Revision {draft.revision} · {draft.published ? `Published revision ${draft.published}` : 'Unpublished'}</legend>
      {fields.map((field,i) => <label key={field}>{labels[i]}<textarea value={content[field]} maxLength={350}
        onChange={event => setContent({ ...content, [field]:event.target.value })}/></label>)}
      {content.question ? <fieldset><legend>Supplemental question</legend>
        {(['prompt','answer','hint'] as const).map(field => <label key={field}>{field}<input value={content.question![field]} maxLength={200}
          onChange={event => setContent({ ...content, question:{ ...content.question!, [field]:event.target.value } })}/></label>)}
        <label>Choices, one per line<textarea value={content.question.options.join('\n')} maxLength={407}
          onChange={event => setContent({ ...content, question:{ ...content.question!, options:event.target.value.split('\n') } })}/></label>
        <button type="button" onClick={() => setContent({ ...content, question:undefined })}>Remove question</button>
      </fieldset> : <button type="button" onClick={() => setContent({ ...content, question: { prompt:'',options:['',''],answer:'',hint:'' } })}>Add question</button>}
      <div className="actions">
        <button type="button" onClick={() => setPreview(!preview)}>{preview ? 'Close preview' : 'Preview draft'}</button>
        <button type="button" className="primary" disabled={!changed || !lessonEditorSchema.safeParse(content).success} onClick={() => void submit('save')}>Save draft</button>
      </div>
      {preview && <section className="tile">
        {fields.map((field,i) => <p key={field}><strong>{labels[i]}.</strong> {content[field]}</p>)}
        {content.question && <p>{content.question.prompt} · {content.question.options.join(' / ')}</p>}
      </section>}
      <label>Academic review note <textarea value={note} maxLength={500} onChange={event => setNote(event.target.value)}/></label>
      <button type="button" disabled={changed || draft.revision === 0 || note.trim().length < 8} onClick={() => void submit('publish')}>Publish reviewed draft</button>
    </fieldset>}
  </section>;
}

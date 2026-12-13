'use client';

import { useState } from 'react';
import Link from 'next/link';
import type { curriculumCoverage } from '../lib/curriculum/coverage.mjs';
import { areas } from '../lib/activities.mjs';
import { defaultModule, lessonEditorSchema, programmeModules, type ModuleContent } from '../lib/foundation/editor';

const editable = areas.filter(area => defaultModule(area.id));
const fields = ['objective','steps','correction','assessment'] as const;
const labels = ['Learning objective','Teaching sequence','Correction guidance','Independent assessment'];
type Draft = { content: ModuleContent; revision: number; published: number | null; note: string; history?: { revision: number; content: ModuleContent }[] };

export function FoundationEditor() {
  const [token,setToken] = useState('');
  const [module,setModule] = useState(editable[0].id);
  const [draft,setDraft] = useState<Draft>();
  const [content,setContent] = useState<ModuleContent>();
  const [message,setMessage] = useState('');
  const [note,setNote] = useState('');
  const [busy,setBusy] = useState(false);
  const [preview,setPreview] = useState(false);
  const [coverage, setCoverage] = useState<{ rows: ReturnType<typeof curriculumCoverage>; academicState: string }>();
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
        setDraft({
          content, revision: data.revision, published: data.published, note: task === 'publish' ? note : draft.note,
          history: task === 'save' && draft.history ? [{ revision: data.revision, content }, ...draft.history].slice(0, 25) : draft.history,
        });
        setMessage(task === 'save' ? 'Draft saved.' : 'Reviewed revision published.');
      }
    } catch (error) { setMessage(error instanceof Error ? error.message : 'The request failed.'); }
    finally { setBusy(false); }
  }

  async function loadCoverage() {
    setBusy(true); setMessage('');
    try {
      const response = await fetch('/api/admin/foundation/coverage', {
        headers: { Authorization: `Bearer ${token.trim()}` },
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);
      setCoverage(data);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Coverage could not load.');
    } finally { setBusy(false); }
  }

  return <section className="panel studio">
    <div className="actions"><Link href="/admin/audio">Audio and missing recordings</Link><Link href="/admin/stories">Story editor</Link></div>
    <form className="actions" onSubmit={event => { event.preventDefault(); void submit('load'); }}>
      <label className="field">Staff token <input type="password" autoComplete="off" disabled={busy} value={token} onChange={event => {
        setToken(event.target.value); setDraft(undefined); setContent(undefined); setCoverage(undefined);
      }}/></label>
      <label className="field">Module <select aria-label="Module" value={module} disabled={busy} onChange={event => {
        setModule(event.target.value); setDraft(undefined); setContent(undefined);
      }}><optgroup label="Learning areas">{editable.map(item => <option value={item.id} key={item.id}>{item.name}</option>)}</optgroup>
        <optgroup label="Programme days">{programmeModules.map(item => <option value={item.id} key={item.id}>{item.name}</option>)}</optgroup>
      </select></label>
      <button type="submit" disabled={!token.trim() || busy}>Load lesson draft</button>
      <button type="button" disabled={!token.trim() || busy} onClick={() => void loadCoverage()}>Load curriculum coverage</button>
    </form>
    <p role="status">{busy ? 'Working…' : message}</p>
    {coverage && <section>
      <h2>Curriculum coverage</h2>
      <p>Checked-in curriculum content is in academic review. {coverage.academicState}</p>
      <p>Image counts track mapped entries or scenes. Audio counts track distinct clips. Open the audio inventory to check file integrity.</p>
      <div className="programme-table"><table>
        <thead><tr>{['Library','Target','Actual','Missing','Images','Audio present / required','Approved audio','Available activities'].map(label =>
          <th scope="col" key={label}>{label}</th>)}</tr></thead>
        <tbody>{coverage.rows.map(row => <tr key={row.label}>
          <th scope="row">{row.label}</th><td>{row.target}</td><td>{row.actual}</td><td>{row.missing}</td><td>{row.images ?? '—'}</td>
          <td>{row.audio ? `${row.audio.available} / ${row.audio.total}` : '—'}</td><td>{row.audio?.approved ?? '—'}</td><td>{row.activities}</td>
        </tr>)}</tbody>
      </table></div>
    </section>}
    {content && draft && <fieldset disabled={busy}>
      <legend>Revision {draft.revision} · {draft.published ? `Published revision ${draft.published}` : 'Unpublished'}</legend>
      {fields.map((field,i) => <label key={field}>{labels[i]}<textarea value={content[field]} maxLength={350}
        onChange={event => setContent({ ...content, [field]:event.target.value })}/></label>)}
      {content.activities && <fieldset className="programme-options"><legend>Suggested activities</legend>
        {areas.map(item => <label key={item.id}><input type="checkbox" checked={content.activities?.includes(item.id)} onChange={event => {
          const activities = content.activities ?? [];
          setContent({ ...content, activities: event.target.checked ? [...activities, item.id] : activities.filter(id => id !== item.id) });
        }}/> {item.name}</label>)}
      </fieldset>}
      {!content.activities && (content.question ? <fieldset><legend>Supplemental question</legend>
        {(['prompt','answer','hint'] as const).map(field => <label key={field}>{field}<input value={content.question![field]} maxLength={200}
          onChange={event => setContent({ ...content, question:{ ...content.question!, [field]:event.target.value } })}/></label>)}
        <label>Choices, one per line<textarea value={content.question.options.join('\n')} maxLength={407}
          onChange={event => setContent({ ...content, question:{ ...content.question!, options:event.target.value.split('\n') } })}/></label>
        <button type="button" onClick={() => setContent({ ...content, question:undefined })}>Remove question</button>
      </fieldset> : <button type="button" onClick={() => setContent({ ...content, question: { prompt:'',options:['',''],answer:'',hint:'' } })}>Add question</button>)}
      <div className="actions">
        <button type="button" onClick={() => setPreview(!preview)}>{preview ? 'Close preview' : 'Preview draft'}</button>
        <button type="button" className="primary" disabled={!changed || !lessonEditorSchema.safeParse(content).success} onClick={() => void submit('save')}>Save draft</button>
      </div>
      {preview && <section className="tile">
        {fields.map((field,i) => <p key={field}><strong>{labels[i]}.</strong> {content[field]}</p>)}
        {content.activities && <p>Activities · {areas.filter(item => content.activities?.includes(item.id)).map(item => item.name).join(', ')}</p>}
        {content.question && <p>{content.question.prompt} · {content.question.options.join(' / ')}</p>}
      </section>}
      {!!draft.history?.length && <details>
        <summary>Recent versions</summary>
        <p>Load a copy into the editor. Saving makes a new draft that needs review before publication.</p>
        <div className="actions">{draft.history.map(version =>
          <button type="button" key={version.revision} disabled={version.revision === draft.revision}
            onClick={() => { setContent(version.content); setNote(''); setPreview(true); }}>
            Load version {version.revision}
          </button>
        )}</div>
      </details>}
      <label>Academic review note <textarea value={note} maxLength={500} onChange={event => setNote(event.target.value)}/></label>
      <button type="button" disabled={changed || draft.revision === 0 || note.trim().length < 8} onClick={() => void submit('publish')}>Publish reviewed draft</button>
    </fieldset>}
  </section>;
}

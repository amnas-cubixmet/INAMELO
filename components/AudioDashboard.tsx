'use client';

import { useEffect, useRef, useState } from 'react';

type Row = { id: string; kind: string; text: string; locale: string; status: 'draft' | 'approved' | 'missing' | 'broken';
  available: boolean; digest?: string; provenance?: string };

export function AudioDashboard() {
  const [token, setToken] = useState('');
  const [rows, setRows] = useState<Row[]>([]);
  const [storage, setStorage] = useState(false);
  const [filter, setFilter] = useState('');
  const [id, setId] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const current = rows.find(row => row.id === id);

  function headers() { return { Authorization: `Bearer ${token.trim()}` }; }
  async function refresh() {
    const response = await fetch('/api/admin/audio', { headers: headers(), cache: 'no-store' });
    const body = await response.json();
    if (!response.ok) throw new Error(body.error);
    setRows(body.clips);
    setStorage(body.storage);
  }
  async function perform(action: () => Promise<void>) {
    setBusy(true);
    setMessage('');
    try { await action(); }
    catch (error) { setMessage(error instanceof Error ? error.message : 'The request failed.'); }
    finally { setBusy(false); }
  }

  const counts = {
    Required: rows.length, Available: rows.filter(row => row.available).length,
    Missing: rows.filter(row => row.status === 'missing').length, Broken: rows.filter(row => row.status === 'broken').length,
    Draft: rows.filter(row => row.status === 'draft').length, Approved: rows.filter(row => row.status === 'approved').length,
  };

  return <div className="audio-dashboard">
    <section className="panel">
      <form className="actions" onSubmit={event => { event.preventDefault(); void perform(refresh); }}>
        <label className="field">Academic staff access token <input type="password" autoComplete="off" disabled={busy} value={token}
          onChange={event => { setToken(event.target.value); setRows([]); setId(''); setStorage(false); }}/></label>
        <button type="submit" disabled={!token.trim() || busy}>Load audio coverage</button>
      </form>
      <p role="status">{busy ? 'Checking recordings…' : message}</p>
      {rows.length > 0 && <>
        <div className="audio-stats">
          {Object.entries(counts).map(([name, count]) => <div key={name} className="tile"><strong>{count}</strong> {name}</div>)}
        </div>
        {!storage && <p>Configure PostgreSQL to upload and review replacements.</p>}
        <label className="field">Filter text, type or status <input type="search" value={filter} onChange={event => setFilter(event.target.value)}/></label>
        <div className="audio-rows">
          {rows.filter(row => [row.text, row.kind, row.status].some(value => value.toLowerCase().includes(filter.toLowerCase())))
            .map(row => <button key={row.id} type="button" aria-pressed={row.id === id}
              onClick={() => setId(row.id)}><span>{row.text}</span><small>{row.kind} · {row.status}</small></button>)}
        </div>
      </>}
    </section>
    {current && <AudioEditor key={current.id + (current.digest ?? '')} row={current} storage={storage}
      authorize={headers} report={setMessage} onChange={refresh}/>}
  </div>;
}

function AudioEditor({ row, storage, authorize, onChange, report }: {
  row: Row; storage: boolean;
  authorize: () => Record<string, string>;
  onChange: () => Promise<void>;
  report: (value: string) => void;
}) {
  const [file, setFile] = useState<File>();
  const [provenance, setProvenance] = useState('');
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [source, setSource] = useState('');
  const url = `/api/admin/audio/${row.id}`;
  const requestId = useRef(0);
  useEffect(() => () => { if (source) URL.revokeObjectURL(source); }, [source]);
  useEffect(() => () => { requestId.current++; }, []);

  async function send(action: 'preview' | 'upload' | 'approve' | 'unapprove') {
    setBusy(true);
    setError('');
    const operation = ++requestId.current;
    try {
      const api = await fetch(url, action === 'preview' ? { headers: authorize() } :
        action === 'upload' ? { method: 'PUT', headers: { ...authorize(), 'Content-Type': 'audio/mpeg',
          'X-Audio-Provenance': encodeURIComponent(provenance) }, body: file } :
        { method: 'PATCH', headers: { ...authorize(), 'Content-Type': 'application/json' },
          body: JSON.stringify({ digest: row.digest, note, approved: action === 'approve' }) });
      if (!api.ok) throw new Error((await api.json()).error);
      if (operation !== requestId.current) return;
      if (action === 'preview') {
        const audio = URL.createObjectURL(await api.blob());
        if (operation === requestId.current) setSource(audio);
        else URL.revokeObjectURL(audio);
      } else {
        await onChange();
        report(action === 'upload' ? 'Replacement saved as a draft.' : action === 'approve' ? 'Recording approved.' : 'Recording returned to draft.');
      }
    } catch (cause) {
      if (operation === requestId.current) setError(cause instanceof Error ? cause.message : 'The audio request failed.');
    } finally { if (operation === requestId.current) setBusy(false); }
  }

  return <section className="panel">
    <h2>{row.text}</h2>
    <p>{row.kind} · {row.locale} · {row.status}</p>
    {row.provenance && <p>{row.provenance}</p>}
    <div className="actions">
      <button type="button" disabled={!row.available || busy} onClick={() => void send('preview')}>Load audio preview</button>
      {source && <audio key={source} src={source} controls preload="metadata" onError={() => setError('The recording could not play in this browser.')}/>}
    </div>
    {storage && <>
      <form onSubmit={event => { event.preventDefault(); void send('upload'); }}>
        <label className="field">MP3 recording <input type="file" accept="audio/mpeg,.mp3"
          onChange={event => setFile(event.target.files?.[0])}/></label>
        <label className="field">Creator, source and redistribution rights
          <input maxLength={500} value={provenance} onChange={event => setProvenance(event.target.value)}/></label>
        <button type="submit" disabled={busy || !file || file.size > 3_000_000 || provenance.trim().length < 5}>
          {row.available ? 'Replace with draft recording' : 'Upload draft recording'}
        </button>
      </form>
      {row.digest && <form onSubmit={event => { event.preventDefault(); void send(row.status === 'approved' ? 'unapprove' : 'approve'); }}>
        <label className="field">Pronunciation review note <textarea maxLength={500} value={note} onChange={event => setNote(event.target.value)}/></label>
        <button type="submit" disabled={!source || note.trim().length < 8 || busy}>
          {row.status === 'approved' ? 'Return to draft' : 'Approve current recording'}
        </button>
      </form>}
    </>}
    {error && <p role="alert">{error}</p>}
  </section>;
}

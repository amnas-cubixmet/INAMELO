'use client';

import { useRef, useState } from 'react';
import { SessionPlayer, type Evidence, type Setup } from './SessionPlayer';
import { programmeDays } from '../lib/curriculum/programme.mjs';

type Learner = { id: string; name: string; role: 'tutor' | 'guardian' };
type Position = { day: number; block: number; task: number };
type Summary = { id: string; status: string; observed_on: string };
type Workspace = { name: string; day: number | null; block: number | null; task: number | null } &
  ({ role: 'tutor'; evidence: Evidence[]; teaching_route: number | null; taught: string | null; goals: string | null } | { role: 'guardian'; evidence: Summary[] });

const emptySetup: Setup = { route: 1, taught: '', goals: '', tutor: '', history: [] };
const titles = new Map(programmeDays.flatMap(day => day.items.map(item => [item.id, `Day ${day.day} · ${item.skill}`])));
const labels: Record<string, string> = {
  independent: 'Observed independently', assisted: 'Observed with support',
  'not-yet-demonstrated': 'Continue practising', unassessed: 'Not assessed',
};

export function ProgrammeWorkspace() {
  const [input, setInput] = useState('');
  const [key, setKey] = useState('');
  const [learners, setLearners] = useState<Learner[]>([]);
  const [student, select] = useState('');
  const [record, setRecord] = useState<Workspace>();
  const [position, setPosition] = useState<Position>({ day: 1, block: 0, task: -1 });
  const [setup, setSetup] = useState<Setup>(emptySetup);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const attempt = useRef<{ id: string; payload: string }>(null);

  async function request<T>(code: string, path = '', data?: unknown): Promise<T> {
    const res = await fetch('/api/programme' + path, {
      method: data ? 'POST' : 'GET',
      headers: { Authorization: 'Bearer ' + code, ...(data ? { 'Content-Type': 'application/json' } : {}) },
      body: data ? JSON.stringify(data) : undefined,
      cache: 'no-store',
    });
    const result = await res.json();
    if (!res.ok) throw Error(result.error);
    return result;
  }

  async function open(code: string, id?: string) {
    setBusy(true);
    setMessage('');
    try {
      if (!id) {
        const { learners } = await request<{ learners: Learner[] }>(code);
        setLearners(learners);
        setKey(code);
        setInput('');
      } else {
        const { record } = await request<{ record: Workspace }>(code, '?student=' + encodeURIComponent(id));
        select(id);
        setRecord(record);
        setPosition({ day: record.day ?? 1, block: record.block ?? 0, task: record.task ?? -1 });
        setSetup(record.role === 'tutor' ? {
          ...emptySetup, history: record.evidence, route: record.teaching_route ?? 1,
          taught: record.taught ?? '', goals: record.goals ?? '',
        } : emptySetup);
        attempt.current = null;
      }
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'The workspace did not open.');
    } finally { setBusy(false); }
  }

  async function move(next: Position, savePlan = false) {
    setBusy(true);
    setPosition(next);
    setMessage('');
    try { await request(key, '', { kind: 'position', student, position: next,
      plan: savePlan ? { route: setup.route, taught: setup.taught, goals: setup.goals } : undefined }); if (savePlan) setMessage('Teaching plan saved.'); }
    catch { setMessage('The plan or resume point could not be saved. Try again.'); }
    finally { setBusy(false); }
  }

  async function commit(evidence: Evidence) {
    const { time: _time, attempt: _number, ...details } = evidence;
    const payload = JSON.stringify(details);
    if (attempt.current?.payload !== payload) attempt.current = { id: crypto.randomUUID(), payload };
    await request(key, '', { kind: 'observation', student, position, evidence: details, attempt: attempt.current.id });
    setSetup(previous => ({ ...previous, history: [...previous.history, evidence] }));
    attempt.current = null;
  }

  function close() {
    setKey('');
    select('');
    setRecord(undefined);
    setLearners([]);
    setSetup(emptySetup);
    setMessage('');
    attempt.current = null;
  }

  const day = programmeDays[position.day - 1];
  return <section className="panel">
    {!key ? <form onSubmit={event => { event.preventDefault(); void open(input.trim()); }}>
      <label className="field">Programme access code
        <input required type="password" autoComplete="off" value={input} onChange={event => setInput(event.target.value)}/>
      </label>
      <button type="submit" disabled={busy}>Open workspace</button>
    </form> : <>
      <div className="actions">
        <label className="field">Authorized learner
          <select value={student} disabled={busy} onChange={event => {
            setRecord(undefined);
            select('');
            if (event.target.value) void open(key, event.target.value);
          }}>
            <option value="">Choose learner</option>
            {learners.map(learner => <option key={learner.id} value={learner.id}>{learner.name}</option>)}
          </select>
        </label>
        <button type="button" disabled={busy} onClick={close}>Close workspace</button>
      </div>
      {record && <h2>{record.name}</h2>}
      {record?.role === 'tutor' && <fieldset disabled={busy}>
        <p>Record observed responses and support. Use short learning notes without contact or health details.</p>
        <label className="field">Day <select value={day.day} onChange={event => void move({ day: Number(event.target.value), block: 0, task: -1 })}>
          {programmeDays.map(item => <option key={item.id} value={item.day}>{item.day} · {item.title}</option>)}
        </select></label>
        <SessionPlayer key={student + ':' + day.day} day={day} block={position.block} item={position.task}
          minutes={day.blocks.map(block => block.minutes)} setup={setup} save={patch => setSetup(previous => ({ ...previous, ...patch }))}
          go={(block, task = day.items.findIndex(item => item.block === block + 1)) => void move({ day: day.day, block, task })}
          commit={commit}/>
        <button type="button" onClick={() => void move(position, true)}>Save teaching plan</button>
      </fieldset>}
      {record?.role === 'guardian' && <>
        <h3>Latest learning observations</h3>
        {record.evidence.length ? <ul>{record.evidence.map(item =>
          <li key={item.id}>{titles.get(item.id)} · {labels[item.status]} · {item.observed_on}</li>
        )}</ul> : <p>Your tutor has yet to add a learning observation.</p>}
        <p>Ask your tutor which short activity to practise together next.</p>
      </>}
    </>}
    {message && <p role="alert">{message}</p>}
  </section>;
}

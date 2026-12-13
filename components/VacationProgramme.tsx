'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import type { ModuleContent } from '../lib/foundation/editor';
import { areas } from '../lib/activities.mjs';
import { observationLevels, programmeDays, programmeSkills, sessionBlocks } from '../lib/curriculum/programme.mjs';

type Plan = {
  activities: Record<number, string[]>;
  states: Record<number, 'Complete' | 'Repeat' | 'Skipped'>;
  baseline: Record<string, string>;
  review: Record<string, string>;
  minutes: number[];
  nextGoal: string;
};

const defaultPlan: Plan = {
  activities: {}, states: {}, baseline: {}, review: {}, minutes: sessionBlocks.map(([, minutes]) => Number(minutes)), nextGoal: '',
};
const storageKey = 'inamelo-vacation-programme-v1';
const initial = JSON.stringify(defaultPlan);
let currentPlan: string | undefined;

function subscribe(callback: () => void) {
  window.addEventListener(storageKey, callback);
  window.addEventListener('storage', callback);
  return () => {
    window.removeEventListener(storageKey, callback);
    window.removeEventListener('storage', callback);
  };
}
function read() {
  try { return currentPlan ?? localStorage.getItem(storageKey) ?? initial; }
  catch { return currentPlan ?? initial; }
}
function readServer() { return initial; }
function parse(raw: string): Plan {
  try {
    const plan = JSON.parse(raw) as Plan;
    if (!plan || !plan.activities || !plan.states || !plan.baseline || !plan.review ||
      !Array.isArray(plan.minutes) || plan.minutes.length !== sessionBlocks.length || typeof plan.nextGoal !== 'string') return defaultPlan;
    return plan;
  } catch { return defaultPlan; }
}
function update(patch: Partial<Plan>) {
  const next = JSON.stringify({ ...parse(read()), ...patch });
  try { localStorage.setItem(storageKey, next); currentPlan = undefined; }
  catch { currentPlan = next; }
  window.dispatchEvent(new Event(storageKey));
}

export function VacationProgramme() {
  const plan = parse(useSyncExternalStore(subscribe, read, readServer));
  const [index, setIndex] = useState(0);
  const [report, setReport] = useState(false);
  const item = programmeDays[index];
  const [templates, setTemplates] = useState<Record<number, ModuleContent>>({});
  const template = templates[item.day];
  const suggestions = template?.activities ?? item.areas;
  const selected = plan.activities[item.day] ?? suggestions;

  useEffect(() => {
    const controller = new AbortController();
    void fetch(`/api/foundation/programme-day-${item.day}`, { signal: controller.signal })
      .then(response => response.ok ? response.json() : undefined)
      .then((content?: ModuleContent) => {
        if (content && !controller.signal.aborted) setTemplates(previous => ({ ...previous, [item.day]:content }));
      }).catch(() => {});
    return () => controller.abort();
  }, [item.day]);
  const total = plan.minutes.reduce((sum, minutes) => sum + minutes, 0);
  const complete = Object.values(plan.states).filter(state => state === 'Complete').length;

  return <>
    <section className="panel programme-plan print-hide">
      <p>{complete} of {programmeDays.length} days marked complete</p>
      <nav className="letters" aria-label="Programme days">
        {programmeDays.map((entry, dayIndex) => <button type="button" key={entry.day} aria-label={`Day ${entry.day}`}
          aria-pressed={index === dayIndex} onClick={() => { setIndex(dayIndex); setReport(false); }}>{entry.day}</button>)}
      </nav>
      <h2>Day {item.day} · {item.title}</h2>
      <p>{template?.objective ?? item.objective}</p>
      <h3>Independent check</h3>
      <p>{template?.assessment ?? item.check}</p>
      {template && <details><summary>Tutor teaching notes</summary><p>{template.steps}</p><p>{template.correction}</p></details>}
      <label className="field">Day status
        <select value={plan.states[item.day] ?? ''} onChange={event => {
          const states = { ...plan.states };
          if (!event.target.value) delete states[item.day];
          else states[item.day] = event.target.value as Plan['states'][number];
          update({ states });
        }}>
          <option value="">Planned</option><option>Complete</option><option>Repeat</option><option>Skipped</option>
        </select>
      </label>
      <h3>Assigned activities</h3>
      <ul>{areas.filter(area => selected.includes(area.id)).map(area => <li key={area.id}><Link href={`/learn/${area.id}`}>{area.name}</Link></li>)}</ul>
      {selected.length === 0 && <p>No activities selected for this day.</p>}
      <details>
        <summary>Adapt this day</summary>
        <fieldset className="programme-options">
          <legend>Activities for this learner</legend>
          {areas.map(area => <label key={area.id}>
            <input type="checkbox" checked={selected.includes(area.id)} onChange={event => update({
              activities: { ...plan.activities, [item.day]: event.target.checked ? [...selected, area.id] : selected.filter(id => id !== area.id) },
            })}/> {area.name}
          </label>)}
        </fieldset>
        <button type="button" onClick={() => update({ activities: { ...plan.activities, [item.day]: suggestions } })}>Restore suggested activities</button>
      </details>
      <div className="actions">
        <button type="button" disabled={index === 0} onClick={() => setIndex(index - 1)}>Previous day</button>
        <button type="button" disabled={index === programmeDays.length - 1} onClick={() => setIndex(index + 1)}>Next day</button>
      </div>
    </section>
    <section className="panel programme-plan print-hide">
      <h2>One-hour session</h2>
      <p>Keep breaks away from the screen. You can use paper, letter cards and familiar objects for any activity.</p>
      <div className="programme-options">{sessionBlocks.map(([label], i) => <label className="field" key={label}>
        {label} (minutes)
        <input type="number" min={0} max={60} value={plan.minutes[i]} onChange={event => {
          const minutes = [...plan.minutes];
          minutes[i] = Math.max(0, Math.min(60, Math.round(Number(event.target.value) || 0)));
          update({ minutes });
        }}/>
      </label>)}</div>
      <p role="status">{total} of 60 minutes{total !== 60 ? ' · Adjust the blocks to total one hour.' : ' scheduled.'}</p>
    </section>
    <section className="panel programme-plan print-hide">
      <h2>Learning observations</h2>
      <p>Record the fictional learner’s Day 1 and Day 10 observations here. These entries stay in this browser.</p>
      {(['baseline','review'] as const).map(stage => <details key={stage} open={item.day === (stage === 'baseline' ? 1 : 10)}>
        <summary>{stage === 'baseline' ? 'Day 1 baseline' : 'Day 10 review'}</summary>
        <div className="programme-options">{programmeSkills.map(skill => <label className="field" key={skill}>
          {skill}
          <select aria-label={`${stage === 'baseline' ? 'Baseline' : 'Review'} ${skill}`} value={plan[stage][skill] ?? observationLevels[0]}
            onChange={event => update({ [stage]: { ...plan[stage], [skill]: event.target.value } })}>
            {observationLevels.map(level => <option key={level}>{level}</option>)}
          </select>
        </label>)}</div>
      </details>)}
      <label className="field">Suggested next learning goal
        <textarea maxLength={350} value={plan.nextGoal} onChange={event => update({ nextGoal: event.target.value })}/>
      </label>
      <button type="button" className="primary" onClick={() => setReport(!report)}>{report ? 'Hide progress report' : 'Show progress report'}</button>
    </section>
    {report && <section className="panel programme-plan">
      <h2>Junior Foundation progress report</h2>
      <p>{complete} programme days completed.</p>
      <div className="programme-table"><table>
        <caption>Tutor observations</caption>
        <thead><tr><th scope="col">Skill</th><th scope="col">Day 1</th><th scope="col">Day 10</th></tr></thead>
        <tbody>{programmeSkills.map(skill => <tr key={skill}><th scope="row">{skill}</th>
          <td>{plan.baseline[skill] ?? observationLevels[0]}</td><td>{plan.review[skill] ?? observationLevels[0]}</td>
        </tr>)}</tbody>
      </table></div>
      {plan.nextGoal && <><h3>Suggested next learning goal</h3><p>{plan.nextGoal}</p></>}
      <button type="button" className="print-hide" onClick={() => window.print()}>Print progress report</button>
    </section>}
  </>;
}

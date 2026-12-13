'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import type { ModuleContent } from '../lib/foundation/editor';
import { areas } from '../lib/activities.mjs';
import { vacationAlphabet } from '../lib/curriculum/alphabet.mjs';
import { observationLevels, programmeDays, programmeSkills, sessionBlocks } from '../lib/curriculum/programme.mjs';

import { SessionPlayer, type Setup } from './SessionPlayer';

type Plan = {
  block?:number;
  item?:number;
  setup?:Setup;
  timings?:Record<number,number[]>;
  activities: Record<number, string[]>;
  states: Record<number, 'Complete' | 'Repeat' | 'Skipped'>;
  baseline: Record<string, string>;
  review: Record<string, string>;
  minutes: number[];
  nextGoal: string;
  activeDay?: number;
};

const defaultPlan: Plan = {
  activities: {}, states: {}, baseline: {}, review: {}, minutes: sessionBlocks.map(([, minutes]) => Number(minutes)), nextGoal: '',
};
const storageKey = 'inamelo-vacation-programme-v2';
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
function readServer() { return initial; }
function read() {
  try { return currentPlan ?? localStorage.getItem(storageKey) ?? initial; }
  catch { return currentPlan ?? initial; }
}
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
  const [report, setReport] = useState(false);
  const index = programmeDays.findIndex(day => day.day === plan.activeDay);
  const item = programmeDays[Math.max(0, index)];
  const [templates, setTemplates] = useState<Record<number, ModuleContent>>({});
  const template = templates[item.day];
  const suggestions = template?.activities ?? item.areas;
  const selected = plan.activities[item.day] ?? suggestions;
  const letterLessons = vacationAlphabet.filter(entry => item.letters.includes(entry.letter));

  useEffect(() => {
    const controller = new AbortController();
    void fetch(`/api/foundation/programme-day-${item.day}`, { signal: controller.signal })
      .then(response => response.ok ? response.json() : undefined)
      .then((content?: ModuleContent) => {
        if (content && !controller.signal.aborted) setTemplates(previous => ({ ...previous, [item.day]:content }));
      }).catch(() => {});
    return () => controller.abort();
  }, [item.day]);
  useEffect(()=>{
    function resume(){
      const params=new URLSearchParams(location.search);
      const day=programmeDays[Number(params.get('day'))-1];
      if(!day)return;
      const block=Number(params.get('block'))-1;
      const i=Number(params.get('task'))-1;
      update({activeDay:day.day,block:day.blocks[block]?block:0,item:day.items[i]?.block===block+1?i:-1});
    }
    resume();
    window.addEventListener('popstate',resume);
    return ()=>window.removeEventListener('popstate',resume);
  },[]);
  const setup=plan.setup??{route:0,taught:'',tutor:'',goals:'',history:[]};
  const minutes=plan.timings?.[item.day]??item.blocks.map(b=>b.minutes);
  const total = minutes.reduce((sum, minutes) => sum + minutes, 0);
  const complete = Object.values(plan.states).filter(state => state === 'Complete').length;

  function goToDay(day:number,block=0,task=programmeDays[day-1].items.findIndex(t=>t.block===block+1)) {
    history.pushState(null,'','?day='+day+'&block='+(block+1)+(task>=0?'&task='+(task+1):''));
    update({activeDay:day,block,item:task});
  }

  function setStatus(value: '' | Plan['states'][number]) {
    const states = { ...plan.states };
    if (value) states[item.day] = value;
    else delete states[item.day];
    update({ states });
  }

  return <>
    <section className="panel programme-plan print-hide">
      <div className="programme-day-header">
        <label className="field">Select day
          <select aria-label="Select day" value={item.day} onChange={event => goToDay(Number(event.target.value))}>
            {programmeDays.map(day => <option key={day.day} value={day.day}>Day {day.day} · {day.title}</option>)}
          </select>
        </label>
        <span>{complete} of {programmeDays.length} days complete</span>
      </div>

      <p className="muted">Fictional preview · {setup.tutor||'Tutor unassigned'} · {total} minutes · {plan.states[item.day]||'Planned'}</p>
      {setup.goals&&<p>{setup.goals}</p>}
      <h2>Day {item.day} · {item.title}</h2>
      <p>{template?.objective ?? item.objective}</p>
      <SessionPlayer key={'session-'+item.day} day={item} block={plan.block??0} item={plan.item??-1} minutes={minutes}
        setup={setup} save={patch=>update({setup:{...setup,...patch}})} go={(b,i)=>goToDay(item.day,b,i)}/>
      <details><summary>A–Z · All letters and words</summary>
        <ul className="programme-letter-list" aria-label="Letter and word practice">
          {letterLessons.map(({letter,words})=><li key={letter}>
            <Link prefetch={false} href={`/learn/alphabet#letter-${letter}`} aria-label={`Practise letter ${letter}`}>{letter} {letter.toLowerCase()}</Link>
            <span>{words.map(w=>w.word).join(', ')}{letter==='X'&&<small> · X at the end of Box</small>}</span>
          </li>)}
        </ul>
      </details>
      <details><summary>Teaching notes and all 16 libraries</summary>
        <p>{template?.steps??item.start}</p><p>{template?.assessment??item.check}</p>
        <ul className="programme-activity-links">{areas.map(area=><li key={area.id}><Link prefetch={false} href={'/learn/'+area.id}>{area.name}</Link></li>)}</ul>
      </details>
      <h3>Selected practice</h3>
          {selected.length > 0 ? <ul className="programme-activity-links">{selected.map(id => {
            const area = areas.find(entry => entry.id === id);
            return area ? <li key={id}><Link href={`/learn/${id}`}>{id === 'phonics' ? 'Phonics' : id === 'alphabet' ? 'A–Z letters and words' : area.name}</Link></li> : null;
          })}</ul> : <p>No activities selected for this day.</p>}
      <div className="actions">
        <button type="button" disabled={item.day === 1} onClick={() => goToDay(item.day - 1)}>Previous day</button>
        <button type="button" className="primary" aria-pressed={plan.states[item.day] === 'Complete'}
          onClick={() => setStatus(plan.states[item.day] === 'Complete' ? '' : 'Complete')}>
          {plan.states[item.day] === 'Complete' ? 'Completed' : 'Mark complete'}
        </button>
        <button type="button" disabled={item.day === programmeDays.length} onClick={() => goToDay(item.day + 1)}>Next day</button>
      </div>

      <details key={'settings-'+item.day}>
        <summary>Adapt this day</summary>
        <p>Optional migration copies the previous fictional profile’s goals and observations. Old attendance and assignments belong to a different syllabus. The original plan stays unchanged.</p>
        <button onClick={()=>{
          const old=parse(localStorage.getItem('inamelo-vacation-programme-v1')??initial);
          update({baseline:{...old.baseline,...plan.baseline},review:{...old.review,...plan.review},nextGoal:plan.nextGoal||old.nextGoal});
        }}>Import previous observations</button>
        {template?.correction && <p>{template.correction}</p>}
        <label className="field">Day status
          <select value={plan.states[item.day] ?? ''} onChange={event => setStatus(event.target.value as '' | Plan['states'][number])}>
            <option value="">Planned</option><option>Complete</option><option>Repeat</option><option>Skipped</option>
          </select>
        </label>
        <fieldset className="programme-options">
          <legend>Activities for this learner</legend>
          {areas.map(area => <label key={area.id}>
            <input type="checkbox" checked={selected.includes(area.id)} onChange={event => update({
              activities: { ...plan.activities, [item.day]: event.target.checked ? [...selected, area.id] : selected.filter(id => id !== area.id) },
            })}/> {area.name}
          </label>)}
        </fieldset>
        <button type="button" onClick={() => {
          const activities = { ...plan.activities };
          delete activities[item.day];
          update({ activities });
        }}>Restore suggested activities</button>
      </details>
    </section>

    <details className="panel programme-plan print-hide">
      <summary>One-hour session</summary>
      <p>Take both breaks away from the screen.</p>
      <div className="programme-options">{sessionBlocks.map(([label], i) => <label className="field" key={label}>
        {label} (minutes)
        <input type="number" min={0} max={60} value={minutes[i]} onChange={event => {
          const changed = [...minutes];
          changed[i] = Math.max(i===3||i===5?1:0, Math.min(60, Math.round(Number(event.target.value) || 0)));
          update({timings:{...plan.timings,[item.day]:changed}});
        }}/>
      </label>)}</div>
      <p role="status">{total} of 60 minutes{total !== 60 ? ' · Adjust the blocks to total one hour.' : ' scheduled.'}</p>
    </details>

    <details className="panel programme-plan print-hide">
      <summary>Observations and progress report</summary>
      <p>Record Day 1 and Day 10 observations. Notes are saved in this browser.</p>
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
      <button type="button" aria-expanded={report} onClick={() => setReport(!report)}>{report ? 'Hide progress report' : 'Show progress report'}</button>
    </details>
    {report && <section className="panel programme-plan">
      <h2>Junior Foundation progress report</h2>
      <p>{complete} programme days delivered. Attendance and independent skill use are recorded separately.</p>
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

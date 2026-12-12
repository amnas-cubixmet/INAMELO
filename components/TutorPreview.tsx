'use client';

import { useState } from 'react';
import Link from 'next/link';
import { FoundationGuide } from './FoundationGuide';
import { teaching } from '../lib/foundation/lessons.mjs';
import { areas } from '../lib/activities.mjs';
import { availableSkills, clearPreview, lessonBlocks, observe, saveMinutes, setAssignment, usePreview } from '../lib/preview';

const statuses = [
  ['unassessed', 'Unassessed'], ['independent', 'Independent'],
  ['assisted', 'Completed with assistance'], ['not-yet-demonstrated', 'Not yet demonstrated'],
] as const;

export function TutorPreview() {
  const { observations, assignments, completed, minutes } = usePreview();
  const recommended = new Set<string>(availableSkills.filter(([skill]) => {
    return observations[skill] === 'assisted' || observations[skill] === 'not-yet-demonstrated';
  }).map(([, area]) => area));

  return <>
    <p className="preview-notice">Assignments, observations and lesson plans are stored in this browser for adult testing.</p>
    <section className="panel"><h2>Junior Foundation lesson guides</h2>
      {Object.keys(teaching).map(id => <article key={id} className="foundation-guide">
        <h3>{areas.find(area => area.id === id)?.name}</h3>
        <FoundationGuide area={id}/>
        <Link className="tag-link" href={`/learn/${id}`}>Open activity</Link>
      </article>)}
    </section>
    <div className="tutor-grid">
      <section className="panel">
        <h2>Illustrated storytelling</h2>
        <p>Read each scene aloud, pause for the target words, then ask the learner to put the scenes in order and retell the story.</p>
        <Link className="primary" href="/learn/stories/anu-and-the-apple">Launch Anu and the Apple</Link>
      </section>
      <section className="panel">
        <h2>Skill observations</h2>
        <div className="tutor-list">{availableSkills.map(([skill]) => <label key={skill}>
          <span>{skill}</span>
          <select value={observations[skill] ?? 'unassessed'} onChange={event => observe(skill, event.target.value)}>
            {statuses.map(([id, label]) => <option key={id} value={id}>{label}</option>)}
          </select>
        </label>)}</div>
      </section>
      <section className="panel">
        <h2>Assign activities</h2>
        <p>Suggestions use your skill observations. Choose activities in any order.</p>
        <div className="tutor-list">{areas.map(area => <label key={area.id}>
          <span><Link href={`/learn/${area.id}`}>{area.name}</Link>
            {recommended.has(area.id) && <small>Suggested for practice</small>}
            {completed.includes(area.id) && <small>Practised in this browser</small>}
          </span>
          <span className="check"><input type="checkbox" checked={assignments.includes(area.id)}
            onChange={event => setAssignment(area.id, event.target.checked)}/> Assign</span>
        </label>)}</div>
      </section>
      <section className="panel">
        <h2>60-minute lesson</h2>
        <LessonComposer key={minutes.join(',')} minutes={minutes}/>
      </section>
    </div>
    <button type="button" className="quiet" onClick={clearPreview}>Clear fictional preview data</button>
  </>;
}

function LessonComposer({ minutes }: { minutes: number[] }) {
  const [draft, setDraft] = useState(minutes.map(String));
  const numbers = draft.map(Number);
  const total = numbers.reduce((sum, value) => sum + value, 0);
  const valid = total === 60 && numbers.every(value => Number.isInteger(value) && value >= 1);

  return <form onSubmit={event => {
    event.preventDefault();
    if (valid) saveMinutes(numbers);
  }}>
    <div className="tutor-list">{lessonBlocks.map(([label], index) => <label key={label}>
      {label}
      <input aria-label={`${label} minutes`} type="number" min="1" max="60" value={draft[index]} onChange={event => {
        setDraft(current => current.map((value, position) => position === index ? event.target.value : value));
      }}/>
    </label>)}</div>
    <p role="status">{total} of 60 minutes{draft.every((value, index) => Number(value) === minutes[index]) ? ' · Matches saved plan' : ''}</p>
    <button type="submit" className="primary" disabled={!valid}>Save lesson</button>
  </form>;
}

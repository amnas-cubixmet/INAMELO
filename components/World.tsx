'use client';

import Link from 'next/link';
import { Ampersand, AudioLines, BookOpen, Check, ChevronRight, Ear, Feather, LibraryBig, MessageCircle, Puzzle, Shapes, Sparkles, Theater, WandSparkles } from 'lucide-react';
import { areas } from '../lib/activities.mjs';
import { usePreview } from '../lib/preview';

const icons = { alphabet: Ampersand, phonics: AudioLines, words: Puzzle, listening: Ear, vocabulary: Shapes,
  reading: BookOpen, writing: Feather, sentences: LibraryBig, stories: Theater, speaking: MessageCircle,
  conversation: Sparkles, understanding: WandSparkles };

export function World() {
  const { completed, assignments } = usePreview();
  return <>
    {assignments.length > 0 && <section className="assigned">
      <h2>Assigned in tutor preview</h2>
      <div className="actions">{areas.filter(area => assignments.includes(area.id)).map(area =>
        <Link className="tag-link" key={area.id} href={`/learn/${area.id}`}>{area.name}<ChevronRight size={15}/></Link>
      )}</div>
    </section>}
    <section aria-labelledby="explore">
      <div className="section-heading">
        <h2 id="explore">Choose an activity</h2>
        {completed.length > 0 && <p className="progress-label"><Check size={16}/> {completed.length} of {areas.length} areas practised</p>}
      </div>
      <div className="world-grid">
        {areas.map(area => {
          const Icon = icons[area.icon as keyof typeof icons];
          return <Link key={area.id} className="world-card" href={`/learn/${area.id}`}>
            <span className={`world-icon ${area.tone}`}><Icon size={24}/></span>
            <span className="world-text"><strong>{area.name}</strong><small>{area.summary}</small></span>
            {completed.includes(area.id) ? <Check size={19} aria-label="Practised"/> : <ChevronRight size={19} aria-hidden="true"/>}
          </Link>;
        })}
      </div>
    </section>
  </>;
}

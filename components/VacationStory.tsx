'use client';

import Image from 'next/image';
import { useState } from 'react';
import { markComplete } from '../lib/preview';
import type { vacationStories } from '../lib/curriculum/stories.mjs';
import { OrderPractice, Quiz } from './Practice';
import { Speech } from './Speech';

export function VacationStory({ story }: { story: typeof vacationStories[number] }) {
  const [index, setIndex] = useState(0);
  const [mode, setMode] = useState<'story'|'order'|'questions'>('story');
  const [title, image, text, malayalam, alt] = story.scenes[index];
  const order = story.scenes.map(scene => scene[0]);
  return <section className="panel">
    <nav className="actions" aria-label="Story activities">
      <button type="button" aria-pressed={mode === 'story'} onClick={() => setMode('story')}>Read the story</button>
      <button type="button" aria-pressed={mode === 'order'} onClick={() => setMode('order')}>Sequence scenes</button>
      <button type="button" aria-pressed={mode === 'questions'} onClick={() => setMode('questions')}>Answer questions</button>
    </nav>
    {mode === 'story' && <div className="foundation-story-layout">
      <Image className="foundation-scene" width={500} height={335} sizes="(max-width: 760px) 92vw, 500px" src={`/curriculum/${image}.webp`} alt={alt}/>
      <div>
        <h2>{title}</h2><p className="story-line">{text}</p>
        <Speech kind="story" text={text} label="Hear this scene" recordingOnly/>
        <details key={image}><summary>Malayalam help</summary><p lang="ml">{malayalam}</p>
          <Speech kind="malayalam" locale="ml-IN" text={malayalam} label="Hear Malayalam help" singleRecording/>
        </details>
        <div className="actions">
          <button type="button" disabled={index === 0} onClick={() => setIndex(index - 1)}>Previous scene</button>
          <span aria-live="polite">{index + 1} of {story.scenes.length}</span>
          <button type="button" disabled={index === story.scenes.length - 1} onClick={() => setIndex(index + 1)}>Next scene</button>
        </div>
      </div>
    </div>}
    {mode === 'order' && <OrderPractice prompt="Put the scenes in the order they happen." tiles={[order[2],order[0],order[1]]}
      answer={order} hint="Think about what the learner did at the start of the story." onComplete={() => markComplete('stories')}/>}
    {mode === 'questions' && <Quiz questions={story.questions} singleRecording onComplete={() => markComplete('stories')}/>}
    <h2>Tell it in your own words</h2>
    <p>{story.retell}</p>
    <Speech kind="instruction" text={story.retell} label="Hear the speaking activity" singleRecording/>
  </section>;
}

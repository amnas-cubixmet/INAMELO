'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, BookOpen, Captions, Speech as SpeechIcon } from 'lucide-react';
import { appleReadalong, artwork, storyWords, type StoryClip } from '../lib/story/catalogue';
import type { Story } from '../lib/story/schema';
import { markComplete } from '../lib/preview';
import { OrderPractice, Quiz } from './Practice';
import { Picture } from './Picture';
import { Speech } from './Speech';

function StoryVideo({ clip }: { clip: StoryClip }) {
  const [failed, setFailed] = useState(false);
  return <section className="story-video">
    {failed ? <p role="status">The clip could not load. The illustration and transcript are available.</p> :
      <video controls playsInline preload="none" poster={clip.poster} src={clip.video} onError={() => setFailed(true)}>
        <track kind="captions" label="English" srcLang="en" src={clip.captions} default/>
      </video>}
    <details><summary><Captions size={16}/> Video transcript</summary><p>{clip.transcript}</p></details>
  </section>;
}

export function StoryPlayer({ story, record = true }: { story: Story; record?: boolean }) {
  const [index, setIndex] = useState(0);
  const [mode, setMode] = useState<'read' | 'quiz' | 'order' | 'retell'>('read');
  const [lowData, setLowData] = useState(false);
  const [wordId, setWordId] = useState<string>();
  const scene = story.scenes[index];
  const [showVideo, setShowVideo] = useState(false);
  const [practised, setPractised] = useState(false);
  const selected = storyWords.find(word => word.id === wordId);
  const words = storyWords.filter(word => scene.words.includes(word.id));
  const order = story.scenes.map(item => item.title);

  function go(position: number) {
    setIndex(position);
    setWordId(undefined);
  }
  function complete() {
    if (record) markComplete('stories');
    setPractised(true);
  }

  return <section className="story-player panel">
    <div className="actions story-tabs" aria-label="Story activities">
      <button type="button" aria-pressed={mode === 'read'} onClick={() => setMode('read')}><BookOpen size={18}/> Read story</button>
      <button type="button" aria-pressed={mode === 'quiz'} onClick={() => setMode('quiz')}>Story questions</button>
      <button type="button" aria-pressed={mode === 'order'} onClick={() => setMode('order')}>Put scenes in order</button>
      <button type="button" aria-pressed={mode === 'retell'} onClick={() => setMode('retell')}><SpeechIcon size={18}/> Retell</button>
    </div>

    {mode === 'read' && <>
      <label className="check"><input type="checkbox" checked={lowData} onChange={event => setLowData(event.target.checked)}/> Read without images or video</label>
      <div className="story-stage" key={scene.id}>
        {!lowData && <Image src={artwork[scene.image as keyof typeof artwork]} alt={scene.alt}
          width={768} height={512} sizes="(max-width: 800px) 100vw, 760px" className="story-scene-image"/>}
        <div className="story-scene-copy">
          <p className="step" aria-live="polite">Scene {index + 1} of {story.scenes.length}</p>
          <h2>{scene.title}</h2>
          <p className="story-line">{scene.narration.split(/(\p{L}+)/u).map((token, position) => {
            const word = words.find(item => {
              const key = token.toLowerCase();
              return key === item.label || key === item.label + 's';
            });
            return word ? <button key={position} className="story-inline-word" type="button"
              aria-pressed={wordId === word.id} onClick={() => setWordId(word.id)}>{token}</button> : token;
          })}</p>
          <Speech prepared={record} kind="story" text={scene.narration} label="Hear this scene"/>
          <details><summary>Malayalam help</summary><p lang="ml">{scene.malayalam}</p><Speech prepared={record} kind="malayalam" locale="ml-IN" text={scene.malayalam} label="Hear Malayalam explanation" compact/></details>
        </div>
      </div>
      {record && !lowData && <div className="story-video">
        <button type="button" aria-expanded={showVideo} onClick={() => setShowVideo(!showVideo)}>
          {showVideo ? 'Hide illustrated video' : 'Watch illustrated read-along'}
        </button>
        {showVideo && <StoryVideo clip={appleReadalong}/>}
      </div>}
      <div className="actions story-navigation" aria-label="Scene navigation">
        <button type="button" disabled={index === 0} onClick={() => go(index - 1)}><ArrowLeft size={18}/> Previous scene</button>
        <button type="button" disabled={index === story.scenes.length - 1} className="primary" onClick={() => go(index + 1)}>Next scene <ArrowRight size={18}/></button>
      </div>
      <div className="actions" aria-label="Words in this scene">
        {words.map(word => <button type="button" key={word.id} aria-pressed={wordId === word.id} onClick={() => setWordId(word.id)}>{word.label}</button>)}
      </div>
      {selected && <section className="story-word tile" aria-label="Word explorer" key={selected.id}>
        <div className="section-heading"><h3>{selected.label}</h3><button type="button" onClick={() => setWordId(undefined)}>Close word</button></div>
        <div className="vocab-feature">
          {!lowData && selected.image === 'apple' && <Picture id="apple" word="apple" allowModel/>}
          {!lowData && selected.image && selected.image !== 'apple' && <Image src={artwork[selected.image as keyof typeof artwork]}
            alt={selected.label} width={270} height={180} sizes="270px"/>}
          <div>
            <p lang="ml">{selected.meaning}</p>
            <Speech prepared={record} kind="malayalam" locale="ml-IN" text={selected.meaning} label="Hear Malayalam meaning" compact/>
            <Speech prepared={record} kind="word" text={selected.label} label={`Hear ${selected.label}`}/>
            <p>{selected.example}</p>
            <Speech prepared={record} kind="sentence" text={selected.example} label="Hear example sentence" compact/>
            <p>Related words. {selected.related.join(', ')}.</p>
          </div>
        </div>
      </section>}
    </>}

    {mode === 'quiz' && <Quiz prepared={record} questions={story.questions} onComplete={complete}/>}
    {mode === 'order' && <OrderPractice prepared={record} prompt="Put the scenes in the order they happen." tiles={[...order.slice(1), order[0]]}
      answer={order} hint={`Start with the scene called “${order[0]}”.`} onComplete={complete}/>}
    {mode === 'retell' && <div className="practice"><h3>Tell the story in your own words</h3><p>{story.retell}</p>
      <Speech prepared={record} kind="instruction" text={story.retell} label="Hear retelling instructions"/>
      <p>Ask a tutor to listen and give feedback.</p><button type="button" className="primary" onClick={complete}>Mark practice complete</button>
    </div>}
    {practised && <p role="status">{record ? 'Story practice saved in this browser.' : 'Practice complete in this draft preview.'}</p>}
  </section>;
}

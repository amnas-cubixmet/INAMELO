'use client';

import { useState } from 'react';
import Image from 'next/image';
import { conversationLibrary, conversationRoles, conversationVisual } from '../lib/curriculum/communication.mjs';
import { listeningLibrary, phraseLibrary, readingLibrary, sentenceLibrary, speakingLibrary } from '../lib/curriculum/resources.mjs';
import { shortWords } from '../lib/curriculum/sounds.mjs';
import { FoundationPicture } from './FoundationPicture';
import { OrderPractice, Quiz } from './Practice';
import { Speech } from './Speech';

type Finish = () => void;

function Pages({ index, total, select, label }: { index: number; total: number; select: (index: number) => void; label: string }) {
  return <div className="actions">
    <button type="button" disabled={index === 0} onClick={() => select(index - 1)}>Previous {label}</button>
    <span aria-live="polite">{index + 1} of {total}</span>
    <button type="button" disabled={index === total - 1} onClick={() => select(index + 1)}>Next {label}</button>
  </div>;
}

export function ConversationPractice({ done }: { done: Finish }) {
  const [index, setIndex] = useState(0);
  const [speaker, setSpeaker] = useState(0);
  const [turn, setTurn] = useState(0);
  const [revealed, reveal] = useState(false);
  const scene = conversationLibrary[index];
  const yours = turn % 2 === speaker;
  const roles = conversationRoles(scene.id);
  const illustration = conversationVisual(scene.id);

  return <section className="curriculum-practice">
    <h2>Everyday role-play</h2>
    <label className="field">Situation <select value={index} onChange={event => {
      setIndex(Number(event.target.value)); setTurn(0); reveal(false);
    }}>{conversationLibrary.map((entry, position) => <option key={entry.id} value={position}>{entry.title}</option>)}</select></label>
    {illustration && <Image className="foundation-scene" width={407} height={404} sizes="(max-width: 760px) 95vw, 407px"
      src={illustration} alt={`Illustration for ${scene.title.toLowerCase()}`}/>}
    <p>{scene.context}</p>
    <details><summary>Malayalam guidance</summary><p lang="ml">{scene.malayalam}</p>
      <Speech kind="malayalam" locale="ml-IN" text={scene.malayalam} label="Hear Malayalam guidance" singleRecording/>
    </details>
    <label className="field">Your role <select value={speaker} onChange={event => {
      setSpeaker(Number(event.target.value)); setTurn(0); reveal(false);
    }}><option value={0}>{roles[0]}</option><option value={1}>{roles[1]}</option></select></label>
    <p className="step" aria-live="polite">{yours ? 'Your turn to speak' : 'Listen to your partner'} · Line {turn + 1}</p>
    {(!yours || revealed) && <><p className="story-line">{scene.lines[turn]}</p>
      <Speech kind="dialogue" text={scene.lines[turn]} label={yours ? 'Hear the model' : 'Hear your partner'} singleRecording/>
    </>}
    {yours && !revealed && <button type="button" onClick={() => reveal(true)}>Show a model response</button>}
    <div className="actions">
      <button type="button" disabled={turn === 0} onClick={() => { setTurn(turn - 1); reveal(false); }}>Previous turn</button>
      {turn === scene.lines.length - 1 ? <button type="button" className="primary" onClick={done}>Finish role-play</button> :
        <button type="button" className="primary" onClick={() => { setTurn(turn + 1); reveal(false); }}>Next turn</button>}
    </div>
  </section>;
}

export function ListeningPractice({ done }: { done: Finish }) {
  const [index, setIndex] = useState(0);
  return <section className="curriculum-practice">
    <h2>Listen and touch the pictures</h2>
    <p>Play the instruction. Choose the pictures in the order you hear.</p>
    <ListeningItem key={index} item={listeningLibrary[index]} done={done}/>
    <Pages index={index} total={listeningLibrary.length} select={setIndex} label="instruction"/>
  </section>;
}

function ListeningItem({ item, done }: { item: typeof listeningLibrary[number]; done: Finish }) {
  const [selected, setSelected] = useState<string[]>([]);
  const [assisted, setAssisted] = useState(false);
  const [heard, setHeard] = useState(false);
  const [result, setResult] = useState<'correct'|'retry'>();
  const enough = selected.length === item.sequence.length;
  return <div className="practice">
    <Speech kind="instruction" text={item.instruction} label="Hear the listening instruction" recordingOnly onPlaying={() => setHeard(true)}/>
    <details><summary onClick={() => { if (result !== 'correct') setAssisted(true); }}>Read the listening instruction for help</summary><p>{item.instruction}</p></details>
    <div className="choices listening-pictures">{item.choices.map(word => <button key={word} type="button" aria-label={word}
      aria-pressed={selected.includes(word)} disabled={(!assisted && !heard) || enough || selected.includes(word)} onClick={() => { setSelected([...selected, word]); setResult(undefined); }}>
      <FoundationPicture word={word}/>{selected.includes(word) && <span>{selected.indexOf(word) + 1}</span>}
    </button>)}</div>
    <div className="actions">
      <button type="button" className="primary" disabled={!enough || result === 'correct'} onClick={() => {
        const correct = selected.every((word, index) => word === item.sequence[index]);
        setResult(correct ? 'correct' : 'retry');
        if (correct && !assisted) done();
      }}>Check my choices</button>
      <button type="button" disabled={!selected.length} onClick={() => { setSelected([]); setResult(undefined); }}>Clear choices</button>
    </div>
    <p role="status">{result === 'retry' ? 'Play the instruction again and try a new order.' : result === 'correct' ?
      assisted ? 'Correct with text assistance.' : 'Correct.' : assisted ? 'Text assistance used for this item.' : ''}</p>
  </div>;
}

export function ReadingPractice({ comprehension, done }: { comprehension: boolean; done: Finish }) {
  const [index, setIndex] = useState(0);
  const [tab, setTab] = useState<'passages'|'phrases'|'words'|'sentences'>('passages');
  const [support, setSupport] = useState(false);
  const passage = readingLibrary[index];
  const entries = tab === 'words' ? shortWords.map(entry => entry.word) : tab==='sentences'?sentenceLibrary:phraseLibrary;

  return <section className="curriculum-practice">
    <h2>{comprehension ? 'Passage comprehension' : 'Reading library'}</h2>
    {!comprehension && <div className="actions">{(['passages','phrases','words','sentences'] as const).map(value =>
      <button key={value} type="button" aria-pressed={tab === value} onClick={() => {
        setTab(value); setIndex(0); setSupport(false);
      }}>{value[0].toUpperCase() + value.slice(1)}</button>)}</div>}
    {tab === 'passages' ? <>
      <label className="field">Passage <select value={index} onChange={event => { setIndex(Number(event.target.value)); setSupport(false); }}>
        {readingLibrary.map((entry, position) => <option key={entry.id} value={position}>{entry.title}</option>)}
      </select></label>
      <h3>{passage.title}</h3><p>{passage.note}</p>
      {passage.tutorRead ? <details onToggle={event => { if (event.currentTarget.open) setSupport(true); }} key={passage.id}>
        <summary>Show text for assistance</summary><p className="reading-text">{passage.text}</p>
      </details> : <p className="reading-text">{passage.text}</p>}
      {(passage.tutorRead || support) && <Speech kind="story" text={passage.text} label="Hear the passage model" recordingOnly/>}
      {!passage.tutorRead && !support && <button type="button" onClick={() => setSupport(true)}>Get audio assistance</button>}
      {support && <p className="muted">Assisted practice selected.</p>}
      <Quiz key={passage.id} questions={passage.questions} onComplete={() => { if (!support) done(); }} singleRecording/>
    </> : <>
      <p className="big-word">{entries[index]}</p>
      <Speech kind={tab === 'words' ? 'word' : 'sentence'} text={entries[index]} label="Hear the reading model" singleRecording/>
      <Pages index={index} total={entries.length} select={setIndex} label={tab === 'words' ? 'word' : tab==='sentences'?'sentence':'phrase'}/>
    </>}
  </section>;
}

export function SentenceLibrary({ done }: { done: Finish }) {
  const [index, setIndex] = useState(0);
  const [practise, setPractise] = useState(false);
  const text = sentenceLibrary[index];
  const words = text.split(' ');
  return <section className="curriculum-practice">
    <h2>Sentence library</h2>
    <div className="actions">
      <button type="button" aria-pressed={!practise} onClick={() => setPractise(false)}>Hear an example</button>
      <button type="button" aria-pressed={practise} onClick={() => setPractise(true)}>Build a sentence</button>
    </div>
    {practise ? <OrderPractice key={index} prompt="Put the words in order to make the sentence." tiles={[...words.slice(1),words[0]]}
      answer={words} hint="Find the first word and look for the word that ends with a full stop." onComplete={done}/> : <>
      <p className="story-line">{text}</p><Speech kind="sentence" text={text} label="Hear the sentence model" recordingOnly/>
    </>}
    <Pages index={index} total={sentenceLibrary.length} select={setIndex} label="sentence"/>
  </section>;
}

export function SpeakingPrompts({ done }: { done: Finish }) {
  const [index, setIndex] = useState(0);
  const item = speakingLibrary[index];
  return <section className="curriculum-practice">
    <h2>Speaking prompts</h2>
    <div className="vocab-feature">
      <FoundationPicture word={item.picture}/>
      <div key={item.id}><p>{item.prompt}</p><Speech kind="instruction" text={item.prompt} label="Hear the speaking prompt" singleRecording/>
        <details><summary>Model response</summary><p>{item.model}</p>
          <Speech kind="sentence" text={item.model} label="Hear the model response" singleRecording/>
        </details>
      </div>
    </div>
    <div className="actions"><button type="button" onClick={done}>Mark speaking practice complete</button></div>
    <Pages index={index} total={speakingLibrary.length} select={setIndex} label="prompt"/>
  </section>;
}

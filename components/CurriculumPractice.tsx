'use client';

import { useState } from 'react';
import Image from 'next/image';
import { conversationLibrary, conversationRoles, conversationVisual } from '../lib/curriculum/communication.mjs';
import { listeningLibrary, phraseLibrary, readingLibrary, sentenceLibrary, speakingLibrary } from '../lib/curriculum/resources.mjs';
import { ObjectStage } from './FoundationLessons';
import { objects } from '../lib/foundation/lessons.mjs';
import { readingPrerequisites, readingReady, sentenceCompletion, sentenceTransfer } from '../lib/curriculum/independent.mjs';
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
  const [mode, setMode] = useState<'supported' | 'independent'>('supported');
  const [taught, setTaught] = useState('');
  const [knownWords, setKnownWords] = useState('');
  const passage = readingLibrary[index];
  const entries = tab === 'words' ? shortWords.map(entry => entry.word) : tab === 'sentences' ? sentenceLibrary : phraseLibrary;
  const text = tab === 'passages' ? passage.text : entries[index];
  const tutorRead = tab === 'passages' && passage.tutorRead;
  const ready = !tutorRead && readingReady(text, taught, knownWords);
  const requirements = readingPrerequisites(text);

  return <section className="curriculum-practice">
    <h2>{comprehension ? 'Passage comprehension' : 'Reading library'}</h2>
    {!comprehension && <div className="actions">{(['passages','phrases','words','sentences'] as const).map(value =>
      <button key={value} type="button" aria-pressed={tab === value} onClick={() => { setTab(value); setIndex(0); }}>
        {value[0].toUpperCase() + value.slice(1)}
      </button>)}</div>}
    {tab === 'passages' && <label className="field">Passage
      <select value={index} onChange={event => setIndex(Number(event.target.value))}>
        {readingLibrary.map((entry, position) => <option key={entry.id} value={position}>{entry.title}</option>)}
      </select>
    </label>}
    <div className="actions">
      <button aria-pressed={mode === 'supported'} onClick={() => setMode('supported')}>Supported practice</button>
      <button aria-pressed={mode === 'independent'} disabled={tutorRead} onClick={() => setMode('independent')}>Independent reading check</button>
    </div>
    {!tutorRead && mode === 'independent' && <details>
      <summary>Prerequisites for tutors</summary>
      <p>Required single-letter mappings</p><p>{requirements.graphemes.join(', ') || 'None in this set'}</p>
      <p>Words to preteach separately</p><p>{requirements.wholeWords.join(', ') || 'None in this set'}</p>
      <label className="field">Taught mappings
        <input value={taught} maxLength={26} onChange={event => setTaught(event.target.value.toLowerCase().replace(/[^a-z]/g,''))}/>
      </label>
      <label className="field">Separately taught whole words
        <input value={knownWords} maxLength={500} onChange={event => setKnownWords(event.target.value)}/>
      </label>
    </details>}
    {!tutorRead && mode === 'independent' && !ready ? <p role="status">Record the taught mappings and any pre-taught words before starting this check.</p> :
      <ReadingEntry key={tab + ':' + index + ':' + mode} text={text} tutorRead={tutorRead} independent={!tutorRead && mode === 'independent'}
        kind={tab === 'passages' ? 'story' : tab === 'words' ? 'word' : 'sentence'}
        questions={tab === 'passages' ? passage.questions : undefined} done={done}/>}
    {tab !== 'passages' && <Pages index={index} total={entries.length} select={setIndex} label={tab === 'words' ? 'word' : tab === 'sentences' ? 'sentence' : 'phrase'}/>}
  </section>;
}

function ReadingEntry({ text, tutorRead, independent, kind, questions, done }: {
  text: string; tutorRead: boolean; independent: boolean; kind: 'story' | 'word' | 'sentence';
  questions?: typeof readingLibrary[number]['questions']; done: Finish;
}) {
  const [attempted, attempt] = useState(false);
  const [modelled, model] = useState(false);
  return <>
    {tutorRead ? <details><summary>Show text for assistance</summary><p className="reading-text">{text}</p></details> :
      <p className={kind === 'story' ? 'reading-text' : 'big-word'}>{text}</p>}
    {independent && !attempted && <button onClick={() => attempt(true)}>I have tried reading it aloud</button>}
    {(!independent || attempted) && <Speech kind={kind} text={text} label={kind === 'story' ? 'Hear the passage model' : 'Hear the reading model'}
      recordingOnly onPlaying={() => model(true)}/>}
    {tutorRead && <p>Listening comprehension</p>}
    {independent && attempted && <p role="status">{modelled ? 'Audio model played after the reading attempt.' : 'First reading attempt recorded for tutor discussion.'}</p>}
    {questions && (!independent || attempted) && <Quiz questions={questions} onComplete={done} singleRecording/>}
  </>;
}

export function SentenceLibrary({ done }: { done: Finish }) {
  const [index, setIndex] = useState(0);
  const [mode, setMode] = useState<'example' | 'order' | 'complete' | 'transfer'>('example');
  const text = sentenceLibrary[index];
  const words = text.split(' ');
  const modes = [['example','Hear an example'], ['order','Build a sentence'], ['complete','Complete a sentence'], ['transfer','Describe a new scene']] as const;
  return <section className="curriculum-practice">
    <h2>Sentence library</h2>
    <div className="actions">{modes.map(([key, label]) =>
      <button key={key} type="button" aria-pressed={mode === key} onClick={() => { setIndex(0); setMode(key); }}>{label}</button>
    )}</div>
    {mode === 'order' && <OrderPractice key={index} prompt="Put the words in order to make the sentence." tiles={[...words.slice(1), words[0]]}
      answer={words} hint="Find the first word and the word that ends with a full stop." onComplete={done}/>}
    {mode === 'example' && <><p className="story-line">{text}</p><Speech kind="sentence" text={text} label="Hear the sentence model" recordingOnly/></>}
    {(mode === 'complete' || mode === 'transfer') && <SentenceScene key={mode + index} index={index} transfer={mode === 'transfer'} done={done}/>}
    <Pages index={index} total={mode === 'transfer' ? sentenceTransfer.length : mode === 'complete' ? sentenceCompletion.length : sentenceLibrary.length} select={setIndex} label="sentence"/>
  </section>;
}

function SentenceScene({ index, transfer, done }: { index: number; transfer: boolean; done: Finish }) {
  const [revealed, reveal] = useState(false);
  const [choice, choose] = useState('');
  const [response, write] = useState('');
  const scene = sentenceTransfer[index];
  const completion = sentenceCompletion[index];
  const [object, plural] = objects[scene.index];
  return <>
    <ObjectStage object={object} plural={plural} count={scene.count} far={scene.far}/>
    {transfer ? <>
      <p>Say what you see from the speaker’s position. A tutor can discuss different appropriate answers.</p>
      <label className="field">Optional typed answer<input value={response} maxLength={160} onChange={event => write(event.target.value)}/></label>
      <button onClick={() => reveal(true)} disabled={revealed}>I tried. Show one model</button>
    </> : <>
      <p className="story-line">{completion.prompt}</p>
      <div className="actions">{completion.options.map(option =>
        <button key={option} disabled={revealed} onClick={() => {
          choose(option);
          if (option === completion.answer) { reveal(true); done(); }
        }}>{option}</button>
      )}</div>
      <p role="status">{choice && (revealed ? 'That fits this scene.' : 'Look at the number of objects and try again.')}</p>
    </>}
    {revealed && <><p>{scene.text}</p><Speech kind="sentence" text={scene.text} label="Hear one model sentence" recordingOnly/></>}
  </>;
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

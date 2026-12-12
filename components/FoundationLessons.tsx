'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Check, MoveHorizontal, Users } from 'lucide-react';
import { alphabetVocabulary } from '../lib/foundation/words.mjs';
import { activities } from '../lib/activities.mjs';
import { foundationPrompts as prompts, phonicsGroups, soundQuestions, vowelLessons, vowelQuestions, greetings,
  greetingScenes, greetingQuestions, objects, pointingSentence, pointingQuestions, morningStory } from '../lib/foundation/lessons.mjs';
import { FoundationPicture } from './FoundationPicture';
import { Quiz, OrderPractice } from './Practice';
import { Speech } from './Speech';

type Finish = () => void;

export function PhonicsLesson({ done }: { done: Finish }) {
  const [mode, setMode] = useState<'sounds' | 'blend' | 'segment'>('sounds');
  const [stage, setStage] = useState(0);
  const [word, setWord] = useState(0);
  const [revealed, reveal] = useState(false);
  const [ready, setReady] = useState(false);
  const [video, setVideo] = useState(false);
  const group = phonicsGroups[stage];
  const [text, sounds, graphemes] = group.words[word] as [string, string[], string[]?];
  const letters = graphemes ?? Array.from(text);
  return <>
    <h2>Hear the sounds in a word</h2>
    <p>Say each sound without adding an “uh”. Use the letter name control in <Link href="/learn/alphabet">Alphabet Island</Link> to review names.</p>
    <div className="actions">
      <button type="button" aria-pressed={mode === 'sounds'} onClick={() => setMode('sounds')}>Sound games</button>
      <button type="button" aria-pressed={mode === 'blend'} onClick={() => setMode('blend')}>Blend and read</button>
      <button type="button" aria-pressed={mode === 'segment'} onClick={() => setMode('segment')}>Segment a word</button>
    </div>
    {mode === 'sounds' ? <Quiz key="phonics-awareness" questions={[...activities.phonics, ...soundQuestions]}
      onComplete={() => { setReady(true); done(); }} singleRecording/> : <>
      <label className="field">Spelling pattern <select value={stage} onChange={event => {
        setStage(Number(event.target.value)); setWord(0); reveal(false);
      }}>
        {phonicsGroups.map((item, index) => <option key={item.id} value={index} disabled={index > 0 && !ready}>{item.title}</option>)}
      </select></label>
      {!ready && <details><summary>Ready for an advanced pattern?</summary>
        <p>Complete the sound games or ask your tutor to open advanced practice.</p>
        <button type="button" onClick={() => setReady(true)}>Open advanced practice with tutor</button>
      </details>}
      <p>{group.note}</p>
      {mode === 'blend' ? <div key={text}>
        <Speech kind="instruction" text={prompts.blend} label="Hear blending instructions" singleRecording/>
        <div className={`phonics-blocks${revealed ? ' joined' : ''}`}>
          {letters.map((grapheme, index) => <div className="tile" key={index}>
            <strong>{grapheme}</strong>
            {!revealed && <Speech kind="phoneme" text={sounds[index]} label={`Hear the sound for ${grapheme}`} singleRecording/>}
          </div>)}
        </div>
        <button type="button" className="primary" onClick={() => reveal(!revealed)}>{revealed ? 'Separate the sounds' : 'Blend the sounds'}</button>
        {revealed && <div className="foundation-result">
          {text === 'cat'
            ? <Image src="/foundation/cat-photo.webp" width={330} height={248} sizes="(max-width: 520px) 45vw, 180px" alt="A real cat sitting on the ground" className="phonics-photo"/>
            : <FoundationPicture word={text}/>}
          <div><p className="big-word">{text}</p><Speech kind="word" text={text} label="Hear the complete word" recordingOnly/>
          <button type="button" onClick={done}><Check size={17}/> I read the word</button></div>
        </div>}
        {revealed && text === 'cat' && <div className="story-video">
          <button type="button" aria-expanded={video} onClick={() => setVideo(!video)}>{video ? 'Close video' : 'Watch real cats'}</button>
          {video && <><video controls playsInline preload="none" poster="/foundation/cat-photo.webp" src="/foundation/cats-watch.mp4" aria-label="Two cats watching birds"/>
            <p>Two cats look through a window. Adapted by resizing and removing the original audio.
              {' '}<a href="https://commons.wikimedia.org/wiki/File:Cat_body_language.webm">Shannon McGee, Wikimedia Commons</a>
              {' '}<a href="https://creativecommons.org/licenses/by-sa/2.0/">CC BY-SA 2.0</a></p></>}
        </div>}
      </div> : <div key={text}>
        <Speech kind="word" text={text} label="Hear the word to segment" recordingOnly/>
        <OrderPractice prompt={prompts.segment} tiles={[...letters.slice(1),letters[0]]} answer={letters}
          hint={`Listen again. The first spelling tile is ${letters[0]}.`} onComplete={done}/>
      </div>}
      <div className="actions">
        <button type="button" disabled={word === 0} onClick={() => { setWord(word - 1); reveal(false); }}><ArrowLeft size={17}/> Previous word</button>
        <span aria-live="polite">{word + 1} of {group.words.length}</span>
        <button type="button" disabled={word === group.words.length - 1} onClick={() => { setWord(word + 1); reveal(false); }}>Next word <ArrowRight size={17}/></button>
      </div>
    </>}
  </>;
}

const sortingLetters = ['A','T','E','B','U','M','I','K','O','V'];
const vowels = new Set(['A','E','I','O','U']);
const consonants = alphabetVocabulary.filter(entry => !vowels.has(entry.letter));
export function VowelsLesson({ done }: { done: Finish }) {
  const [index, setIndex] = useState(0);
  const [tab, setTab] = useState<'explore'|'sort'|'quiz'>('explore');
  const [consonant, setConsonant] = useState(0);
  const [sorted, setSorted] = useState<string[]>([]);
  const [message, say] = useState('');
  const entry = vowelLessons[index];
  function sort(asVowel: boolean) {
    const letter = sortingLetters[sorted.length];
    if (vowels.has(letter) !== asVowel) { say('Try again. The main vowel letters are A, E, I, O and U.'); return; }
    const next = [...sorted, letter];
    setSorted(next);
    say(next.length === sortingLetters.length ? 'Sorting complete.' : 'Placed in the correct group.');
    if (next.length === sortingLetters.length) done();
  }
  return <>
    <p>A, E, I, O and U are vowel letters. The other letters are usually consonants. Y can spell a vowel sound in words such as <em>my</em> and <em>happy</em>.</p>
    <div className="actions">
      <button type="button" aria-pressed={tab === 'explore'} onClick={() => setTab('explore')}>Explore vowels</button>
      <button type="button" aria-pressed={tab === 'sort'} onClick={() => setTab('sort')}>Sort letters</button>
      <button type="button" aria-pressed={tab === 'quiz'} onClick={() => setTab('quiz')}>Listening and recognition</button>
    </div>
    {tab === 'explore' && <>
      <div className="actions">{vowelLessons.map((item, i) => <button type="button" key={item.letter} aria-pressed={i === index} onClick={() => setIndex(i)}>{item.letter}</button>)}</div>
      <h2>{entry.letter} {entry.letter.toLowerCase()}</h2>
      <Speech kind="letter-name" text={entry.letter} label="Hear the vowel letter name" singleRecording/>
      <div className="foundation-examples">{[...entry.short,...entry.long].map(([word, sound, pattern]) => <article className="tile" key={word}>
        <FoundationPicture word={word}/>
        <h3>{word}</h3><p>{pattern ? `Long-vowel spelling ${pattern} · /${sound}/` : `Short vowel · /${sound}/`}</p>
        <Speech text={word} label={`Hear ${word}`} singleRecording/>
        {sound !== 'juː' && <Speech kind="phoneme" text={sound} label={`Hear vowel sound in ${word}`} singleRecording/>}
      </article>)}</div>
      <p>In <strong>tree</strong>, <strong>ee</strong> spells the vowel sound. In <strong>boat</strong>, <strong>oa</strong> spells it. The letter teams work together.</p>
      <h3>Consonant letters</h3>
      <label className="field">Consonant <select value={consonant} onChange={event => setConsonant(Number(event.target.value))}>
        {consonants.map((item, i) => <option value={i} key={item.letter}>{item.letter}</option>)}
      </select></label>
      <Speech kind="letter-name" text={consonants[consonant].letter} label="Hear the consonant letter name" singleRecording/>
      <div className="foundation-examples">{consonants[consonant].words.slice(0,2).map(item => <article className="tile" key={item.word}>
        <FoundationPicture word={item.word}/><h3>{item.word}</h3><p>{item.phonics}</p>
        <Speech kind="word" text={item.word} label={`Hear ${item.word}`} singleRecording/>
      </article>)}</div>
    </>}
    {tab === 'sort' && <section className="tile">
      <h2>Sort one letter at a time</h2><Speech kind="instruction" text={prompts.vowels} label="Hear sorting instructions" singleRecording/>
      {sorted.length < sortingLetters.length && <>
        <p className="big-word">{sortingLetters[sorted.length]}</p>
        <div className="actions"><button type="button" onClick={() => sort(true)}>Vowel</button><button type="button" onClick={() => sort(false)}>Consonant</button></div>
      </>}
      <p role="status">{message}</p>
      <p>Vowels placed: {sorted.filter(letter => vowels.has(letter)).join(' ') || 'None yet'}</p>
      <p>Consonants placed: {sorted.filter(letter => !vowels.has(letter)).join(' ') || 'None yet'}</p>
      <button type="button" onClick={() => { setSorted([]); say(''); }}>Start again</button>
    </section>}
    {tab === 'quiz' && <Quiz questions={vowelQuestions as Parameters<typeof Quiz>[0]['questions']} onComplete={done} singleRecording/>}
  </>;
}

function SceneImage({ scene, alt }: { scene: string; alt: string }) {
  return <Image className="foundation-scene" width={620} height={410} sizes="(max-width: 760px) 95vw, 520px"
    src={`/foundation/${scene}.webp`} alt={alt}/>;
}

export function GreetingsLesson({ done }: { done: Finish }) {
  const [mode, setMode] = useState<'role'|'phrases'|'quiz'>('role');
  const [scene, chooseScene] = useState(0);
  const [role, chooseRole] = useState(0);
  const [turn, setTurn] = useState(0);
  const current = greetingScenes[scene];
  const position = turn % 2;
  return <>
    <p>Say <strong>Good evening</strong> when you meet someone in the evening. Say <strong>Good night</strong> before bed or when leaving late.</p>
    <div className="actions">
      <button type="button" aria-pressed={mode === 'role'} onClick={() => setMode('role')}>Role-play</button>
      <button type="button" aria-pressed={mode === 'phrases'} onClick={() => setMode('phrases')}>Phrase library</button>
      <button type="button" aria-pressed={mode === 'quiz'} onClick={() => setMode('quiz')}>Greeting challenge</button>
    </div>
    {mode === 'role' && <>
      <div className="actions">{greetingScenes.map((item,i) => <button type="button" key={item.id} aria-pressed={i === scene} onClick={() => {
        chooseScene(i); setTurn(0);
      }}>{item.title}</button>)}</div>
      <div className="foundation-story-layout">
        <SceneImage scene={current.image} alt={`An illustrated ${current.title.toLowerCase()} conversation`}/>
        <div>
          <label className="field">Your role <select value={role} onChange={event => { chooseRole(Number(event.target.value)); setTurn(0); }}>
            <option value={0}>Anu</option><option value={1}>{current.id === 'bedtime' ? 'Parent' : 'Friend'}</option>
          </select></label>
          <p className="step" aria-live="polite">{role === position ? 'Your turn to speak' : 'Listen to your partner'} · {position === 0 ? 'Anu' : current.id === 'bedtime' ? 'Parent' : 'Friend'}</p>
          <p className="story-line">{current.lines[turn]}</p>
          <Speech kind="dialogue" text={current.lines[turn]} label={role === position ? 'Hear the model' : 'Hear your partner'} recordingOnly/>
          <div className="actions">
            {turn < current.lines.length - 1 ? <button type="button" className="primary" onClick={() => setTurn(turn + 1)}>Next turn</button>
              : <button type="button" className="primary" onClick={done}>Mark role-play practised</button>}
            <button type="button" disabled={turn === 0} onClick={() => setTurn(0)}>Start again</button>
          </div>
        </div>
      </div>
    </>}
    {mode === 'phrases' && <div className="foundation-examples">{greetings.map(phrase => <article className="tile" key={phrase.text}>
      <SceneImage scene={greetingScenes.find(item => item.id === phrase.scene)?.image ?? 'greeting'} alt="" />
      <h3>{phrase.text}</h3><p lang="ml">{phrase.malayalam}</p>
      <Speech kind="dialogue" text={phrase.text} label={`Hear ${phrase.text}`} singleRecording/>
      <Speech kind="malayalam" locale="ml-IN" text={phrase.malayalam} label="Hear Malayalam meaning" singleRecording/>
    </article>)}</div>}
    {mode === 'quiz' && <Quiz questions={greetingQuestions} onComplete={done} singleRecording/>}
  </>;
}

function ObjectStage({ object, many, far }: { object: string; many: boolean; far: boolean }) {
  return <div className="pointing-stage" aria-label={`${many ? 'Three' : 'One'} ${object} ${far ? 'far from' : 'near'} Anu`} role="img">
    <div className="pointing-speaker"><Image src="/foundation/speaker.webp" width={110} height={110} alt=""/><span>Anu</span></div>
    <div className={`pointing-objects ${far ? 'is-far' : ''}`}>
      {Array.from({length:many ? 3 : 1}, (_,index) => <FoundationPicture word={object} key={index}/>)}
    </div>
  </div>;
}

export function Demonstratives({ plural, done }: { plural: boolean; done: Finish }) {
  const [object, setObject] = useState(0);
  const [many, setMany] = useState(plural);
  const [far, setFar] = useState(false);
  const [mode, setMode] = useState<'play'|'challenge'|'distance'|'number'|'build'>('play');
  const [index, setIndex] = useState(0);
  const [picked, choose] = useState('');
  const [hint, setHint] = useState(false);
  const challenges = plural ? pointingQuestions : pointingQuestions.filter(item => !item.many);
  const task = challenges[index];
  const currentObject = objects[mode === 'play' || mode === 'build' ? object : task.object];
  const multiple = mode === 'play' || mode === 'build' ? many : task.many;
  const distant = mode === 'play' || mode === 'build' ? far : task.far;
  const sentence = pointingSentence(currentObject,multiple,distant);
  const answer = mode === 'distance' ? (distant ? 'Far' : 'Near') : mode === 'number' ? (multiple ? 'Many' : 'One') : sentence;
  const options = mode === 'distance' ? ['Near','Far'] : mode === 'number' ? ['One','Many'] :
    (plural ? [false,true] : [false]).flatMap(count => [false,true].map(distance => pointingSentence(currentObject,count,distance)));
  const prompt = mode === 'distance' ? prompts.nearFar : mode === 'number' ? prompts.number : prompts.demonstrate;
  const correct = picked === answer;
  const words = sentence.split(' ');
  return <>
    <p><strong>This is</strong> means one near. <strong>That is</strong> means one far. {plural && <>For many objects, say <strong>These are</strong> near Anu and <strong>Those are</strong> farther away.</>}</p>
    <div className="actions">
      {([['play','Explore'],['challenge','Choose the sentence'],['distance','Near or far'],...(plural ? [['number','One or many']] : []),['build','Build a sentence']] as const).map(([id,label]) => <button type="button" key={id}
        aria-pressed={mode === id} onClick={() => { setMode(id as typeof mode); setIndex(0); choose(''); setHint(false); }}>{label}</button>)}
    </div>
    {(mode === 'play' || mode === 'build') && <div className="actions">
      <label className="field">Object <select value={object} onChange={event => setObject(Number(event.target.value))}>
        {objects.map((item,i) => <option key={item[0]} value={i}>{item[0]}</option>)}
      </select></label>
      <button type="button" onClick={() => setFar(!far)}><MoveHorizontal size={17}/> Move {far ? 'near' : 'far'}</button>
      {plural && <button type="button" onClick={() => setMany(!many)}><Users size={17}/> Show {many ? 'one' : 'many'}</button>}
    </div>}
    <ObjectStage object={currentObject[0]} many={multiple} far={distant}/>
    {mode === 'play' && <div aria-live="polite"><p className="story-line">{sentence}</p><Speech text={sentence} kind="sentence" label="Hear the sentence" recordingOnly/></div>}
    {mode === 'build' && <OrderPractice key={sentence} prompt={prompts.order}
      tiles={[...words.slice(1), words[0]]} answer={words} hint="Start with the pointing word, then use is for one or are for many." onComplete={done}/>}
    {mode !== 'play' && mode !== 'build' && <div className="practice">
      <h3>{prompt}</h3><Speech kind="instruction" text={prompt} label="Hear the question" singleRecording/>
      <div className="choices">{options.map(option => <button type="button" key={option} disabled={correct}
        onClick={() => { choose(option); if (option === answer && index === challenges.length - 1) done(); }}>{option}</button>)}</div>
      <div className="actions"><button type="button" aria-expanded={hint} onClick={() => setHint(!hint)}>Hint</button>
      {correct && <button type="button" className="primary" onClick={() => { setIndex(index === challenges.length - 1 ? 0 : index + 1); choose(''); setHint(false); }}>
        {index === challenges.length - 1 ? 'Practice again' : 'Next picture'}
      </button>}</div>
      {hint && <p>Count the objects, then look at how far they are from Anu.</p>}
      <p role="status">{correct ? index === challenges.length - 1 ? 'Practice complete.' : 'You found it.' : picked ? 'Try another answer.' : ''}</p>
      {correct && <Speech text={sentence} kind="sentence" label="Hear the matching sentence" singleRecording/>}
    </div>}
  </>;
}

export function MorningStory({ done }: { done: Finish }) {
  const [scene, setScene] = useState(0);
  const [quiz, setQuiz] = useState(false);
  const [title, image, line, malayalam] = morningStory.scenes[scene];
  const lessonLinks = [
    ['vowels-consonants','Review letters and vowels'], ['greetings','Practise greetings'],
    ['this-that','Practise this and that'], ['these-those','Practise these and those'], ['alphabet','Explore alphabet words'],
  ];
  return <>
    <h2>{morningStory.title}</h2><p>{morningStory.objective}</p>
    <div className="actions"><button type="button" aria-pressed={!quiz} onClick={() => setQuiz(false)}>Read the story</button>
      <button type="button" aria-pressed={quiz} onClick={() => setQuiz(true)}>Story questions</button></div>
    {quiz ? <Quiz questions={morningStory.questions} onComplete={done} singleRecording/> : <>
      <div className="foundation-story-layout">
        <SceneImage scene={image} alt={title}/>
        <div><p className="step">Scene {scene + 1} of {morningStory.scenes.length}</p><h3>{title}</h3>
          <p className="story-line">{line}</p><Speech kind="story" text={line} label="Hear the scene" recordingOnly/>
          <details><summary>Malayalam help</summary><p lang="ml">{malayalam}</p>
            <Speech kind="malayalam" locale="ml-IN" text={malayalam} label="Hear Malayalam explanation" singleRecording/>
          </details>
          <Link className="tag-link" href={`/learn/${lessonLinks[scene][0]}`}>{lessonLinks[scene][1]}</Link>
        </div>
      </div>
      <div className="actions"><button type="button" disabled={scene === 0} onClick={() => setScene(scene - 1)}>Previous scene</button>
        <button type="button" disabled={scene === morningStory.scenes.length - 1} onClick={() => setScene(scene + 1)}>Next scene</button></div>
    </>}
  </>;
}

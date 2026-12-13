'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { appleStory, artwork } from '../lib/story/catalogue';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { activities, decodableText, draftSoundExamples, oralStory, orderActivities } from '../lib/activities.mjs';
import { CoreReader } from './CreativeStudio';
import { soundNotes } from '../lib/curriculum/blueprint.mjs';
import { vacationStories } from '../lib/curriculum/stories.mjs';
import { vacationAlphabet } from '../lib/curriculum/alphabet.mjs';
import { expandedVocabulary, sentenceLibrary, listeningPictures } from '../lib/curriculum/resources.mjs';
import { transferWords } from '../lib/curriculum/independent.mjs';
import { eligibleWords } from '../lib/curriculum/programme.mjs';
import { shortWords } from '../lib/curriculum/sounds.mjs';
import { ConversationPractice, ListeningPractice, ReadingPractice, SentenceLibrary, SpeakingPrompts } from './CurriculumPractice';
import { morningStory } from '../lib/foundation/lessons.mjs';
import { FoundationGuide } from './FoundationGuide';
import { FoundationPicture } from './FoundationPicture';
import { Demonstratives, GreetingsLesson, PhonicsLesson, VowelsLesson } from './FoundationLessons';
import { alphabet, choices } from '../lib/content.mjs';
import { markComplete, usePreview } from '../lib/preview';
import { vocabulary, vocabularyCategories } from '../lib/vocabulary.mjs';
import { Picture } from './Picture';
import { MemoryPractice, OrderPractice, Quiz } from './Practice';
import { prompts } from '../lib/audio-assets/requirements.mjs';
import { Speech } from './Speech';
import { Trace } from './Trace';

export default function Lab({ area }: { area: string }) {
  const { completed } = usePreview();
  const done = () => markComplete(area);
  return <section className="panel">
    {area === 'alphabet' && <Alphabet done={done}/>}
    {area === 'phonics' && <PhonicsLesson done={done}/>}
    {area === 'vowels-consonants' && <VowelsLesson done={done}/>}
    {area === 'greetings' && <GreetingsLesson done={done}/>}
    {area === 'this-that' && <Demonstratives plural={false} done={done}/>}
    {area === 'these-those' && <Demonstratives plural done={done}/>}
    {area === 'words' && <WordWorkshop done={done}/>}
    {area === 'listening' && <ListeningPractice done={done}/>}
    {area === 'vocabulary' && <Vocabulary done={done}/>}
    {area === 'reading' && <>
      <p className="step">Short words · Adult review</p>
      <p className="reading-text">{decodableText}</p>
      <Speech kind="sentence" text={decodableText} label="Hear the passage"/>
      <Quiz questions={activities.reading} onComplete={done}/>
      <ReadingPractice comprehension={false} done={done}/>
    </>}
    {area === 'writing' && <Writing done={done}/>}
    {area === 'sentences' && <><OrderPractice {...orderActivities.sentences} onComplete={done}/><SentenceLibrary done={done}/></>}
    {area === 'stories' && <>
      <CoreReader/>
      <Link className="story-cover" href={`/learn/stories/${appleStory.id}`}>
        <Image src={artwork.garden} width={623} height={414} sizes="(max-width: 760px) 100vw, 400px" alt=""/>
        <div><h2>{appleStory.title}</h2><p>Six illustrated scenes with words to explore.</p><span>Open story <ArrowRight size={18}/></span></div>
      </Link>
      <Link className="story-cover" href={`/learn/stories/${morningStory.id}`}>
        <Image src="/foundation/wake.webp" width={620} height={410} sizes="(max-width: 760px) 100vw, 400px" alt=""/>
        <div><h2>{morningStory.title}</h2><p>{morningStory.objective}</p><span>Open story <ArrowRight size={18}/></span></div>
      </Link>
      {vacationStories.map(story => <Link key={story.id} className="story-cover" href={`/learn/stories/${story.id}`}>
        <Image src={`/curriculum/${story.scenes[0][1]}.webp`} width={500} height={335} sizes="(max-width: 760px) 100vw, 400px" alt=""/>
        <div><h2>{story.title}</h2><p>{story.objective}</p><span>Open story <ArrowRight size={18}/></span></div>
      </Link>)}
      <Story/><OrderPractice {...orderActivities.stories} onComplete={done}/>
    </>}
    {area === 'speaking' && <><Speaking done={done}/><SpeakingPrompts done={done}/></>}
    {area === 'conversation' && <>
      <ConversationPractice done={done}/>
      <p className="step">Buying fruit · Role-play</p>
      <p>Take one turn as the customer. Ask a tutor to play the shopkeeper for another turn.</p>
      <Quiz questions={activities.conversation.map(question => ({ ...question, audio: question.prompt.replace('Shopkeeper: ', ''), audioKind: 'dialogue' as const }))} onComplete={done}/>
    </>}
    {area === 'understanding' && <><ReadingPractice comprehension done={done}/><Story/><Quiz questions={activities.understanding} onComplete={done}/></>}
    <FoundationGuide area={area} onComplete={done}/>
    {completed.includes(area) && <p className="completion"><Check size={17}/> Practice saved in this browser</p>}
  </section>;
}

function Alphabet({ done }: { done: () => void }) {
  const [index, setIndex] = useState(0);
  const [mode, setMode] = useState<'explore' | 'match' | 'trace'>('explore');
  const [positionFilter,filter]=useState('All');
  const entry = vacationAlphabet[index];
  const words = entry.words;
  const sounds = draftSoundExamples[entry.letter as keyof typeof draftSoundExamples];
  useEffect(() => {
    function openLinkedLetter() {
      const match = /^#letter-([A-Z])$/.exec(window.location.hash);
      if (!match) return;
      const linkedIndex = vacationAlphabet.findIndex(item => item.letter === match[1]);
      if (linkedIndex < 0) return;
      setIndex(linkedIndex);
      setMode('explore');
      filter('All');
    }
    openLinkedLetter();
    window.addEventListener('hashchange', openLinkedLetter);
    return () => window.removeEventListener('hashchange', openLinkedLetter);
  }, []);

  const questions = alphabet.map(({ letter }, position) => ({
    id: letter, prompt: `Which small letter matches ${letter}?`, answer: letter.toLowerCase(),
    options: choices(position).map(choice => alphabet[choice].letter.toLowerCase()),
    audio: prompts.matching,
    hint: `Look for the shape of ${letter.toLowerCase()}.`,
  }));

  return <>
    <div className="actions">
      <button type="button" aria-pressed={mode === 'explore'} onClick={() => setMode('explore')}>Explore letters</button>
      <button type="button" aria-pressed={mode === 'match'} onClick={() => setMode('match')}>Match capital and small letters</button>
      <button type="button" aria-pressed={mode === 'trace'} onClick={() => setMode('trace')}>Trace letters</button>
    </div>
    <div className="letters" aria-label="Select a letter">
      {alphabet.map(({ letter }, position) => <button type="button" key={letter} aria-pressed={position === index} onClick={() => { setIndex(position); filter('All'); }}>{letter}</button>)}
    </div>
    {mode === 'trace' ? <Trace key={entry.letter} letter={entry.letter + ' ' + entry.letter.toLowerCase()}/> :
      mode === 'match' ? <Quiz questions={questions} onComplete={done} singleRecording/> : <>
      <div className="letter-display">
        <div className="letterform pair" aria-label={`Capital and small ${entry.letter}`}>{entry.letter} <span>{entry.letter.toLowerCase()}</span></div>
        <div><p className="step">Letter name</p><Speech key={entry.letter} kind="letter-name" text={entry.letter} label="Hear letter name" singleRecording/></div>
      </div>
      <h2>{entry.letter === 'X' ? 'Words with X' : `Words that start with ${entry.letter}`}</h2>
      <p className="muted">{entry.letter === 'X' ? 'Find the highlighted X in each word.' : `Look at ${entry.letter}, say its name, then listen to and repeat each word.`}</p>
      {entry.letter==='X'&&<label className="field">X position<select value={positionFilter} onChange={e=>filter(e.target.value)}>{['All','Beginning','Inside','End'].map(p=><option key={p}>{p}</option>)}</select></label>}
      <div className="alphabet-words" aria-label="Spelling examples">
        {words.filter(w=>positionFilter==='All'||w.position===positionFilter).map(item => {
          const position = item.position === 'End' ? item.word.length - 1 : item.word.toUpperCase().indexOf(entry.letter);
          return <article className="alphabet-word" key={item.word}>
            <FoundationPicture word={item.word}/>
            <strong>{item.word.slice(0, position)}<mark className="alphabet-letter-mark">{item.word[position]}</mark>{item.word.slice(position + 1)}</strong>
            {entry.letter === 'X' && <span className="muted">{item.position}</span>}
            <Speech text={item.word} label={`Hear ${item.word}`} singleRecording/>
            <details><summary>Meaning and example</summary>
              {item.malayalam && <><p lang="ml">{item.malayalam}</p>
                <Speech kind="malayalam" locale="ml-IN" text={item.malayalam} label="Hear Malayalam meaning" singleRecording/></>}
              <p>{item.sentence}</p>
              {item.sentence && <Speech kind="sentence" text={item.sentence} label="Hear the example sentence" singleRecording/>}
              <p className="muted">{item.phonics}</p>
            </details>
          </article>;
        })}
      </div>
      <details key={entry.letter} className="foundation-guide">
        <summary>Letter sounds for tutors</summary><p>{soundNotes[index]}</p>
        <div className="sound-examples">
          {sounds.map(([sound, word, position, grapheme]) => <article key={word} className="tile">
            <strong>/{sound}/ · {word}</strong>
            <p>{grapheme ?? entry.letter} · {position === 'initial' ? 'beginning' : position === 'final' ? 'end' : 'inside the word'}</p>
            <Speech kind="phoneme" text={sound} label={`Hear /${sound}/`} singleRecording/>
          </article>)}
        </div>
      </details>
    </>}
  </>;
}

function WordWorkshop({ done }: { done: () => void }) {
  const [index, setIndex] = useState(0);
  const [mode, setMode] = useState<'blend' | 'spell' | 'transfer'>('blend');
  const [taught, setTaught] = useState('');
  const [used, setUsed] = useState<string[]>([]);
  const words = eligibleWords(shortWords, taught || 'abcdefghijklmnopqrstuvwxyz');
  const word = words[index];
  const fresh = eligibleWords(transferWords, taught, used)[0];
  const [attempt, setAttempt] = useState('');
  const letters = word?.graphemes ?? [];
  return <>
    <div className="actions">
      <button type="button" aria-pressed={mode === 'blend'} onClick={() => setMode('blend')}>Blend sounds</button>
      <button type="button" aria-pressed={mode === 'spell'} onClick={() => setMode('spell')}>Build the spelling</button>
      <button type="button" aria-pressed={mode === 'transfer'} onClick={() => setMode('transfer')}>Read a fresh word</button>
    </div>
    <label className="field">Taught mappings
      <input value={taught} maxLength={26} onChange={event => {
        setTaught(event.target.value.toLowerCase().replace(/[^a-z]/g, '')); setIndex(0); setAttempt('');
      }} placeholder="e.g. matsp"/>
    </label>
    {mode === 'transfer' ? fresh ? <>
      <p>Read this word aloud before hearing the model.</p>
      <p className="big-word">{fresh.word}</p>
      {attempt !== fresh.word ? <button type="button" onClick={() => setAttempt(fresh.word)}>I tried it aloud</button> : <>
        <Speech text={fresh.word} label="Hear the transfer model" recordingOnly/>
        <button type="button" onClick={() => { setUsed([...used, fresh.word]); setAttempt(''); }}>Next fresh word</button>
      </>}
    </> : <p role="status">Select additional taught mappings for a new eligible word.</p> : !word ? <p>No words match these taught mappings.</p> : mode === 'blend' ? <>
      <p>Say each sound with a tutor, then put the word together.</p>
      <Blend key={word.word} word={word}/>
    </> : <div key={word.word}>
      <Speech text={word.word} label="Hear the word to spell" singleRecording/>
      <OrderPractice prompt={prompts.spelling} tiles={[letters[2], letters[0], letters[1]]}
        answer={letters} hint={`The first letter is ${letters[0]}. Ask a tutor to say the word if audio is unavailable.`} onComplete={done}/>
    </div>}
    {mode !== 'transfer' && word && <>
      <label className="field">Word family <select value={word.family} onChange={event => setIndex(words.findIndex(entry => entry.family === event.target.value))}>
        {[...new Set(words.map(entry => entry.family))].map(family => <option key={family}>{family}</option>)}
      </select></label>
      <Pager index={index} total={words.length} change={setIndex} label="word"/>
    </>}
  </>;
}

function Blend({ word }: { word: typeof shortWords[number] }) {
  const [blended, setBlended] = useState(false);
  const entry = vocabulary.find(item => item.word === word.word);
  return <>
    <div className={`sound-row ${blended ? 'blended' : ''}`}>
      {word.word.split('').map((letter, index) => <div className="sound-tile" key={index}>
        <strong className="letterform">{letter}</strong>
        <Speech kind="phoneme" text={word.sounds[index]} label={`Hear /${word.sounds[index]}/`} compact/>
      </div>)}
    </div>
    <button type="button" className="primary" onClick={() => setBlended(!blended)}>{blended ? 'Separate letters' : 'Blend letters'}</button>
    <p className="muted">Individual sounds require approved recordings.</p>
    {blended && <div className="vocab-feature">
      {entry?.imageId ? <Picture id={entry.imageId} word={word.word}/> : <FoundationPicture word={word.word}/>}
      <div><p className="big-word">{word.word}</p><Speech text={word.word} label="Hear the whole word" singleRecording/>
        {entry?.sentence && <><p>{entry.sentence}</p><Speech text={entry.sentence} kind="sentence" compact/></>}
      </div>
    </div>}
  </>;
}

const pictured = vocabulary.filter(item => item.imageId);

const expandedCategories = [...new Set(expandedVocabulary.map(item => item.category))];

function Vocabulary({ done }: { done: () => void }) {
  const [category, setCategory] = useState('With pictures');
  const [index, setIndex] = useState(0);
  const [mode, setMode] = useState<'library' | 'picture' | 'memory'>('library');
  const [search, setSearch] = useState('');
  const regular = category === 'With pictures' ? pictured : expandedVocabulary.filter(item => item.category === category);
  const entries = search.trim() ? expandedVocabulary.filter(item => item.word.includes(search.trim().toLowerCase())) : regular;
  const entry = entries[index];
  return <>
    <div className="actions">
      <button type="button" aria-pressed={mode === 'library'} onClick={() => setMode('library')}>Word library</button>
      <button type="button" aria-pressed={mode === 'picture'} onClick={() => setMode('picture')}>Picture match</button>
      <button type="button" aria-pressed={mode === 'memory'} onClick={() => setMode('memory')}>Memory cards</button>
    </div>
    {mode === 'memory' ? <MemoryPractice onComplete={done}/> : mode === 'picture' ? <PictureMatch done={done}/> : <>
      <label className="field">Category
        <select value={category} onChange={event => { setCategory(event.target.value); setSearch(''); setIndex(0); }}>
          {['With pictures', ...vocabularyCategories, ...expandedCategories.filter(item => !vocabularyCategories.includes(item))].map(item => <option key={item}>{item}</option>)}
        </select>
      </label>
      <label className="field">Find an English word
        <input type="search" value={search} onChange={event => { setSearch(event.target.value); setIndex(0); }}/>
      </label>
      {!entry ? <p>No matching words.</p> : <>
      <div className="vocab-feature" key={entry.id}>
        {entry.imageId ? <Picture id={entry.imageId} word={entry.word} allowModel/> : <FoundationPicture word={entry.word}/>}
        <div>
          <h2 className="big-word">{entry.word}</h2>
          {entry.partOfSpeech && <p className="muted">{entry.partOfSpeech}</p>}
          {entry.meaningMl && <><p className="malayalam" lang="ml">{entry.meaningMl}</p><Speech text={entry.meaningMl} kind="malayalam" locale="ml-IN" label="Hear Malayalam meaning" compact recordingOnly/></>}
          <Speech text={entry.word} recordingOnly/>
          {entry.sentence && <><p>{entry.sentence}</p><Speech text={entry.sentence} kind="sentence" label="Hear sentence" recordingOnly/></>}
        </div>
      </div>
      <Pager index={index} total={entries.length} change={setIndex} label="word"/>
      </>}
    </>}
  </>;
}

function PictureMatch({ done }: { done: () => void }) {
  const [index, setIndex] = useState(0);
  const entry = pictured[index];
  const options = [index, (index + 2) % pictured.length, (index + 5) % pictured.length]
    .sort((a, b) => a - b).map(position => pictured[position].word);
  return <>
    {entry.imageId ? <Picture key={entry.id} word={entry.meaningMl ?? entry.word} id={entry.imageId}/> : <FoundationPicture key={entry.id} word={entry.word}/>}
    <Quiz key={entry.id} questions={[{ id: entry.id, prompt: prompts.picture, options,
      answer: entry.word, hint: 'Think of where you might see it. Ask a tutor to describe the picture.' }]} onComplete={done}/>
    <Pager index={index} total={pictured.length} change={setIndex} label="picture"/>
  </>;
}

function Writing({ done }: { done: () => void }) {
  const [letter, setLetter] = useState('A');
  const [picture, setPicture] = useState('');
  const [label, writeLabel] = useState('');
  const options = [...alphabet.flatMap(({ letter }) => [letter, letter.toLowerCase()]), ...shortWords.map(word => word.word), ...sentenceLibrary];
  return <>
    <label className="field print-hide">Picture-label prompt
      <select value={picture} onChange={event => { setPicture(event.target.value); writeLabel(''); }}>
        <option value="">Choose a picture or practise a model</option>
        {listeningPictures.map((word, index) => <option value={word} key={word}>Picture {index + 1}</option>)}
      </select>
    </label>
    {picture ? <>
      <div className="task-picture" role="img" aria-label={picture}><FoundationPicture word={picture}/></div>
      <p>Write a label for this picture. Ask your tutor to check what you wrote.</p>
      <label className="field print-hide">Type a label instead
        <input value={label} maxLength={80} onChange={event => writeLabel(event.target.value)}/>
      </label>
      {label && <p className="print-only">{label}</p>}
      <Trace key={picture} letter=""/>
    </> : <>
    <label className="field print-hide">Letter or word <select value={letter} onChange={event => setLetter(event.target.value)}>
      {options.map(value => <option key={value}>{value}</option>)}
    </select></label>
    <Speech kind="instruction" text={prompts.writing} label="Hear writing instructions" compact/>
    <Trace key={letter} letter={letter}/>
    </>}
    <button type="button" className="primary print-hide" onClick={done}>Finish writing practice</button>
  </>;
}

function Story() {
  return <div className="story">
    <h2>Anu’s rainy afternoon</h2>
    <p>{oralStory}</p>
    <Speech text={oralStory} kind="story" label="Hear the story"/>
  </div>;
}

function Speaking({ done }: { done: () => void }) {
  return <>
    <div className="vocab-feature">
      <Picture id="mango" word="Mango"/>
      <div>
        <h2>Describe the mango</h2>
        <p>{prompts.speaking}</p>
        <Speech kind="instruction" text={prompts.speaking} label="Hear speaking instructions" compact/>
        <Speech text="Mango" label="Hear mango"/>
        <Speech text="This is a mango." kind="sentence" label="Hear example sentence"/>
        <details><summary>Need a starting phrase?</summary><p>The mango is…</p></details>
      </div>
    </div>
    <button type="button" className="primary" onClick={done}>Finish speaking practice</button>
  </>;
}

function Pager({ index, total, change, label }: { index: number; total: number; change: (index: number) => void; label: string }) {
  return <div className="actions pager">
    <button type="button" disabled={index === 0} onClick={() => change(index - 1)}><ArrowLeft size={17}/> Previous</button>
    <span aria-live="polite">{index + 1} of {total}</span>
    <button type="button" disabled={index === total - 1} onClick={() => change(index + 1)}>Next {label} <ArrowRight size={17}/></button>
  </div>;
}

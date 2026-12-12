'use client';

import { useState } from 'react';
import { Check, ChevronRight, Lightbulb, RotateCcw } from 'lucide-react';
import { hasCorrectOrder } from '../lib/activities.mjs';
import { prompts } from '../lib/audio-assets/requirements.mjs';
import { Speech } from './Speech';
import type { SpeechKind } from '../lib/audio';

type Question = { id: string; prompt: string; options: string[]; answer: string; hint: string; audio?: string; audioKind?: SpeechKind };

export function Quiz({ questions, onComplete, prepared = true, singleRecording = false }: { questions: Question[]; onComplete?: () => void; prepared?: boolean; singleRecording?: boolean }) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState('');
  const [hint, setHint] = useState(false);
  const question = questions[index];
  const correct = selected === question.answer;
  const finished = correct && index === questions.length - 1;

  function select(option: string) {
    setSelected(option);
    if (option === question.answer && index === questions.length - 1) onComplete?.();
  }

  function advance() {
    setIndex(finished ? 0 : index + 1);
    setSelected('');
    setHint(false);
  }

  return <div className="practice">
    <p className="step">Question {index + 1} of {questions.length}</p>
    <h3>{question.prompt}</h3>
    <Speech prepared={prepared} singleRecording={singleRecording} kind={question.audioKind ?? 'instruction'} text={question.audio ?? question.prompt} label={question.audioKind === 'dialogue' ? 'Hear the dialogue' : 'Play instruction'} compact/>
    {question.audio && <details><summary>Read the instruction</summary><p>{question.audio}</p></details>}
    {question.audioKind === 'dialogue' && correct && <Speech prepared={prepared} kind="dialogue" text={question.answer} label="Hear the response" compact/>}
    <div className="choices" aria-label="Answer choices">
      {question.options.map(option => <button type="button" key={option} disabled={correct}
        className={selected === option ? (correct ? 'correct' : 'attempted') : ''} onClick={() => select(option)}>{option}</button>)}
    </div>
    <div className="actions">
      <button type="button" className="quiet" aria-expanded={hint} onClick={() => setHint(value => !value)}><Lightbulb size={17}/> Hint</button>
      {correct && <button type="button" className="primary" onClick={advance}>{finished ? 'Practice again' : 'Next question'}<ChevronRight size={17}/></button>}
    </div>
    {hint && <p className="callout">{question.hint}</p>}
    <p role="status" className="feedback">{finished ? 'Practice complete.' : correct ? 'You found it.' : selected ? 'Try another answer.' : ''}</p>
  </div>;
}

export function OrderPractice({ prompt, tiles, answer, hint, onComplete, prepared = true }: {
  prompt: string; tiles: string[]; answer: string[]; hint: string; onComplete?: () => void; prepared?: boolean;
}) {
  const [selected, setSelected] = useState<number[]>([]);
  const [result, setResult] = useState<'correct' | 'retry'>();
  const [showHint, setShowHint] = useState(false);

  function check() {
    const correct = hasCorrectOrder(selected.map(index => tiles[index]), answer);
    setResult(correct ? 'correct' : 'retry');
    if (correct) onComplete?.();
  }

  return <div className="practice">
    <h3>{prompt}</h3>
    <Speech prepared={prepared} kind="instruction" text={prompt} label="Play instruction" compact/>
    <p>Choose tiles in order. Select a tile again to remove it.</p>
    <div className="sequence" aria-label="Your sequence">
      {selected.length ? selected.map((tile, index) => <button key={tile} type="button" disabled={result === 'correct'}
        aria-label={`Remove ${tiles[tile]}, position ${index + 1}`}
        onClick={() => { setSelected(current => current.filter(item => item !== tile)); setResult(undefined); }}>{tiles[tile]}</button>) : <span>Chosen tiles appear here.</span>}
    </div>
    <div className="choices" aria-label="Available tiles">
      {tiles.map((tile, index) => <button key={index} type="button" disabled={selected.includes(index)} onClick={() => {
        setSelected(current => [...current, index]); setResult(undefined);
      }}>{tile}</button>)}
    </div>
    <div className="actions">
      <button type="button" className="primary" onClick={check} disabled={result === 'correct' || selected.length !== tiles.length}><Check size={17}/> Check order</button>
      <button type="button" onClick={() => { setSelected([]); setResult(undefined); setShowHint(false); }}><RotateCcw size={17}/> Reset</button>
      <button type="button" className="quiet" aria-expanded={showHint} onClick={() => setShowHint(value => !value)}><Lightbulb size={17}/> Hint</button>
    </div>
    {showHint && <p className="callout">{hint}</p>}
    <p role="status" className="feedback">{result === 'correct' ? 'Practice complete.' : result === 'retry' ? 'Try changing the order.' : ''}</p>
  </div>;
}

const cards = ['cat', 'bus', 'apple', 'cat', 'apple', 'bus'];

export function MemoryPractice({ onComplete }: { onComplete: () => void }) {
  const [flipped, setFlipped] = useState<number[]>([]);
  const [matched, setMatched] = useState<number[]>([]);
  const [hint, setHint] = useState(false);
  const mismatch = flipped.length === 2;
  const complete = matched.length === cards.length;

  function reveal(index: number) {
    if (flipped.length === 1 && cards[flipped[0]] === cards[index]) {
      const completed = [...matched, flipped[0], index];
      setMatched(completed);
      setFlipped([]);
      if (completed.length === cards.length) onComplete();
    } else setFlipped(current => [...current, index]);
  }

  return <div className="practice">
    <h3>Find the matching words</h3>
    <Speech kind="instruction" text={prompts.memory} label="Play instruction" compact/>
    <p>Turn over two cards. Remember where each word is when the cards are turned back.</p>
    <div className="memory-grid" aria-label="Memory cards">
      {cards.map((word, index) => {
        const open = flipped.includes(index) || matched.includes(index);
        return <button key={index} type="button" className={open ? 'revealed' : ''}
          aria-label={`Card ${index + 1}${open ? `: ${word}` : ''}`}
          disabled={open || mismatch} onClick={() => reveal(index)}>{open ? word : index + 1}</button>;
      })}
    </div>
    <div className="actions">
      {mismatch && <button type="button" className="primary" onClick={() => setFlipped([])}>Turn cards back</button>}
      <button type="button" aria-expanded={hint} className="quiet" onClick={() => setHint(!hint)}><Lightbulb size={17}/> Hint</button>
      <button type="button" onClick={() => { setFlipped([]); setMatched([]); setHint(false); }}><RotateCcw size={17}/> Start again</button>
    </div>
    {hint && <p className="callout">Say each card’s number with the word to help remember its place.</p>}
    <p role="status" className="feedback">{complete ? 'Practice complete.' : mismatch ? 'Those words are different. Turn the cards back when you’re ready.' : `${matched.length / 2} of 3 pairs found.`}</p>
  </div>;
}

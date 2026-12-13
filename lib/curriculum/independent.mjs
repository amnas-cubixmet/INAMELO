import { shortWords } from './sounds.mjs';
import { objects, pointingSentence } from '../foundation/lessons.mjs';

const wordMappings = new Map(shortWords.map(word => [word.word, word.graphemes]));

/** Exact short-word graphemes or separately taught whole words are required. */
export function readingPrerequisites(text) {
  const words = [...new Set(text.toLowerCase().match(/[a-z]+(?:['’][a-z]+)*/g) ?? [])];
  return {
    graphemes: [...new Set(words.flatMap(word => wordMappings.get(word) ?? []))],
    wholeWords: words.filter(word => !wordMappings.has(word)),
  };
}

export function readingReady(text, taught, taughtWords) {
  const { graphemes, wholeWords } = readingPrerequisites(text);
  const knownWords = new Set(taughtWords.toLowerCase().split(/[\s,]+/));
  return graphemes.every(letter => taught.includes(letter)) && wholeWords.every(word => knownWords.has(word));
}

const novelWords = 'bat rat fan pan cap lap rag tag sad mad hen ten vet let fed peg bin tin kit zip mop hop cot dot log bog bun fun hut mug pug'.split(' ');
export const transferWords = novelWords.filter(word => wordMappings.has(word)).map(word => ({
  id: 'transfer-' + word, word, graphemes: wordMappings.get(word), review: 'draft',
}));

// Each object gives a different oral transfer scene. Reuse the canonical recordings.
export const sentenceTransfer = objects.map(([object], index) => {
  const count = index % 3 === 1 ? 3 : 1;
  const far = index % 2 === 1;
  return { id: 'transfer-' + object, index, object, count, far, text: pointingSentence(objects[index], count > 1, far) };
});

export const sentenceCompletion = sentenceTransfer.map(({ id, index, count, far, text }) => {
  const words = text.split(' ');
  const letter = index % 3 === 2 && count === 1 ? 2 : 1;
  const answer = words[letter];
  words[letter] = '___';
  return {
    id: 'complete-' + id, index, count, far, text, answer, prompt: words.join(' '),
    options: letter === 2 ? ['a','an'] : ['is','are'],
  };
});

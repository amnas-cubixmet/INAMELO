import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import test from 'node:test';
import { areas } from '../lib/activities.mjs';
import { vacationAlphabet } from '../lib/curriculum/alphabet.mjs';
import { conversationLibrary } from '../lib/curriculum/communication.mjs';
import { curriculumPicture } from '../lib/curriculum/pictures.mjs';
import { programmeDays, sessionBlocks } from '../lib/curriculum/programme.mjs';
import { expandedVocabulary, listeningLibrary, phraseLibrary, readingLibrary, sentenceLibrary, speakingLibrary } from '../lib/curriculum/resources.mjs';
import { awarenessDrills, shortWords, vowelDrills } from '../lib/curriculum/sounds.mjs';
import { vacationStories } from '../lib/curriculum/stories.mjs';
import { greetings, greetingScenes, objects, pointingQuestions, pointingSentence } from '../lib/foundation/lessons.mjs';

test('all 26 letters link to ten different words with examples, and X positions are explicit', () => {
  assert.equal(vacationAlphabet.map(({ letter }) => letter).join(''), 'ABCDEFGHIJKLMNOPQRSTUVWXYZ');
  for (const { letter, words } of vacationAlphabet) {
    assert.equal(new Set(words.map(({word}) => word)).size, 10);
    for (const item of words) {
      assert(item.word.toUpperCase().includes(letter));
      assert(item.sentence && /[.!?]$/.test(item.sentence));
      if (item.position === 'Beginning') assert.equal(item.word[0], letter);
      const picture = curriculumPicture(item.word);
      assert(picture, item.word);
      assert(existsSync(new URL('../public' + picture.source, import.meta.url)), picture.source);
    }
  }
  const positions = vacationAlphabet.find(entry => entry.letter === 'X').words.map(item => item.position);
  assert.deepEqual(positions.slice(0,3), ['Beginning','Beginning','End']);
  assert(positions.includes('Inside'));
});

test('the programme has ten days, supported activity assignments and a one-hour default with two breaks', () => {
  assert.deepEqual(programmeDays.map(day => day.day), Array.from({length:10}, (_,i) => i + 1));
  assert.equal(sessionBlocks.reduce((sum, [, minutes]) => sum + minutes, 0), 60);
  assert.equal(sessionBlocks.filter(([name]) => /break/i.test(name)).length, 2);
  assert.equal(programmeDays.map(day => day.letters).join(''), 'ABCDEFGHIJKLMNOPQRSTUVWXYZ');
  assert(programmeDays.slice(0,5).every(day => day.areas[0] === 'phonics'));
  for (const topic of ['alphabet','vowels-consonants','greetings','this-that','these-those']) {
    assert(programmeDays.slice(0,-1).some(day => day.areas.includes(topic)), topic);
  }
  for (const day of programmeDays) {
    assert(day.areas.length);
    day.areas.forEach(id => assert(areas.some(area => area.id === id), id));
    assert(day.objective && day.check);
  }
});

test('expanded libraries meet text inventory targets and choices are unambiguous structurally', () => {
  const unique = (list, target) => assert(list.length >= target && new Set(list).size === list.length);
  unique(expandedVocabulary.map(entry => entry.word.toLowerCase()), 500);
  unique(shortWords.map(entry => entry.word), 100);
  unique(greetings.map(entry => entry.text), 30);
  unique(greetingScenes.map(entry => entry.id), 15);
  unique(conversationLibrary.map(entry => entry.id), 25);
  unique(listeningLibrary.map(entry => entry.instruction), 60);
  unique(phraseLibrary, 60);
  unique(sentenceLibrary, 100);
  unique(readingLibrary.map(entry => entry.text), 20);
  unique(speakingLibrary.map(entry => entry.prompt), 60);
  for (const entry of shortWords) assert.equal(entry.sounds.length, 3);
  const questions = readingLibrary.flatMap(passage => passage.questions);
  unique(questions.map(question => question.id), 100);
  unique(vowelDrills.map(question => question.id), 50);
  for (const { options, answer } of [...questions, ...vowelDrills, ...awarenessDrills]) {
    assert.equal(options.filter(option => option === answer).length, 1);
    assert.equal(new Set(options).size, options.length);
  }
  for (const item of listeningLibrary) {
    assert(item.sequence.every(word => item.choices.includes(word)));
    assert.equal(new Set(item.choices).size, item.choices.length);
    for (const word of item.choices) assert(curriculumPicture(word), word);
  }
  for (const story of vacationStories) {
    assert(story.scenes.length >= 3);
    for (const [, image] of story.scenes) assert(existsSync(new URL(`../public/curriculum/${image}.webp`, import.meta.url)), image);
  }
});

test('demonstratives pair each unique scene with the correct article, verb and plural', () => {
  assert(objects.length >= 20);
  assert(pointingQuestions.length >= 80);
  assert.equal(new Set(pointingQuestions.map(({object,many,far}) => `${object}-${many}-${far}`)).size, pointingQuestions.length);
  assert.equal(pointingSentence(objects[0],false,false),'This is an apple.');
  const box = objects.find(object => object[0] === 'box');
  assert.equal(pointingSentence(box,true,true),'Those are boxes.');
  const butterfly = objects.find(object => object[0] === 'butterfly');
  assert.equal(pointingSentence(butterfly,true,false),'These are butterflies.');
});

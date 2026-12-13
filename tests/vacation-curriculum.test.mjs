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
  assert(programmeDays.every(day=>day.letters==='ABCDEFGHIJKLMNOPQRSTUVWXYZ'));
  assert(programmeDays.every(day=>day.blocks.length===8 && day.items.length===6));
  for(const day of programmeDays){
    assert.equal(day.blocks.reduce((n,b)=>n+b.minutes,0),60);
    assert.equal(day.blocks[3].minutes,3);
    assert.equal(day.blocks[5].minutes,3);
    assert(day.blocks.every(b=>b.cue && b.title));
    assert(day.routes.length===3 && day.creative);
  }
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

import { eligibleWords } from '../lib/curriculum/programme.mjs';
import { coreStories, listeningSeeds, sentenceSeeds } from '../lib/curriculum/blueprint.mjs';
import { sessionTasks } from '../lib/curriculum/tasks.mjs';
import { audioKey } from '../lib/audio-assets/requirements.mjs';
import { readFileSync } from 'node:fs';
import { conversationVisual } from '../lib/curriculum/communication.mjs';

test('every day has connected seeds, local instructions, valid options and real picture sources',()=>{
 const manifest=JSON.parse(readFileSync(new URL('../lib/audio-assets/manifest.json',import.meta.url)));
 const clip=(kind,text)=>assert(manifest[audioKey(kind,text)]?.pack,text);
 const picture=path=>assert(existsSync(new URL('../public'+path,import.meta.url)),path);
 assert.equal(new Set(sessionTasks.map(t=>t.id)).size,60);
 assert.equal(new Set(programmeDays.flatMap(d=>d.blocks.map(b=>b.id))).size,80);
 for (const day of programmeDays) for(const seed of day.items) {
   const task=sessionTasks.find(t=>t.id===seed.id);
   assert(task?.hint&&task.prompt&&seed.key&&day.blocks[seed.block-1]);
   clip('instruction',task.audio||task.prompt);
   if(task.word)clip('word',task.word);
   if(task.options)assert(task.answer.split(' ').every(s=>task.options.includes(s)));
   for(const word of task.pictures?task.options:[task.picture].filter(Boolean))picture(curriculumPicture(word).source);
 }
 for(const word of vacationAlphabet.flatMap(a=>a.words)) {
   clip('word',word.word);clip('malayalam',word.malayalam);clip('sentence',word.sentence);
 }
 assert.equal(sentenceSeeds.length,48);
 assert.equal(listeningSeeds.length,40);
 for(const instruction of listeningSeeds)clip('instruction',instruction);
 for(const story of coreStories){
   assert.equal(story.lines.length,4);assert.equal(story.questions.length,4);
   story.lines.forEach(line=>clip('story',line));
   story.questions.forEach(([q,a])=>{assert(a);clip('instruction',q)});
 }
 picture('/curriculum/core.webp');
 for(const scene of conversationLibrary)picture(conversationVisual(scene.id));
});
test('independent transfer excludes untaught patterns and used words',()=>{
 const pool=eligibleWords(shortWords,'mats',['mat']);
 assert(pool.some(t=>t.word==='sat'));
 assert(!pool.some(t=>['sit','mat'].includes(t.word)));
 assert.equal(eligibleWords(shortWords,'').length,0);
});

test('independent reading and sentence practice validate prerequisites and grammatical choices', async () => {
  const { readingPrerequisites, readingReady, sentenceCompletion, sentenceTransfer, transferWords } =
    await import('../lib/curriculum/independent.mjs');
  assert.deepEqual(readingPrerequisites('A cat sat.'), { graphemes: ['c', 'a', 't', 's'], wholeWords: ['a'] });
  assert.equal(readingReady('A cat sat.', 'cats', ''), false);
  assert.equal(readingReady('A cat sat.', 'cat', 'a'), false);
  assert.equal(readingReady('A cat sat.', 'cats', 'a'), true);
  assert.equal(readingReady('She sees the sky.', 'abcdefghijklmnopqrstuvwxyz', ''), false);
  assert.ok(transferWords.length >= 20);
  assert.equal(new Set(transferWords.map(item => item.id)).size, transferWords.length);
  assert.ok(sentenceCompletion.length >= 20 && sentenceTransfer.length >= 20);
  for (const item of sentenceCompletion) {
    assert.ok(item.options.includes(item.answer));
    assert.equal(item.prompt.replace('___', item.answer), item.text);
  }
});

test('new vocabulary atlas entries map to unique pictures, meanings and local audio', async () => {
  const { audioKey } = await import('../lib/audio-assets/requirements.mjs');
  const { createHash } = await import('node:crypto');
  const { readFileSync } = await import('node:fs');
  const root = new URL('../', import.meta.url);
  const manifest = JSON.parse(readFileSync(new URL('lib/audio-assets/manifest.json', root)));
  const assets = JSON.parse(readFileSync(new URL('docs/asset-manifest.json', root)));
  const asset = assets.find(item => item.id === 'vocabulary-nature-atlas');
  const pictures = expandedVocabulary.filter(item => curriculumPicture(item.word)?.source === asset.path);
  assert.equal(pictures.length, 25);
  assert.equal(new Set(pictures.map(item => JSON.stringify(curriculumPicture(item.word)))).size, 25);
  assert.equal(asset.sha256, createHash('sha256').update(readFileSync(new URL('public' + asset.path, root))).digest('hex'));
  for (const word of pictures) {
    assert.ok(word.partOfSpeech);
    for (const [kind, text] of [['word', word.word], ['sentence', word.sentence], ['malayalam', word.meaningMl]]) {
      assert.ok(manifest[audioKey(kind, text)]?.pack, kind + ': ' + text);
    }
  }
});

import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { alphabetVocabulary } from '../lib/foundation/words.mjs';
import { teaching, greetings, objects, pointingSentence, phonicsGroups } from '../lib/foundation/lessons.mjs';
import { audioKey } from '../lib/audio-assets/requirements.mjs';
import { alphabetPicture } from '../lib/alphabet-pictures.mjs';

const manifest = JSON.parse(await readFile(new URL('../lib/audio-assets/manifest.json', import.meta.url), 'utf8'));

test('all new alphabet, dialogue and demonstrative recordings have bundled audio', async () => {
  assert.equal(Object.keys(teaching).length, 6);
  assert.equal(alphabetVocabulary.length, 26);
  assert.equal(alphabetVocabulary.flatMap(entry => entry.words).length, 131);
  assert.equal(greetings.length, 30);
  for (const entry of alphabetVocabulary) for (const item of entry.words) {
    for (const [kind, text] of [['word',item.word], ['sentence',item.sentence], ['malayalam',item.malayalam]]) {
      assert(manifest[audioKey(kind, text)]?.pack, kind + ' ' + text);
    }
    if (!alphabetPicture(item.word)) {
      await readFile(new URL('../public/foundation/' + item.word.toLowerCase() + '.webp', import.meta.url));
    }
  }
  for (const greeting of greetings) assert(manifest[audioKey('dialogue',greeting.text)]?.pack);
  for (const object of objects) for (const many of [false,true]) for (const far of [false,true]) {
    assert(manifest[audioKey('sentence',pointingSentence(object,many,far))]?.pack);
  }
  for (const group of phonicsGroups) for (const item of group.words) {
    assert(manifest[audioKey('word',item[0])]?.pack);
    assert.equal((item[2] ?? item[0].split('')).length, item[1].length);
  }
  assert.equal(pointingSentence(objects[0], false, false),'This is an apple.');
  assert.equal(pointingSentence(objects[0], false, true),'That is an apple.');
  assert.equal(pointingSentence(objects[0], true, false),'These are apples.');
  assert.equal(pointingSentence(objects[0], true, true),'Those are apples.');
});

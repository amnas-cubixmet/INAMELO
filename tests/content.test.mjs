import { readFile, access } from 'node:fs/promises';
import test from 'node:test';
import assert from 'node:assert/strict';
import { alphabet, choices, cvc } from '../lib/content.mjs';
import { activities, areas, draftSoundExamples, hasCorrectOrder, orderActivities } from '../lib/activities.mjs';
import { vocabulary } from '../lib/vocabulary.mjs';

test('all letters have five distinct spelling examples, mappings and valid matching options', () => {
  assert.equal(alphabet.map(item => item.letter).join(''), 'ABCDEFGHIJKLMNOPQRSTUVWXYZ');
  for (const [index, item] of alphabet.entries()) {
    assert.equal(new Set(item.words).size, 5);
    assert(draftSoundExamples[item.letter].length > 0);
    assert.equal(new Set(choices(index)).size, 3);
    assert(choices(index).includes(index));
  }
  assert.deepEqual(draftSoundExamples.X.map(sound => sound[2]), ['final','medial']);
  assert.equal(draftSoundExamples.C.length, 2);
  for (const item of cvc) assert.equal(item.word.length, item.sounds.length);
});

test('vocabulary records are unique, remain in draft and reference local images', async () => {
  assert(vocabulary.length >= 300);
  assert.equal(new Set(vocabulary.map(item => item.id)).size, vocabulary.length);
  for (const item of vocabulary) {
    assert.equal(item.status, 'draft');
    if (item.imageId) {
      assert(item.meaningMl && item.sentence);
      await access(new URL(`../public/art/${item.imageId}.webp`, import.meta.url));
    }
  }
});

test('activities define distinct options, one correct answer and complete order validation', () => {
  assert.equal(new Set(areas.map(item => item.id)).size, 12);
  for (const questions of Object.values(activities)) {
    for (const { options, answer, hint } of questions) {
      assert(hint);
      assert.equal(options.filter(option => option === answer).length, 1);
      assert.equal(new Set(options).size, options.length);
    }
  }
  for (const { tiles, answer } of Object.values(orderActivities)) {
    assert.deepEqual([...tiles].sort(), [...answer].sort());
    assert(hasCorrectOrder(answer, answer));
    assert(!hasCorrectOrder(answer.slice(1), answer));
    assert(!hasCorrectOrder([...answer].reverse(), answer));
  }
});

test('the original apple model is an embedded glTF 2.0 binary', async () => {
  const buffer = await readFile(new URL('../public/models/apple.glb', import.meta.url));
  assert.equal(buffer.subarray(0,4).toString(), 'glTF');
  assert.equal(buffer.readUInt32LE(4), 2);
  assert.equal(buffer.readUInt32LE(8), buffer.length);
  const gltf = JSON.parse(buffer.subarray(20, 20 + buffer.readUInt32LE(12)).toString());
  assert.equal(gltf.asset.version, '2.0');
  assert(gltf.meshes[0].primitives.length > 0);
  assert.equal(gltf.buffers[0].uri, undefined);
});

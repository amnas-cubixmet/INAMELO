import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
import test from 'node:test';
import { audioRequirements } from '../lib/audio-assets/requirements.mjs';
import { validMp3 } from '../lib/audio-assets/mp3.mjs';

const manifest = JSON.parse(await readFile(new URL('../lib/audio-assets/manifest.json', import.meta.url), 'utf8'));

test('audio coverage includes every requirement and each bundled clip has complete MP3 frames', async () => {
  assert.equal(Object.keys(manifest).length, audioRequirements.length);
  const packs = new Map();
  for (const { key, kind } of audioRequirements) {
    const entry = manifest[key];
    assert.equal(entry.id, createHash('sha256').update(key).digest('hex').slice(0,20));
    if (!entry.pack) {
      assert.equal(kind, 'phoneme');
      continue;
    }
    if (!packs.has(entry.pack)) {
      packs.set(entry.pack, await readFile(new URL(`../audio-packs/${entry.pack}.mp3pack`, import.meta.url)));
    }
    const bytes = packs.get(entry.pack).subarray(entry.offset, entry.offset + entry.length);
    assert.equal(bytes.length, entry.length, key);
    assert(validMp3(bytes), key);
  }
  assert.equal(Object.values(manifest).filter(clip => clip.kind === 'letter-name').length, 26);
  assert(!validMp3(Buffer.from('ID3 or a bogus mp3')));
});

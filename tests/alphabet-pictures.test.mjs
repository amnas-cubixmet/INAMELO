import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { alphabet } from '../lib/content.mjs';
import { alphabetPicture } from '../lib/alphabet-pictures.mjs';

test('every spelling example maps to its own local illustration tile', async () => {
  const cells = new Set();
  const files = new Set();
  for (const entry of alphabet) {
    for (const word of entry.words) {
      const picture = alphabetPicture(word);
      assert(picture, 'Missing illustration for ' + word);
      cells.add(`${picture.source}:${picture.x}:${picture.y}`);
      files.add(picture.source);
    }
  }
  assert.equal(cells.size, 130);
  for (const file of files) {
    const buffer = await readFile(new URL('../public' + file, import.meta.url));
    assert.equal(buffer.toString('ascii', 8, 12), 'WEBP');
  }
  assert.equal(alphabetPicture('new entry'), undefined);
});

import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
import test from 'node:test';
import { PGlite } from '@electric-sql/pglite';

test('PostgreSQL migration applies, seed is repeatable and draft cannot publish without review', async () => {
  const db = new PGlite();
  try {
    const migration = await readFile(new URL('../db/001_foundation.sql', import.meta.url), 'utf8');
    const seed = await readFile(new URL('../db/seed-fictional.sql', import.meta.url), 'utf8');
    await db.exec(migration);
    await db.exec(seed);
    await db.exec(seed);
    const { rows } = await db.query("SELECT count(*)::int AS total FROM inamelo.age_categories WHERE status = 'draft'");
    assert.equal(rows[0].total, 6);
    await db.exec("INSERT INTO inamelo.content VALUES ('test-story', 'story', 'Draft story', 'junior-foundation')");
    await db.exec("INSERT INTO inamelo.content_versions (content_id, version, payload) VALUES ('test-story', 1, '{}')");
    await assert.rejects(db.exec("UPDATE inamelo.content_versions SET status = 'published' WHERE content_id = 'test-story'"), /check constraint/);
    await db.exec("CREATE ROLE preview_reader");
    await db.exec("SET ROLE preview_reader");
    await assert.rejects(db.query("SELECT * FROM inamelo.students"), /permission denied/);
    await db.exec("RESET ROLE");
  } finally {
    await db.close();
  }
});

test('existing foundation revisions survive the migration to all lessons and programme days', async () => {
  const db = new PGlite();
  try {
    for (const file of ['001_foundation.sql','004_foundation_modules.sql']) {
      await db.exec(await readFile(new URL('../db/' + file, import.meta.url), 'utf8'));
    }
    await db.exec("INSERT INTO inamelo.foundation_module_drafts (module_id, revision, draft) VALUES ('phonics', 1, '{}')");
    await db.exec(await readFile(new URL('../db/005_curriculum_templates.sql', import.meta.url), 'utf8'));
    await db.exec("INSERT INTO inamelo.foundation_module_drafts (module_id, revision, draft) VALUES ('reading', 1, '{}'), ('programme-day-10', 1, '{}')");
    await assert.rejects(db.exec("INSERT INTO inamelo.foundation_module_drafts (module_id, revision, draft) VALUES ('programme-day-11', 1, '{}')"), /check constraint/);
    const result = await db.query('SELECT module_id FROM inamelo.foundation_module_drafts ORDER BY module_id');
    assert.deepEqual(result.rows.map(row => row.module_id), ['phonics','programme-day-10','reading']);
  } finally {
    await db.close();
  }
});

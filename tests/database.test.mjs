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

test('programme workspace scopes credentials to assigned learners and current guardian consent', async () => {
  const db = new PGlite();
  const tutor = '01000000-0000-4000-8000-000000000001';
  const guardian = '01000000-0000-4000-8000-000000000002';
  const child = '01000000-0000-4000-8000-000000000003';
  const other = '01000000-0000-4000-8000-000000000004';
  const consent = '01000000-0000-4000-8000-000000000005';
  const tutorCode = 'a'.repeat(64);
  const guardianCode = 'b'.repeat(64);
  const expired = 'c'.repeat(64);
  try {
    for (const file of ['001_foundation.sql','seed-fictional.sql','006_programme_workspace.sql']) {
      await db.exec(await readFile(new URL('../db/' + file, import.meta.url), 'utf8'));
    }
    await db.query("INSERT INTO inamelo.accounts (id, identity_subject, role) VALUES ($1, 'test-tutor', 'tutor'), ($2, 'test-guardian', 'guardian')", [tutor, guardian]);
    await db.query("INSERT INTO inamelo.students (id, category_id, display_name) VALUES ($1, 'junior-foundation', 'Test child'), ($2, 'junior-foundation', 'Other child')", [child, other]);
    await db.query("INSERT INTO inamelo.tutors_students VALUES ($1, $2), ($1, $3)", [tutor, child, other]);
    await db.query("INSERT INTO inamelo.guardian_students VALUES ($1, $2)", [guardian, child]);
    await db.query("INSERT INTO inamelo.programme_credentials VALUES ($1,$2,now()+interval '1 hour',null), ($3,$4,now()+interval '1 hour',null), ($5,$2,now()-interval '1 hour',null)", [tutorCode,tutor,guardianCode,guardian,expired]);
    const permissions = async code => (await db.query('SELECT actor_role, student_id FROM inamelo.programme_access($1)', [code])).rows;
    assert.deepEqual(await permissions(tutorCode), []);
    await db.query("INSERT INTO inamelo.guardian_consents (id, guardian_id, student_id, purpose, policy_version, verification_reference, granted_at) VALUES ($1,$2,$3,'learning-data','test','fictional',now())", [consent,guardian,child]);
    assert.deepEqual(await permissions(tutorCode), [{ actor_role:'tutor', student_id:child }]);
    assert.deepEqual(await permissions(guardianCode), [{ actor_role:'guardian', student_id:child }]);
    assert.deepEqual(await permissions(expired), []);
    await db.query('UPDATE inamelo.guardian_consents SET revoked_at=now() WHERE id=$1', [consent]);
    assert.deepEqual(await permissions(tutorCode), []);
    assert.deepEqual(await permissions(guardianCode), []);
  } finally { await db.close(); }
});

test('module revision history backfills an existing published lesson and retains new drafts', async () => {
  const db = new PGlite();
  try {
    for (const file of ['001_foundation.sql','004_foundation_modules.sql','005_curriculum_templates.sql']) {
      await db.exec(await readFile(new URL('../db/' + file, import.meta.url), 'utf8'));
    }
    await db.exec(`INSERT INTO inamelo.foundation_module_drafts (module_id, revision, draft, published, published_revision, review_note)
      VALUES ('programme-day-1', 2, '{"objective":"draft"}', '{"objective":"live"}', 1, 'Previously reviewed')`);
    await db.exec(await readFile(new URL('../db/007_foundation_revision_history.sql', import.meta.url), 'utf8'));
    await db.exec(`UPDATE inamelo.foundation_module_drafts SET revision=3, draft='{"objective":"next"}' WHERE module_id='programme-day-1'`);
    const { rows } = await db.query("SELECT content->>'objective' AS objective FROM inamelo.foundation_module_history ORDER BY revision");
    assert.deepEqual(rows.map(row => row.objective), ['live', 'draft', 'next']);
    const current = await db.query('SELECT published_revision FROM inamelo.foundation_module_drafts');
    assert.equal(current.rows[0].published_revision, 1);
  } finally { await db.close(); }
});

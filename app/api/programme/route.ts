import { fingerprint, audioDatabase } from '../../../lib/audio-assets/storage';
import { programmeDays } from '../../../lib/curriculum/programme.mjs';
import { saveRequest, statusFor, statusIndex } from '../../../lib/programme/evidence';
import { z } from 'zod';

const headers = { 'Cache-Control': 'private, no-store', 'Vary': 'Authorization' };
function reply(data: unknown, status = 200) { return Response.json(data, { headers, status }); }
function credential(req: Request) {
  const key = req.headers.get('authorization')?.match(/^Bearer ([A-Za-z0-9_-]{43})$/)?.[1];
  return key ? fingerprint(Buffer.from(key)) : undefined;
}

export async function GET(req: Request) {
  const digest = credential(req);
  if (!digest) return reply({ error: 'Enter your programme access code.' }, 401);
  const db = audioDatabase();
  if (!db) return reply({ error: 'The protected workspace is unavailable.' }, 503);
  const student = new URL(req.url).searchParams.get('student');
  if (student && !z.uuid().safeParse(student).success) return reply({ error: 'Invalid learner.' }, 400);
  try {
    if (!student) {
      const learners = await db`SELECT student_id AS id, name, actor_role AS role FROM inamelo.programme_access(${digest}) ORDER BY name, student_id`;
      return learners.length ? reply({ learners }) : reply({ error: 'No currently authorized learner.' }, 403);
    }
    const [record] = await db`
      SELECT access.actor_role AS role, access.name, p.day, p.block, p.task,
        CASE WHEN access.actor_role = 'tutor' THEN p.teaching_route END AS teaching_route,
        CASE WHEN access.actor_role = 'tutor' THEN p.taught END AS taught,
        CASE WHEN access.actor_role = 'tutor' THEN p.goals END AS goals,
        CASE WHEN access.actor_role = 'tutor' THEN (
          SELECT COALESCE(jsonb_agg(attempt ORDER BY created_at), '[]')
          FROM (
            SELECT created_at, detail || jsonb_build_object('time', created_at, 'attempt',
              row_number() OVER (PARTITION BY activity_id ORDER BY created_at, a.id)) AS attempt
            FROM inamelo.programme_attempts a WHERE a.student_id = access.student_id
            ORDER BY created_at DESC LIMIT 250
          ) recent
        ) ELSE (
          SELECT COALESCE(jsonb_agg(status_row), '[]') FROM (
            SELECT DISTINCT ON (activity_id) activity_id AS id, status, created_at::date AS observed_on
            FROM inamelo.programme_attempts a WHERE a.student_id = access.student_id
            ORDER BY activity_id, created_at DESC, a.id DESC
          ) status_row
        ) END AS evidence
      FROM inamelo.programme_access(${digest}) access
      LEFT JOIN inamelo.programme_positions p USING (student_id)
      WHERE access.student_id = ${student}
    `;
    return record ? reply({ record }) : reply({ error: 'No currently authorized learner.' }, 403);
  } catch { return reply({ error: 'The protected workspace is unavailable.' }, 503); }
}

export async function POST(req: Request) {
  const digest = credential(req);
  if (!digest) return reply({ error: 'Enter your programme access code.' }, 401);
  const parsed = saveRequest.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return reply({ error: 'Check the activity or observation fields.' }, 400);
  const db = audioDatabase();
  if (!db) return reply({ error: 'The protected workspace is unavailable.' }, 503);
  const data = parsed.data;
  const { day, block, task } = data.position;
  try {
    if (data.kind === 'position') {
      const rows = await db`
        INSERT INTO inamelo.programme_positions AS current_plan (student_id, day, block, task, teaching_route, taught, goals)
        SELECT student_id, ${day}, ${block}, ${task}, ${data.plan?.route ?? 1}, ${data.plan?.taught ?? ''}, ${data.plan?.goals ?? ''}
        FROM inamelo.programme_access(${digest}) WHERE student_id = ${data.student} AND actor_role = 'tutor'
        ON CONFLICT (student_id) DO UPDATE SET day = excluded.day, block = excluded.block, task = excluded.task,
          teaching_route = CASE WHEN ${!!data.plan} THEN excluded.teaching_route ELSE current_plan.teaching_route END,
          taught = CASE WHEN ${!!data.plan} THEN excluded.taught ELSE current_plan.taught END,
          goals = CASE WHEN ${!!data.plan} THEN excluded.goals ELSE current_plan.goals END
        RETURNING student_id
      `;
      return rows.length ? reply({ saved: true }) : reply({ error: 'Tutor access required for this learner.' }, 403);
    }
    const seed = programmeDays[day - 1].items[task];
    if (seed?.id !== data.evidence.id) return reply({ error: 'Observation does not match the selected task.' }, 400);
    const detail = { ...data.evidence, block: programmeDays[day - 1].blocks[block].id, skill: seed.skill };
    const status = statusFor[statusIndex(detail.level)];
    const [result] = await db`
      WITH permitted AS (
        SELECT actor_id, student_id FROM inamelo.programme_access(${digest})
        WHERE student_id = ${data.student} AND actor_role = 'tutor'
      ), added AS (
        INSERT INTO inamelo.programme_attempts (id, student_id, tutor_id, activity_id, activity_version, status, detail)
        SELECT ${data.attempt}, student_id, actor_id, ${detail.id}, ${detail.version}, ${status}, ${db.json(detail)}
        FROM permitted ON CONFLICT (id) DO NOTHING RETURNING id
      )
      SELECT EXISTS (SELECT 1 FROM permitted) AS allowed,
        EXISTS (SELECT 1 FROM added) OR EXISTS (
          SELECT 1 FROM inamelo.programme_attempts a JOIN permitted p USING (student_id)
          WHERE a.id = ${data.attempt} AND a.tutor_id = p.actor_id AND a.detail = ${db.json(detail)}
        ) AS saved
    `;
    if (!result.allowed) return reply({ error: 'Tutor access required for this learner.' }, 403);
    return result.saved ? reply({ saved: true }) : reply({ error: 'This observation ID is already in use.' }, 409);
  } catch { return reply({ error: 'The observation could not be saved.' }, 503); }
}

import { createHash, timingSafeEqual } from 'node:crypto';
import postgres from 'postgres';
import { z } from 'zod';
import { appleStory, checkStoryMedia } from '../../../../lib/story/catalogue';
import { storySchema } from '../../../../lib/story/schema';

export const runtime = 'nodejs';

const headers = { 'Cache-Control': 'no-store' };
const draftRequest = z.object({ revision: z.number().int().min(0).max(2147483646), story: storySchema });
let sql: ReturnType<typeof postgres> | undefined;

function authorize(request: Request) {
  const { STORY_STUDIO_TOKEN: secret, DATABASE_URL: database } = process.env;
  if (!secret || secret.length < 32 || !database) {
    return Response.json({ error: 'Story Studio is unavailable until its private database and access token are configured.' }, { status: 503, headers });
  }
  const match = request.headers.get('authorization')?.match(/^Bearer (\S+)$/i);
  const digest = (value: string) => createHash('sha256').update(value).digest();
  if (!match || !timingSafeEqual(digest(match[1]), digest(secret))) {
    return Response.json({ error: 'Enter a valid Story Studio access token.' }, { status: 401, headers });
  }
  return (sql ??= postgres(database, { max: 2, connect_timeout: 5 }));
}

function storageError() {
  return Response.json({ error: 'Story draft storage is unavailable. Check the database and migration.' }, { status: 503, headers });
}

export async function GET(request: Request) {
  const db = authorize(request);
  if (db instanceof Response) return db;
  try {
    const [row] = await db`SELECT revision, document FROM inamelo.story_drafts WHERE story_id = ${appleStory.id}`;
    return Response.json({ revision: row?.revision ?? 0, story: row?.document ?? appleStory }, { headers });
  } catch { return storageError(); }
}

export async function PUT(request: Request) {
  const db = authorize(request);
  if (db instanceof Response) return db;
  if (!request.headers.get('content-type')?.startsWith('application/json')) {
    return Response.json({ error: 'Send a JSON document.' }, { status: 415, headers });
  }
  if (Number(request.headers.get('content-length')) > 32000) {
    return Response.json({ error: 'The draft is too large.' }, { status: 413, headers });
  }
  let payload: unknown;
  try {
    const raw = await request.text();
    if (raw.length > 32000) return Response.json({ error: 'The draft is too large.' }, { status: 413, headers });
    payload = JSON.parse(raw);
  } catch {
    return Response.json({ error: 'The draft JSON is invalid.' }, { status: 400, headers });
  }
  const input = draftRequest.safeParse(payload);
  if (!input.success || input.data.story.id !== appleStory.id || !checkStoryMedia(input.data.story)) {
    return Response.json({ error: 'Check required fields, distinct scene titles and registered artwork and words.' }, { status: 422, headers });
  }
  const { revision, story } = input.data;
  try {
    const result = revision === 0
      ? await db`INSERT INTO inamelo.story_drafts (story_id, revision, document)
          VALUES (${story.id}, 1, ${db.json(story)}) ON CONFLICT DO NOTHING RETURNING revision`
      : await db`UPDATE inamelo.story_drafts SET document = ${db.json(story)}, revision = revision + 1, updated_at = now()
          WHERE story_id = ${story.id} AND revision = ${revision} RETURNING revision`;
    if (!result.length) return Response.json({ error: 'A newer draft exists. Copy any unsaved changes, then reload the saved draft.' }, { status: 409, headers });
    return Response.json({ revision: result[0].revision, story }, { headers });
  } catch { return storageError(); }
}

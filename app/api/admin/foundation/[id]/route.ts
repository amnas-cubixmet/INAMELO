import { z } from 'zod';
import { audioDatabase, authorizeAudio } from '../../../../../lib/audio-assets/storage';
import { defaultModule, lessonEditorSchema } from '../../../../../lib/foundation/editor';

const headers = { 'Cache-Control': 'no-store' };
const fail = (error: string, status: number) => Response.json({ error }, { status, headers });
const revision = z.number().int().min(0).max(2147483646);
const requestBody = z.discriminatedUnion('action', [
  z.object({ action: z.literal('save'), revision, content: lessonEditorSchema }),
  z.object({ action: z.literal('publish'), revision: revision.min(1), review: z.string().trim().min(8).max(500) }),
]);

type Context = { params: Promise<{ id: string }> };

export async function GET(request: Request, { params }: Context) {
  const denied = authorizeAudio(request);
  if (denied) return denied;
  const { id } = await params;
  const base = defaultModule(id);
  if (!base) return fail('Unknown module.', 404);
  const db = audioDatabase();
  if (!db) return fail('Configure PostgreSQL first.', 503);
  try {
    const [row] = await db`SELECT revision, draft, published_revision, review_note FROM inamelo.foundation_module_drafts WHERE module_id = ${id}`;
    let history: { revision: number; content: unknown; stored_at: string }[] = [];
    try {
      history = await db`SELECT revision, content, stored_at FROM inamelo.foundation_module_history
        WHERE module_id = ${id} ORDER BY revision DESC LIMIT 25`;
    } catch { /* Existing deployments remain usable before migration 007. */ }
    return Response.json({ history, revision: row?.revision ?? 0, content: row?.draft ?? base, published: row?.published_revision ?? null, note: row?.review_note ?? '' }, { headers });
  } catch { return fail('Module storage is unavailable. Check the migration.', 503); }
}

export async function PUT(request: Request, { params }: Context) {
  const denied = authorizeAudio(request);
  if (denied) return denied;
  const { id } = await params;
  const base = defaultModule(id);
  if (!base) return fail('Unknown module.', 404);
  const db = audioDatabase();
  if (!db) return fail('Configure PostgreSQL first.', 503);
  if (!request.headers.get('content-type')?.startsWith('application/json')) return fail('Send JSON.', 415);
  let payload: unknown;
  try {
    const raw = await request.text();
    if (raw.length > 7200) return fail('Draft is too large.', 413);
    payload = JSON.parse(raw);
  } catch { return fail('Invalid JSON.', 400); }
  const result = requestBody.safeParse(payload);
  if (!result.success) return fail('Check the fields, answer choices or academic review note.', 422);
  const input = result.data;
  if (input.action === 'save' && (Boolean(base.activities) !== Boolean(input.content.activities) ||
      (base.activities && input.content.question))) return fail('The draft fields do not match the resource type.', 422);
  try {
    const rows = input.action === 'publish'
      ? await db`UPDATE inamelo.foundation_module_drafts SET published = draft, published_revision = revision, review_note = ${input.review}, updated_at = now()
         WHERE module_id = ${id} AND revision = ${input.revision} RETURNING revision, published_revision`
      : input.revision === 0
        ? await db`INSERT INTO inamelo.foundation_module_drafts (module_id, revision, draft)
            VALUES (${id}, 1, ${db.json(input.content)}) ON CONFLICT DO NOTHING RETURNING revision, published_revision`
        : await db`UPDATE inamelo.foundation_module_drafts SET draft = ${db.json(input.content)}, revision = revision + 1, updated_at = now()
            WHERE module_id = ${id} AND revision = ${input.revision} RETURNING revision, published_revision`;
    if (!rows.length) return fail('The draft changed. Reload before continuing.', 409);
    return Response.json({ revision: rows[0].revision, published: rows[0].published_revision }, { headers });
  } catch { return fail('Module storage is unavailable. Check the migration.', 503); }
}

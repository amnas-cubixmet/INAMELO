import { z } from 'zod';
import { audioDatabase, authorizeAudio, fingerprint, getClip, mp3Response, readBundled } from '../../../../../lib/audio-assets/storage';
import { validMp3 } from '../../../../../lib/audio-assets/mp3.mjs';

type Context = { params: Promise<{ id: string }> };
const review = z.object({ digest: z.string().regex(/^[a-f0-9]{64}$/), note: z.string().trim().min(8).max(500), approved: z.boolean() });
const respond = (error: string, status: number) => Response.json({ error }, { status, headers: { 'Cache-Control': 'no-store' } });

export async function GET(request: Request, { params }: Context) {
  const denied = authorizeAudio(request);
  if (denied) return denied;
  const clip = getClip((await params).id);
  if (!clip) return respond('Unknown clip.', 404);
  const db = audioDatabase();
  try {
    const [record] = db ? await db`SELECT audio FROM inamelo.audio_recordings WHERE clip_id = ${clip.id}` : [];
    const bytes = record?.audio ?? await readBundled(clip);
    return bytes && validMp3(bytes) ? mp3Response(bytes, request) : respond('This recording could not be read.', 404);
  } catch { return respond('Recording storage is unavailable.', 503); }
}

async function limitedBody(request: Request, limit: number) {
  if (!request.body) return undefined;
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let length = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) return Buffer.concat(chunks);
    length += value.length;
    if (length > limit) { await reader.cancel(); return undefined; }
    chunks.push(value);
  }
}

export async function PUT(request: Request, { params }: Context) {
  const denied = authorizeAudio(request);
  if (denied) return denied;
  const clip = getClip((await params).id);
  if (!clip) return respond('Unknown clip.', 404);
  const db = audioDatabase();
  if (!db) return respond('Configure the private database to save recordings.', 503);
  const supplied = request.headers.get('x-audio-provenance');
  let provenance: string;
  try { provenance = decodeURIComponent(supplied ?? '').trim(); }
  catch { return respond('Enter valid recording source and rights information.', 400); }
  if (provenance.length < 5 || provenance.length > 500) return respond('Enter the creator, source and redistribution rights.', 400);
  if (request.headers.get('content-type')?.split(';')[0] !== 'audio/mpeg') return respond('Upload an MP3 recording.', 415);
  const bytes = await limitedBody(request, 3_000_000);
  if (!bytes) return respond('Audio must be at most 3 MB.', 413);
  if (!validMp3(bytes)) return respond('The file does not contain valid MP3 frames.', 422);
  const digest = fingerprint(bytes);
  try {
    await db`INSERT INTO inamelo.audio_recordings (clip_id, audio, digest, provenance) VALUES (${clip.id}, ${bytes}, ${digest}, ${provenance})
      ON CONFLICT (clip_id) DO UPDATE SET audio = EXCLUDED.audio, digest = EXCLUDED.digest, provenance = EXCLUDED.provenance,
      status = 'draft', review_note = NULL, updated_at = now()`;
    return Response.json({ digest, status: 'draft' }, { headers: { 'Cache-Control': 'no-store' } });
  } catch { return respond('Recording storage is unavailable.', 503); }
}

export async function PATCH(request: Request, { params }: Context) {
  const denied = authorizeAudio(request);
  if (denied) return denied;
  const clip = getClip((await params).id);
  if (!clip) return respond('Unknown clip.', 404);
  const db = audioDatabase();
  if (!db) return respond('Configure the private database to record an academic review.', 503);
  const bytes = await limitedBody(request, 3000);
  let payload: unknown;
  try { payload = JSON.parse(bytes?.toString() ?? ''); }
  catch { return respond('Review information must be valid JSON.', 400); }
  const result = review.safeParse(payload);
  if (!result.success) return respond('Select a recording and add a review note.', 422);
  const { digest, note, approved } = result.data;
  const status = approved ? 'approved' : 'draft';
  try {
    const rows = await db`UPDATE inamelo.audio_recordings SET status = ${status}, review_note = ${note}, updated_at = now()
      WHERE clip_id = ${clip.id} AND digest = ${digest} RETURNING clip_id`;
    if (!rows.length) return respond('Reload the current recording before reviewing it.', 409);
    return Response.json({ status }, { headers: { 'Cache-Control': 'no-store' } });
  } catch { return respond('Recording storage is unavailable.', 503); }
}

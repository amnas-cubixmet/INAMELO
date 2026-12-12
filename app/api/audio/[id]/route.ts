import { audioDatabase, getClip, mp3Response, readBundled } from '../../../../lib/audio-assets/storage';
import { validMp3 } from '../../../../lib/audio-assets/mp3.mjs';

export const runtime = 'nodejs';

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const clip = getClip((await params).id);
  if (!clip) return new Response(null, { status: 404 });
  const db = audioDatabase();
  if (db) {
    try {
      const [record] = await db`SELECT audio FROM inamelo.audio_recordings WHERE clip_id = ${clip.id} AND status = 'approved'`;
      if (record && validMp3(record.audio)) return mp3Response(record.audio, request);
    } catch {
      // The bundled library remains usable while the optional database is offline.
    }
  }
  if (clip.kind === 'phoneme') return new Response(null, { status: 404, headers: { 'Cache-Control': 'no-store' } });
  const audio = await readBundled(clip);
  return audio ? mp3Response(audio, request) : new Response(null, { status: 404 });
}

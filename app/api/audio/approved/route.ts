import { audioDatabase } from '../../../../lib/audio-assets/storage';

export const dynamic = 'force-dynamic';

export async function GET() {
  let ids: string[] = [];
  const db = audioDatabase();
  if (db) {
    try {
      const records = await db`SELECT clip_id FROM inamelo.audio_recordings WHERE status = 'approved'`;
      ids = records.map(row => row.clip_id);
    } catch { /* Approval-dependent clips stay disabled while storage is unavailable. */ }
  }
  return Response.json(ids, { headers: { 'Cache-Control': 'no-store' } });
}

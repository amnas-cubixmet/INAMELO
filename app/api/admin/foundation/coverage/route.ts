import { authorizeAudio, audioDatabase } from '../../../../../lib/audio-assets/storage';
import manifest from '../../../../../lib/audio-assets/manifest.json';
import { curriculumCoverage } from '../../../../../lib/curriculum/coverage.mjs';

export async function GET(request: Request) {
  const denied = authorizeAudio(request);
  if (denied) return denied;
  const db = audioDatabase();
  let academicState = 'Live academic approval counts are unavailable.';
  let ids: string[] | undefined;
  if (db) {
    try {
      const rows = await db`SELECT clip_id FROM inamelo.audio_recordings WHERE status = 'approved'`;
      ids = rows.map(row => row.clip_id);
      academicState = 'Audio approvals reflect the current database.';
    } catch { /* Bundled coverage remains available without reviewer records. */ }
  }
  return Response.json({ rows: curriculumCoverage(manifest, ids), academicState }, {
    headers: { 'Cache-Control': 'no-store' },
  });
}

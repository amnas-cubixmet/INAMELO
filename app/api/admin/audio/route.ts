import { audioDatabase, authorizeAudio, listClips, readBundled } from '../../../../lib/audio-assets/storage';

export async function GET(request: Request) {
  const denied = authorizeAudio(request);
  if (denied) return denied;

  const db = audioDatabase();
  let storage = Boolean(db);
  let records = new Map<string, { digest: string; status: string; provenance: string; valid: boolean }>();
  if (db) {
    try {
      const rows = await db`SELECT clip_id, digest, status, provenance, encode(sha256(audio), 'hex') = digest AS valid
        FROM inamelo.audio_recordings`;
      records = new Map(rows.map(row => [row.clip_id, row as { digest: string; status: string; provenance: string; valid: boolean }]));
    } catch { storage = false; }
  }
  const clips = [];
  for (const clip of listClips()) {
    const record = records.get(clip.id);
    const bundled = Boolean(await readBundled(clip));
    clips.push({ id: clip.id, kind: clip.kind, text: clip.text, locale: clip.locale,
      status: record ? record.valid ? record.status : 'broken' : bundled ? 'draft' : clip.pack ? 'broken' : 'missing',
      available: Boolean(record?.valid || bundled), digest: record?.digest, provenance: record?.provenance });
  }
  return Response.json({ clips, storage }, { headers: { 'Cache-Control': 'no-store' } });
}

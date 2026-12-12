import { createHash, timingSafeEqual } from 'node:crypto';
import { open } from 'node:fs/promises';
import { join } from 'node:path';
import postgres from 'postgres';
import entries from './manifest.json';
import type { Clip } from './catalogue';
import { validMp3 } from './mp3.mjs';

const clips = Object.values(entries) as Clip[];
const byId = new Map(clips.map(clip => [clip.id, clip]));
export const listClips = () => clips;
export const getClip = (id: string) => byId.get(id);

export async function readBundled(clip: Clip) {
  if (clip.pack === undefined || clip.offset === undefined || clip.length === undefined) return undefined;
  try {
    const file = await open(join(process.cwd(), 'audio-packs', clip.pack + '.mp3pack'), 'r');
    try {
      const response = await file.read(Buffer.alloc(clip.length), 0, clip.length, clip.offset);
      return response.bytesRead === clip.length && validMp3(response.buffer) ? response.buffer : undefined;
    } finally { await file.close(); }
  } catch { return undefined; }
}

let connection: ReturnType<typeof postgres> | undefined;
export function audioDatabase() {
  const url = process.env.DATABASE_URL;
  return url ? (connection ??= postgres(url, { max: 2, connect_timeout: 4 })) : undefined;
}

const digest = (value: string) => createHash('sha256').update(value).digest();
export const fingerprint = (bytes: Uint8Array) => createHash('sha256').update(bytes).digest('hex');

export function authorizeAudio(request: Request) {
  const token = process.env.AUDIO_ADMIN_TOKEN;
  if (!token || token.length < 32) return Response.json({ error: 'Audio administration is disabled until a private token is configured.' }, { status: 503 });
  const bearer = request.headers.get('authorization')?.match(/^Bearer (\S+)$/i)?.[1];
  if (!bearer || !timingSafeEqual(digest(token), digest(bearer))) {
    return Response.json({ error: 'Enter a valid academic staff token.' }, { status: 401 });
  }
}

export function mp3Response(bytes: Uint8Array, request?: Request) {
  const hdr: Record<string, string> = {
    'Content-Type': 'audio/mpeg', 'Content-Length': String(bytes.length),
    'Cache-Control': 'private, no-store', 'X-Content-Type-Options': 'nosniff',
    'Accept-Ranges': 'bytes',
  };
  const range = request?.headers.get('range');
  if (!range) return new Response(new Uint8Array(bytes), { headers: hdr });
  const parsed = range.match(/^bytes=(\d*)-(\d*)$/);
  const first = parsed?.[1];
  const last = parsed?.[2];
  const start = first ? Number(first) : last ? Math.max(0, bytes.length - Number(last)) : NaN;
  const end = Math.min(first && last ? Number(last) : bytes.length - 1, bytes.length - 1);
  if (!Number.isSafeInteger(start) || !Number.isSafeInteger(end) || start > end) {
    return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${bytes.length}` } });
  }
  return new Response(new Uint8Array(bytes.subarray(start, end + 1)), { status: 206, headers: {
    ...hdr, 'Content-Range': `bytes ${start}-${end}/${bytes.length}`, 'Content-Length': String(end - start + 1),
  } });
}

import entries from './manifest.json';
import { audioKey } from './requirements.mjs';

export type SpeechKind = 'letter-name' | 'phoneme' | 'word' | 'sentence' | 'story' | 'instruction' | 'dialogue' | 'malayalam';
export type Clip = { id: string; kind: SpeechKind; text: string; locale: string; pack?: string; offset?: number; length?: number };
const clips = entries as Record<string, Clip>;

export function findClip(kind: SpeechKind, text: string) {
  const key = audioKey(kind, text);
  return Object.hasOwn(clips, key) ? clips[key] : undefined;
}

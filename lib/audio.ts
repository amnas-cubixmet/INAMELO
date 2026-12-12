import { z } from 'zod';

export type SpeechKind = 'letter-name' | 'phoneme' | 'word' | 'sentence' | 'story' | 'instruction';
type PlaybackState = 'loading' | 'playing' | 'paused' | 'idle' | 'error';
type Control = { stop: () => void; toggle: () => void };
type Playback = {
  kind: SpeechKind;
  text: string;
  locale: string;
  slow: boolean;
  volume: number;
  source?: string;
  onState: (state: PlaybackState, message?: string) => void;
};

const recordingSchema = z.object({
  key: z.string().min(1),
  locale: z.string().min(2),
  source: z.string().regex(/^\/audio\/[^/]+\.(mp3|ogg|wav|m4a)$/),
  status: z.enum(['draft', 'approved']),
});
type Recording = z.infer<typeof recordingSchema>;

// Staff may add locally hosted, cleared clips after their academic review.
const recordings = z.array(recordingSchema).parse([] satisfies Recording[]);
export function approvedSource(kind: SpeechKind, text: string, locale: string) {
  return recordings.find(clip => clip.status === 'approved' && clip.key === `${kind}:${text}` && clip.locale === locale)?.source;
}

let active: Control | undefined;

export function startSpeech(options: Playback): Control | undefined {
  active?.stop();
  const { text, slow, volume, locale, onState, source } = options;
  if (!source && options.kind === 'phoneme') {
    onState('error', 'This letter sound needs an approved recording.');
    return;
  }

  const audio = source ? new Audio(source) : undefined;
  const synth = !source && 'speechSynthesis' in window ? window.speechSynthesis : undefined;
  const voices = synth?.getVoices() ?? [];
  const voice = voices.find(item => item.localService && item.lang === locale);
  if (!audio && (!synth || !voice)) {
    onState('error', 'No matching on-device voice is available. You can read the text instead.');
    return;
  }

  let paused = false;
  let timeout: ReturnType<typeof setTimeout> | undefined;
  function notify(state: PlaybackState, message?: string) {
    if (active !== playback) return;
    clearTimeout(timeout);
    onState(state, message);
  }
  function release() {
    clearTimeout(timeout);
    if (active !== playback) return false;
    active = undefined;
    return true;
  }
  function finish(message?: string) {
    if (release()) onState(message ? 'error' : 'idle', message);
  }
  const playback: Control = {
    stop() {
      if (!release()) return;
      audio?.pause();
      synth?.cancel();
      onState('idle');
    },
    toggle() {
      if (active !== playback) return;
      if (paused) {
        paused = false;
        if (audio) void audio.play().catch(() => finish('Audio could not resume.'));
        else { synth?.resume(); notify('playing'); }
      } else {
        paused = true;
        audio?.pause();
        synth?.pause();
        notify('paused');
      }
    },
  };
  active = playback;
  onState('loading');
  timeout = setTimeout(() => {
    playback.stop();
    onState('error', 'Audio did not start. Try again.');
  }, 8000);

  if (audio) {
    audio.playbackRate = slow ? 0.72 : 1;
    audio.volume = volume;
    audio.onplaying = () => notify('playing');
    audio.onended = () => finish();
    audio.onerror = () => finish('The recording could not load.');
    void audio.play().catch(() => finish('The recording could not play.'));
  } else if (synth) {
    const utterance = new SpeechSynthesisUtterance(options.kind === 'letter-name' ? `The letter ${text}.` : text);
    utterance.lang = locale;
    utterance.voice = voice ?? null;
    utterance.rate = slow ? 0.65 : 0.9;
    utterance.volume = volume;
    utterance.onstart = () => notify('playing');
    utterance.onend = () => finish();
    utterance.onerror = () => finish('Speech could not play. Try again.');
    synth.speak(utterance);
  }
  return playback;
}

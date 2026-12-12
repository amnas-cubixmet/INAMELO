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
  allowOnline?: boolean;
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
  if (!audio && (!synth || typeof SpeechSynthesisUtterance === 'undefined')) {
    onState('error', 'Speech playback is unavailable in this browser. Ask your tutor to read the text.');
    return;
  }

  let paused = false;
  let utterance: SpeechSynthesisUtterance | undefined;
  let voiceTimer: ReturnType<typeof setTimeout> | undefined;
  let voiceListener: (() => void) | undefined;
  function clearVoiceWait() {
    clearTimeout(voiceTimer);
    if (voiceListener) synth?.removeEventListener?.('voiceschanged', voiceListener);
    voiceListener = undefined;
  }
  function chooseVoice() {
    const voices = synth?.getVoices() ?? [];
    const language = locale.toLowerCase().split('-')[0];
    const exact = (v: SpeechSynthesisVoice) => v.lang.toLowerCase() === locale.toLowerCase();
    const related = (v: SpeechSynthesisVoice) => v.lang.toLowerCase().split('-')[0] === language;
    const local = voices.filter(v => v.localService);
    return local.find(exact) ?? local.find(related) ?? (options.allowOnline ? voices.find(exact) ?? voices.find(related) : undefined);
  }
  let timeout: ReturnType<typeof setTimeout> | undefined;
  function notify(state: PlaybackState, message?: string) {
    if (active !== playback) return;
    clearTimeout(timeout);
    onState(state, message);
  }
  function release() {
    clearTimeout(timeout);
    clearVoiceWait();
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
    const say = (voice?: SpeechSynthesisVoice) => {
      if (active !== playback || utterance) return;
      clearVoiceWait();
      if (!voice && !options.allowOnline) {
        finish('No local voice for this language. Install a device voice or try browser speech below.');
        return;
      }
      utterance = new SpeechSynthesisUtterance(options.kind === 'letter-name' ? `The letter ${text}.` : text);
      utterance.lang = voice?.lang || locale;
      if (voice) utterance.voice = voice;
      utterance.rate = slow ? 0.65 : 0.9;
      utterance.volume = volume;
      utterance.onstart = () => notify('playing');
      utterance.onend = () => finish();
      utterance.onerror = () => finish('Speech could not play. Try again or ask your tutor.');
      try { synth.speak(utterance); }
      catch { finish('Speech could not start. Try again.'); }
    };
    const voice = chooseVoice();
    if (voice || options.allowOnline) say(voice);
    else {
      // Some browsers populate the voice list after the page has loaded.
      voiceListener = () => { const loaded = chooseVoice(); if (loaded) say(loaded); };
      synth.addEventListener?.('voiceschanged', voiceListener);
      voiceTimer = setTimeout(() => say(chooseVoice()), 1500);
    }
  }
  return playback;
}

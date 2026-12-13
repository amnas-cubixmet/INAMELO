import type { SpeechKind } from './audio-assets/catalogue';
export type { SpeechKind } from './audio-assets/catalogue';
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
  onProgress?: (fraction: number) => void;
  onState: (state: PlaybackState, message?: string) => void;
};

let primed = false;
export function primeBrowserVoices() {
  if (primed || typeof window === 'undefined') return;
  primed = true;
  window.speechSynthesis?.getVoices();
}

let active: Control | undefined;

export function stopSpeech() {
  active?.stop();
}

export function startSpeech(options: Playback): Control | undefined {
  stopSpeech();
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
    const exact = (v: SpeechSynthesisVoice) => v.lang.toLowerCase().replace('_', '-') === locale.toLowerCase();
    const related = (v: SpeechSynthesisVoice) => v.lang.toLowerCase().split(/[-_]/)[0] === language;
    const local = voices.filter(v => v.localService);
    return local.find(exact) ?? local.find(related) ?? (options.allowOnline ? voices.find(exact) ?? voices.find(related) : undefined);
  }
  let timeout: ReturnType<typeof setTimeout> | undefined;
  function startWatchdog() {
    clearTimeout(timeout);
    timeout = setTimeout(() => {
      if (active !== playback) return;
      playback.stop();
      onState('error', 'Audio did not start. Try replaying or choose a device voice.');
    }, 8000);
  }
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
    options.onProgress?.(0);
    if (audio) {
      audio.onplaying = audio.onwaiting = audio.ontimeupdate = audio.onended = audio.onerror = null;
      audio.pause();
      audio.removeAttribute('src');
      audio.load();
    }
    return true;
  }
  function finish(message?: string) {
    if (release()) onState(message ? 'error' : 'idle', message);
  }
  const playback: Control = {
    stop() {
      if (!release()) return;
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
  startWatchdog();

  if (audio) {
    audio.playbackRate = slow ? 0.72 : 1;
    audio.volume = volume;
    audio.preload = 'none';
    audio.onplaying = () => notify('playing');
    audio.onwaiting = () => { if (active === playback && !paused) { onState('loading'); startWatchdog(); } };
    audio.ontimeupdate = () => {
      if (active === playback && Number.isFinite(audio.duration) && audio.duration > 0) {
        options.onProgress?.(Math.min(1, audio.currentTime / audio.duration));
      }
    };
    audio.onended = () => finish();
    audio.onerror = () => finish('The recording could not load.');
    void audio.play().catch(() => finish('The recording could not play.'));
  } else if (synth) {
    const say = (voice?: SpeechSynthesisVoice) => {
      if (active !== playback || utterance) return;
      clearVoiceWait();
      if (!voice && !options.allowOnline) {
        finish('No local voice for this language. Install a device voice or try browser voice below.');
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

'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { AudioLines, LoaderCircle, Pause, Play, RotateCcw, Square, Volume2 } from 'lucide-react';
import { primeBrowserVoices, startSpeech, type SpeechKind } from '../lib/audio';
import { findClip } from '../lib/audio-assets/catalogue';

const empty = new Set<string>();
let approved = empty;
let pending = false;
let loaded = false;
const listeners = new Set<() => void>();
function watchApproval(listener: () => void) {
  listeners.add(listener);
  if (!pending && !loaded) {
    pending = true;
    void fetch('/api/audio/approved', { cache: 'no-store' }).then(result => {
      if (!result.ok) throw new Error();
      return result.json();
    }).then((ids: string[]) => {
      approved = new Set(ids);
      loaded = true;
      listeners.forEach(notify => notify());
    }).catch(() => { /* phonemes stay unavailable */ }).finally(() => { pending = false; });
  }
  return () => { listeners.delete(listener); };
}
const readApproval = () => approved;
const emptyApproval = () => empty;
const skipApproval = () => () => {};

type Props = { text: string; label?: string; kind?: SpeechKind; locale?: string; compact?: boolean; prepared?: boolean; singleRecording?: boolean; recordingOnly?: boolean; onPlaying?: () => void };
type Choice = 'recording' | 'en-GB' | 'en-IN' | 'en-US' | 'ml-IN';

export function Speech({ text, label, kind = 'word', locale = 'en-GB', compact = false, prepared = true, singleRecording = false, recordingOnly = false, onPlaying }: Props) {
  return <SpeechControl key={JSON.stringify([text, kind, locale])} {...{ text, label, kind, locale, compact, prepared, singleRecording, recordingOnly, onPlaying }}/>;
}

function SpeechControl({ text, label, kind, locale, compact, prepared, singleRecording, recordingOnly, onPlaying }: Required<Omit<Props, 'label' | 'onPlaying'>> & Pick<Props, 'label' | 'onPlaying'>) {
  const [state, setState] = useState<'loading' | 'playing' | 'paused' | 'idle' | 'error'>('idle');
  const [slow, setSlow] = useState(false);
  const [volume, setVolume] = useState(0.8);
  const [message, setMessage] = useState('');
  const [progress, setProgress] = useState(0);
  const [choice, setChoice] = useState<Choice>('recording');
  const [online, setOnline] = useState(false);
  const control = useRef<ReturnType<typeof startSpeech>>(undefined);
  const alive = useRef(true);
  const clip = findClip(kind, text);
  const approval = useSyncExternalStore(clip ? watchApproval : skipApproval, readApproval, emptyApproval);
  const reviewed = Boolean(clip && approval.has(clip.id));
  const fixedRecording = singleRecording || recordingOnly;
  const unavailable = kind === 'phoneme' ? !reviewed : fixedRecording && !(clip?.pack || reviewed);
  const source = choice === 'recording' && clip && !unavailable ? `/api/audio/${clip.id}` : undefined;
  const playing = state === 'playing';
  const paused = state === 'paused';
  const loading = state === 'loading';
  const listen = label ?? `Hear ${text}`;

  useEffect(() => {
    alive.current = true;
    if (!fixedRecording) primeBrowserVoices();
    return () => { alive.current = false; control.current?.stop(); };
  }, [fixedRecording]);

  function play(allowOnline = online, selected = choice) {
    if (unavailable) return;
    const selectedSource = selected === 'recording' ? source : undefined;
    setProgress(0);
    setOnline(allowOnline);
    control.current = startSpeech({
      text, kind, locale: selected === 'recording' ? locale : selected, slow, volume,
      source: selectedSource, allowOnline: !selectedSource && prepared && allowOnline,
      onProgress(fraction) { if (alive.current) setProgress(fraction); },
      onState(next, error) {
        if (!alive.current) return;
        if (next === 'playing') onPlaying?.();
        setState(next);
        setMessage(error ?? '');
      },
    });
  }

  if (singleRecording) {
    const active = playing || loading || paused;
    return <div className="alphabet-audio">
      {unavailable ? <span className="alphabet-pending">Audio pending</span> :
        <button type="button" className="alphabet-listen"
          onClick={() => active ? control.current?.stop() : play(false)}
          aria-label={active ? `Stop ${listen}` : listen}>
          {loading ? <LoaderCircle size={17} className="spin" aria-hidden/> : playing ? <Square size={16} aria-hidden/> : <Volume2 size={18} aria-hidden/>}
          {active ? 'Stop' : 'Listen'}
          {playing && <AudioLines className="wave" size={16} aria-hidden="true"/>}
        </button>}
      {message && <small role="status">Audio unavailable. Tap Listen to try again.</small>}
    </div>;
  }

  return <div className={compact ? 'speech compact' : 'speech'}>
    <div className="speech-actions">
      <button type="button" className="speech-button" disabled={unavailable}
        onClick={() => playing || paused ? control.current?.toggle() : loading ? control.current?.stop() : play()}
        aria-label={playing ? `Pause ${listen}` : paused ? `Resume ${listen}` : loading ? 'Cancel loading audio' : listen}>
        {playing ? <Pause size={18}/> : paused ? <Play size={18}/> : loading ? <LoaderCircle size={18} className="spin"/> : <Volume2 size={18}/>}
        {playing ? 'Pause' : paused ? 'Resume' : loading ? 'Cancel' : label ?? (compact ? 'Listen' : listen)}
        {playing && <AudioLines className="wave" size={18} aria-hidden="true"/>}
      </button>
      {(playing || paused) && <button type="button" onClick={() => control.current?.stop()} aria-label={`Stop ${listen}`}><Square size={15}/></button>}
      {!compact && !unavailable && <button type="button" onClick={() => play()} disabled={loading} aria-label={`Replay ${listen}`}><RotateCcw size={16}/></button>}
    </div>
    {source && (playing || paused || progress > 0) && <progress className="speech-progress" value={progress} max={1} aria-label="Audio playback progress"/>}
    {!compact && !unavailable && <div className="speech-options">
      {kind !== 'phoneme' && !recordingOnly && <label>Voice <select value={choice} onChange={event => {
        control.current?.stop();
        setChoice(event.target.value as Choice);
        setOnline(false);
      }}>
        <option value="recording">Lesson recording</option>
        {kind === 'malayalam' ? <option value="ml-IN">Malayalam device voice</option> : <>
          <option value="en-GB">British English device voice</option>
          <option value="en-IN">Indian English device voice</option>
          <option value="en-US">American English device voice</option>
        </>}
      </select></label>}
      <label><input type="checkbox" checked={slow} onChange={event => setSlow(event.target.checked)}/> Slow</label>
      <label>Volume <input type="range" min="0" max="1" step="0.1" value={volume} onChange={event => setVolume(Number(event.target.value))}/></label>
    </div>}
    {state === 'error' && !unavailable && kind !== 'phoneme' && !recordingOnly && <div className="speech-options">
      {source ? <button type="button" onClick={() => {
        const device = kind === 'malayalam' ? 'ml-IN' : locale === 'en-IN' || locale === 'en-US' ? locale : 'en-GB';
        setChoice(device);
        play(false, device);
      }}>Try device voice</button> : prepared && <>
        <small>The browser may use an online voice for this prepared lesson text.</small>
        <button type="button" onClick={() => play(true)}>Try browser voice</button>
      </>}
    </div>}
    {(!compact || message || loading || online) && <small role="status">
      {message || (loading ? 'Loading audio…' : unavailable ? (kind === 'phoneme' ? 'Approved recording pending' : 'Audio pending') :
        reviewed && source ? 'Approved recording' : source ? `Draft generated audio · ${clip?.locale}` : online ? 'Draft browser speech (may be online)' : 'Draft on-device speech')}
    </small>}
  </div>;
}

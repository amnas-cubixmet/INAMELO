'use client';

import { useEffect, useRef, useState } from 'react';
import { AudioLines, LoaderCircle, Pause, Play, RotateCcw, Square, Volume2 } from 'lucide-react';
import { approvedSource, startSpeech, type SpeechKind } from '../lib/audio';

export function Speech({ text, label, kind = 'word', locale = 'en-GB', compact = false }: {
  text: string;
  label?: string;
  kind?: SpeechKind;
  locale?: string;
  compact?: boolean;
}) {
  return <SpeechControl key={JSON.stringify([text, kind, locale])} {...{ text, label, kind, locale, compact }}/>;
}

function SpeechControl({ text, label, kind, locale, compact }: {
  text: string; label?: string; kind: SpeechKind; locale: string; compact: boolean;
}) {
  const [state, setState] = useState<'loading' | 'playing' | 'paused' | 'idle' | 'error'>('idle');
  const [slow, setSlow] = useState(false);
  const [volume, setVolume] = useState(0.8);
  const [message, setMessage] = useState('');
  const [browserVoice, setBrowserVoice] = useState(false);
  const control = useRef<ReturnType<typeof startSpeech>>(undefined);
  const alive = useRef(true);
  const source = approvedSource(kind, text, locale);
  const unavailable = kind === 'phoneme' && !source;
  const playing = state === 'playing';
  const paused = state === 'paused';
  const loading = state === 'loading';
  const listen = label ?? `Hear ${text}`;

  useEffect(() => {
    alive.current = true;
    return () => { alive.current = false; control.current?.stop(); };
  }, []);

  function play(allowOnline = false) {
    setBrowserVoice(allowOnline);
    control.current = startSpeech({
      text, kind, locale, slow, volume, source, allowOnline,
      onState(next, error) {
        if (!alive.current) return;
        setState(next);
        setMessage(error ?? '');
      },
    });
  }

  return <div className={compact ? 'speech compact' : 'speech'}>
    <div className="speech-actions">
      <button type="button" className="speech-button" disabled={unavailable}
        onClick={() => playing || paused ? control.current?.toggle() : loading ? control.current?.stop() : play(browserVoice)}
        aria-label={playing ? `Pause ${listen}` : paused ? `Resume ${listen}` : loading ? 'Cancel loading audio' : listen}>
        {playing ? <Pause size={18}/> : paused ? <Play size={18}/> : loading ? <LoaderCircle size={18} className="spin"/> : <Volume2 size={18}/>}
        {playing ? 'Pause' : paused ? 'Resume' : loading ? 'Cancel' : label ?? (compact ? 'Listen' : listen)}
        {playing && <AudioLines className="wave" size={18} aria-hidden="true"/>}
      </button>
      {(playing || paused) && <button type="button" onClick={() => control.current?.stop()} aria-label={`Stop ${listen}`}><Square size={15}/></button>}
      {!compact && !unavailable && <button type="button" onClick={() => play(browserVoice)} disabled={loading} aria-label={`Replay ${listen}`}><RotateCcw size={16}/></button>}
    </div>
    {!compact && !unavailable && <div className="speech-options">
      <label><input type="checkbox" checked={slow} onChange={event => setSlow(event.target.checked)}/> Slow</label>
      <label>Volume <input type="range" min="0" max="1" step="0.1" value={volume} onChange={event => setVolume(Number(event.target.value))}/></label>
    </div>}
    {state === 'error' && !source && !unavailable && <div className="speech-options">
      <small>For this prepared lesson text only, your browser may use an online speech service.</small>
      <button type="button" onClick={() => play(true)}>Try browser voice</button>
    </div>}
    {(!compact || message || loading || browserVoice) && <small role="status">
      {message || (loading ? 'Loading audio…' : unavailable ? 'Approved recording pending' : source ? 'Approved recording' : browserVoice ? 'Draft browser speech (may be online)' : 'Draft on-device speech')}
    </small>}
  </div>;
}

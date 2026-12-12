'use client';

import { createElement, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Box, Image as ImageIcon } from 'lucide-react';

export function Picture({ id, word, allowModel = false }: { id: string; word: string; allowModel?: boolean }) {
  const [mode, setMode] = useState<'picture' | 'model'>('picture');
  const [error, setError] = useState(false);
  const canModel = allowModel && id === 'apple';

  return <div className="picture-card">
    {mode === 'model' && !error
      ? <AppleModel onError={() => { setError(true); setMode('picture'); }}/>
      : <Image src={`/art/${id}.webp`} width={418} height={418} alt={word} sizes="(max-width: 620px) 100vw, 340px"/>}
    {canModel && <div className="picture-controls">
      <button type="button" aria-pressed={mode === 'picture'} onClick={() => setMode('picture')}><ImageIcon size={16}/> Picture</button>
      <button type="button" aria-pressed={mode === 'model'} onClick={() => { setError(false); setMode('model'); }}><Box size={16}/> Rotate in 3D</button>
    </div>}
    {mode === 'model' && <p className="muted">Drag to rotate. Scroll or pinch to zoom.</p>}
    {error && <p role="status">3D is unavailable on this device. Showing the picture.</p>}
  </div>;
}

function AppleModel({ onError }: { onError: () => void }) {
  const [registered, setRegistered] = useState(false);
  const element = useRef<HTMLElement | null>(null);
  const handleError = useRef(onError);
  useEffect(() => { handleError.current = onError; }, [onError]);

  useEffect(() => {
    let current = true;
    void import('@google/model-viewer').then(() => {
      if (current) setRegistered(true);
    }).catch(() => { if (current) handleError.current(); });
    return () => { current = false; };
  }, []);

  useEffect(() => {
    const viewer = element.current;
    if (!registered || !viewer) return;
    const fail = () => handleError.current();
    const timeout = window.setTimeout(fail, 12000);
    const loaded = () => window.clearTimeout(timeout);
    viewer.addEventListener('error', fail);
    viewer.addEventListener('load', loaded);
    if ((viewer as HTMLElement & { loaded?: boolean }).loaded) loaded();
    return () => {
      loaded();
      viewer.removeEventListener('error', fail);
      viewer.removeEventListener('load', loaded);
    };
  }, [registered]);

  if (!registered) return <div className="model-placeholder" role="status">Loading 3D viewer…</div>;
  return createElement('model-viewer', {
    ref: element, src: '/models/apple.glb', poster: '/art/apple.webp',
    alt: 'Rotatable red apple', 'camera-controls': '', 'touch-action': 'pan-y',
    'interaction-prompt': 'none', 'shadow-intensity': '0.85', loading: 'eager',
  });
}

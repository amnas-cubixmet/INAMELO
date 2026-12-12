'use client';

import { useRef, useState } from 'react';

type Point = { x: number; y: number };
type Stroke = { id: number; points: Point[] };

export function Trace({ letter }: { letter: string }) {
  const [strokes, setStrokes] = useState<Stroke[]>([]);
  const [guided, setGuided] = useState(true);
  const [erase, setErase] = useState(false);
  const [undone, setUndone] = useState<Stroke[]>([]);
  const active = useRef<number | null>(null);
  const nextId = useRef(0);

  function point(event: React.PointerEvent<SVGSVGElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();
    return { x: (event.clientX - bounds.left) * 320 / bounds.width, y: (event.clientY - bounds.top) * 200 / bounds.height };
  }

  function removeStroke(id: number) {
    const stroke = strokes.find(line => line.id === id);
    if (!stroke) return;
    setUndone(previous => [...previous, stroke]);
    setStrokes(previous => previous.filter(line => line.id !== id));
  }

  return <section className="writing-pad">
    <div className="actions">
      <button type="button" aria-pressed={guided} onClick={() => setGuided(true)}>Trace guide</button>
      <button type="button" aria-pressed={!guided} onClick={() => setGuided(false)}>Blank page</button>
    </div>
    <svg viewBox="0 0 320 200" className="trace" role="img" aria-label={`Drawing surface for ${letter}`}
      onPointerDown={event => {
        if (erase || !event.isPrimary || event.button !== 0) return;
        event.currentTarget.setPointerCapture(event.pointerId);
        active.current = event.pointerId;
        const start = point(event);
        const id = nextId.current++;
        setStrokes(previous => [...previous, { id, points: [start, start] }]);
      }}
      onPointerMove={event => {
        if (active.current !== event.pointerId) return;
        const next = point(event);
        setStrokes(previous => previous.map((line, index) => index === previous.length - 1 ? { ...line, points: [...line.points, next] } : line));
      }}
      onPointerUp={() => { active.current = null; }}
      onPointerCancel={() => { active.current = null; }}
      onLostPointerCapture={() => { active.current = null; }}>
      <path d="M 15 149 H 305" stroke="#bdcdc4" strokeDasharray="4 5"/>
      {guided && <text x="160" y="146" textAnchor="middle" fontSize={letter.length > 1 ? Math.min(76, 260 / letter.length) : 140}
        fill="#c4d4ca" className="letterform">{letter}</text>}
      {strokes.map(stroke => <polyline key={stroke.id} points={stroke.points.map(({ x, y }) => `${x},${y}`).join(' ')}
        fill="none" stroke="#166966" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"
        onPointerDown={() => { if (erase) removeStroke(stroke.id); }}/>)}
    </svg>
    <div className="actions print-hide">
      <button type="button" aria-pressed={erase} onClick={() => setErase(!erase)}>Eraser</button>
      <button type="button" disabled={!strokes.length} onClick={() => removeStroke(strokes[strokes.length - 1].id)}>Undo last stroke</button>
      <button type="button" disabled={!undone.length} onClick={() => {
        const stroke = undone[undone.length - 1];
        setUndone(previous => previous.slice(0, -1));
        setStrokes(previous => [...previous, stroke].sort((left, right) => left.id - right.id));
      }}>Restore stroke</button>
      <button type="button" onClick={() => { setStrokes([]); setUndone([]); }}>Reset</button>
      <button type="button" onClick={() => window.print()}>Print practice sheet</button>
    </div>
    <p className="muted print-hide">{erase ? 'Tap a stroke to erase it.' : 'Draw with a finger, stylus or mouse. You can also write on paper for a tutor to review.'}</p>
  </section>;
}

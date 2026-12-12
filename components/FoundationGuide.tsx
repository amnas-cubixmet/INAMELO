'use client';

import { useEffect, useState } from 'react';
import { defaultModule, type ModuleContent } from '../lib/foundation/editor';
import { Quiz } from './Practice';

export function FoundationGuide({ area, onComplete }: { area: string; onComplete?: () => void }) {
  const base = defaultModule(area);
  const [override, store] = useState<{ area: string; content: ModuleContent }>();
  useEffect(() => {
    if (!base) return;
    const request = new AbortController();
    void fetch(`/api/foundation/${area}`, { signal: request.signal }).then(response => {
      if (response.ok) return response.json();
    }).then(content => { if (content) store({ area, content }); }).catch(() => {});
    return () => request.abort();
  }, [area, base]);
  const guide: ModuleContent | undefined = override?.area === area ? override.content : base;
  if (!guide) return null;
  return <details className="foundation-guide"><summary>Tutor guidance</summary>
    <p><strong>Objective.</strong> {guide.objective}</p><p><strong>Sequence.</strong> {guide.steps}</p>
    <p><strong>Correction.</strong> {guide.correction}</p><p><strong>Independent check.</strong> {guide.assessment}</p>
    {guide.question && <Quiz key={guide.question.prompt} questions={[{ id:'staff-assessment', ...guide.question }]}
      onComplete={onComplete} prepared={false} singleRecording/>}
  </details>;
}

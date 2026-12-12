'use client';

import { markComplete } from '../lib/preview';
import { MorningStory } from './FoundationLessons';

export function MorningStoryActivity() {
  return <section className="panel"><MorningStory done={() => markComplete('stories')}/></section>;
}

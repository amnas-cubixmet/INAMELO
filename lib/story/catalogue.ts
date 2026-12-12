import { storySchema, wordSchema, type Story } from './schema';
import { z } from 'zod';
import { appleLesson, storyVocabulary } from './lesson.mjs';

export const artwork = {
  garden: '/stories/apple/garden.webp',
  tree: '/stories/apple/tree.webp',
  red: '/stories/apple/red.webp',
  picking: '/stories/apple/picking.webp',
  sharing: '/stories/apple/sharing.webp',
  eating: '/stories/apple/eating.webp',
  apple: '/art/apple.webp',
} as const;

export type StoryClip = { video: string; poster: string; captions: string; transcript: string };
// Add only local, redistribution-cleared video, captions and poster assets here.
export const appleReadalong: StoryClip = {
  video: '/stories/apple/readalong.mp4',
  poster: '/stories/apple/garden.webp',
  captions: '/stories/apple/readalong.vtt',
  transcript: 'Anu is in the garden. Anu sees an apple tree. The apple is red. Anu picks an apple. Anu gives an apple to her friend. They eat their apples.',
};

export const storyWords = z.array(wordSchema).parse(storyVocabulary);
export const appleStory = storySchema.parse(appleLesson);

export function checkStoryMedia(story: Story) {
  const wordIds = new Set(storyWords.map(word => word.id));
  return Object.hasOwn(artwork, story.cover) && story.scenes.every(scene =>
    Object.hasOwn(artwork, scene.image) && scene.words.every(id => wordIds.has(id)));
}

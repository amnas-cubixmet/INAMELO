import { storySchema, wordSchema, type Story } from './schema';
import { z } from 'zod';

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

export const storyWords = z.array(wordSchema).parse([
  { id: 'garden', label: 'garden', meaning: 'തോട്ടം', example: 'We walk in the garden.', image: 'garden', related: ['path', 'tree', 'flower'] },
  { id: 'walk', label: 'walk', meaning: 'നടക്കുക', example: 'I walk to the gate.', image: 'garden', related: ['step', 'path'] },
  { id: 'see', label: 'see', meaning: 'കാണുക', example: 'I see a bird.', image: 'tree', related: ['look', 'watch'] },
  { id: 'apple', label: 'apple', meaning: 'ആപ്പിൾ', example: 'I put an apple in my lunch box.', image: 'apple', related: ['fruit', 'tree', 'seed'] },
  { id: 'tree', label: 'tree', meaning: 'മരം', example: 'The tree has green leaves.', image: 'tree', related: ['branch', 'leaf'] },
  { id: 'red', label: 'red', meaning: 'ചുവപ്പ്', example: 'I have a red bag.', image: 'red', related: ['colour', 'green'] },
  { id: 'pick', label: 'pick', meaning: 'പറിക്കുക', example: 'We pick a mango from the tree.', image: 'picking', related: ['hand', 'fruit'] },
  { id: 'give', label: 'give', meaning: 'കൊടുക്കുക', example: 'I give her a glass of water.', image: 'sharing', related: ['share', 'help'] },
  { id: 'friend', label: 'friend', meaning: 'സുഹൃത്ത്', example: 'I play with my friend.', image: 'sharing', related: ['play', 'together'] },
  { id: 'eat', label: 'eat', meaning: 'കഴിക്കുക', example: 'They eat bananas.', image: 'eating', related: ['food', 'bite'] },
]);

export const appleStory = storySchema.parse({
  id: 'anu-and-the-apple', title: 'Anu and the Apple', cover: 'garden',
  objective: 'Follow six simple sentences, name an action, and retell what happened in order.',
  scenes: [
    { id: 'garden', title: 'The garden', image: 'garden', alt: 'Anu walks along a garden path.', narration: 'Anu is in the garden.', malayalam: 'അനു തോട്ടത്തിലാണ്.', words: ['garden', 'walk'] },
    { id: 'tree', title: 'The apple tree', image: 'tree', alt: 'Anu looks up at a tree with red apples.', narration: 'Anu sees an apple tree.', malayalam: 'അനു ഒരു ആപ്പിൾ മരം കാണുന്നു.', words: ['see','apple','tree'] },
    { id: 'red', title: 'The red apple', image: 'red', alt: 'A red apple hangs from a branch.', narration: 'The apple is red.', malayalam: 'ആപ്പിളിന് ചുവപ്പ് നിറമാണ്.', words: ['apple','red'] },
    { id: 'picking', title: 'Picking an apple', image: 'picking', alt: 'Anu picks a low apple with an adult nearby.', narration: 'Anu picks an apple.', malayalam: 'അനു ഒരു ആപ്പിൾ പറിക്കുന്നു.', words: ['pick','apple'] },
    { id: 'sharing', title: 'Sharing', image: 'sharing', alt: 'Anu gives a red apple to her friend.', narration: 'Anu gives an apple to her friend.', malayalam: 'അനു സുഹൃത്തിന് ഒരു ആപ്പിൾ കൊടുക്കുന്നു.', words: ['give','apple','friend'] },
    { id: 'eating', title: 'Eating together', image: 'eating', alt: 'Anu and her friend sit and eat apples.', narration: 'They eat their apples.', malayalam: 'അവർ ആപ്പിൾ കഴിക്കുന്നു.', words: ['eat','apple'] },
  ],
  questions: [
    { id: 'pick', prompt: 'What did Anu pick?', audio: 'What did Anu pick?', options: ['A leaf','An apple','A flower'], answer: 'An apple', hint: 'Look at what Anu holds when she stands by the tree.' },
    { id: 'colour', prompt: 'What colour was the apple?', options: ['Blue','Red','Green'], answer: 'Red', hint: 'Look at the close-up of the apple.' },
    { id: 'sharing', prompt: 'Who did Anu give the apple to?', options: ['Her friend','A shopkeeper','Her teacher'], answer: 'Her friend', hint: 'Return to the scene called Sharing.' },
  ],
  retell: 'Tell an adult what Anu saw, what she picked, and what she did with it.',
});

export function checkStoryMedia(story: Story) {
  const wordIds = new Set(storyWords.map(word => word.id));
  return Object.hasOwn(artwork, story.cover) && story.scenes.every(scene =>
    Object.hasOwn(artwork, scene.image) && scene.words.every(id => wordIds.has(id)));
}

import { sessions } from './blueprint.mjs';
export const programmePath = '/learn/programmes/junior-foundation-10-day';
export const programmeDays = sessions.map(day => ({
  ...day, version:1, review:'draft', letters:'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  start:day.blocks[0].cue,
}));
export const sessionBlocks = ['Welcome and greetings','Retrieval','Sound and print','Movement break','Oral application','Break','Creative practice','Independent learning check']
  .map((title,i) => [title, sessions[1].blocks[i].minutes]);
/**
 * @template {{word:string}} Entry
 * @param {Entry[]} words
 * @param {string} taught
 * @param {string[]} used
 */
export function eligibleWords(words, taught, used = []) {
  return words.filter(({word}) => !used.includes(word) && [...word].every(letter => taught.includes(letter)));
}
export const programmeSkills = [
  'Listening', 'Pointing', 'Naming', 'Meaning', 'Segmenting', 'Count', 'Distance', 'Article', 'Verb', 'Noun',
  'Letter recognition', 'Vowel and consonant recognition', 'Identifying a beginning sound',
  'Blending short words', 'Reading a taught pattern', 'Forming letters or words',
  'Everyday greetings', 'Using this and that', 'Using these and those',
];

export const observationLevels = ['Unobserved', 'Not yet', 'With support', 'Independent'];

export const programmePath = '/learn/programmes/junior-foundation-10-day';

/** @type {Array<[string, string, string, string[]]>} */
const days = [
  ['Welcome and learning profile', 'Find out which letters, words and greetings the learner already uses.', 'Ask the learner to name three objects, recognise three letters and greet a partner. Record which tasks they can do independently.', ['greetings','alphabet','vocabulary']],
  ['Letters and sounds', 'Match capital and small letters, sort vowel letters and practise a selected letter sound.', 'Show two new letter pairs and ask the learner to match them and identify the vowel.', ['alphabet','vowels-consonants','phonics']],
  ['Beginning sounds and vocabulary', 'Listen for the first sound in familiar spoken words and name objects in a picture.', 'Say three fresh words that use the taught sounds. Ask the learner to sort the words by beginning sound.', ['phonics','vocabulary','speaking']],
  ['Short vowels and word building', 'Blend and segment words with one short vowel pattern.', 'Use new words from the taught pattern. Ask the learner to blend one and then tap each sound in another.', ['vowels-consonants','phonics','words']],
  ['Reading and writing', 'Read a taught sound pattern in new words and form one target letter or word.', 'Offer one word to read and another to write on paper. Record each skill separately.', ['reading','words','writing']],
  ['Greetings and sentences', 'Use a greeting, a polite request and a farewell in a short exchange.', 'Change the situation and let the learner choose what to say without a model.', ['greetings','conversation','sentences']],
  ['This and That', 'Say a sentence about one object, using its distance from the speaker.', 'Place a fresh object near and then far away. Ask the learner to describe both positions.', ['this-that','speaking','sentences']],
  ['These and Those', 'Use number and distance to select a demonstrative and pair it with is or are.', 'Change the number and distance separately. Ask for sentences for all four combinations.', ['these-those','this-that','sentences']],
  ['Practical application', 'Use selected vocabulary, phonics and conversation skills in a familiar situation.', 'Let the learner retell part of a story or role-play a short everyday exchange.', ['phonics','stories','speaking','conversation']],
  ['Learning review', 'Compare the learner’s independent performance with the baseline and agree on one next goal.', 'Recheck the same skills with fresh, comparable items. Use the same level of assistance when comparing observations.', ['alphabet','words','these-those']],
];
const starters = [
  'Say hello together. Show three letters and three everyday objects. Ask the child to name the ones they know.',
  'Show A and a. Say the letter name together, then match the two forms with letter cards. Repeat with two familiar letters.',
  'Show a cat and a cup. Say both words aloud and ask what sound the child hears first.',
  'Say cat slowly. Move one counter for each sound, then slide the counters together as you say cat.',
  'Read one familiar short word together. Let the child trace its first letter and write it once on paper.',
  'Model “Good morning” and “Please pass the book.” Take turns greeting and making a request.',
  'Put one book beside yourself, then move it farther away. Model “This is a book” and “That is a book.”',
  'Put two books beside yourself. Say “These are books.” Move them farther away and ask which word changes.',
  'Choose a short story or everyday situation. Ask the child to name an object and say something about it.',
  'Open the Day 1 notes. Pick the skills you practised together and prepare a new example for each one.',
];

export const programmeDays = days.map(([title, objective, check, areas], index) => ({
  day: index + 1, title, objective, start: starters[index], check, areas,
}));

export const sessionBlocks = [
  ['Welcome and greetings',5], ['Previous learning review',10], ['Primary learning objective',15],
  ['Movement break',3], ['Interactive practice',12], ['Break',3], ['Speaking or practical application',7],
  ['Independent learning check',5],
];

export const programmeSkills = [
  'Letter recognition', 'Vowel and consonant recognition', 'Identifying a beginning sound',
  'Blending short words', 'Reading a taught pattern', 'Forming letters or words',
  'Everyday greetings', 'Using this and that', 'Using these and those',
];

export const observationLevels = ['Unobserved', 'Not yet', 'With support', 'Independent'];

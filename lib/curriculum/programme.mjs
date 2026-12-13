export const programmePath = '/learn/programmes/junior-foundation-10-day';

/** @type {Array<[string, string, string, string, string, string[]]>} */
const days = [
  ['Phonics and A–F', 'ABCDEF',
    'Recognise A–F in both cases and listen for beginning sounds.',
    'Show A and a, say the letter name, then name Apple, Ant and Aeroplane. Listen to the first sound in apple and ant, then compare it with aeroplane. Say ball and book aloud and notice the shared first sound.',
    'Mix A–F cards. Ask the child to match two capital–small pairs and choose a letter for a word you say.',
    ['phonics','alphabet','vowels-consonants']],
  ['Phonics and G–L', 'GHIJKL',
    'Recognise G–L and match familiar words to their first letter.',
    'Review two letters from A–F. Show G–L in both cases and say each model word. Compare goat and gate, then listen for the shared first sound in hat and hand.',
    'Say goat, jam and leaf one at a time. Ask the child to point to the matching first letter.',
    ['phonics','alphabet']],
  ['Phonics and M–R', 'MNOPQR',
    'Recognise M–R and hear beginning sounds in familiar words.',
    'Show M–R with the word cards. Say mango and moon, then pen and pig. Show how Q usually appears with U in words such as queen and quilt.',
    'Mix M–R cards. Ask the child to find the first letter of mango, pen and rabbit and name one example of their own.',
    ['phonics','alphabet']],
  ['Phonics and S–X', 'STUVWX',
    'Recognise S–X and find X at the beginning or end of a word.',
    'Say sun, tap and van and listen for each first sound. Show X-ray and xylophone, then underline the final x in box. Say all three words so the child hears how X changes.',
    'Ask the child to choose the first letter of sun, van and web. Then ask them to point to x in box.',
    ['phonics','alphabet','words']],
  ['Phonics and Y–Z', 'YZ',
    'Recognise Y and Z, then revisit the whole alphabet.',
    'Say yak, yellow, zebra and zoo. Match Y/y and Z/z. Shuffle A–Z cards, then revisit the letters the child pauses on.',
    'Show all 26 letters in mixed order. Ask the child to say one familiar word for each letter they recognise.',
    ['phonics','alphabet']],
  ['Vowels, consonants and blending', '',
    'Identify A, E, I, O and U and blend simple three-sound words.',
    'Sort the letters into vowel and consonant groups. Model the middle sound of cat, pen, pin, pot and sun. Move one counter for each sound in cat, then blend the sounds to say the word.',
    'Ask the child to find the vowel in pen, pin and sun. Say the sounds in tap separately and ask the child to blend them.',
    ['vowels-consonants','phonics','words']],
  ['Greetings', '',
    'Choose and respond to a greeting or farewell.',
    'Model “Hello,” “Good morning,” “How are you?” and “Goodbye.” Swap roles and practise greeting a teacher and a friend.',
    'Act out arriving in the morning and leaving later. Ask the child to choose what to say in each situation.',
    ['greetings']],
  ['This and That', '',
    'Use this for one object near the speaker and that for one object farther away.',
    'Put one book beside yourself, then move it farther away. Say “This is a book” and “That is a book.” Let the child move the book and say each sentence.',
    'Place a new object near the child and then farther away. Ask for a sentence each time.',
    ['this-that']],
  ['These and Those', '',
    'Use these and those for more than one object and pair each with are.',
    'Place two books beside yourself and say “These are books.” Move the books away and say “Those are books.” Compare these two sentences with “This is a book.”',
    'Show one near, one far, several near and several far. Ask the child to choose this, that, these or those and say the whole sentence.',
    ['these-those','this-that']],
  ['Review and practise independently', '',
    'Review A–Z, sound blending, vowel and consonant recognition, greetings and demonstratives.',
    'Revisit tricky letters from the A–Z check. Model one fresh short word, one greeting and two examples with objects. Let the child practise each in turn.',
    'Check a letter–word match, a short word blend, vowel recognition, one greeting and the four pointing words. Record what the child can do independently and choose one next goal.',
    ['phonics','alphabet','vowels-consonants','greetings','this-that','these-those']],
];

export const programmeDays = days.map(([title, letters, objective, start, check, areas], index) => ({
  day: index + 1, title, letters, objective, start, check, areas,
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

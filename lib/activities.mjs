// Original trial material for adult academic review.
export const areas = [
  { id: 'vowels-consonants', name: 'Consonants and Vowels', summary: 'Sort letters and explore vowel patterns', icon: 'alphabet', tone: 'mint' },
  { id: 'greetings', name: 'Greetings', summary: 'Say hello, practise polite phrases and say goodbye', icon: 'conversation', tone: 'peach' },
  { id: 'this-that', name: 'This and That', summary: 'Move one object near or far', icon: 'vocabulary', tone: 'sand' },
  { id: 'these-those', name: 'These and Those', summary: 'Count and move objects near or far', icon: 'understanding', tone: 'lilac' },
  { id: 'alphabet', name: 'Alphabet Island', summary: 'Explore capital and small letters', icon: 'alphabet', tone: 'mint' },
  { id: 'phonics', name: 'Sound Safari', summary: 'Notice patterns in words', icon: 'phonics', tone: 'peach' },
  { id: 'words', name: 'Word Workshop', summary: 'Build and blend short words', icon: 'words', tone: 'sand' },
  { id: 'listening', name: 'Listening Garden', summary: 'Follow a short instruction', icon: 'listening', tone: 'lilac' },
  { id: 'vocabulary', name: 'Vocabulary Village', summary: 'Find words for everyday things', icon: 'vocabulary', tone: 'mint' },
  { id: 'reading', name: 'Reading Forest', summary: 'Read short words and sentences', icon: 'reading', tone: 'sand' },
  { id: 'writing', name: 'Writing Studio', summary: 'Trace or form your own letters', icon: 'writing', tone: 'peach' },
  { id: 'sentences', name: 'Sentence City', summary: 'Put words into sentence order', icon: 'sentences', tone: 'lilac' },
  { id: 'stories', name: 'Story Theatre', summary: 'Listen, remember and retell', icon: 'stories', tone: 'sand' },
  { id: 'speaking', name: 'Speaking Studio', summary: 'Say words and describe a picture', icon: 'speaking', tone: 'peach' },
  { id: 'conversation', name: 'Conversation World', summary: 'Choose what to say in a shop', icon: 'conversation', tone: 'mint' },
  { id: 'understanding', name: 'Understanding Lab', summary: 'Think about what a story tells you', icon: 'understanding', tone: 'lilac' },
];

export const oralStory = 'Anu took a mango to the park. Rain began to fall. She went under a shelter. When the rain stopped, she shared the mango with Ravi.';
export const decodableText = 'A cat sat. A dog ran.';

export const activities = {
  phonics: [
    { id:'rhyme', prompt:'Which word rhymes with cat?', options:['cup','hat','pig'], answer:'hat', hint:'Say the words with an adult. Listen to the part that comes after the first sound.' },
    { id:'initial', prompt:'Which word starts with the same sound as sun?', options:['sock','jam','hut'], answer:'sock', hint:'Say sun and the answer choices. Which pair begins the same way?' },
    { id:'final', prompt:'Which word ends with the same sound as map?', options:['mat','cup','man'], answer:'cup', hint:'Listen to the last sound in each word.' },
    { id:'syllables', prompt:'How many syllables are in banana?', options:['2','3','4'], answer:'3', hint:'Say banana and clap once for each syllable.' },
    { id:'missing', prompt:'Which letter completes “p_g” to make pig?', options:['a','i','u'], answer:'i', hint:'Say pig and listen to the middle sound.' },
  ],
  listening: [
    { id:'listen-first', prompt:'Listen, then choose a word.', audio:'Choose the word moon.', options:['moon','star','sun'], answer:'moon', hint:'Replay the instruction or use the transcript.' },
    { id:'listen-next', prompt:'Listen, then choose what to do first.', audio:'Touch the table, then clap.', options:['Clap','Touch the table','Stand up'], answer:'Touch the table', hint:'Listen for the action before “then”.' },
  ],
  reading: [
    { id:'read-cat', prompt:'Who sat?', options:['A dog','A cat','A pig'], answer:'A cat', hint:'Read the first sentence again.' },
    { id:'read-dog', prompt:'What did the dog do?', options:['Ran','Sat','Slept'], answer:'Ran', hint:'Read the last word of the second sentence.' },
  ],
  understanding: [
    { id:'where', prompt:'Where did Anu take the mango?', options:['To the beach','To the park','To the shop'], answer:'To the park', hint:'Listen again to the first sentence.' },
    { id:'why', prompt:'Why did Anu probably go under the shelter?', options:['To keep dry','To buy fruit','To find her shoes'], answer:'To keep dry', hint:'Think about what happened just before she went under it.' },
  ],
  conversation: [
    { id:'greet', prompt:'Shopkeeper: Hello! How can I help?', options:['I would like a mango, please.','This is my notebook.','It is raining.'], answer:'I would like a mango, please.', hint:'Try asking for the fruit you want.' },
    { id:'thanks', prompt:'Shopkeeper: Here is your mango.', options:['Where is my bag?','Thank you.','I am going home.'], answer:'Thank you.', hint:'What could you say after someone helps you?' },
  ],
};

export const orderActivities = {
  sentences: { prompt:'Build a sentence. Start with a capital and finish with a full stop.', tiles:['mango.','I','a','have'], answer:['I','have','a','mango.'], hint:'Start with “I”.' },
  stories: { prompt:'Put the events in the order they happened.', tiles:['Anu shared a mango.','Rain began to fall.','Anu went to the park.'], answer:['Anu went to the park.','Rain began to fall.','Anu shared a mango.'], hint:'Start with where Anu went.' },
};

export function hasCorrectOrder(selected, answer) {
  return selected.length === answer.length && selected.every((tile, index) => tile === answer[index]);
}

export const draftSoundExamples = {
  A: [['æ','Apple','initial'],['eɪ','Cake','medial']],
  B: [['b','Ball','initial']], C: [['k','Cat','initial'],['s','City','initial']],
  D: [['d','Dog','initial']], E: [['e','Egg','initial']], F: [['f','Fish','initial']],
  G: [['ɡ','Goat','initial'],['dʒ','Giant','initial']], H: [['h','Hat','initial']],
  I: [['ɪ','Ink','initial'],['aɪ','Ice','initial']], J: [['dʒ','Jam','initial']],
  K: [['k','Kite','initial']], L: [['l','Lion','initial']], M: [['m','Mango','initial']],
  N: [['n','Nest','initial']], O: [['ɒ','Ox','initial']], P: [['p','Pen','initial']],
  Q: [['kw','Queen','initial','qu']], R: [['r','Rabbit','initial']], S: [['s','Sun','initial']],
  T: [['t','Table','initial']], U: [['ʌ','Umbrella','initial']], V: [['v','Van','initial']],
  W: [['w','Window','initial']], X: [['ks','Box','final'],['ks','Boxes','medial']],
  Y: [['j','Yak','initial']], Z: [['z','Zebra','initial']],
};

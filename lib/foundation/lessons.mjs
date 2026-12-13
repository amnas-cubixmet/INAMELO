import { extraGreetings, extraObjects, supplementalGreetings } from '../curriculum/communication.mjs';

export const teaching = {
  phonics: {
    objective: 'Listen for individual sounds, then blend and segment short words.',
    steps: 'Say the word naturally. Stretch sounds that can be held. Tap one counter per sound, blend the sounds, then ask the learner to read a fresh word.',
    correction: 'If a learner names the letters, model the sounds and repeat. Avoid adding an “uh” to stop consonants.',
    assessment: 'Offer three unfamiliar words with the same pattern. Record whether the learner blends each word independently.',
  },
  'vowels-consonants': {
    objective: 'Recognise A, E, I, O and U as vowel letters and sort them apart from consonant letters.',
    steps: 'Sort letter cards, model short vowel words, then compare a long-vowel pattern using two-letter spelling when appropriate.',
    correction: 'When a learner treats every letter as having one sound, contrast apple and cake. Explain the vowel sound of Y in my and happy.',
    assessment: 'Ask the learner to sort new cards and identify the missing vowel in a spoken CVC word.',
  },
  alphabet: {
    objective: 'Recognise capital and small letters and connect them to familiar words.',
    steps: 'Let the learner pick a letter, name it, explore two illustrated words and use one in a sentence.',
    correction: 'Separate letter names from the sounds heard in the examples. In box, X appears at the end.',
    assessment: 'Show three picture cards and ask the learner to name an item and find its focus letter.',
  },
  greetings: {
    objective: 'Choose an appropriate greeting or farewell and complete a short exchange.',
    steps: 'Model two short turns. Let the learner take either role, then switch roles and change the situation.',
    correction: 'Contrast Good evening on meeting someone with Good night at bedtime or when leaving late.',
    assessment: 'Set two new situations and ask the learner to greet or say goodbye independently.',
  },
  'this-that': {
    objective: 'Use this is for one item near the speaker and that is for one item farther away.',
    steps: 'Use the same object in both positions. Ask the learner to point, name the object and say the sentence.',
    correction: 'Distance is measured from the speaker. Keep the object count at one so distance is the only change.',
    assessment: 'Place a new object near or far and ask for a sentence without a model.',
  },
  'these-those': {
    objective: 'Use these are and those are for several objects, and choose among all four demonstratives.',
    steps: 'Start with two identical objects. Change distance, then change the count. Ask for the sentence after each move.',
    correction: 'If the learner says these is, model these are and point to the separate objects. Contrast this is with these are.',
    assessment: 'Use four new combinations of number and distance and observe whether the learner chooses the demonstrative and verb.',
  },
};

export const foundationPrompts = {
  vowels: 'Choose whether the letter is a vowel or a consonant.',
  segment: 'Tap the letters in the order of the sounds you hear.',
  blend: 'Say the separate sounds, then sweep them together.',
  missing: 'Listen to the word and choose its missing vowel.',
  nearFar: 'Look at the speaker. Is the object near or far?',
  number: 'Are there one or many objects?',
  demonstrate: 'Choose the sentence that matches the picture.',
  order: 'Put the words in order to make the sentence.',
  repeat: 'Listen to each line. Then say it aloud.',
};

export const phonicsGroups = [
  { id:'vowels-short', title:'Short vowels and CVC', note:'A consonant, a vowel and a consonant make each practice word below.',
    words:[
      ['cat',['k','æ','t']], ['bat',['b','æ','t']], ['mat',['m','æ','t']],
      ['pen',['p','e','n']], ['hen',['h','e','n']], ['pin',['p','ɪ','n']], ['pig',['p','ɪ','ɡ']],
      ['dog',['d','ɒ','ɡ']], ['pot',['p','ɒ','t']], ['sun',['s','ʌ','n']], ['cup',['k','ʌ','p']],
    ] },
  { id:'long-vowel', title:'Long vowels and final e', note:'Compare an earlier short vowel with the vowel in these words. In these examples the final e is silent.',
    words:[['cake',['k','eɪ','k'],['c','a_e','k']],['kite',['k','aɪ','t'],['k','i_e','t']],['rope',['r','əʊ','p'],['r','o_e','p']]] },
  { id:'blends', title:'Consonant blends', note:'Both consonant sounds are heard in a blend.',
    words:[['clap',['k','l','æ','p']],['frog',['f','r','ɒ','ɡ']],['stop',['s','t','ɒ','p']]] },
  { id:'digraphs', title:'Consonant digraphs', note:'Two letters can work together to represent one sound.',
    words:[['ship',['ʃ','ɪ','p'],['sh','i','p']],['chat',['tʃ','æ','t'],['ch','a','t']],['thin',['θ','ɪ','n'],['th','i','n']]] },
  { id:'vowel-teams', title:'Vowel teams', note:'In these words, two letters work together in the middle or at the end.',
    words:[['tree',['t','r','iː'],['t','r','ee']],['boat',['b','əʊ','t'],['b','oa','t']],['rain',['r','eɪ','n'],['r','ai','n']]] },
];

export const soundQuestions = [
  { id:'middle-cat', prompt:'Which word has the same middle sound as cat?', options:['mat','cup','pig'], answer:'mat', hint:'Say cat and mat. Listen to the sound between the consonants.' },
  { id:'segment', prompt:'How many sounds can you hear in sun?', options:['Two','Three','Four'], answer:'Three', hint:'Tap a counter for s, then for the middle sound, then for n.' },
  { id:'ending', prompt:'Which word ends with the same sound as pen?', options:['pig','hen','cup'], answer:'hen', hint:'Say pen and hen. Listen to the last sound.' },
];

export const vowelLessons = [
  { letter:'A', short:[['Apple','æ'],['Ant','æ']], long:[['Cake','eɪ','a_e']] },
  { letter:'E', short:[['Egg','ɛ'],['Elephant','ɛ']], long:[['Tree','iː','ee']] },
  { letter:'I', short:[['Ink','ɪ'],['Insect','ɪ']], long:[['Ice','aɪ','i_e']] },
  { letter:'O', short:[['Ox','ɑ'],['Octopus','ɑ']], long:[['Boat','oʊ','oa']] },
  { letter:'U', short:[['Umbrella','ʌ'],['Up','ʌ']], long:[['Unicorn','juː','u']] },
];
export const vowelQuestions = [
  { id:'vowel', prompt:'Which letter is a vowel?', options:['B','E','M'], answer:'E', hint:'Think of A, E, I, O and U.' },
  { id:'consonant', prompt:'Which letter is a consonant?', options:['A','T','O'], answer:'T', hint:'Remove the vowel letters first.' },
  { id:'missing-vowel', prompt:'Listen and complete c _ t.', options:['a','i','u'], answer:'a', audio:'cat', audioKind:'word', hint:'Listen for the sound in the middle.' },
  { id:'listen-vowel', prompt:'Which letter name do you hear?', options:['E','I','U'], answer:'I', audio:'I', audioKind:'letter-name', hint:'Replay the letter name and compare it with the written letters.' },
];

const phrases = [
  ['Hello!','ഹലോ!','meeting'],['Hi!','ഹായ്!','meeting'],['Good morning!','സുപ്രഭാതം!','morning'],
  ['Good afternoon!','ഉച്ചയ്ക്ക് അഭിവാദ്യം!','afternoon'],['Good evening!','ശുഭസായാഹ്നം!','evening'],
  ['Good night!','ശുഭരാത്രി!','bedtime'],['How are you?','സുഖമാണോ?','morning'],
  ['I’m fine, thank you.','എനിക്ക് സുഖമാണ്, നന്ദി.','morning'],['What is your name?','നിങ്ങളുടെ പേരെന്താണ്?','meeting'],
  ['My name is Anu.','എന്റെ പേര് അനു എന്നാണ്.','meeting'],['Nice to meet you.','കണ്ടതിൽ സന്തോഷം.','meeting'],
  ['Thank you.','നന്ദി.','afternoon'],['You’re welcome.','സന്തോഷം.','afternoon'],['Please.','ദയവായി.','afternoon'],
  ['Sorry.','ക്ഷമിക്കണം.','evening'],['Excuse me.','ക്ഷമിക്കൂ, ഒന്നു ശ്രദ്ധിക്കാമോ?','evening'],
  ['Goodbye!','വിട!','farewell'],['See you tomorrow!','നാളെ കാണാം!','farewell'],
];
export const greetings = phrases.map(([text, malayalam, scene]) => ({ text, malayalam, scene })).concat(extraGreetings);
export const greetingScenes = [
  { id:'morning', title:'Morning', image:'greeting', lines:['Good morning!','Good morning! How are you?','I’m fine, thank you.'] },
  { id:'afternoon', title:'Afternoon', image:'afternoon', lines:['Good afternoon!','Please pass me the book.','Here is your book.','Thank you.','You’re welcome.'] },
  { id:'evening', title:'Evening', image:'evening', lines:['Good evening!','Excuse me. Is this your book?','Yes, thank you.'] },
  { id:'bedtime', title:'Bedtime', image:'bedtime', lines:['Good night!','Good night! See you tomorrow!'] },
  { id:'meeting', title:'Meeting', image:'meeting', lines:['Hello! What is your name?','My name is Anu.','Nice to meet you.'] },
  { id:'farewell', title:'Farewell', image:'farewell', lines:['Goodbye!','See you tomorrow!'] },
  ...supplementalGreetings,
];
export const greetingQuestions = [
  { id:'morning', prompt:'You meet a friend before breakfast. What do you say?', options:['Good morning!','Good night!','Goodbye!'], answer:'Good morning!', hint:'Choose a greeting for the morning.' },
  { id:'bedtime', prompt:'You are going to bed. What do you say?', options:['Good night!','Good afternoon!','Nice to meet you.'], answer:'Good night!', hint:'You are saying farewell before sleep.' },
  { id:'thanks', prompt:'A friend gives you a book. What do you say?', options:['Excuse me.','Thank you.','What is your name?'], answer:'Thank you.', hint:'Choose the phrase that shows thanks.' },
];

export const objects = [
  ['apple','apples','an apple'],['book','books','a book'],['mango','mangoes','a mango'],['cat','cats','a cat'],
  ['dog','dogs','a dog'],['ball','balls','a ball'],['bus','buses','a bus'],['cup','cups','a cup'],
  ...extraObjects,
];
export function pointingSentence(object, many, far) {
  const demo = many ? (far ? 'Those' : 'These') : (far ? 'That' : 'This');
  return `${demo} ${many ? 'are ' + object[1] : 'is ' + object[2]}.`;
}
const openingQuestions = [
  { object:0, many:false, far:false }, { object:1, many:false, far:true },
  { object:2, many:true, far:false }, { object:4, many:true, far:true },
  { object:7, many:true, far:true }, { object:5, many:false, far:false },
];

export const pointingQuestions = [
  ...openingQuestions,
  ...objects.flatMap((_, object) => [false,true].flatMap(many => [false,true].map(far => ({ object, many, far }))))
    .filter(item => !openingQuestions.some(question => question.object === item.object && question.many === item.many && question.far === item.far)),
];

export const morningStory = {
  id:'anu-morning', title:'Anu’s Morning',
  objective:'Use a morning greeting and describe one nearby object and several distant objects.',
  scenes:[
    ['Wake up','wake','Anu wakes up.','അനു ഉണരുന്നു.'],
    ['Say good morning','greeting','Good morning!','സുപ്രഭാതം!'],
    ['One apple near Anu','near','This is an apple.','ഇതൊരു ആപ്പിളാണ്.'],
    ['Apples across the room','far','Those are apples.','അവ ആപ്പിളുകളാണ്.'],
    ['Wave goodbye','farewell','Goodbye!','വിട!'],
  ],
  questions: [
    { id:'greet', prompt:'What did Anu say in the morning?', options:['Good morning!','Good night!','Sorry.'], answer:'Good morning!', hint:'Look back at the second picture.' },
    { id:'far', prompt:'How did Anu describe the apples far away?', options:['Those are apples.','This is an apple.','These are apples.'], answer:'Those are apples.', hint:'There is more than one apple and they are far from Anu.' },
  ],
};

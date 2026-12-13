import { alphabetPartsOfSpeech, picturedVocabularySupport } from './vocabulary-support.mjs';
import { sentenceSeeds } from './blueprint.mjs';
import { passageQuestions } from './comprehension.mjs';
import { vacationAlphabet } from './alphabet.mjs';
import { vocabulary } from '../vocabulary.mjs';

const extraByCategory = {
  Animals:'alligator|gorilla|hippo|iguana|kangaroo|koala|lizard|mule|otter|panda|seal|squirrel|turtle|wolf',
  Birds:'flamingo|magpie|ostrich|penguin|quail|robin|swan|vulture|woodpecker',
  Insects:'firefly|termite|wasp|weevil',
  Fruits:'apricot|avocado|blackberry|blueberry|cherry|fig|kiwi|peach|plum|raspberry|strawberry',
  Vegetables:'celery|kale|leek|lettuce|okra|turnip|yam|zucchini',
  Nature:'bank|cliff|desert|earth|feather|hilltop|island|lake|meadow|mud|ocean|pebble|shell|stream|valley|volcano|wood|worm',
  'Household objects':'bag|bottle|candle|camera|curtain|envelope|eraser|hammer|iron|keyboard|lock|napkin|needle|notebook|newspaper|pillow|rug|telephone|toothbrush|zipper',
  'Kitchen objects':'chopping board|grater|jug|oven|saucepan|tap|tongs|utensil',
  Transport:'helicopter|jet|motorbike|rocket|taxi|yacht',
  Food:'butter|chocolate|flour|honey|ice cream|jam|jelly|noodles|olive|pasta|popcorn|toast|yogurt',
  Clothing:'apron|boots|gloves|moccasins|necklace|uniform|vest|wool',
  Places:'bakery|classroom|kitchen|museum|zoo|station|stadium|theatre|village|yard',
  'Community helpers':'astronaut|gardener|mechanic|pilot|plumber|zookeeper',
  Toys:'joker|drum|guitar|robot|ukulele|violin|volleyball|xylophone|yo-yo',
  Actions:'crawl|fold|hide|mix|paint|peel|point|pour|roll|shake|share|skip|smile|splash|spin|stir|sweep|touch|unzip|wave|wipe|wrap',
  Opposites:'clean|dirty|hard|soft|early|late|loud|quiet|young|old',
};

const words = new Map(vocabulary.map(item => [item.word.toLowerCase(), item]));
const alphabetWords = new Map(vacationAlphabet.flatMap(group => group.words.map(item => [item.word.toLowerCase(), item])));
for (const [category, list] of Object.entries(extraByCategory)) {
  for (const word of list.split('|')) {
    if (words.has(word)) continue;
    const extra = alphabetWords.get(word);
    const partOfSpeech = category === 'Actions' ? 'verb' : category === 'Opposites' ? 'adjective' : 'noun';
    words.set(word, { id:'expanded-' + word, word, category, meaningMl:extra?.malayalam, sentence:extra?.sentence, imageId:undefined, partOfSpeech });
  }
}
for (const [word, item] of alphabetWords) {
  if (!words.has(word)) words.set(word, { id:'alphabet-' + word, word, category:'Alphabet words', meaningMl:item.malayalam, sentence:item.sentence, imageId:undefined });
}
export const expandedVocabulary = [...words.values()].map(item => {
  const entry = alphabetWords.get(item.word.toLowerCase());
  const support = picturedVocabularySupport.get(item.word.toLowerCase());
  return {
    ...item,
    meaningMl: support?.meaningMl ?? (item.meaningMl || entry?.malayalam),
    sentence: support?.sentence ?? (item.sentence || entry?.sentence),
    partOfSpeech: support?.partOfSpeech ?? (entry ? alphabetPartsOfSpeech.get(item.word) ?? 'noun' : item.partOfSpeech),
  };
});

export const listeningPictures = [
  'apple','mango','banana','book','pencil','pen','ball','bag','cup','chair',
  'table','bottle','cat','dog','bird','bus','car','bicycle','umbrella','flower',
];
const listeningLead = ['Point to','Show me','Find','Choose'];
const pictureArticle = word => ['apple','umbrella'].includes(word) ? 'an' : 'a';
export const listeningLibrary = [
  ...listeningPictures.map((word,index) => ({
    id:'one-' + index, instruction:`${listeningLead[index % 4]} the ${word}.`,
    choices:[word,listeningPictures[(index + 5) % 20],listeningPictures[(index + 11) % 20]].sort(), sequence:[word],
  })),
  ...listeningPictures.flatMap((word,index) => [4,9].map(distance => {
    const next = listeningPictures[(index + distance) % listeningPictures.length];
    const distractor = listeningPictures[(index + 13) % listeningPictures.length];
    return { id:`two-${index}-${distance}`, instruction:`First touch the ${word}. Then touch the ${next}.`,
      choices:[word,next,distractor].sort(), sequence:[word,next] };
  })),
];

const sentenceGroups = [
 ['I am','happy|ready|cold|early|excited|tired|quiet'],
 ['My name is','Anu|Ravi|Meera|Maya|Diya|Aadi|Tara'],
 ['I have','a pencil|a yellow ball|a little dog|two books|a kite|an umbrella|three mangoes'],
 ['I like','mangoes|playing outside|drawing|ripe bananas|this story|blue kites|my new bag'],
 ['I can','run fast|jump high|draw a cat|read this word|help you|sing a song|pack my bag'],
 ['I see','a bird|a red bus|two cats|an apple|a boat|three books|a butterfly'],
 ['This is','my book|an apple|a chair|a blue cup|my pencil|a small kite|an elephant'],
 ['That is','our bus|a mango|your bag|a tall tree|a large dog|an old boat|my school'],
 ['These are','my shoes|red apples|your crayons|small boxes|our books|three mangoes|yellow flowers'],
 ['Those are','dogs|buses|two bikes|ripe bananas|tall trees|butterflies|large boxes'],
 ['It is','cold outside|a red bag|in my hand|time for lunch|under the table|next to the book|too heavy'],
 ['He is','at the park|washing his hands|my brother|reading a book|happy to see us|putting on his shoes|sitting by the door'],
 ['She is','drawing a flower|my friend|by the window|playing with a ball|wearing a hat|at the library|asking for help'],
 ['The cat is','on the mat|under the chair|asleep|by the door|behind the box|watching a bird|next to its bowl'],
 ['The ball is','near the bag|under the bed|in the box|far from me|on the grass|behind the door|on the shelf'],
];
export const sentenceLibrary = [...new Set([...sentenceSeeds, ...sentenceGroups.flatMap(([start,endings]) => endings.split('|').map(end => `${start} ${end}.`))])];

const speakingSubjects = [
  ...listeningPictures.map(word => [word, `Name the ${word}. Say one thing you notice about it.`, `I see ${pictureArticle(word)} ${word}.`]),
  ...listeningPictures.map(word => [word, `Imagine the ${word} nearby. Point to it and say a sentence.`, `This is ${pictureArticle(word)} ${word}.`]),
  ...listeningPictures.map(word => [word, `Imagine the ${word} on the other side of the room. Tell your partner what you see.`, `That is ${pictureArticle(word)} ${word}.`]),
];
export const speakingLibrary = speakingSubjects.map(([picture,prompt,model],index) => ({ id:'speak-' + index,picture,prompt,model }));

export const phraseLibrary = [
 'a red bag','two ripe mangoes','three small cups','a book on a shelf','a yellow bus','a tall tree','an orange kite','a round table','a blue pen','the black cat',
 'in the box','under the chair','by the door','next to the bed','behind the bag','near the window','across the room','on the mat','at the park','inside the cup',
 'sit down','stand up','look up','clap twice','tap the lid','pack the bag','open the book','close the door','pass the pen','move the cup',
 'good morning','good afternoon','good evening','good night','see you later','my little dog','your new pencil','our class','their red ball','a sunny day',
 'three big birds','five black ants','a soft rug','a cold drink','an empty bottle','a warm hat','my right hand','the first page','a green leaf','the last chair',
 'jump high','walk home','wash your hands','brush your teeth','tie your shoes','pick a card','point to the apple','find my bag','count the books','read with me',
];

const readingRecords = [
 ['Cat on a mat','A cat sat on a mat. A dog ran up. The cat hid.','cat','Where was the cat at first?','on a mat','in a bag','by a bus','What did the cat do at the end?','hid','sat','ran up'],
 ['The red pen','Ben had a red pen. The pen fell in a bag. Ben got the pen.','pen','What colour was the pen?','red','blue','green','Where did the pen fall?','in a bag','in a box','in a cup'],
 ['The hot pot','Dad had a hot pot. Pat did not tap it. Dad set it on a mat.','pot','Who had the pot?','Dad','Pat','Ben','Where did Dad put it?','on a mat','in a bag','on a bed'],
 ['The big dog','A big dog ran. It got wet. The dog sat on a rug.','dog','What got wet?','the dog','a cat','a bag','Where did it sit?','on a rug','in a tub','on a bus'],
 ['The wig','Kim put on a wig. It was red. A gust sent it up.','hat','What did Kim put on?','a wig','a hat','a cap','What sent it up?','a gust','a cat','a bus'],
 ['In the hut','Sam sat in a hut. His pup ran in. Sam fed the pup.','dog','Where did Sam sit?','in a hut','on a log','in a van','What did Sam do for the pup?','fed it','hid it','washed it'],
 ['The tin','Meg had a tin. She put a lid on it. The tin did not tip.','cup','What did Meg put on the tin?','a lid','a cap','a mat','Did the tin tip?','no','yes','it fell off'],
 ['A bug on a log','A bug sat on a log. A hen ran up. The bug hid.','hen','Where was the bug?','on a log','in a bag','in a cup','What came near the bug?','a hen','a cat','a dog'],
 ['The bus','A bus hit a big rut. Gus got up. Then he sat back down.','bus','What hit a rut?','a bus','a van','a bike','What did Gus do last?','sat back down','got up','left the bus'],
 ['The fan','Pam got hot. She sat by a fan. Then she felt cool.','fan','How did Pam feel at first?','hot','cool','wet','What helped Pam cool down?','a fan','a pen','a bus'],
 ['Rain at the park','Rain began at the park. Anu and Ravi stood under a shelter. After the rain they saw a rainbow.','rainbow','Where were Anu and Ravi?','at the park','at home','at a shop','What did they see after the rain?','a rainbow','a bird','a bus'],
 ['Anu visits the library','Anu took a book to the library. She gave it back. Then she borrowed a story about a tiger.','book','Where did Anu take the book?','a library','a market','a park','What was the new story about?','a tiger','a dog','a bird'],
 ['Three mangoes','Ravi put three mangoes on a table. He gave one to Anu. Two mangoes stayed on the table.','mango','How many mangoes did Ravi put out?','three','two','one','Who got one mango?','Anu','Ravi','Meera'],
 ['The missing pencil','Anu could not find her pencil. Ravi looked under the chair. Anu found it in her bag.','pencil','What did Anu lose?','a pencil','a pen','a book','Where did she find it?','in her bag','under the chair','on the table'],
 ['The quiet classroom','Ravi reached the classroom early. He asked his teacher if he could go in. He sat down and read quietly.','book','When did Ravi arrive?','early','late','at bedtime','What did he do after he sat down?','read','sang','slept'],
 ['Sharing an umbrella','Anu saw Meera in the rain. Anu offered to share her umbrella. They walked home together.','umbrella','What did Anu share?','an umbrella','a bicycle','a book','Where did they go?','home','to a shop','to school'],
 ['The yellow bus','Ravi waited by the road with Dad. A red bus went past. They got on the yellow bus together.','bus','Who waited with Ravi?','Dad','Anu','a teacher','Which bus did they take?','the yellow bus','the red bus','the blue bus'],
 ['A gift for Meera','Meera opened a small box. Inside was a blue cup. She thanked her friend Anu.','cup','What was inside the box?','a blue cup','a blue pen','a red cup','Who gave the gift?','Anu','Ravi','Meera'],
 ['A near cup and far books','A cup sat next to Anu. Two books lay on a far shelf. Anu pointed towards the books and said, “Those are books.”','book','Which thing was near Anu?','a cup','two books','a chair','What did she point to?','the books','the cup','the table'],
 ['The bedtime story','Dad read Ravi a story about a rabbit. Ravi put the book by the bed. Then he said good night.','rabbit','What animal was in the story?','a rabbit','a dog','a cat','What did Ravi say at the end?','good night','good morning','thank you'],
];

export const readingLibrary = readingRecords.map(([title,text,picture,...questions], index) => ({
  id:'passage-' + index, title, text, picture,
  note: index < 10 ? 'Supported pattern reading. Preteach any unfamiliar words before asking for independent reading.' : 'Tutor-read passage. Use it for listening comprehension.',
  tutorRead: index >= 10,
  questions: [questions.slice(0,4), questions.slice(4), ...passageQuestions[index].map(question => question.split('|'))].map(([prompt,answer,wrongA,wrongB], pos) => ({
    id:`${index}-${pos}`, prompt, answer, options:[answer,wrongA,wrongB].sort(), hint:'Find the part of the passage that answers the question.',
  })),
}));

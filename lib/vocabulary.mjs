// Pipe-delimited original word lists. Entries stay in draft until academic review.
const lists = {
  Fruits:'apple|banana|mango|coconut|jackfruit|papaya|guava|orange|pear|grapes|pineapple|watermelon|pomegranate|lemon|lime',
  Vegetables:'carrot|potato|tomato|onion|pumpkin|beans|cabbage|beetroot|cucumber|spinach|peas|okra|brinjal|radish',
  Animals:'cat|dog|cow|goat|elephant|rabbit|tiger|lion|monkey|horse|sheep|donkey|camel|deer|zebra',
  Birds:'crow|sparrow|pigeon|parrot|duck|hen|owl|eagle|kingfisher|peacock|goose',
  Insects:'ant|butterfly|bee|dragonfly|grasshopper|beetle|mosquito|moth|cricket|ladybird',
  Flowers:'rose|jasmine|lotus|hibiscus|sunflower|marigold|lily|orchid|daisy|tulip',
  Trees:'mango tree|coconut palm|banyan|neem|teak|rubber tree|jackfruit tree|pine|oak|maple',
  Nature:'leaf|seed|root|branch|flower|grass|river|sea|hill|mountain|pond|rock|sand|soil|forest',
  Food:'rice|bread|idli|dosa|appam|chapati|soup|egg|fish|cake|biscuit|salad|curd|cheese',
  Drinks:'water|milk|orange juice|coconut water|lime juice|mango juice|buttermilk|lemonade',
  'Body parts':'head|hair|eye|ear|nose|mouth|tooth|tongue|neck|arm|hand|finger|leg|knee|foot|toe',
  Clothing:'shirt|shorts|dress|skirt|trousers|socks|shoes|sandals|hat|cap|raincoat|scarf|jacket|belt',
  Colours:'red|blue|green|yellow|orange colour|purple|pink|brown|black|white|grey',
  Shapes:'circle|square|triangle|rectangle|oval|diamond|star|heart|cube|sphere',
  Numbers:'zero|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve',
  Toys:'ball|doll|kite|blocks|puzzle|toy car|rocking horse|teddy bear|puppet|spinning top',
  Family:'mother|father|sister|brother|grandmother|grandfather|aunt|uncle|cousin|baby',
  'Household objects':'book|umbrella|school bag|water bottle|lunch box|pencil|clock|mirror|towel|soap|comb|key|basket|lamp',
  Furniture:'chair|table|bed|bench|sofa|shelf|cupboard|stool|desk|wardrobe',
  'Kitchen objects':'cup|plate|bowl|spoon|fork|pot|pan|kettle|ladle|sieve|tray|jar',
  Transport:'bus|bicycle|boat|car|train|lorry|aeroplane|auto rickshaw|scooter|van|ambulance|ferry',
  Places:'school|shop|park|market|library|hospital|beach|bus stop|playground|farm|post office',
  Weather:'rain|sun|cloud|wind|thunder|lightning|fog|storm|rainbow|breeze',
  Actions:'run|walk|jump|clap|sit|stand|read|write|draw|sing|listen|look|carry|wash|drink|eat|open|close',
  Emotions:'happy|sad|worried|scared|excited|surprised|proud|calm|lonely|angry',
  Routines:'wake up|brush teeth|take a bath|get dressed|have breakfast|go to school|pack a bag|tidy up|have dinner|go to bed',
  'Community helpers':'teacher|doctor|nurse|farmer|driver|baker|tailor|carpenter|fisher|librarian|shopkeeper|firefighter',
  Opposites:'big|small|tall|short|hot|cold|fast|slow|heavy|light|wet|dry|full|empty',
  Positions:'above|below|inside|outside|beside|behind|between|under|near|far|over|in front of',
};

const featured = {
  apple:{ meaningMl:'ആപ്പിൾ', sentence:'I put an apple in my lunch box.', imageId:'apple', phonics:['short a'] },
  mango:{ meaningMl:'മാങ്ങ', sentence:'Anu cut a ripe mango.', imageId:'mango' },
  banana:{ meaningMl:'വാഴപ്പഴം', sentence:'Ravi peeled a banana.', imageId:'banana' },
  cat:{ meaningMl:'പൂച്ച', sentence:'A cat sat on the mat.', imageId:'cat', phonics:['short a','CVC'] },
  dog:{ meaningMl:'നായ', sentence:'The dog ran to the gate.', imageId:'dog', phonics:['short o','CVC'] },
  bus:{ meaningMl:'ബസ്', sentence:'The bus stopped near our school.', imageId:'bus', phonics:['short u','CVC'] },
  chair:{ meaningMl:'കസേര', sentence:'Put the book on the chair.', imageId:'chair' },
  umbrella:{ meaningMl:'കുട', sentence:'I opened my umbrella in the rain.', imageId:'umbrella' },
  coconut:{ meaningMl:'തേങ്ങ', sentence:'A coconut fell onto the grass.', imageId:'coconut' },
};

const nounCategories = Object.keys(lists).filter(category => !['Actions','Emotions','Routines','Opposites','Positions','Colours','Numbers'].includes(category));
export const vocabulary = Object.entries(lists).flatMap(([category, words]) => words.split('|').map(word => ({
  id: word.replaceAll(' ', '-'),
  word,
  category,
  status:'draft',
  locale:'en-GB',
  partOfSpeech: nounCategories.includes(category) ? 'noun' : undefined,
  difficulty: featured[word] ? 'foundation' : undefined,
  related: [],
  phonics: [],
  ...featured[word],
})));
export const vocabularyCategories = Object.keys(lists);

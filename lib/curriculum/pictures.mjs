import { alphabetPicture } from '../alphabet-pictures.mjs';

const naturePictures = 'guava|pomegranate|lime|potato|beans|cabbage|beetroot|cucumber|spinach|peas|okra|brinjal|radish|sheep|camel|crow|sparrow|pigeon|kingfisher|goose|bee|grasshopper|beetle|mosquito|moth'.split('|');

const atlas = [
  ['Bird|Bag|Bottle|Bicycle|Carrot|Desk|Glass|Guitar|Helicopter|Honey|Ice cream|Jackfruit|Jug|Jet|Keyboard|Lake|Mirror|Motorbike|Notebook|Pencil|Parrot|Plate|Road|Spoon|Shoes',5,5],
  ['Alligator|Apricot|Avocado|Camera|Candle|Doll|Deer|Donkey|Dragonfly|Earth|Eraser|Flag|Feather|Gorilla|Giraffe|Hammer|Hippo|Iguana|Jelly|Kangaroo|Koala|Lotus|Mouse|Mushroom|Peacock',5,5],
  ['Eye|Ear|Fire|Fruit|Grass||Iron|Invitation|Inlet|Joker|Kiwi|Kitchen|Lunch|Lock|Lizard|Necklace|Newspaper|Napkin|Needle|Ocean|Ostrich|Olive|Oven|Orchid|Pineapple',5,5],
  ['Pumpkin||Quack|Rocket|Rainbow|Rice|Robot|Snake|Spider|School|Turtle|Telephone|Toothbrush|Tap|Towel|Utensil|Ukulele|Upstairs|Vegetables|Volcano|Vulture|Vacuum|Volleyball|Watermelon|Wolf',5,5],
  ['Wood|Worm|Wall|Exit|Taxi|Yogurt||Yard|Zipper|Zucchini|Zookeeper|Quiet|Quick|Quiz|Unzip|Young|Zoom|Zone',6,3],
];
const atlasMap = new Map(atlas.flatMap(([terms, columns, rows], index) =>
  String(terms).toLowerCase().split('|').flatMap((word, tile) => word ? [[word, {
    source: `/curriculum/objects-${index + 1}.webp`, columns: Number(columns), rows: Number(rows),
    x: (tile % Number(columns)) * 100 / (Number(columns) - 1),
    y: Math.floor(tile / Number(columns)) * 100 / (Number(rows) - 1),
  }]] : []),
));

const namedPictures = ['aeroplane','astronaut','coconut','xylophone','x-ray','yellow','unicorn','bat','mat','pin','chat','thin','clap','stop','eagle','boat'];
export function curriculumPicture(word) {
  const key = word.trim().toLowerCase();
  if (['heart','quarter','yam','blue-bag','red-cup','red-ball','jigsaw'].includes(key)) return { source:`/curriculum/${key}.webp` };
  if (key === 'chair') return { source:'/art/chair.webp' };
  const natureTile = naturePictures.indexOf(key);
  if (natureTile >= 0) return { source:'/curriculum/vocabulary-nature.webp', columns:5, rows:5,
    x:(natureTile % 5) * 25, y:Math.floor(natureTile / 5) * 25 };
  const sheet = atlasMap.get(key);
  if (sheet) return sheet;
  if (namedPictures.includes(key)) return { source:`/foundation/${key}.webp` };
  const existing = alphabetPicture(key);
  if (existing) return { ...existing, columns:5 };
}

import { meanings } from './meanings.mjs';
import { alphabetVocabulary } from '../foundation/words.mjs';

const banks = [
'Apple|Ant|Aeroplane|Ambulance|Arrow|Animal|Astronaut|Alligator|Apricot|Avocado',
'Ball|Banana|Book|Bus|Butterfly|Bird|Bag|Bat|Bottle|Bicycle',
'Cat|Car|Cow|Cup|Coconut|Cake|Chair|Candle|Camera|Carrot',
'Dog|Duck|Door|Drum|Dolphin|Doll|Deer|Donkey|Dragonfly|Desk',
'Egg|Elephant|Eagle|Engine|Envelope|Eye|Ear|Earth|Elbow|Eraser',
'Fish|Fan|Flower|Frog|Fork|Fox|Flag|Feather|Fire|Fruit',
'Goat|Grapes|Garden|Gate|Gift|Glass|Grass|Guitar|Gorilla|Giraffe',
'Hat|Hen|Horse|House|Hand|Heart|Helicopter|Honey|Hammer|Hippo',
'Ice|Ink|Insect|Igloo|Island|Ice cream|Iguana|Iron|Invitation|Inlet',
'Jam|Jar|Jeep|Juice|Jacket|Jelly|Jackfruit|Jug|Jet|Jigsaw',
'Kite|Key|King|Kitten|Kettle|Kiwi|Kangaroo|Kitchen|Koala|Keyboard',
'Lion|Leaf|Lamp|Lemon|Ladder|Lunch|Lock|Lake|Lizard|Lotus',
'Mango|Monkey|Moon|Milk|Mountain|Mat|Mouse|Mirror|Motorbike|Mushroom',
'Nest|Net|Nose|Nut|Nail|Necklace|Notebook|Newspaper|Napkin|Needle',
'Orange|Owl|Ox|Onion|Octopus|Ocean|Ostrich|Olive|Oven|Orchid',
'Pen|Pencil|Pig|Pot|Papaya|Peacock|Parrot|Pineapple|Plate|Pumpkin',
'Queen|Quilt|Quail|Question|Queue|Quarter|Quick|Quiet|Quack|Quiz',
'Rabbit|Rain|Rose|Ring|Rope|Rocket|Rainbow|Rice|Road|Robot',
'Sun|Star|Soap|Ship|Sock|Spoon|Snake|Spider|School|Shoes',
'Tiger|Tree|Table|Train|Tomato|Turtle|Telephone|Toothbrush|Tap|Towel',
'Umbrella|Uncle|Up|Under|Uniform|Unicorn|Utensil|Ukulele|Upstairs|Unzip',
'Van|Vase|Violin|Vegetables|Village|Vest|Volcano|Vulture|Vacuum|Volleyball',
'Water|Window|Whale|Watch|Wheel|Watermelon|Wolf|Wood|Worm|Wall',
'X-ray|Xylophone|Box|Fox|Six|Mix|Wax|Ox|Exit|Taxi',
'Yellow|Yak|Yarn|Yo-yo|Yolk|Yogurt|Yacht|Yam|Young|Yard',
'Zebra|Zoo|Zip|Zero|Zigzag|Zipper|Zoom|Zucchini|Zone|Zookeeper',
];

const usage = {
 Animal:'A deer is an animal.', Alligator:'An alligator rests by the water.', Apricot:'The apricot tastes sweet.', Avocado:'She cuts the avocado in half.',
 Bird:'A bird lands on the branch.', Bag:'Put your book in the bag.', Bat:'He hits the ball with a bat.', Bottle:'I fill my bottle with water.', Bicycle:'I ride a bicycle in the park.',
 Cake:'There is a candle on the cake.', Chair:'Sit on the chair.', Candle:'An adult lights the candle.', Camera:'She takes a photo with the camera.', Carrot:'The carrot is orange.',
 Doll:'The doll wears a blue dress.', Deer:'A deer stands by the tree.', Donkey:'The donkey carries two bags.', Dragonfly:'A dragonfly flies over the pond.', Desk:'I put my pencil on the desk.',
 Eye:'Cover one eye with your hand.', Ear:'Point to your left ear.', Earth:'Earth is our home planet.', Elbow:'Bend your arm at the elbow.', Eraser:'Use an eraser to rub out the mark.',
 Fox:'A fox runs past the hedge.', Flag:'The flag moves in the wind.', Feather:'A feather falls from the nest.', Fire:'We stay away from the fire.', Fruit:'I eat fruit at snack time.',
 Glass:'Pour water into the glass.', Grass:'The dog rolls in the grass.', Guitar:'She plays the guitar.', Gorilla:'A gorilla sits among the leaves.', Giraffe:'A giraffe reaches high leaves.',
 Heart:'My heart beats faster when I run.', Helicopter:'The helicopter flies above the trees.', Honey:'I put honey on my toast.', Hammer:'An adult uses a hammer to tap a nail.', Hippo:'A hippo stands in the river.',
 'Ice cream':'The ice cream melts in the sun.', Iguana:'An iguana rests on a branch.', Iron:'An adult uses an iron on the shirt.', Invitation:'I give my friend an invitation.', Inlet:'The boat moves into a small inlet.',
 Jelly:'The jelly wobbles on the plate.', Jigsaw:'We finish the jigsaw together.', Jackfruit:'A jackfruit grows on the tree.', Jug:'Pour water from the jug.', Jet:'A jet flies above the clouds.',
 Kiwi:'I cut the kiwi in half.', Kangaroo:'The kangaroo hops across the grass.', Kitchen:'We make lunch in the kitchen.', Koala:'A koala holds onto a tree.', Keyboard:'I type my name on the keyboard.',
 Lunch:'I eat lunch at the table.', Lock:'The key fits the lock.', Lake:'A boat floats on the lake.', Lizard:'A lizard climbs the wall.', Lotus:'A lotus grows in the pond.',
 Mat:'Put the mat by the door.', Mouse:'A mouse runs behind the box.', Mirror:'I see my face in the mirror.', Motorbike:'A motorbike stops at the crossing.', Mushroom:'A mushroom grows near the tree.',
 Necklace:'She wears a green necklace.', Notebook:'I write my name in the notebook.', Newspaper:'Dad reads the newspaper.', Napkin:'I wipe my hands with a napkin.', Needle:'An adult threads the needle.',
 Ocean:'The ocean looks blue today.', Ostrich:'An ostrich runs on long legs.', Olive:'I put an olive on my plate.', Oven:'An adult takes the cake out of the oven.', Orchid:'An orchid grows in the pot.',
 Pencil:'I draw a line with my pencil.', Peacock:'The peacock spreads its tail.', Parrot:'The parrot sits on a branch.', Pineapple:'The pineapple has a prickly skin.', Plate:'Put the apple on the plate.', Pumpkin:'A pumpkin grows on a vine.',
 Quarter:'I take a quarter of the apple.', Quick:'That was a quick run.', Quiet:'Please be quiet in the library.', Quack:'I hear the duck quack.', Quiz:'We answer a short quiz.',
 Rocket:'The rocket rises into the sky.', Rainbow:'A rainbow appears after rain.', Rice:'I put rice in my bowl.', Road:'We cross the road with an adult.', Robot:'The toy robot moves its arms.',
 Spoon:'I stir the soup with a spoon.', Snake:'A snake moves through the grass.', Spider:'A spider makes a web.', School:'We walk to school.', Shoes:'Put your shoes by the door.',
 Turtle:'The turtle has a hard shell.', Telephone:'The telephone rings.', Toothbrush:'I use my toothbrush before bed.', Tap:'Turn off the tap.', Towel:'I dry my hands with a towel.',
 Unicorn:'The story has a white unicorn.', Utensil:'A spoon is a utensil.', Ukulele:'She plays a small ukulele.', Upstairs:'I walk upstairs to my room.', Unzip:'Please unzip your school bag.',
 Vegetables:'We wash the vegetables.', Volcano:'A volcano can let out hot lava.', Vulture:'The vulture flies high above the ground.', Vacuum:'An adult uses a vacuum to clean the rug.', Volleyball:'We play volleyball at the park.',
 Watermelon:'We share a slice of watermelon.', Wolf:'The wolf walks through the forest.', Wood:'The chair is made of wood.', Worm:'A worm moves through the soil.', Wall:'Hang the picture on the wall.',
 Mix:'Mix the flour and water.', Wax:'This candle is made from wax.', Exit:'The sign shows the exit.', Taxi:'A taxi takes us to the station.',
 Yogurt:'I eat yogurt with fruit.', Yacht:'A yacht sails on the sea.', Yam:'We cook the yam for lunch.', Young:'The young goat follows its mother.', Yard:'We play in the yard.',
 Zipper:'Pull up the zipper on your coat.', Zoom:'The toy cars zoom down the ramp.', Zucchini:'She cuts a zucchini for dinner.', Zone:'We wait in the safe zone.', Zookeeper:'The zookeeper brings food to the animals.',
};

const byWord = new Map(alphabetVocabulary.flatMap(entry => entry.words.map(word => [word.word, word])));
export const vacationAlphabet = banks.map((bank, index) => {
  const letter = String.fromCharCode(65 + index);
  return { letter, words: bank.split('|').map(word => {
    const start = word[0] === letter;
    const position = start ? 'Beginning' : word.at(-1).toUpperCase() === letter ? 'End' : 'Inside';
    const existing = byWord.get(word);
    const phonics = letter !== 'X' ? existing?.phonics ?? `Find ${letter} in this spelling. Listen to the word and compare its first sound with another example.`
      : ({ 'X-ray':'This starts with the spoken letter name X.', Xylophone:'The initial X spells /z/.', Exit:'In American English, X often represents /ɡz/ or /ks/ here.' }[word] ?? 'The X spells /ks/ in this word.');
    return { word, sentence: existing?.sentence ?? usage[word], malayalam: existing?.malayalam ?? meanings[word], id:letter+'-'+word.toLowerCase(), accent:'en-US', review:'draft', phonics, position };
  }) };
});

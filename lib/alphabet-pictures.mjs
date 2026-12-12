// Explicit atlas order keeps the illustration with its word if a lesson is reordered.
const atlas = [
  ['Apple Ant Arrow Animal Ambulance', 'Ball Banana Book Bus Butterfly', 'Cat Car Cup Cow Cake',
    'Dog Door Duck Drum Dolphin', 'Egg Elephant Elbow Engine Envelope'],
  ['Fish Fan Flower Frog Fork', 'Goat Grapes Gate Gift Garden', 'Hat Hen Horse House Hand',
    'Ink Insect Igloo Island Ice', 'Jam Jar Jeep Juice Jacket'],
  ['Kite Key King Kitten Kettle', 'Lion Leaf Lamp Lemon Ladder', 'Mango Moon Monkey Milk Mountain',
    'Nest Net Nose Nut Nail', 'Orange Owl Ox Onion Octopus'],
  ['Pen Pear Pig Pot Papaya', 'Queen Quilt Quail Queue Question', 'Rabbit Rain Rose Ring Rope',
    'Sun Soap Ship Sock Star', 'Tree Tiger Table Train Tomato'],
  ['Umbrella Uncle Uniform Up Under', 'Van Vase Violin Vest Village', 'Water Window Whale Watch Wheel',
    'Box Fox Six Mix Wax', 'Yak Yarn Yolk Yacht Yo-yo'],
  ['Zebra Zoo Zip Zero Zigzag'],
];

const pictures = new Map(atlas.flatMap((rows, sheet) =>
  rows.flatMap((words, row) => words.split(' ').map((word, column) => [word.toLowerCase(), {
    source: `/alphabet/sheet-${sheet + 1}.webp`,
    rows: rows.length,
    x: column * 25,
    y: rows.length === 1 ? 0 : row * 25,
  }]))));

export function alphabetPicture(word) {
  return pictures.get(word.trim().toLowerCase());
}

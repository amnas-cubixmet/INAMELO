// Original draft meanings and example sentences for these pictured senses.
const rows = [
  ['pear', 'പിയർ പഴം', 'I cut a pear into slices.'],
  ['boat', 'വള്ളം', 'The boat floats on the water.'],
  ['clap', 'കൈയടിക്കുക', 'We clap at the end of the song.', 'verb'],
  ['joker', 'വിദൂഷകൻ', 'The joker makes the king laugh.'],
  ['guava', 'പേരയ്ക്ക', 'I wash the guava before eating it.'],
  ['pomegranate', 'മാതളനാരങ്ങ', 'The pomegranate has red seeds.'],
  ['lime', 'ചെറുനാരങ്ങ', 'We squeeze lime into the water.'],
  ['potato', 'ഉരുളക്കിഴങ്ങ്', 'We boil the potato for lunch.'],
  ['beans', 'പയർ', 'We cook the green beans with lunch.'],
  ['cabbage', 'കാബേജ്', 'The cabbage has many layers of leaves.'],
  ['beetroot', 'ബീറ്റ്റൂട്ട്', 'The cut beetroot is dark red.'],
  ['cucumber', 'വെള്ളരിക്ക', 'I add cucumber slices to my salad.'],
  ['spinach', 'ചീര', 'We wash the spinach leaves.'],
  ['peas', 'പട്ടാണി', 'I take the peas out of the pod.'],
  ['okra', 'വെണ്ടയ്ക്ക', 'The okra grows on a tall plant.'],
  ['brinjal', 'വഴുതനങ്ങ', 'The brinjal has shiny purple skin.'],
  ['radish', 'മുള്ളങ്കി', 'We pull a white radish from the soil.'],
  ['sheep', 'ചെമ്മരിയാട്', 'The sheep eats grass in the field.'],
  ['camel', 'ഒട്ടകം', 'The camel has a hump on its back.'],
  ['crow', 'കാക്ക', 'A crow sits on the wall.'],
  ['sparrow', 'അങ്ങാടിക്കുരുവി', 'The sparrow is a small bird.'],
  ['pigeon', 'പ്രാവ്', 'A pigeon lands on the roof.'],
  ['kingfisher', 'മീൻകൊത്തി', 'The kingfisher looks for fish.'],
  ['goose', 'വാത്ത', 'A goose swims across the pond.'],
  ['bee', 'തേനീച്ച', 'The bee visits a flower.'],
  ['grasshopper', 'പുൽച്ചാടി', 'A grasshopper jumps off a leaf.'],
  ['beetle', 'വണ്ട്', 'A black beetle walks over a leaf.'],
  ['mosquito', 'കൊതുക്', 'A mosquito buzzes near the window.'],
  ['moth', 'നിശാശലഭം', 'A moth rests near the light.'],
];

export const picturedVocabularySupport = new Map(rows.map(([word, meaningMl, sentence, partOfSpeech = 'noun']) =>
  [word, { meaningMl, sentence, partOfSpeech }]
));

// Entries use the sense demonstrated by their example sentence.
export const alphabetPartsOfSpeech = new Map([
  ['yellow','adjective'], ['quick','adjective'], ['quiet','adjective'], ['young','adjective'],
  ['quack','verb'], ['unzip','verb'], ['mix','verb'], ['zoom','verb'],
  ['up','adverb'], ['upstairs','adverb'], ['under','preposition'],
  ['six','numeral'], ['zero','numeral'], ['zigzag','adjective'],
]);

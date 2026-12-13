// Three-letter, three-phoneme words. Pronunciation strings use the US reference model.
const families = [
 ['at','c b m f h p r s'], ['an','c f m p t v'], ['ap','c l m n t'], ['ag','b r s t w'], ['ad','b d h l m p s'],
 ['en','d h m p t'], ['et','g j n p s v w l'], ['ed','b f l r'], ['eg','b l p'],
 ['in','b d f p t w'], ['it','b f h k l p s'], ['ig','b d f p w'], ['ip','d h l r s t z'],
 ['op','h m p t'], ['ot','c d g h l n p'], ['og','b d f h l j'],
 ['un','b f r s'], ['ut','b c h n'], ['ug','b d h j m r t'], ['up','c p'], ['um','g h s'],
 ['am','j h r'], ['ob','j r s'], ['ud','m b'],
];
const consonantSounds = { c:'k', g:'ɡ', j:'dʒ', r:'ɹ' };
const vowelSounds = { a:'æ', e:'ɛ', i:'ɪ', o:'ɑ', u:'ʌ' };

export const shortWords = families.flatMap(([ending, initials]) => initials.split(' ').map(initial => {
  const word = initial + ending;
  const last = ending[1];
  return { id:'cvc-'+word, accent:'en-US', review:'draft', graphemes:[...word], phonemeCount:3, word, family: ending, vowel: ending[0], sounds: [consonantSounds[initial] ?? initial, vowelSounds[ending[0]], consonantSounds[last] ?? last] };
}));

export const shortVowels = {
  A:'cat bat mat hat jam fan bag pan',
  E:'pen hen ten bed red net jet wet',
  I:'pig pin sit hit lip dip fin win',
  O:'dog pot hot top box fox log cot',
  U:'sun cup bus hut bug mud run nut',
};

export const consonants = Array.from('BCDFGHJKLMNPQRSTVWXYZ');
const probes = {
  B:'bag', C:'cat', D:'dog', F:'fan', G:'gate', H:'hat', J:'jam', K:'key', L:'leaf', M:'mat',
  N:'net', P:'pen', Q:'quilt', R:'rat', S:'sun', T:'top', V:'van', W:'web', X:'box', Y:'yes', Z:'zip',
};

export const vowelDrills = [
  ...Object.entries(shortVowels).flatMap(([letter, list]) => list.split(' ').map(word => ({
    id: 'missing-' + word, prompt:`Listen and complete ${word[0]} _ ${word.slice(2)}.`,
    options: Array.from('aeiou'), answer: letter.toLowerCase(),
    audio: word, audioKind: 'word', hint:'Say the word slowly and listen to the middle vowel.',
  }))),
  ...consonants.map((letter, index) => {
    const word = probes[letter];
    const last = letter === 'X';
    const distractors = consonants.filter(l => l !== letter);
    const choices = [letter, distractors[index % distractors.length], distractors[(index + 5) % distractors.length]].sort();
    return { id:'letter-' + letter, prompt:`Which letter goes at the ${last ? 'end' : 'beginning'} of the word you hear?`,
      options: choices, answer:letter, audio:word, audioKind:'word', hint:`Listen again and think of how you would write ${last ? 'the last part' : 'the first part'}.` };
  }),
];

const awareness = [
 ['Which word rhymes with pan?','fan','pen','pet'],
 ['Which word rhymes with bed?','red','bag','cup'],
 ['Which word rhymes with pin?','win','pig','pat'],
 ['Which word rhymes with pot?','hot','pet','hop'],
 ['Which word rhymes with rug?','bug','rat','juggle'],
 ['Which word begins like fan?','fin','van','pan'],
 ['Which word begins like goat?','gate','jet','giant'],
 ['Which word begins like sun?','sit','zip','ship'],
 ['Which word begins like jam?','jet','cat','mat'],
 ['Which word ends like cup?','top','cat','sun'],
 ['Which word ends like dog?','bag','dot','red'],
 ['Which word ends like fin?','ten','sit','pig'],
 ['Which word has the same middle vowel as mat?','bag','bed','bit'],
 ['Which word has the same middle vowel as pet?','net','nut','pit'],
 ['Which word has the same middle vowel as pig?','fin','fan','fun'],
 ['Which word has the same middle vowel as top?','pot','pet','tap'],
 ['Which word has the same middle vowel as cup?','hut','hat','hit'],
 ['How many syllables do you hear in apple?','2','1','3'],
 ['How many syllables do you hear in banana?','3','1','2'],
 ['How many syllables do you hear in drum?','1','2','3'],
 ['How many syllables do you hear in elephant?','3','2','4'],
 ['How many syllables do you hear in turtle?','2','1','3'],
];
export const awarenessDrills = awareness.map(([prompt, answer, wrongA, wrongB], index) => ({
  id:'sound-' + index, prompt, answer, options:[answer, wrongA, wrongB].sort(),
  hint: index > 16 ? 'Say the word once and clap for each spoken beat.' : 'Say the words aloud and compare the sound the question asks for.',
}));

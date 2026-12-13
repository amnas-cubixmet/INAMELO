// Provisional American English reference spellings for tutor review.
const inventory = [
 ['p','p','pen|pig|cup'], ['b','b','bat|big|cab'], ['t','t','top|tap|hat'], ['d','d','dog|dip|bed'],
 ['k','c, k, ck','cat|key|back'], ['ɡ','g','goat|gate|bag'], ['m','m','mat|mop|jam'], ['n','n','net|nut|pan'],
 ['ŋ','ng','ring|wing|sing'], ['f','f, ph','fan|fish|phone'], ['v','v','van|vest|vase'],
 ['θ','th','thin|thumb|bath'], ['ð','th','this|that|those'], ['s','s, c','sun|sock|city'], ['z','z, s','zip|zero|nose'],
 ['ʃ','sh','ship|shoe|shop'], ['ʒ','s','measure|treasure|vision'], ['tʃ','ch','chair|chat|lunch'],
 ['dʒ','j, g','jam|jet|giant'], ['h','h','hat|hen|house'], ['l','l','leaf|lamp|bell'], ['ɹ','r','rabbit|red|rug'],
 ['j','y','yes|yak|yellow'], ['w','w','wet|window|wolf'],
 ['æ','a','cat|bat|mat'], ['ɛ','e','bed|pen|red'], ['ɪ','i','sit|pig|pin'], ['ɑ','o','pot|hot|cot'], ['ʌ','u','cup|sun|hut'],
 ['i','ee, ea','tree|leaf|green'], ['u','oo, ue','moon|blue|food'], ['ʊ','oo','book|look|foot'], ['oʊ','oa, o_e','boat|rope|goat'],
 ['eɪ','ai, a_e','rain|cake|train'], ['aɪ','i_e, igh','kite|light|five'], ['aʊ','ou, ow','house|cow|cloud'],
 ['ɔɪ','oi, oy','coin|toy|boil'], ['ɔ','au, aw','sauce|paw|yawn'], ['ə','unstressed a, o','about|sofa|lemon'],
 ['ɝ','er, ir, ur','fern|bird|turn'],
];
const positions = {
  'ŋ':'Listen for the final sound. The two letters ng often represent one sound.',
  'θ':'Keep the tongue near the teeth and the voice off.',
  'ð':'Keep the tongue near the teeth with the voice on. Compare the first sound of thin and this.',
  'ʒ':'Listen to the sound in the middle of measure. Compare the voice on here with the voice off in ship.',
  'ə':'Listen for the relaxed, unstressed vowel. It can have several spellings.',
  'ɔ':'Some American English speakers use the same vowel here as in cot. Accept a consistent regional pronunciation.',
  'ɝ':'Listen for the stressed r-coloured vowel. It can be spelled er, ir or ur.',
};
export const soundInventory = inventory.map(([sound, spelling, words], index) => ({
  sound, spelling, words:words.split('|'), type: index < 24 ? 'Consonants' : index < 29 ? 'Short vowels' : 'Additional vowels',
  hint: positions[sound] ?? (index < 24 ? 'Say the full word, isolate the target sound and avoid adding an extra vowel.' :
    'Say the whole word before isolating its vowel. Compare the vowel in two of these words.'),
}));

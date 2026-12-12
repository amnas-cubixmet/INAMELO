import { alphabet, cvc } from '../content.mjs';
import { activities, decodableText, draftSoundExamples, oralStory, orderActivities } from '../activities.mjs';
import { vocabulary } from '../vocabulary.mjs';
import { appleLesson, storyVocabulary } from '../story/lesson.mjs';

export const prompts = {
  writing: 'Trace the shape with your finger, or write the letter or word on paper.',
  spelling: 'Put the letters in order to spell the word.',
  memory: 'Turn over two cards and find the matching words.',
  picture: 'Choose the English word for the picture.',
  matching: 'Match each capital letter with its lowercase letter.',
  speaking: 'Listen and repeat. Then tell your tutor what colour it is and what it feels like.',
};

export function audioKey(kind, text) {
  return kind + ':' + text.normalize('NFC').trim().replace(/\s+/g, ' ').toLowerCase();
}

const required = new Map();
function add(kind, items, locale = 'en-US') {
  for (const text of items) {
    if (!text) continue;
    const key = audioKey(kind, text);
    if (!required.has(key)) required.set(key, { key, kind, text, locale });
  }
}
add('letter-name', alphabet.map(item => item.letter));
add('phoneme', [...Object.values(draftSoundExamples).flatMap(group => group.map(item => item[0])), ...cvc.flatMap(item => item.sounds)], 'en-GB');
add('word', [...vocabulary.map(item => item.word), ...alphabet.flatMap(item => item.words), ...cvc.map(item => item.word)]);
add('sentence', [...vocabulary.map(item => item.sentence), decodableText, 'This is a mango.', 'I have a mango.']);
add('story', [oralStory]);
add('instruction', [...Object.values(prompts), ...Object.values(activities).flatMap(questions => questions.map(question => question.audio ?? question.prompt)),
  ...Object.values(orderActivities).map(activity => activity.prompt)]);
add('dialogue', activities.conversation.flatMap(item => [item.prompt.replace('Shopkeeper: ', ''), ...item.options]));
add('malayalam', vocabulary.map(item => item.meaningMl), 'ml-IN');

add('story', appleLesson.scenes.map(scene => scene.narration));
add('malayalam', [...appleLesson.scenes.map(scene => scene.malayalam), ...storyVocabulary.map(word => word.meaning)], 'ml-IN');
add('word', storyVocabulary.map(word => word.label));
add('sentence', storyVocabulary.map(word => word.example));
add('instruction', [...appleLesson.questions.map(question => question.audio ?? question.prompt), appleLesson.retell, 'Put the scenes in the order they happen.']);

export const audioRequirements = [...required.values()];

import { sessionTasks } from '../curriculum/tasks.mjs';
import { coreStories, listeningSeeds } from '../curriculum/blueprint.mjs';
import { soundInventory } from '../curriculum/sound-inventory.mjs';
import { vacationStories } from '../curriculum/stories.mjs';
import { vacationAlphabet } from '../curriculum/alphabet.mjs';
import { awarenessDrills, shortWords, vowelDrills } from '../curriculum/sounds.mjs';
import { conversationLibrary } from '../curriculum/communication.mjs';
import { expandedVocabulary, listeningLibrary, phraseLibrary, readingLibrary, sentenceLibrary, speakingLibrary } from '../curriculum/resources.mjs';
import { alphabet, cvc } from '../content.mjs';
import { activities, decodableText, draftSoundExamples, oralStory, orderActivities } from '../activities.mjs';
import { vocabulary } from '../vocabulary.mjs';
import { alphabetVocabulary } from '../foundation/words.mjs';
import { foundationPrompts, phonicsGroups, soundQuestions, vowelLessons, vowelQuestions, greetings, greetingScenes, greetingQuestions, objects, pointingSentence, morningStory } from '../foundation/lessons.mjs';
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

const foundationalWords = alphabetVocabulary.flatMap(group => group.words);
add('word', [...foundationalWords.map(item => item.word), ...phonicsGroups.flatMap(group => group.words.map(item => item[0])),
  ...vowelLessons.flatMap(lesson => [...lesson.short, ...lesson.long].map(pattern => pattern[0]))]);
add('sentence', [...foundationalWords.map(item => item.sentence),
  ...objects.flatMap(object => [false, true].flatMap(many => [false,true].map(far => pointingSentence(object,many,far))))]);
add('malayalam', [...foundationalWords.map(item => item.malayalam), ...greetings.map(item => item.malayalam), ...morningStory.scenes.map(item => item[3])], 'ml-IN');
add('dialogue', [...greetings.map(item => item.text), ...greetingScenes.flatMap(item => item.lines)]);
add('story', morningStory.scenes.map(item => item[2]));
add('instruction', [...Object.values(foundationPrompts), ...[...soundQuestions, ...vowelQuestions, ...greetingQuestions, ...morningStory.questions]
  .filter(question => !question.audioKind).map(question => question.audio ?? question.prompt)]);
add('phoneme', ['ɑ','ɛ','ɹ','oʊ'], 'en-US');
add('phoneme', [...phonicsGroups.flatMap(group => group.words.flatMap(item => item[1])), ...vowelLessons.flatMap(lesson =>
  [...lesson.short,...lesson.long].map(pattern => pattern[1]))], 'en-GB');

const expandedAlphabet = vacationAlphabet.flatMap(entry => entry.words);
add('word', [...expandedAlphabet.map(item => item.word), ...shortWords.map(item => item.word),
  ...vowelDrills.map(item => item.audio), ...expandedVocabulary.map(item => item.word)]);
add('sentence', [...expandedAlphabet.map(item => item.sentence), ...phraseLibrary, ...sentenceLibrary,
  ...speakingLibrary.map(item => item.model), ...expandedVocabulary.map(item => item.sentence)]);
add('dialogue', conversationLibrary.flatMap(item => item.lines));
add('story', readingLibrary.map(item => item.text));
add('instruction', [...listeningLibrary.map(item => item.instruction), ...awarenessDrills.map(item => item.prompt),
  ...readingLibrary.flatMap(item => item.questions.map(question => question.prompt)), ...speakingLibrary.map(item => item.prompt)]);
add('malayalam', conversationLibrary.map(item => item.malayalam), 'ml-IN');

add('story', vacationStories.flatMap(story => story.scenes.map(scene => scene[2])));
add('malayalam', vacationStories.flatMap(story => story.scenes.map(scene => scene[3])), 'ml-IN');
add('instruction', vacationStories.flatMap(story => [...story.questions.map(question => question.prompt), story.retell]));
add('word', soundInventory.flatMap(entry => entry.words));
add('phoneme', soundInventory.map(entry => entry.sound), 'en-US');
add('sentence',['The joker makes the king laugh.']);
add('story',coreStories.flatMap(s=>s.lines));
add('instruction',[...listeningSeeds,...sessionTasks.map(t=>t.audio || t.prompt),...coreStories.flatMap(s=>s.questions.map(q=>q[0]))]);
add('malayalam',expandedAlphabet.map(w=>w.malayalam),'ml-IN');
add('instruction',['Put the words in order to make the sentence.']);
add('malayalam',expandedVocabulary.map(word=>word.meaningMl),'ml-IN');
export const audioRequirements = [...required.values()];

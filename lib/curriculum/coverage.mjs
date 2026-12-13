import { sentenceCompletion, sentenceTransfer, transferWords } from './independent.mjs';
import { audioKey } from '../audio-assets/requirements.mjs';
import { soundInventory } from './sound-inventory.mjs';
import { activities } from '../activities.mjs';
import { greetings, greetingScenes, morningStory, objects, pointingQuestions, pointingSentence, vowelQuestions } from '../foundation/lessons.mjs';
import { appleLesson } from '../story/lesson.mjs';
import { vacationAlphabet } from './alphabet.mjs';
import { conversationLibrary, conversationVisual } from './communication.mjs';
import { curriculumPicture } from './pictures.mjs';
import { programmeDays } from './programme.mjs';
import { expandedVocabulary, listeningLibrary, phraseLibrary, readingLibrary, sentenceLibrary, speakingLibrary } from './resources.mjs';
import { awarenessDrills, shortWords, vowelDrills } from './sounds.mjs';
import { coreStories } from './blueprint.mjs';
import { sessionTasks } from './tasks.mjs';
import { vacationStories } from './stories.mjs';

const alphabetWords = vacationAlphabet.flatMap(entry => entry.words);
const foundationalSounds = soundInventory.map(entry => entry.sound);
const questions = readingLibrary.flatMap(passage => passage.questions);
const distinct = (kind, words) => [...new Set(words.filter(Boolean).map(text => audioKey(kind, text)))];
const pictured = item => Boolean(item.imageId || curriculumPicture(item.word ?? item));
const wordAudio = entries => distinct('word', entries.map(item => item.word ?? item));
const dialogueAudio = scenes => distinct('dialogue', scenes.flatMap(scene => scene.lines));

export function curriculumCoverage(manifest, approved) {
  const approvedIds = new Set(approved ?? []);
  const pointingWords = (mixed) => distinct('sentence', pointingQuestions.filter(item => mixed || !item.many)
    .map(item => pointingSentence(objects[item.object], item.many, item.far)));
  const singular = pointingQuestions.filter(item => !item.many).length;
  const vowelTotal = vowelQuestions.length + vowelDrills.length;
  const wordCount = shortWords.length;
  const completedVocabulary = expandedVocabulary.filter(item =>
    pictured(item) && item.meaningMl && item.partOfSpeech && item.sentence &&
    manifest[audioKey('word', item.word)]?.pack &&
    manifest[audioKey('sentence', item.sentence)]?.pack);
  const sessionAudio = distinct('instruction', sessionTasks.map(task => task.audio || task.prompt));
  /** @type {Array<[string, number, number, number|null, string[], string]>} */
  const rows = [
    ['Alphabet letterforms',52,vacationAlphabet.length * 2,null,distinct('letter-name', vacationAlphabet.map(item => item.letter)),'Capital–lowercase matching and tracing'],
    ['Alphabet vocabulary',260,alphabetWords.length,alphabetWords.filter(pictured).length,[...wordAudio(alphabetWords),...distinct('sentence',alphabetWords.map(item => item.sentence)),...distinct('malayalam',alphabetWords.map(item => item.malayalam))],'Ten pictured words with Malayalam support per letter'],
    ['Phonics sound inventory',foundationalSounds.length,foundationalSounds.length,null,distinct('phoneme',foundationalSounds),`${awarenessDrills.length + activities.phonics.length + 3} sound questions plus blending and segmentation`],
    ['Consonants and vowels practice',50,vowelTotal,null,wordAudio(vowelDrills.map(item => item.audio)),'Sorting, missing vowels and letter recognition'],
    ['Word Workshop',100,wordCount,shortWords.filter(pictured).length,wordAudio(shortWords),'Blend or build words from selectable word families'],
    ['Greeting expressions',30,greetings.length,null,distinct('dialogue',greetings.map(item => item.text)),'Phrase cards and contextual challenge'],
    ['Greeting situations',15,greetingScenes.length,greetingScenes.length,dialogueAudio(greetingScenes),'Role switch and line-by-line playback'],
    ['This and That practice variations',60,singular * 2,singular,pointingWords(false),`${singular} scenes × distance or sentence choice`],
    ['These and Those mixed scenes',80,pointingQuestions.length,pointingQuestions.length,pointingWords(true),'Count, distance, sentence choice and sentence building'],
    ['Listening instructions',60,listeningLibrary.length,listeningLibrary.filter(item => item.choices.every(pictured)).length,
      distinct('instruction',listeningLibrary.map(item => item.instruction)),'One- and two-step picture selection'],
    ['Vocabulary Village complete records',500,completedVocabulary.length,completedVocabulary.length,
      [...wordAudio(completedVocabulary), ...distinct('sentence',completedVocabulary.map(word=>word.sentence)),
        ...distinct('malayalam',completedVocabulary.map(word=>word.meaningMl))],
      `${expandedVocabulary.length} catalogue entries, ${expandedVocabulary.filter(pictured).length} with mapped pictures`],
    ['Reading Forest words',100,wordCount,shortWords.filter(pictured).length,wordAudio(shortWords),'Grouped short-word practice'],
    ['Reading Forest phrases',60,phraseLibrary.length,null,distinct('sentence',phraseLibrary),'Listen to a model after reading'],
    ['Reading Forest and Sentence City examples',100,sentenceLibrary.length,null,distinct('sentence',sentenceLibrary),'Word-order practice'],
    ['Reading passages',20,readingLibrary.length,null,distinct('story',readingLibrary.map(item => item.text)),'Tutor-read and supported reading modes'],
    ['Independent word transfer',20,transferWords.length,null,wordAudio(transferWords),'Taught mappings filter and model hidden through first attempt'],
    ['Sentence completion',20,sentenceCompletion.length,sentenceCompletion.length,distinct('sentence',sentenceCompletion.map(item=>item.text)),'Article and agreement practice'],
    ['Sentence transfer scenes',20,sentenceTransfer.length,sentenceTransfer.length,distinct('sentence',sentenceTransfer.map(item=>item.text)),'Free response with model after attempt'],
    ['Writing Studio letterforms',52,vacationAlphabet.length * 2,null,[],'Guided and blank tracing, undo, eraser and print'],
    ['Illustrated stories',20,vacationStories.length + 2 + coreStories.length,vacationStories.length + 2 + coreStories.length,distinct('story', [...appleLesson.scenes.map(scene => scene.narration), ...morningStory.scenes.map(scene => scene[2]),
      ...vacationStories.flatMap(story => story.scenes.map(scene => scene[2])), ...coreStories.flatMap(story => story.lines)]),'Four blueprint stories with sequencing and retelling, plus four earlier editions'],
    ['Speaking prompts',60,speakingLibrary.length,speakingLibrary.filter(item => pictured(item.picture)).length,
      [...distinct('instruction',speakingLibrary.map(item => item.prompt)),...distinct('sentence',speakingLibrary.map(item => item.model))],'Picture prompts and optional models'],
    ['Conversation situations',25,conversationLibrary.length,conversationLibrary.filter(item => conversationVisual(item.id)).length,dialogueAudio(conversationLibrary),'Role-play with optional model response'],
    ['Passage comprehension',100,questions.length,null,distinct('instruction',questions.map(item => item.prompt)),'Questions linked to a specific passage'],
    ['Programme days',10,programmeDays.length,null,[],'80 timed blocks with two off-screen breaks per day'],
    ['Programme activity seeds',60,sessionTasks.length,null,sessionAudio,'In-session activities, hints, tutor evidence and saved day/block in fictional preview'],
  ];
  return rows.map(([label,target,actual,images,clipped,activities]) => ({
    label,target,actual,images,activities, missing:Math.max(0,target-actual),
    audio:clipped.length ? {
      available:clipped.filter(key => manifest[key]?.pack || approvedIds.has(manifest[key]?.id)).length,
      approved:approved ? clipped.filter(key => approvedIds.has(manifest[key]?.id)).length : null, total:clipped.length,
    } : null,
  }));
}

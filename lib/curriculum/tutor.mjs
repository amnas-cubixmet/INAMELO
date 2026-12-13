const guides = {
  words:[
    'Blend and then spell three words from a taught short-vowel family.',
    'Choose one word family. Model a sound at a time, sweep across the letters, then ask the learner to rearrange the tiles independently.',
    'If the learner guesses from the first letter, ask them to point to and say the middle and last sounds too.',
    'Provide a fresh word from the same family to read and a second word to build from dictation.',
  ],
  listening:[
    'Follow a short spoken instruction and then two actions in the right order.',
    'Start with one object. Pause between clauses on the first two-step task, then read a new instruction at a natural pace.',
    'If the learner reverses the two steps, use “first” and “then” with two physical objects. Record text assistance separately.',
    'Play an unfamiliar two-step instruction without opening the transcript and observe both selections.',
  ],
  vocabulary:[
    'Name, describe and use a small set of familiar words in appropriate sentences.',
    'Choose one relevant category, compare two related objects and ask the learner to use one of the words in a sentence.',
    'If the learner gives a related word, acknowledge the connection and point to a detail that distinguishes the two objects.',
    'Show an example from the same category and ask the learner to name it and tell you one thing about it.',
  ],
  reading:[
    'Read known spelling patterns in new words and show understanding of one short passage.',
    'Choose a pattern the learner has already practised. Preteach unfamiliar spellings, then offer a fresh passage or phrase.',
    'If the learner relies on a picture or guesses, return to the sounds and ask them to blend across the whole word.',
    'Record word reading and comprehension separately, and note any passage heard or read with help.',
  ],
  writing:[
    'Form an assigned letter or write a familiar short word legibly.',
    'Model the stroke on paper, offer the trace guide, then practise on a blank pad or paper.',
    'For a reversal, model the starting point and direction and let the learner try one new stroke at a time.',
    'Ask for the same letter in a familiar word on paper. Record the observed form rather than a device score.',
  ],
  sentences:[
    'Put words in a meaningfully ordered sentence and say it aloud.',
    'Say the sentence with real objects first. Give the learner a short set of words and ask them to say the full sentence before choosing.',
    'Ask which word begins the idea and which carries the full stop. Compare “is” for one object and “are” for several.',
    'Offer a familiar picture with a different object. Ask the learner to build and say a new sentence.',
  ],
  stories:[
    'Retell an event sequence using two or three relevant words.',
    'Listen to one scene at a time. Ask the learner to point to objects and say what happened before moving on.',
    'When the learner repeats an isolated word, ask for a full idea with a prompt such as “What did Anu do?”',
    'Ask for the first, next and last events without replaying the narration.',
  ],
  speaking:[
    'Give an understandable spoken response to a familiar picture or situation.',
    'Offer one prompt and time to think. Use the model after an attempt, or before practice if the learner needs support.',
    'Respond to the intended meaning and model a short phrase the learner can repeat. Accept understandable accent variation.',
    'Present another picture and record whether the learner named the object and gave a detail independently.',
  ],
  conversation:[
    'Take at least two turns in a short everyday exchange.',
    'Model a situation, let the learner choose a role and change one detail such as the object or location.',
    'If an answer fits a different situation, give two realistic choices and ask which addresses the partner’s question.',
    'Use a new situation and check whether the learner opens, responds and closes the exchange appropriately.',
  ],
  understanding:[
    'Answer literal questions and one simple inference about a specific passage.',
    'Decide whether to check listening or reading. Ask about a fact first, then ask the learner to explain how they know.',
    'Help the learner find the supporting sentence or picture if they guess. Record whether the passage was heard or read.',
    'Use a fresh passage and check a detail, the order of events and a simple reason independently.',
  ],
};

export const supplementaryGuidance = Object.fromEntries(Object.entries(guides).map(([area, guide]) => [
  area, { objective: guide[0], steps: guide[1], correction: guide[2], assessment: guide[3] },
]));

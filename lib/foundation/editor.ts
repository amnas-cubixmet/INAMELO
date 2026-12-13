import { z } from 'zod';
import { areas } from '../activities.mjs';
import { programmeDays } from '../curriculum/programme.mjs';
import { supplementaryGuidance } from '../curriculum/tutor.mjs';
import { teaching } from './lessons.mjs';

const guidance = z.string().trim().min(5).max(350);
export const lessonEditorSchema = z.object({
  objective: guidance, steps: guidance, correction: guidance, assessment: guidance,
  activities: z.array(z.string().refine(id => areas.some(area => area.id === id))).min(1).max(16)
    .refine(items => new Set(items).size === items.length, 'Select each activity once.').optional(),
  question: z.object({
    prompt: z.string().trim().min(5).max(200),
    options: z.array(z.string().trim().min(1).max(100)).min(2).max(4),
    answer: z.string().trim().min(1).max(100),
    hint: z.string().trim().min(2).max(160),
  }).refine(item => new Set(item.options).size === item.options.length && item.options.includes(item.answer),
    'Use distinct choices and include the answer among them.').optional(),
});
export type ModuleContent = z.infer<typeof lessonEditorSchema>;

export const programmeModules = programmeDays.map(day => ({
  id: 'programme-day-' + day.day,
  name: `Day ${day.day} · ${day.title}`,
  content: {
    objective: day.objective,
    steps: 'Choose activities that match the learner’s current skills and keep short breaks between teaching blocks.',
    correction: 'If the learner needs a model, record the assistance and give a new item for the independent check.',
    assessment: day.check,
    activities: day.areas,
  } satisfies ModuleContent,
}));

export function defaultModule(id: string): ModuleContent | undefined {
  if (Object.hasOwn(teaching, id)) return teaching[id as keyof typeof teaching];
  if (Object.hasOwn(supplementaryGuidance, id)) return supplementaryGuidance[id];
  return programmeModules.find(item => item.id === id)?.content;
}

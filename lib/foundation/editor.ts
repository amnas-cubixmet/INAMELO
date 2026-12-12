import { z } from 'zod';
import { teaching } from './lessons.mjs';

const guidance = z.string().trim().min(5).max(350);
export const lessonEditorSchema = z.object({
  objective: guidance, steps: guidance, correction: guidance, assessment: guidance,
  question: z.object({
    prompt: z.string().trim().min(5).max(200),
    options: z.array(z.string().trim().min(1).max(100)).min(2).max(4),
    answer: z.string().trim().min(1).max(100),
    hint: z.string().trim().min(2).max(160),
  }).refine(item => new Set(item.options).size === item.options.length && item.options.includes(item.answer),
    'Use distinct choices and include the answer among them.').optional(),
});
export type ModuleContent = z.infer<typeof lessonEditorSchema>;

export function defaultModule(id: string) {
  return Object.hasOwn(teaching, id) ? teaching[id as keyof typeof teaching] : undefined;
}

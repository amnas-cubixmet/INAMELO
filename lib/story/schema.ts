import { z } from 'zod';

const assetId = z.string().regex(/^[a-z][a-z0-9-]{0,39}$/);
const line = z.string().trim().min(1).max(240);
export const wordSchema = z.object({
  id: assetId, label: line, meaning: line, example: line,
  image: assetId.optional(), related: z.array(line).max(8).default([]),
});
const question = z.object({
  id: assetId, prompt: line, options: z.array(line).min(2).max(4),
  answer: line, hint: line, audio: line.optional(),
}).refine(value => new Set(value.options).size === value.options.length && value.options.includes(value.answer), 'Choose an answer from distinct options');
const scene = z.object({
  id: assetId, title: line, narration: line, malayalam: line, alt: line,
  image: assetId, words: z.array(assetId).min(1).max(8),
});
export const storySchema = z.object({
  id: assetId, title: line, objective: line, cover: assetId,
  scenes: z.array(scene).min(2).max(12),
  questions: z.array(question).min(1).max(8), retell: line,
}).superRefine((s, ctx) => {
  for (const key of ['scenes','questions'] as const) {
    if (new Set(s[key].map(item => item.id)).size !== s[key].length) ctx.addIssue({
      code: 'custom', path: [key], message: 'Every item needs a unique ID.',
    });
  }
  if (new Set(s.scenes.map(item => item.title)).size !== s.scenes.length) ctx.addIssue({
    code: 'custom', path: ['scenes'], message: 'Scene titles must be distinct for sequencing.',
  });
});
export type Story = z.infer<typeof storySchema>;

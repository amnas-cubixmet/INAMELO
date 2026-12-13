import { z } from 'zod';
import { observationLevels, programmeDays } from '../curriculum/programme.mjs';

const position = z.object({ day: z.number().int().min(1).max(10), block: z.number().int().min(0).max(7), task: z.number().int().min(-1).max(5) })
  .refine(({ day, block, task }) => task === -1 || programmeDays[day - 1].items[task].block === block + 1);
const evidence = z.object({
  id: z.string(),
  version: z.literal(1),
  response: z.string().max(160),
  level: z.enum(['Unobserved', 'Not yet', 'With support', 'Independent']),
  support: z.string().max(160),
  plays: z.number().int().min(0).max(1000),
  target: z.string().max(250),
  next: z.string().max(150),
  note: z.string().max(150),
}).refine(record => record.level !== 'Independent' || (!record.support && record.plays <= 1 && !!record.response.trim()));

export const saveRequest = z.discriminatedUnion('kind', [
  z.object({ kind: z.literal('position'), student: z.uuid(), position,
    plan: z.object({ route: z.number().int().min(0).max(2), taught: z.string().regex(/^[a-z]{0,26}$/), goals: z.string().max(250) }).optional() }),
  z.object({ kind: z.literal('observation'), student: z.uuid(), attempt: z.uuid(), position, evidence }),
]);
export const statusFor = ['unassessed', 'not-yet-demonstrated', 'assisted', 'independent'] as const;
export const statusIndex = (level: string) => observationLevels.indexOf(level);

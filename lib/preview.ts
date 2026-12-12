'use client';

import { useSyncExternalStore } from 'react';
import { z } from 'zod';
import { areas } from './activities.mjs';
import { skillStatus } from './schema';

export const lessonBlocks = [
  ['Oral warm-up', 10], ['Target skill instruction', 12], ['Movement break', 3],
  ['Guided practice', 12], ['Break', 3], ['Story or speaking activity', 12],
  ['Independent skill check', 5], ['Recap', 3],
] as const;

export const availableSkills = [
  ['Listening', 'listening'], ['Oral vocabulary', 'vocabulary'], ['Phonological awareness', 'phonics'],
  ['Letter recognition', 'alphabet'], ['Letter-sound knowledge', 'phonics'], ['Decoding', 'words'],
  ['Word reading', 'reading'], ['Reading comprehension', 'understanding'], ['Sentence formation', 'sentences'],
  ['Writing', 'writing'], ['Speaking and interaction', 'conversation'], ['Speaking reluctance', 'speaking'],
] as const;

const area = z.string().refine(id => areas.some(item => item.id === id));
const skill = z.string().refine(name => availableSkills.some(([item]) => item === name));
const previewSchema = z.object({
  assignments: z.array(area).max(areas.length),
  completed: z.array(area).max(areas.length),
  observations: z.record(skill, skillStatus),
  minutes: z.array(z.number().int().min(1).max(60)).length(lessonBlocks.length),
});
type Preview = z.infer<typeof previewSchema>;

const key = 'inamelo-fictional-review-v1';
const empty: Preview = { assignments: [], completed: [], observations: {}, minutes: lessonBlocks.map(([, minutes]) => minutes) };
const emptyValue = JSON.stringify(empty);
const eventName = 'inamelo-review-change';
let memoryValue: string | undefined;

function read() {
  if (memoryValue !== undefined) return memoryValue;
  try { return window.localStorage.getItem(key) ?? emptyValue; } catch { return emptyValue; }
}
function serverRead() { return emptyValue; }
function parse(raw: string): Preview {
  try {
    const parsed = previewSchema.safeParse(JSON.parse(raw));
    return parsed.success ? parsed.data : empty;
  } catch { return empty; }
}
function write(update: (previous: Preview) => Preview) {
  const raw = JSON.stringify(update(parse(read())));
  try {
    window.localStorage.setItem(key, raw);
    memoryValue = undefined;
  } catch { memoryValue = raw; }
  window.dispatchEvent(new Event(eventName));
}
function subscribe(listener: () => void) {
  window.addEventListener(eventName, listener);
  window.addEventListener('storage', listener);
  return () => {
    window.removeEventListener(eventName, listener);
    window.removeEventListener('storage', listener);
  };
}
export function usePreview() { return parse(useSyncExternalStore(subscribe, read, serverRead)); }
export function markComplete(area: string) {
  write(previous => ({ ...previous, completed: [...new Set([...previous.completed, area])] }));
}
export function setAssignment(area: string, assigned: boolean) {
  write(previous => ({ ...previous, assignments: assigned ? [...new Set([...previous.assignments, area])] : previous.assignments.filter(item => item !== area) }));
}
export function observe(skill: string, status: string) {
  const parsed = skillStatus.safeParse(status);
  if (parsed.success) write(previous => ({ ...previous, observations: { ...previous.observations, [skill]: parsed.data } }));
}
export function saveMinutes(minutes: number[]) { write(previous => ({ ...previous, minutes })); }
export function clearPreview() {
  try {
    window.localStorage.removeItem(key);
    memoryValue = undefined;
  } catch { memoryValue = emptyValue; }
  window.dispatchEvent(new Event(eventName));
}

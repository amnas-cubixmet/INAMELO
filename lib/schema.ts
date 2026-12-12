import {z} from 'zod';
export const reviewStatus=z.enum(['draft','review','approved','published','archived']);
export const skillStatus=z.enum(['unassessed','independent','assisted','not-yet-demonstrated']);
export const vocabularySchema=z.object({id:z.string().min(1),word:z.string().min(1),partOfSpeech:z.string().optional(),meaningMl:z.string().optional(),sentence:z.string().optional(),imageId:z.string().optional(),wordAudioId:z.string().optional(),sentenceAudioId:z.string().optional(),phonics:z.array(z.string()).default([]),status:reviewStatus.default('draft')});
export const assetSchema=z.object({id:z.string(),source:z.string(),creator:z.string(),license:z.string(),attribution:z.string(),format:z.string(),createdAt:z.string(),optimized:z.boolean(),status:reviewStatus});
export const attemptSchema=z.object({activity:z.string(),skill:z.string(),status:skillStatus,createdAt:z.string().datetime()});
export const roles=z.enum(['guardian','student','tutor','academic-reviewer','admin']);

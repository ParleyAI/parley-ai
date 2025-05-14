import { env } from '@/env';
import OpenAI from 'openai';

const client = new OpenAI({
    apiKey: env.OPENAI_API_KEY,
});

export const openAi = client
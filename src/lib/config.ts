import { google } from '@ai-sdk/google';
import { cohere } from '@ai-sdk/cohere';
import { mistral } from '@ai-sdk/mistral';
import { groq, type GroqLanguageModelOptions } from '@ai-sdk/groq';

export const getModel = (modelName: string) => {
    const availableModels = {
        'gemini': google('gemini-2.5-flash'),
        'mistral': mistral('mistral-small-2603'),
        'cohere': cohere('command-a-03-2025'),
        'groq': groq('qwen/qwen3-32b'),
    };
    return availableModels[modelName as keyof typeof availableModels] || availableModels['gemini'];
};

export const AI_CONFIG = {
    maxDuration: 30,
    maxSteps: 7,
    systemMessage: `Você é Julia, uma assistente de saúde especializada. Seja prestativa, empática e profissional.`
} as const;
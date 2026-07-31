/**
 * @file src/infrastructure/api/gemini.ts
 * @description Gemini AI Client wrapper interfacing with Google Gen AI SDK
 */

import { GoogleGenAI } from '@google/genai';
import { Result } from '../../core/types/common';

export class GeminiService {
  private client: GoogleGenAI | null = null;

  constructor() {
    // Lazy initialization pattern to avoid crashing at module load if key is missing
  }

  private getClient(): GoogleGenAI {
    if (!this.client) {
      const apiKey = process.env.GEMINI_API_KEY || '';
      if (!apiKey) {
        console.warn('GEMINI_API_KEY environment variable is not explicitly provided. Falling back to default client config.');
      }
      this.client = new GoogleGenAI({ apiKey });
    }
    return this.client;
  }

  public async generateText(prompt: string, modelName: string = 'gemini-2.5-flash'): Promise<Result<string>> {
    try {
      const ai = this.getClient();
      const response = await ai.models.generateContent({
        model: modelName,
        contents: prompt,
      });

      const text = response.text || '';
      return { success: true, data: text };
    } catch (error: any) {
      return {
        success: false,
        error: error instanceof Error ? error : new Error('Gemini API call failed'),
      };
    }
  }
}

export const geminiService = new GeminiService();


import { GoogleGenAI } from "@google/genai";
import { PROMPT_TEMPLATE } from '../constants';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generateDocumentation(metadata: string): Promise<string> {
  try {
    const fullPrompt = `${PROMPT_TEMPLATE}\n\n---\n\n${metadata}`;
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: fullPrompt,
    });

    const text = response.text;
    if (text) {
      // Basic cleanup for markdown code blocks that Gemini might add
      return text.replace(/^```markdown\n/, '').replace(/\n```$/, '');
    } else {
      throw new Error("Received an empty response from the AI model.");
    }
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    if (error instanceof Error) {
        throw new Error(`Gemini API Error: ${error.message}`);
    }
    throw new Error("An unknown error occurred while communicating with the AI model.");
  }
}

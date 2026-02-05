import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { GEMINI_MODEL_NAME } from '@/lib/constants';

// Adhering to prompt instructions to use process.env.API_KEY.
// In a production environment, this key should NEVER be exposed client-side.
// A backend proxy should be used to make API calls securely.
const apiKey = process.env.API_KEY;

if (!apiKey) {
  console.warn("API_KEY for Gemini is not set. Gemini features will not work. For a production app, use a secure backend proxy.");
}

const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

const getErrorMessage = (error: unknown): string => {
  if (error instanceof Error) {
    return error.message;
  }
  return 'An unknown error occurred.';
};

export const generateHotelContent = async (prompt: string, systemInstruction?: string): Promise<string> => {
  if (!ai) {
    throw new Error("Gemini API key not configured.");
  }

  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: GEMINI_MODEL_NAME,
      contents: prompt,
      ...(systemInstruction && { config: { systemInstruction } }),
    });

    const text = response.text;
    if (typeof text !== 'string') {
      throw new Error("Gemini API returned an unexpected response format.");
    }
    return text;
  } catch (error) {
    console.error('Error calling Gemini API:', error);
    throw new Error(`Error interacting with AI: ${getErrorMessage(error)}`);
  }
};

export const generateHotelContentJson = async <T,>(prompt: string, systemInstruction?: string): Promise<T> => {
  if (!ai) {
    throw new Error("Gemini API key not configured.");
  }

  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: GEMINI_MODEL_NAME,
      contents: prompt,
      config: {
        ...(systemInstruction && { systemInstruction }),
        responseMimeType: "application/json",
      },
    });

    const rawText = response.text;
    if (typeof rawText !== 'string') {
      throw new Error("Gemini API returned an unexpected response format (no text).");
    }
    let jsonStr = rawText.trim();
    // Clean potential markdown code fences
    const fenceRegex = /^```(?:\w+)?\s*\n?(.*?)\n?\s*```$/s;
    const match = jsonStr.match(fenceRegex);
    if (match && match[1]) {
      jsonStr = match[1].trim();
    }

    try {
      return JSON.parse(jsonStr) as T;
    } catch (parseError) {
      console.error("Failed to parse JSON response:", parseError, "Raw string:", jsonStr);
      throw new Error(`Failed to parse AI response as JSON.`);
    }

  } catch (error) {
    console.error('Error calling Gemini API for JSON:', error);
    throw new Error(`Error interacting with AI for JSON: ${getErrorMessage(error)}`);
  }
};






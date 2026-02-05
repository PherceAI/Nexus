import { useState, useCallback } from 'react';
import { generateHotelContent, generateHotelContentJson } from '@/lib/gemini';

type GeminiHookResult<T> = {
  data: T | null;
  isLoading: boolean;
  error: string | null;
  generateContent: (prompt: string, systemInstruction?: string) => Promise<void>;
};

export const useGemini = <T,>({ isJson = false } = {}): GeminiHookResult<T> => {
  const [data, setData] = useState<T | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const generateContent = useCallback(async (prompt: string, systemInstruction?: string) => {
    setIsLoading(true);
    setError(null);
    try {
      let response;
      if (isJson) {
        response = await generateHotelContentJson<T>(prompt, systemInstruction);
      } else {
        response = await generateHotelContent(prompt, systemInstruction);
      }
      
      if (typeof response === 'string') {
        // If the service returns a string, it's an error message.
        setError(response);
        setData(null);
      } else {
        setData(response as T);
      }
    } catch (e) {
      const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
      setError(errorMessage);
      console.error("Error in useGemini hook:", e);
    } finally {
      setIsLoading(false);
    }
  }, [isJson]);

  return { data, isLoading, error, generateContent };
};






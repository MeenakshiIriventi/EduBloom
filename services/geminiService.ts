
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { GEMINI_TEXT_MODEL } from '../constants';

interface GradingResult {
  grade: number;
  feedback: string;
}

const apiKey = process.env.API_KEY;
let ai: GoogleGenAI | null = null;

if (apiKey) {
  try {
    ai = new GoogleGenAI({ apiKey: apiKey });
  } catch (e) {
    console.error("Failed to initialize GoogleGenAI. This might be due to an invalid API key or configuration issue. Gemini features will be impaired.", e);
    // ai remains null, features relying on it will fail gracefully
  }
} else {
  // This message is important for developers running the app directly in the browser
  console.warn("process.env.API_KEY is not set. Gemini API features will be unavailable. Ensure the API_KEY is configured in your environment if you expect these features to work.");
}

export const gradeAssignmentWithGemini = async (prompt: string): Promise<GradingResult> => {
  if (!ai) {
    // console.error("Gemini API client is not initialized. API key may be missing or invalid.");
    return Promise.reject(new Error("Gemini API client is not initialized. Auto-grading unavailable. (API key may be missing or invalid)"));
  }
  
  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: GEMINI_TEXT_MODEL,
      // The prompt content should be structured as per the SDK's requirements,
      // typically an array of Content objects if using roles, or just the prompt string.
      // For a simple prompt string for `generateContent` with a text model, `contents: prompt` might be accepted,
      // but the explicit structure with roles is safer or for specific model capabilities.
      // Let's assume the prompt is simple text for now as per previous context.
      // If the prompt includes complex structures (like multi-turn or specific roles beyond a single user message),
      // it should be formatted accordingly, e.g., contents: [{ role: "user", parts: [{text: prompt}] }]
      contents: prompt, 
      config: {
        responseMimeType: "application/json",
      }
    });

    let jsonStr = response.text.trim();
    const fenceRegex = /^```(\w*)?\s*\n?(.*?)\n?\s*```$/s; 
    const match = jsonStr.match(fenceRegex);
    if (match && match[2]) {
      jsonStr = match[2].trim();
    }
    
    const parsedData = JSON.parse(jsonStr);

    if (typeof parsedData.grade === 'number' && typeof parsedData.feedback === 'string') {
      return {
        grade: Math.max(0, Math.min(100, parsedData.grade)),
        feedback: parsedData.feedback,
      };
    } else {
      console.error("Gemini response did not match expected grading format:", parsedData);
      throw new Error("Received an improperly formatted grading response from the AI.");
    }
  } catch (error) {
    console.error('Error calling Gemini API for grading:', error);
    if (error instanceof Error && error.message.includes("API key not valid")) {
        throw new Error("The Gemini API key is invalid. Please check your configuration.");
    }
    throw new Error(`Failed to get grading from AI. ${ (error as Error).message || '' }`);
  }
};

export const generateTextWithGemini = async (prompt: string): Promise<string> => {
  if (!ai) {
    // console.error("Gemini API client is not initialized. API key may be missing or invalid.");
    return Promise.reject(new Error("Gemini API client is not initialized. Text generation unavailable. (API key may be missing or invalid)"));
  }
  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
        model: GEMINI_TEXT_MODEL,
        contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error('Error calling Gemini API for text generation:', error);
    throw new Error(`Failed to generate text from AI. ${ (error as Error).message || '' }`);
  }
};

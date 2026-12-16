import { GoogleGenAI } from "@google/genai";

export const GEMINI_MODEL = "gemini-3.5-flash";
const FALLBACK_MODEL = "gemini-3.5-flash-lite";

export function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_RAW_API_KEY || process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("MISSING_GEMINI_API_KEY");
  }
  return new GoogleGenAI({ apiKey });
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export async function generateStructuredJson<T>(
  systemInstruction: string,
  prompt: string
): Promise<T> {
  const ai = getGeminiClient();
  const models = [GEMINI_MODEL, FALLBACK_MODEL, GEMINI_MODEL];
  let lastError: unknown;

  for (let attempt = 0; attempt < models.length; attempt++) {
    try {
      const response = await ai.models.generateContent({
        model: models[attempt],
        contents: prompt,
        config: {
          systemInstruction,
          responseMimeType: "application/json",
          temperature: 0.7,
        },
      });

      const text = response.text?.trim();
      if (!text) {
        throw new Error("EMPTY_GEMINI_RESPONSE");
      }

      const cleaned = text
        .replace(/^```json\s*/i, "")
        .replace(/^```\s*/i, "")
        .replace(/\s*```$/, "")
        .trim();

      return JSON.parse(cleaned) as T;
    } catch (err) {
      lastError = err;
      const status = (err as { status?: number })?.status;
      if ((status === 503 || status === 429) && attempt < models.length - 1) {
        await sleep(800 * (attempt + 1));
        continue;
      }
      throw err;
    }
  }

  throw lastError;
}

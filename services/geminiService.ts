
import { GoogleGenAI } from "@google/genai";

export const getCityInsights = async (cityName: string): Promise<string> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Provide a brief 3-sentence professional overview of the education landscape in ${cityName}, India. Mention the quality of schools and general educational prestige.`,
    });
    return response.text || "Insight unavailable.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Unable to fetch AI insights at this time.";
  }
};

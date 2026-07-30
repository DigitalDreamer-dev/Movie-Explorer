import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: import.meta.env.VITE_GEMINI_API_KEY,
});

export async function getMovieFromMood(mood) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `
Suggest ONLY ONE movie title for this mood:
"${mood}"

Rules:
- Return ONLY the movie title.
- No explanation.
- No quotes.
`,
    });

    return response.text.trim();
  } catch (error) {
    console.error(error);
    return "";
  }
}
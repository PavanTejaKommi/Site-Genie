import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export async function generateWebsiteData(rawText: string) {
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

  const prompt = `
    You are a professional web designer. Analyze this business text: "${rawText}"
    Return a JSON object with:
    - businessName
    - heroHeadline (catchy)
    - aboutDescription (2 paragraphs)
    - services (array of objects with 'title' and 'desc')
    - contactEmail
    - suggestedThemeColor (hex code)
    Return ONLY pure JSON.
  `;

  const result = await model.generateContent(prompt);
  const response = await result.response;
  return JSON.parse(response.text());
}
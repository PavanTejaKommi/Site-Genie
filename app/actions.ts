"use server";

import { GoogleGenerativeAI } from "@google/generative-ai";
import { extractText, getDocumentProxy } from "unpdf";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export async function generateSiteAction(formData: FormData) {
  try {
    const file = formData.get("pdf") as File;
    if (!file) throw new Error("No file uploaded");

    const bytes = await file.arrayBuffer();
    const buffer = new Uint8Array(bytes);
    
    const pdfProxy = await getDocumentProxy(buffer);
    const { text } = await extractText(pdfProxy, { mergePages: true });
    
    if (!text || text.trim().length < 10) {
      throw new Error("Could not read text from PDF.");
    }

    // Use gemini-2.0-flash with stable v1
 const model = genAI.getGenerativeModel(
  { model: "gemini-2.5-flash" }, 
  { apiVersion: 'v1' }
);

    // We reinforce the JSON requirement in the prompt itself
    const prompt = `
      Extract business info from this text: "${text.substring(0, 5000)}"
      
      IMPORTANT: Return ONLY a raw JSON object. Do not include markdown formatting, backticks, or the word "json".
      
      Structure:
      {
        "businessName": "string",
        "tagline": "string",
        "about": "string",
        "services": [{"title": "string", "desc": "string"}],
        "primaryColor": "string (hex code)"
      }
    `;

    // NOTICE: We removed 'responseMimeType' from here to avoid the 400 error
    const result = await model.generateContent(prompt);
    const responseText = result.response.text();
    
    // Clean the text just in case Gemini adds backticks anyway
    const cleanJson = responseText.replace(/```json|```/g, "").trim();
    
    const siteData = JSON.parse(cleanJson);
    return { success: true, data: siteData };

  } catch (error: any) {
    console.error("SITE GENIE ERROR:", error);
    return { success: false, error: error.message || "Failed to generate site" };
  }
}
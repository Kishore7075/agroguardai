
import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult } from "../types";

export const analyzeCropImage = async (base64Image: string): Promise<AnalysisResult> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: {
      parts: [
        {
          inlineData: {
            mimeType: "image/jpeg",
            data: base64Image.split(',')[1],
          },
        },
        {
          text: "You are an expert agronomist and plant pathologist. Analyze this crop image. Identify the plant, its health status, and any diseases, pests, or nutrient deficiencies visible. Provide specific chemical pesticide recommendations (if applicable), organic remedies, and prevention tips. Be accurate and helpful for a farmer.",
        },
      ],
    },
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          cropName: { type: Type.STRING, description: "Common name of the crop." },
          healthStatus: { 
            type: Type.STRING, 
            description: "Current health status: Healthy, Caution, Infected, or Unknown." 
          },
          issueDetected: { type: Type.STRING, description: "Name of the disease or pest found." },
          description: { type: Type.STRING, description: "Brief overview of the condition." },
          symptoms: { 
            type: Type.ARRAY, 
            items: { type: Type.STRING },
            description: "List of observable symptoms."
          },
          pesticideRecommendations: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING, description: "Name of the pesticide." },
                type: { type: Type.STRING, description: "Category (e.g., Fungicide, Insecticide)." },
                dosage: { type: Type.STRING, description: "Suggested dosage or application method." }
              },
              required: ["name", "type", "dosage"]
            }
          },
          organicSolutions: { 
            type: Type.ARRAY, 
            items: { type: Type.STRING },
            description: "Eco-friendly or traditional remedies."
          },
          preventionTips: { 
            type: Type.ARRAY, 
            items: { type: Type.STRING },
            description: "How to avoid this issue in the future."
          }
        },
        required: ["cropName", "healthStatus", "issueDetected", "description", "symptoms", "pesticideRecommendations", "organicSolutions", "preventionTips"]
      },
    },
  });

  const resultText = response.text;
  if (!resultText) {
    throw new Error("Failed to get analysis from Gemini.");
  }

  return JSON.parse(resultText) as AnalysisResult;
};

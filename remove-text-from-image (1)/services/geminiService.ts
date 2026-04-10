import { GoogleGenAI } from "@google/genai";

// Ensure API Key is present
const API_KEY = process.env.API_KEY || '';

export interface GeminiImageResponse {
  data: string;
  mimeType: string;
}

/**
 * Edits an image using Gemini 2.5 Flash Image (Nano Banana).
 * 
 * @param base64Image The base64 encoded string of the source image.
 * @param mimeType The mime type of the source image.
 * @param prompt The text instruction for editing.
 * @param aspectRatio The aspect ratio of the image (e.g., "1:1", "16:9").
 * @returns The base64 string and mimeType of the generated image.
 */
export const editImageWithGemini = async (
  base64Image: string,
  mimeType: string,
  prompt: string,
  aspectRatio: string = "1:1"
): Promise<GeminiImageResponse> => {
  if (!API_KEY) {
    throw new Error("API Key is missing. Please ensure process.env.API_KEY is set.");
  }

  const ai = new GoogleGenAI({ apiKey: API_KEY });

  try {
    // Using 'gemini-3.1-flash-image-preview' for high-quality image editing
    const response = await ai.models.generateContent({
      model: 'gemini-3.1-flash-image-preview',
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Image,
              mimeType: mimeType,
            },
          },
          {
            text: prompt,
          },
        ],
      },
      config: {
        systemInstruction: "You are a professional image editor. Your goal is to precisely follow the user's instructions to edit the provided image. If the user asks to remove text, erase it completely and fill the area with a matching background. Return the final edited image.",
        imageConfig: {
          imageSize: "1K", // High resolution
          aspectRatio: aspectRatio as any,
        }
      }
    });

    // Iterate through parts to find the image
    const parts = response.candidates?.[0]?.content?.parts;
    
    if (!parts) {
      throw new Error("No content generated.");
    }

    let generatedImageBase64 = '';
    let generatedMimeType = 'image/png'; // Default fallback

    for (const part of parts) {
      if (part.inlineData && part.inlineData.data) {
        generatedImageBase64 = part.inlineData.data;
        generatedMimeType = part.inlineData.mimeType || 'image/png';
        break; 
      }
    }

    if (!generatedImageBase64) {
        // Fallback: sometimes models might refuse and return text explaining why
        const textPart = parts.find(p => p.text)?.text;
        if (textPart) {
            throw new Error(`Model returned text instead of image: ${textPart}`);
        }
        throw new Error("No image data found in response.");
    }

    return {
      data: generatedImageBase64,
      mimeType: generatedMimeType
    };

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};
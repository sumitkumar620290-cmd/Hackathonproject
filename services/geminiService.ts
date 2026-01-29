
import { GoogleGenAI, Type } from "@google/genai";
import { Question, Difficulty, RevisionScheduleItem } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateQuiz = async (topic: string, difficulty: Difficulty): Promise<Question[]> => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Generate a 5-question multiple choice quiz about "${topic}" at a ${difficulty} difficulty level for an exam. Ensure questions are challenging yet fair.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            question: { type: Type.STRING },
            options: { 
              type: Type.ARRAY,
              items: { type: Type.STRING },
              minItems: 4,
              maxItems: 4
            },
            correctAnswerIndex: { type: Type.INTEGER },
            explanation: { type: Type.STRING }
          },
          required: ["question", "options", "correctAnswerIndex", "explanation"]
        }
      }
    }
  });

  try {
    const questions = JSON.parse(response.text || "[]");
    return questions;
  } catch (error) {
    console.error("Failed to parse quiz JSON", error);
    return [];
  }
};

export const generateRevisionSchedule = async (topic: string, percentage: number): Promise<RevisionScheduleItem[]> => {
  const performanceStatus = percentage < 50 ? "needs significant improvement" : percentage < 75 ? "is average" : "is strong";
  
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Create a 3-day revision schedule for a student who just scored ${percentage}% on a ${topic} quiz. Their understanding ${performanceStatus}.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            day: { type: Type.STRING },
            topic: { type: Type.STRING },
            activity: { type: Type.STRING },
            timeEstimate: { type: Type.STRING }
          },
          required: ["day", "topic", "activity", "timeEstimate"]
        }
      }
    }
  });

  try {
    return JSON.parse(response.text || "[]");
  } catch (error) {
    console.error("Failed to parse schedule JSON", error);
    return [];
  }
};

export const getMotivationalFeedback = async (percentage: number): Promise<string> => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Give a very short, highly motivational feedback message (1-2 sentences) for a student who scored ${percentage}% on their exam prep quiz.`,
  });
  return response.text || "Keep pushing forward! You've got this.";
};

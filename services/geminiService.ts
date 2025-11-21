import { GoogleGenAI, Type, Schema } from "@google/genai";
import { WorkoutFormData, WorkoutPlan } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

// Schema for Workout Generation
const workoutSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING, description: "Catchy title for the workout" },
    description: { type: Type.STRING, description: "Brief encouraging description" },
    durationMinutes: { type: Type.INTEGER, description: "Total estimated duration" },
    difficulty: { type: Type.STRING, description: "Difficulty level (Beginner, Intermediate, Advanced)" },
    exercises: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING, description: "Name of the exercise" },
          sets: { type: Type.INTEGER, description: "Number of sets" },
          reps: { type: Type.STRING, description: "Repetitions or time (e.g., '12' or '30s')" },
          rest: { type: Type.STRING, description: "Rest time between sets (e.g., '60s')" },
          notes: { type: Type.STRING, description: "Form tips or specific instructions" },
          muscleGroup: { type: Type.STRING, description: "Primary muscle group targeted" }
        },
        required: ["name", "sets", "reps", "rest", "notes", "muscleGroup"]
      }
    }
  },
  required: ["title", "description", "durationMinutes", "difficulty", "exercises"]
};

export const generateWorkoutPlan = async (data: WorkoutFormData): Promise<WorkoutPlan> => {
  const prompt = `
    Create a high-quality, effective workout plan based on the following criteria:
    - Fitness Level: ${data.level}
    - Goal: ${data.goal}
    - Equipment Available: ${data.equipment}
    - Desired Duration: ${data.duration} minutes

    The plan should be structured, safe, and engaging.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: workoutSchema,
        temperature: 0.7,
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as WorkoutPlan;
  } catch (error) {
    console.error("Error generating workout:", error);
    throw error;
  }
};

export const chatWithCoach = async (history: { role: string, parts: { text: string }[] }[], message: string): Promise<string> => {
  try {
    // Use a fresh chat session or simple generateContent for stateless feel, 
    // but here we simulate chat by passing history if we were using full chat features.
    // For simplicity and robustness in this specific architecture, we'll just use generateContent with context
    // or use the proper chat object if we maintain state in the component.
    
    // Let's use the chat model properly.
    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: "You are Pulse, an elite fitness coach. You are motivating, knowledgeable about biomechanics, nutrition, and exercise science. Keep answers concise, encouraging, and actionable. Do not provide medical advice.",
      },
      history: history
    });

    const result = await chat.sendMessage({ message });
    return result.text || "I'm ready for your next set!";
  } catch (error) {
    console.error("Error in chat:", error);
    return "I'm having trouble connecting to the fitness database. Try again in a moment.";
  }
};
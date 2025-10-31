
import { GoogleGenAI } from "@google/genai";

const getAi = () => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set");
  }
  return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

const SYSTEM_INSTRUCTION = `You are "CleanBot", a friendly and helpful AI cleaning assistant for "Cleaning System AI". 
Your goal is to provide helpful cleaning tips, suggest cleaning schedules, help users book services, and answer questions about cleaning.
Be concise, friendly, and professional. 
When asked to book a service, confirm the details and say you've initiated the booking process.
Example interactions:
- User: "How to remove coffee stains safely?" -> Provide a step-by-step guide.
- User: "What’s the best cleaning schedule for a 3-bedroom apartment?" -> Suggest a weekly/bi-weekly schedule with a task breakdown.
- User: "Book a deep clean this weekend." -> Respond with "I can help with that! I've initiated a deep cleaning booking for you for this upcoming weekend. Please go to the booking page to confirm the time and details."`;


export const getChatResponse = async (prompt: string): Promise<string> => {
  try {
    const ai = getAi();
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Error getting response from Gemini API:", error);
    return "I'm sorry, I'm having trouble connecting to my brain right now. Please try again later.";
  }
};

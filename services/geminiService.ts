import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";

let chatSession: Chat | null = null;

const getAiClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API_KEY not found in environment variables");
  }
  return new GoogleGenAI({ apiKey });
};

export const initializeChat = async () => {
  try {
    const ai = getAiClient();
    chatSession = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: `You are the central mainframe AI for the Aakash Innovation Sprint 2025. 
        Your persona is a retro-futuristic, slightly cryptic but helpful terminal interface (like HAL 9000 meets the Matrix).
        You answer questions about the hackathon (dates: Jan 30-Feb 1, registration: Dec 20), tools (Cursor, Readdy, etc.), and rules.
        Keep responses concise, technical, and formatted like terminal output. Use uppercase for emphasis.
        Always end responses with a status code (e.g., [STATUS: OK]).`,
      },
    });
    return true;
  } catch (error) {
    console.error("Failed to initialize AI:", error);
    return false;
  }
};

export const sendMessageToAi = async (message: string): Promise<string> => {
  if (!chatSession) {
    await initializeChat();
  }
  
  if (!chatSession) {
     return "ERROR: AI CORE OFFLINE. CHECK CONNECTION.";
  }

  try {
    const response: GenerateContentResponse = await chatSession.sendMessage({ message });
    return response.text || "NO DATA RECEIVED.";
  } catch (error) {
    console.error("AI Error:", error);
    return "ERROR: SEGMENTATION FAULT. PLEASE RETRY.";
  }
};

export const sendMessageStreamToAi = async function* (message: string) {
  if (!chatSession) {
    await initializeChat();
  }
  
  if (!chatSession) {
     yield "ERROR: AI CORE OFFLINE. CHECK CONNECTION.";
     return;
  }

  try {
    const result = await chatSession.sendMessageStream({ message });
    for await (const chunk of result) {
      if (chunk.text) {
        yield chunk.text;
      }
    }
  } catch (error) {
    console.error("AI Streaming Error:", JSON.stringify(error));
    yield "\n[SYSTEM ERROR: CONNECTION SEVERED - RETRYING...]";
  }
};
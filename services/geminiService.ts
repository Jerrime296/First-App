
import { GoogleGenAI, Chat } from "@google/genai";
import type { StoryPart } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `You are a master storyteller. Your goal is to continue the story provided by the user in a creative, engaging, and coherent way.
- Write only the next part of the story.
- Do not add any introductory phrases like "Here's the next part:" or "Continuing the story:". Just write the narrative.
- Keep your responses concise, typically 1-3 paragraphs, to keep the story moving.
- Adapt your tone and style to match the user's writing.
`;

// This function now manages a single chat session per story.
// For a stateless approach, we would format the history each time.
// But for a continuous story, a Chat session is more appropriate.
export const continueStoryStream = async (history: StoryPart[]) => {
    const chat: Chat = ai.chats.create({
        model: 'gemini-2.5-flash',
        config: {
            systemInstruction: SYSTEM_INSTRUCTION,
            temperature: 0.8,
            topP: 0.95,
        },
        // We need to re-format the history for the chat API
        history: history.slice(0, -1).map(part => ({
            role: part.author === 'user' ? 'user' : 'model',
            parts: [{ text: part.text }]
        }))
    });

    const lastUserMessage = history[history.length - 1];
    if (lastUserMessage?.author !== 'user') {
        throw new Error("Last message in history must be from the user.");
    }
    
    const stream = await chat.sendMessageStream({ message: lastUserMessage.text });
    return stream;
};

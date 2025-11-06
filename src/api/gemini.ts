const GEMINI_API_KEY = 'AIzaSyAykv6jBWNrv_P-XcyS_WL9iSF-L0AOdEQ';
const API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent';

import { SYSTEM_PROMPT, formatChatPrompt } from './prompt';

export const generateResponse = async (messages: { sender: string; text: string }[]) => {
  try {
    // Add system prompt as the first message if it's a new conversation
    const conversationMessages = messages.length === 1 
      ? [{ sender: 'bot', text: SYSTEM_PROMPT }, ...messages]
      : messages;

    const prompt = formatChatPrompt(conversationMessages);

    const response = await fetch(`${API_URL}?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(prompt),
    });

    if (!response.ok) {
      throw new Error('Failed to generate response');
    }

    const data = await response.json();
    return data.candidates[0].content.parts[0].text;
  } catch (error) {
    console.error('Error generating response:', error);
    throw error;
  }
};
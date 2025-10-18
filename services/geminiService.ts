
// This is a MOCK service to simulate Gemini API responses for the frontend.
// In a real application, this logic would be on a Node.js backend
// which securely handles the API key and communicates with the Google GenAI API.

import { GoogleGenAI } from "@google/genai";
import { FaqItem } from '../types';

// IMPORTANT: DO NOT hardcode an API key here or expose it on the client-side.
// This is for demonstration purposes to show the structure of the API call.
// The API key should be handled on the server.
const MOCK_API_KEY = "YOUR_GEMINI_API_KEY_ON_SERVER";

// This function simulates a call to the Gemini API.
export const getGeminiResponse = async (query: string, faqData: FaqItem[]): Promise<string> => {
  console.log("Simulating Gemini API call for query:", query);
  
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // Mock Logic: In a real app, you'd call Gemini.
  // Here we just provide canned responses for demonstration.
  if (query.toLowerCase().includes("freelancing")) {
    return "For freelancing, the 'Web and Mobile App Development' program is an excellent choice. It equips you with in-demand skills like React, Node.js, and mobile development, which are highly sought after on platforms like Upwork and Fiverr.";
  }
  
  if (query.toLowerCase().includes("choose this course")) {
    return "Our courses are designed with a focus on practical, hands-on skills that are directly applicable in the job market. We have experienced instructors and a strong community to support your learning journey.";
  }

  // A generic fallback response from mock Gemini
  return "That's a great question. While I am an AI, I'd recommend checking our official program details page or contacting an admissions advisor for the most accurate and personalized information about our courses.";
};

// This is an example of what a REAL backend implementation might look like.
// DO NOT USE THIS ON THE CLIENT SIDE.
const getRealGeminiResponse_BackendExample = async (query: string) => {
  // This check ensures API key is available in the environment.
  if (!process.env.API_KEY) {
      throw new Error("API_KEY environment variable not set.");
  }
  
  // Use a try-catch block for robust error handling.
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `You are a helpful student support chatbot for an educational institute. Answer the following question: "${query}"`,
    });
    return response.text;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    return "I'm sorry, I'm having trouble connecting to my brain right now. Please try again later.";
  }
};

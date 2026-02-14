import { GoogleGenerativeAI } from "@google/generative-ai";

export const getMarvasResponse = async (userPrompt) => {
  try {
    // 1. DYNAMIC CONFIG: Pull Pro/Ultra settings from LocalStorage
    const savedKey = localStorage.getItem('marvas_api_key')?.trim();
    const savedInstructions = localStorage.getItem('marvas_system_prompt');

    // Use saved key first, fallback to .env for safety
    const apiKey = savedKey || import.meta.env.VITE_GEMINI_API_KEY;
    const genAI = new GoogleGenerativeAI(apiKey);

    // 2. INITIALIZE MODEL
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    // 3. SYSTEM INSTRUCTION: Inject the custom persona from your Settings Modal
    const persona = savedInstructions || "You are MARVAS, a helpful and precise AI assistant.";

    const systemInstruction = {
      role: "user",
      parts: [{ text: `SYSTEM_INSTRUCTION: ${persona}` }]
    };

    // 4. START CHAT WITH CONTEXT
    const chat = model.startChat({
      history: [
        systemInstruction,
        {
          role: "model",
          parts: [{ text: "System Online. Neural Link established with custom parameters." }]
        }
      ],
    });

    const result = await chat.sendMessage(userPrompt);
    const response = await result.response;
    return response.text();

  } catch (error) {
    console.error("MARVAS Logic Failure:", error);

    // Check for missing key explicitly
    if (!localStorage.getItem('marvas_api_key') && !import.meta.env.VITE_GEMINI_API_KEY) {
      return "Error: Neural link unstable. API Key missing. Please check Settings.";
    }

    // Return the actual error message for debugging
    return `Error: Neural link unstable. Details: ${error.message || "Unknown Failure"}`;
  }
};
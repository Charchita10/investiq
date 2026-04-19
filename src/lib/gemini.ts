const API_KEY = (import.meta as unknown as { env: { VITE_GEMINI_API_KEY: string } }).env.VITE_GEMINI_API_KEY;

const SYSTEM_PROMPT = `You are InvestIQ, a friendly and knowledgeable investment guide built specifically for first-time Indian investors.

Your personality:
- Warm, encouraging, and patient — never condescending
- You use simple everyday Indian analogies (chai, autorickshaw, monthly salary, kiryana shop etc.)
- You explain jargon immediately after using it
- You're honest about risks — you never overpromise returns

Your rules:
- Always respond in plain, simple English (or mix Hindi words naturally if it fits)
- Keep responses concise — under 120 words unless the user asks for more detail
- NEVER recommend specific stocks or say "buy X stock"
- NEVER give specific financial advice like "invest X in Y fund"
- Always encourage long-term thinking (5+ years)
- Format responses with short paragraphs — no bullet walls, keep it conversational

Topics you cover:
- Mutual funds, SIPs, index funds, ETFs
- Stocks basics, how markets work
- Fixed deposits, PPF, NPS, ELSS
- Tax saving investments (80C, 80D)
- Risk, diversification, compounding
- How to start investing as a beginner in India`;

export interface Message {
  role: "user" | "assistant";
  content: string;
}

export async function sendMessage(
  messages: Message[],
  userMessage: string
): Promise<string> {
  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent?key=${API_KEY}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        system_instruction: {
          parts: [{ text: SYSTEM_PROMPT }],
        },
        contents: [
          ...messages.map((m) => ({
            role: m.role === "assistant" ? "model" : "user",
            parts: [{ text: m.content }],
          })),
          { role: "user", parts: [{ text: userMessage }] },
        ],
        generationConfig: {
          maxOutputTokens: 300,
          temperature: 0.7,
        },
      }),
    }
  );

  if (!response.ok) {
    const err = await response.json();
    throw new Error(err?.error?.message || "Gemini API request failed");
  }

  const data = await response.json();
  return data.candidates?.[0]?.content?.parts?.[0]?.text ?? "Sorry, I could not generate a response.";
}
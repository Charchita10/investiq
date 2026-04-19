import { useState, useCallback } from "react";
import { sendMessage, type Message } from "../lib/gemini";

export function useChat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Namaste! 👋 I'm InvestIQ, your personal investment guide. Whether you're just starting out or want to understand a specific concept, I'm here to help — in plain simple language, no jargon.\n\nWhat would you like to learn about today?",
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const sendUserMessage = useCallback(
    async (userInput: string) => {
      if (!userInput.trim() || isLoading) return;

      const userMessage: Message = { role: "user", content: userInput.trim() };

      // Add user message immediately so UI feels fast
      setMessages((prev) => [...prev, userMessage]);
      setIsLoading(true);
      setError(null);

      try {
        // Pass all previous messages (excluding the new one) for context
        // NEW — replace with this
const previousMessages = messages.filter((_, i) => {
  if (i === 0 && messages[0].role === "assistant") return false;
  return true;
});
const aiResponse = await sendMessage(previousMessages, userInput.trim());

        const assistantMessage: Message = {
          role: "assistant",
          content: aiResponse,
        };
        setMessages((prev) => [...prev, assistantMessage]);
      } catch (err) {
        const errorMsg =
          err instanceof Error ? err.message : "Something went wrong.";
        setError(errorMsg);
        // Remove the user message if AI failed
        setMessages((prev) => prev.slice(0, -1));
      } finally {
        setIsLoading(false);
      }
    },
    [messages, isLoading]
  );

  const clearChat = useCallback(() => {
    setMessages([
      {
        role: "assistant",
        content:
          "Chat cleared! What would you like to learn about investing today?",
      },
    ]);
    setError(null);
  }, []);

  return { messages, isLoading, error, sendUserMessage, clearChat };
}

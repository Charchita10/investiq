import { useState, useRef, useEffect } from "react";
import { useChat } from "../../hooks/useChat";
import styles from "./Chat.module.css";

const SUGGESTIONS = [
  "What is a mutual fund?",
  "How does SIP work?",
  "What is Nifty 50?",
  "SIP vs lumpsum — which is better?",
  "How do I start investing with ₹500/month?",
  "What is an index fund?",
  "How does compounding work?",
  "What is ELSS and how does it save tax?",
];

export function Chat() {
  const { messages, isLoading, error, sendUserMessage, clearChat } = useChat();
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto scroll to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleSend = () => {
    if (!input.trim()) return;
    sendUserMessage(input);
    setInput("");
    inputRef.current?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleSuggestion = (suggestion: string) => {
    sendUserMessage(suggestion);
    inputRef.current?.focus();
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>AI Investment Tutor</h1>
          <p className={styles.subtitle}>
            Ask anything about investing — explained in plain, simple language
          </p>
        </div>
        <button className={styles.clearBtn} onClick={clearChat}>
          Clear chat
        </button>
      </div>

      {/* Suggestion chips — shown only when chat is fresh */}
      {messages.length <= 1 && (
        <div className={styles.suggestions}>
          <p className={styles.suggestionsLabel}>Try asking:</p>
          <div className={styles.chips}>
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                className={styles.chip}
                onClick={() => handleSuggestion(s)}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Messages */}
      <div className={styles.messages}>
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`${styles.messageWrapper} ${
              msg.role === "user" ? styles.userWrapper : styles.aiWrapper
            }`}
          >
            {msg.role === "assistant" && (
              <div className={styles.aiAvatar}>IQ</div>
            )}
            <div
              className={`${styles.message} ${
                msg.role === "user" ? styles.userMessage : styles.aiMessage
              }`}
            >
              {msg.content.split("\n").map((line, i) => (
                <span key={i}>
                  {line}
                  {i < msg.content.split("\n").length - 1 && <br />}
                </span>
              ))}
            </div>
          </div>
        ))}

        {/* Loading indicator */}
        {isLoading && (
          <div className={`${styles.messageWrapper} ${styles.aiWrapper}`}>
            <div className={styles.aiAvatar}>IQ</div>
            <div className={`${styles.message} ${styles.aiMessage}`}>
              <div className={styles.typingDots}>
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          </div>
        )}

        {/* Error state */}
        {error && (
          <div className={styles.error}>
            <span>⚠️ {error}</span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input row */}
      <div className={styles.inputRow}>
        <input
          ref={inputRef}
          className={styles.input}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask anything about investing..."
          disabled={isLoading}
        />
        <button
          className={styles.sendBtn}
          onClick={handleSend}
          disabled={isLoading || !input.trim()}
        >
          {isLoading ? "..." : "Ask →"}
        </button>
      </div>
    </div>
  );
}

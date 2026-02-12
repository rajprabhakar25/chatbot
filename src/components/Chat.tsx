/// <reference types="vite/client" />
import React, { useRef, useState } from "react";
import "./Chat.css";

/* ✅ Type for each message */
type ChatMessage = {
  role: "user" | "bot";
  text: string;
};

const Chat: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const inputRef = useRef<HTMLInputElement>(null);

  /* ✅ Function to send message */
  const sendMessage = async (): Promise<void> => {
    if (!input.trim()) return;
    console.log("API URL:", import.meta.env.VITE_API_URL);
    // Add user message
    const newMessages: ChatMessage[] = [
      ...messages,
      { role: "user", text: input },
    ];

    setMessages(newMessages);
    setLoading(true);
    setInput("");

    try {
      // Call NestJS backend
      const res = await fetch(`${import.meta.env.VITE_API_URL}/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message: input }),
      });

      const data: { reply: string } = await res.json();

      // Add bot reply
      setMessages([...newMessages, { role: "bot", text: data.reply }]);
    } catch (error) {
      setMessages([
        ...newMessages,
        { role: "bot", text: "⚠️ Error connecting to server." },
      ]);
    }

    setLoading(false);
    setInput("");
  };

  return (
    <div className="chat-container">
      <h2 className="title">Raj AI Chatbot 🤖</h2>

      {/* Chat Messages */}
      <div className="chat-box">
        {messages.map((msg, index) => (
          <div key={index} className={`message ${msg.role}`}>
            {msg.text}
          </div>
        ))}

        {/* Typing Indicator */}
        {loading && (
          <div className="message bot typing">ChatBot is typing...</div>
        )}
      </div>

      {/* Input Section */}
      <div className="input-area">
        <input
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message..."
          onFocus={() => {
            setTimeout(() => {
              inputRef.current?.scrollIntoView({
                behavior: "smooth",
                block: "center",
              });
            }, 300);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") sendMessage();
          }}
        />

        <button onClick={sendMessage} disabled={loading}>
          Send
        </button>
      </div>
    </div>
  );
};

export default Chat;

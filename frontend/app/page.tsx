"use client";

import { useState, FormEvent, useRef, useEffect } from "react";
import { sendMessage } from "../libs/api";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface Message {
  text: string;
  sender: "user" | "bot";
}

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<null | HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (e: FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage: Message = { text: input, sender: "user" };
    setMessages((prev) => [...prev, userMessage]);
    const currentInput = input;
    setInput("");
    setIsLoading(true);

    try {
      const reply = await sendMessage(currentInput);
      const botMessage: Message = { text: reply, sender: "bot" };
      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      const errorMessage: Message = {
        text:
          error instanceof Error
            ? error.message
            : "Sorry, an unknown error occurred.",
        sender: "bot",
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-[#0b0b0f] text-gray-100 font-sans relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0b0b0f] via-[#0d0d13] to-[#0b0b0f] pointer-events-none"></div>

      <header className="bg-[#0d0d13]/70 backdrop-blur-md border-b border-[#1a1a25] p-4 sticky top-0 z-10 shadow-sm">
        <h1 className="text-2xl font-semibold text-center text-[#e5e7eb] tracking-wide">
          <span className="text-cyan-400">Xion</span>Chat
        </h1>
      </header>

      <main className="flex-1 overflow-y-auto p-6">
        <div className="max-w-3xl mx-auto space-y-6">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`flex items-end ${
                msg.sender === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-xs md:max-w-md lg:max-w-lg px-4 py-3 rounded-2xl backdrop-blur-md border text-sm leading-relaxed transition-all duration-200 ${
                  msg.sender === "user"
                    ? "bg-cyan-500/10 border-cyan-500/30 text-cyan-300 rounded-br-none shadow-[0_0_12px_rgba(34,211,238,0.2)]"
                    : "bg-[#121218]/80 border-[#1e1e2a] text-gray-200 rounded-bl-none shadow-[0_0_12px_rgba(255,255,255,0.05)]"
                }`}
              >
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {msg.text}
                </ReactMarkdown>
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex items-end justify-start">
              <div className="max-w-xs md:max-w-md lg:max-w-lg px-4 py-3 rounded-2xl bg-[#121218]/80 border border-[#1e1e2a] text-gray-200 rounded-bl-none shadow-[0_0_12px_rgba(255,255,255,0.05)]">
                <div className="flex items-center justify-center gap-2">
                  <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
                  <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse [animation-delay:0.2s]"></div>
                  <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse [animation-delay:0.4s]"></div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </main>

      <footer className="bg-[#0d0d13]/80 backdrop-blur-md border-t border-[#1a1a25] p-4 sticky bottom-0 z-10">
        <div className="max-w-3xl mx-auto">
          <form onSubmit={handleSend} className="flex gap-3 items-center">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 px-4 py-3 bg-[#11111a]/80 text-gray-100 border border-[#1a1a25] rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-400/50 placeholder-gray-500 transition-all"
              placeholder="Type your message..."
              disabled={isLoading}
              autoFocus
            />
            <button
              type="submit"
              className="px-6 py-3 bg-gradient-to-r from-cyan-400 to-blue-500 text-black font-semibold rounded-xl hover:opacity-90 disabled:opacity-50 transition-all shadow-[0_0_15px_rgba(34,211,238,0.4)]"
              disabled={isLoading || !input.trim()}
            >
              Send
            </button>
          </form>
        </div>
      </footer>
    </div>
  );
}

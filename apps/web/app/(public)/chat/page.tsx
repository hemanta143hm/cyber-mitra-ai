"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { useLang } from "@/components/LanguageProvider";

interface ChatMsg {
  role: "user" | "assistant";
  text: string;
}

export default function ChatPage() {
  const { lang } = useLang();
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      role: "assistant",
      text: "Namaste! I am Cyber Mitra AI. Ask me anything about online scams, UPI safety, or emergency first-aid in English, Hindi, or Odia.",
    },
  ]);

  async function sendMessage(e: React.FormEvent) {
    e.preventDefault();
    if (!input.trim()) return;
    const userMsg = input.trim();
    setMessages((prev) => [...prev, { role: "user", text: userMsg }]);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMsg, language: lang }),
      });
      const data = await res.json();
      setMessages((prev) => [...prev, { role: "assistant", text: data.reply }]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-2xl font-bold text-white">AI Cyber Mitra Chatbot</h1>
      <p className="mt-1 text-sm text-slate-400">
        Switch language from the top navbar (English / हिन्दी / ଓଡ଼ିଆ) anytime.
      </p>

      <div className="mt-6 flex h-[440px] flex-col rounded-2xl border border-slate-800 bg-slate-900/80">
        <div className="flex-1 space-y-3 overflow-y-auto p-4">
          {messages.map((m, idx) => (
            <div
              key={idx}
              className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm ${
                m.role === "user"
                  ? "ml-auto bg-sky-600 text-white"
                  : "bg-slate-800 text-slate-100"
              }`}
            >
              {m.text}
            </div>
          ))}
          {loading && <p className="text-xs text-slate-400">Cyber Mitra is thinking...</p>}
        </div>

        <form onSubmit={sendMessage} className="flex gap-2 border-t border-slate-800 p-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about a suspicious call, UPI link, or hacked account..."
            className="flex-1 rounded-xl border border-slate-700 bg-slate-950 px-4 py-2 text-sm text-white outline-none focus:border-sky-500"
          />
          <button
            disabled={loading}
            className="inline-flex items-center gap-1 rounded-xl bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-500"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>
      </div>
    </div>
  );
}

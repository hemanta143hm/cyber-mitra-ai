"use client";

import { useState } from "react";
import { RiskResultCard } from "@/components/RiskResultCard";
import type { ScanResult } from "@/lib/heuristics";

export default function EmailAnalyzerPage() {
  const [sender, setSender] = useState("");
  const [attachment, setAttachment] = useState("");
  const [bodyText, setBodyText] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ScanResult | null>(null);

  async function handleAnalyze(e: React.FormEvent) {
    e.preventDefault();
    if (!bodyText.trim()) return;
    setLoading(true);
    try {
      const res = await fetch("/api/scan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          scanType: "email",
          input: bodyText,
          meta: { sender, attachment },
        }),
      });
      setResult(await res.json());
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-2xl font-bold text-white">Email & Phishing Analyzer</h1>
      <p className="mt-1 text-sm text-slate-400">
        Inspect suspicious sender addresses, dangerous attachment names, and phishing urgency cues.
      </p>
      <form onSubmit={handleAnalyze} className="mt-6 space-y-4">
        <div className="grid gap-3 sm:grid-cols-2">
          <input
            type="text"
            value={sender}
            onChange={(e) => setSender(e.target.value)}
            placeholder="Sender email (e.g. bank-support@gmail.com)"
            className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm text-white outline-none focus:border-sky-500"
          />
          <input
            type="text"
            value={attachment}
            onChange={(e) => setAttachment(e.target.value)}
            placeholder="Attachment name (e.g. invoice.html or form.exe)"
            className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm text-white outline-none focus:border-sky-500"
          />
        </div>
        <textarea
          rows={5}
          value={bodyText}
          onChange={(e) => setBodyText(e.target.value)}
          placeholder="Paste the email subject and body here..."
          className="w-full rounded-xl border border-slate-700 bg-slate-900 p-4 text-sm text-white outline-none focus:border-sky-500"
        />
        <button
          disabled={loading}
          className="rounded-xl bg-sky-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-sky-500 disabled:opacity-50"
        >
          {loading ? "Analyzing..." : "Analyze Email"}
        </button>
      </form>
      <RiskResultCard result={result} />
    </div>
  );
}

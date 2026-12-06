"use client";

import { useState } from "react";
import { RiskResultCard } from "@/components/RiskResultCard";
import type { ScanResult } from "@/lib/heuristics";

export default function ScamDetectorPage() {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ScanResult | null>(null);

  async function handleScan(e: React.FormEvent) {
    e.preventDefault();
    if (!text.trim()) return;
    setLoading(true);
    try {
      const res = await fetch("/api/scan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ scanType: "scam_message", input: text }),
      });
      setResult(await res.json());
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-2xl font-bold text-white">AI Scam Detector</h1>
      <p className="mt-1 text-sm text-slate-400">
        Paste any suspicious SMS, WhatsApp message, or screenshot text to check for fraud signals.
      </p>

      <form onSubmit={handleScan} className="mt-6 space-y-4">
        <textarea
          rows={5}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Example: Dear customer, your SBI KYC is suspended. Click http://bit.ly/kyc-update within 24 hours..."
          className="w-full rounded-xl border border-slate-700 bg-slate-900 p-4 text-sm text-white outline-none focus:border-sky-500"
        />
        <button
          disabled={loading}
          className="rounded-xl bg-sky-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-sky-500 disabled:opacity-50"
        >
          {loading ? "Analyzing..." : "Analyze Message"}
        </button>
      </form>

      <RiskResultCard result={result} />
    </div>
  );
}

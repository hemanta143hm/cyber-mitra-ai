"use client";

import { useState } from "react";
import { RiskResultCard } from "@/components/RiskResultCard";
import type { ScanResult } from "@/lib/heuristics";

export default function JobScamCheckerPage() {
  const [recruiterEmail, setRecruiterEmail] = useState("");
  const [details, setDetails] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ScanResult | null>(null);

  async function handleCheck(e: React.FormEvent) {
    e.preventDefault();
    if (!details.trim()) return;
    setLoading(true);
    try {
      const res = await fetch("/api/scan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          scanType: "job_offer",
          input: details,
          meta: { recruiterEmail },
        }),
      });
      setResult(await res.json());
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-2xl font-bold text-white">Fake Job & Internship Detector</h1>
      <p className="mt-1 text-sm text-slate-400">
        Verify job offers, Telegram/WhatsApp tasks, and internship letters for registration-fee scams.
      </p>
      <form onSubmit={handleCheck} className="mt-6 space-y-4">
        <input
          type="email"
          value={recruiterEmail}
          onChange={(e) => setRecruiterEmail(e.target.value)}
          placeholder="Recruiter email (optional, e.g. hr.company@gmail.com)"
          className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm text-white outline-none focus:border-sky-500"
        />
        <textarea
          rows={5}
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          placeholder="Paste the job offer message, salary promise, or fee request..."
          className="w-full rounded-xl border border-slate-700 bg-slate-900 p-4 text-sm text-white outline-none focus:border-sky-500"
        />
        <button
          disabled={loading}
          className="rounded-xl bg-sky-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-sky-500 disabled:opacity-50"
        >
          {loading ? "Checking..." : "Check Job Offer"}
        </button>
      </form>
      <RiskResultCard result={result} />
    </div>
  );
}

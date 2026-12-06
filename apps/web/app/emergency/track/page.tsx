"use client";

import { useState } from "react";

export default function TrackCasePage() {
  const [caseNum, setCaseNum] = useState("CM-2026-104821");
  const [caseData, setCaseData] = useState<any>(null);
  const [error, setError] = useState("");

  async function lookup(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const res = await fetch(`/api/emergency?caseNumber=${encodeURIComponent(caseNum)}`);
    if (!res.ok) {
      setCaseData(null);
      setError("Case not found.");
      return;
    }
    const d = await res.json();
    setCaseData(d.caseItem);
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-2xl font-bold text-white">Track Emergency Case</h1>
      <form onSubmit={lookup} className="mt-4 flex gap-2">
        <input value={caseNum} onChange={(e) => setCaseNum(e.target.value)} className="flex-1 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm text-white" />
        <button className="rounded-xl bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white">Track</button>
      </form>
      {error && <p className="mt-4 text-sm text-red-400">{error}</p>}
      {caseData && (
        <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-900 p-5 space-y-3">
          <div className="flex justify-between">
            <h2 className="font-bold text-white">{caseData.caseNumber}: {caseData.title}</h2>
            <span className="text-xs uppercase text-amber-300">{caseData.status}</span>
          </div>
          <p className="text-xs text-slate-300">{caseData.aiSummary}</p>
          <div className="space-y-2 border-t border-slate-800 pt-3">
            {caseData.messages?.map((m: any, i: number) => (
              <div key={i} className="rounded-lg bg-slate-950 p-2.5 text-xs text-slate-200">
                <strong className="uppercase text-sky-400">{m.sender}:</strong> {m.text}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

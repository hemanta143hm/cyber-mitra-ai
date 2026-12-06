"use client";

import { AlertTriangle, CheckCircle2, ShieldAlert } from "lucide-react";
import type { ScanResult } from "@/lib/heuristics";

export function RiskResultCard({ result }: { result: ScanResult | null }) {
  if (!result) return null;

  const badgeColors: Record<string, string> = {
    critical: "bg-red-600/20 text-red-300 border-red-500/40",
    high: "bg-orange-600/20 text-orange-300 border-orange-500/40",
    medium: "bg-amber-600/20 text-amber-300 border-amber-500/40",
    low: "bg-sky-600/20 text-sky-300 border-sky-500/40",
    safe: "bg-emerald-600/20 text-emerald-300 border-emerald-500/40",
  };

  return (
    <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-900/90 p-5 shadow-lg">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          {result.riskScore >= 60 ? (
            <ShieldAlert className="h-6 w-6 text-red-400" />
          ) : result.riskScore >= 30 ? (
            <AlertTriangle className="h-6 w-6 text-amber-400" />
          ) : (
            <CheckCircle2 className="h-6 w-6 text-emerald-400" />
          )}
          <h3 className="text-lg font-semibold text-white">Risk Score: {result.riskScore}/100</h3>
        </div>
        <span className={`rounded-full border px-3 py-1 text-xs font-bold uppercase ${badgeColors[result.riskLevel]}`}>
          {result.riskLevel} Risk
        </span>
      </div>

      <p className="mt-3 text-sm text-slate-200">{result.summary}</p>

      {result.warningSigns.length > 0 && (
        <div className="mt-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Warning Signs</p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-red-200">
            {result.warningSigns.map((w, i) => (
              <li key={i}>{w}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Recommended Next Steps</p>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-emerald-200">
          {result.advice.map((a, i) => (
            <li key={i}>{a}</li>
          ))}
        </ul>
      </div>

      <p className="mt-4 text-[11px] text-slate-500">Analysis Engine: {result.engine}</p>
    </div>
  );
}

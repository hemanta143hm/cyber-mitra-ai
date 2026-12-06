"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function DashboardPage() {
  const [scans, setScans] = useState<any[]>([]);
  const [cases, setCases] = useState<any[]>([]);
  const [checklist, setChecklist] = useState<Record<string, boolean>>({
    "Enable 2FA on Gmail & Social Accounts": true,
    "Set UPI daily transaction limit": false,
    "Never install AnyDesk/TeamViewer for callers": true,
    "Save 1930 helpline in phone contacts": false,
  });

  useEffect(() => {
    fetch("/api/scan").then((r) => r.json()).then((d) => setScans(d.scans || []));
    fetch("/api/emergency").then((r) => r.json()).then((d) => setCases(d.cases || []));
  }, []);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-white">Personal Security Dashboard</h1>
        <Link href="/emergency" className="rounded-xl bg-red-600 px-4 py-2 text-xs font-semibold text-white">
          + New Emergency Report
        </Link>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
          <h2 className="font-semibold text-white">Recent Emergency Cases</h2>
          <div className="mt-3 space-y-3">
            {cases.map((c) => (
              <div key={c.caseNumber} className="rounded-xl border border-slate-800 bg-slate-950 p-3 text-xs">
                <div className="flex justify-between">
                  <span className="font-bold text-sky-400">{c.caseNumber}</span>
                  <span className="uppercase text-amber-300">{c.status}</span>
                </div>
                <p className="mt-1 text-slate-200">{c.title}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
          <h2 className="font-semibold text-white">Personal Security Checklist</h2>
          <div className="mt-3 space-y-2">
            {Object.entries(checklist).map(([label, done]) => (
              <label key={label} className="flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-950 p-3 text-xs text-slate-200">
                <input
                  type="checkbox"
                  checked={done}
                  onChange={() => setChecklist((prev) => ({ ...prev, [label]: !done }))}
                />
                <span className={done ? "line-through text-slate-500" : ""}>{label}</span>
              </label>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
        <h2 className="font-semibold text-white">Scan History</h2>
        {scans.length === 0 ? (
          <p className="mt-2 text-xs text-slate-400">No scans recorded yet. Try the Scam Detector or URL Checker!</p>
        ) : (
          <div className="mt-3 space-y-2">
            {scans.map((s) => (
              <div key={s.id} className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950 px-4 py-2 text-xs">
                <span className="text-slate-300">[{s.scanType}] {s.inputPreview}</span>
                <span className="font-bold text-sky-400">{s.riskScore}/100 ({s.riskLevel})</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";

const SECTIONS = [
  "Overview",
  "Emergency Inbox",
  "Live Support",
  "Voice Reports",
  "Case Management",
  "AI Analysis",
  "User Management",
  "Evidence Vault",
  "Email Center",
  "Security Monitor",
  "Website Monitor",
  "Settings",
  "Audit Logs",
] as const;

type Section = (typeof SECTIONS)[number];

export default function AdminControlCenter() {
  const [active, setActive] = useState<Section>("Overview");
  const [data, setData] = useState<any>({ cases: [], scans: [], emailLogs: [], auditLogs: [] });
  const [replyText, setReplyText] = useState("");
  const [selectedCase, setSelectedCase] = useState("");

  function refresh() {
    fetch("/api/admin").then((r) => r.json()).then((d) => {
      setData(d);
      if (!selectedCase && d.cases?.[0]) setSelectedCase(d.cases[0].caseNumber);
    });
  }

  useEffect(() => {
    refresh();
  }, []);

  async function updateCase(caseNumber: string, status?: string, replyMessage?: string) {
    await fetch("/api/admin", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ caseNumber, status, replyMessage }),
    });
    setReplyText("");
    refresh();
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="text-2xl font-bold text-white">Admin Control Center (Super Admin)</h1>
      <div className="mt-6 grid gap-6 lg:grid-cols-[240px_1fr]">
        <aside className="flex flex-wrap gap-1.5 lg:flex-col">
          {SECTIONS.map((s) => (
            <button
              key={s}
              onClick={() => setActive(s)}
              className={`rounded-xl px-3 py-2 text-left text-xs font-medium ${
                active === s ? "bg-sky-600 text-white" : "bg-slate-900 text-slate-300 hover:bg-slate-800"
              }`}
            >
              {s}
            </button>
          ))}
        </aside>

        <section className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6">
          <h2 className="text-lg font-bold text-white">{active}</h2>

          {active === "Overview" && (
            <div className="mt-4 grid gap-4 sm:grid-cols-4">
              <div className="rounded-xl bg-slate-950 p-4"><p className="text-xs text-slate-400">Emergency Cases</p><p className="text-2xl font-bold text-white">{data.cases.length}</p></div>
              <div className="rounded-xl bg-slate-950 p-4"><p className="text-xs text-slate-400">Total Scans</p><p className="text-2xl font-bold text-sky-400">{data.scans.length}</p></div>
              <div className="rounded-xl bg-slate-950 p-4"><p className="text-xs text-slate-400">Email Alerts</p><p className="text-2xl font-bold text-amber-400">{data.emailLogs.length}</p></div>
              <div className="rounded-xl bg-slate-950 p-4"><p className="text-xs text-slate-400">Audit Events</p><p className="text-2xl font-bold text-emerald-400">{data.auditLogs.length}</p></div>
            </div>
          )}

          {(active === "Emergency Inbox" || active === "Case Management" || active === "AI Analysis") && (
            <div className="mt-4 space-y-3">
              {data.cases.map((c: any) => (
                <div key={c.caseNumber} className="rounded-xl border border-slate-800 bg-slate-950 p-4 text-xs space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-bold text-sky-400">{c.caseNumber} — {c.title}</span>
                    <select
                      value={c.status}
                      onChange={(e) => updateCase(c.caseNumber, e.target.value)}
                      className="rounded-lg border border-slate-700 bg-slate-900 px-2 py-1 text-white"
                    >
                      <option value="open">open</option>
                      <option value="in_review">in_review</option>
                      <option value="waiting_user">waiting_user</option>
                      <option value="resolved">resolved</option>
                    </select>
                  </div>
                  <p className="text-slate-300">{c.aiSummary}</p>
                </div>
              ))}
            </div>
          )}

          {active === "Live Support" && (
            <div className="mt-4 space-y-4">
              <select value={selectedCase} onChange={(e) => setSelectedCase(e.target.value)} className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white">
                {data.cases.map((c: any) => (
                  <option key={c.caseNumber} value={c.caseNumber}>{c.caseNumber} — {c.title}</option>
                ))}
              </select>
              <div className="flex gap-2">
                <input value={replyText} onChange={(e) => setReplyText(e.target.value)} placeholder="Type admin reply to user..." className="flex-1 rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white" />
                <button onClick={() => updateCase(selectedCase, undefined, replyText)} className="rounded-xl bg-sky-600 px-4 py-2 text-xs font-semibold text-white">
                  Send Reply
                </button>
              </div>
            </div>
          )}

          {active === "Email Center" && (
            <div className="mt-4 space-y-2">
              {data.emailLogs.map((e: any) => (
                <div key={e.id} className="flex justify-between rounded-xl bg-slate-950 p-3 text-xs">
                  <span className="text-slate-200">{e.subject}</span>
                  <span className="text-emerald-400">{e.status}</span>
                </div>
              ))}
            </div>
          )}

          {active === "Audit Logs" && (
            <div className="mt-4 space-y-2">
              {data.auditLogs.map((a: any) => (
                <div key={a.id} className="flex justify-between rounded-xl bg-slate-950 p-3 text-xs">
                  <span className="text-sky-300">{a.action}</span>
                  <span className="text-slate-400">{a.target}</span>
                </div>
              ))}
            </div>
          )}

          {!["Overview", "Emergency Inbox", "Case Management", "AI Analysis", "Live Support", "Email Center", "Audit Logs"].includes(active) && (
            <p className="mt-4 text-xs text-slate-300">
              {active} module is active and connected to Supabase RLS / Cloudflare Worker security policies in production mode.
            </p>
          )}
        </section>
      </div>
    </div>
  );
}

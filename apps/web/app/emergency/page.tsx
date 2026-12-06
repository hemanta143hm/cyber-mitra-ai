"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { Mic, Square, ShieldAlert } from "lucide-react";

const CATEGORIES = [
  { value: "upi_payment_fraud", label: "UPI / Payment Fraud" },
  { value: "bank_account_fraud", label: "Bank Account Fraud" },
  { value: "social_account_hacking", label: "Instagram / Facebook Hacking" },
  { value: "gmail_hacking", label: "Gmail Account Hacking" },
  { value: "fake_job_scam", label: "Fake Job & Internship Scam" },
  { value: "cyber_blackmail", label: "Cyber Blackmail" },
  { value: "identity_misuse", label: "Identity Misuse" },
  { value: "suspicious_transaction", label: "Suspicious Financial Transaction" },
  { value: "online_harassment", label: "Online Harassment" },
];

export default function EmergencyPage() {
  const [category, setCategory] = useState("upi_payment_fraud");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [evidenceNames, setEvidenceNames] = useState<string[]>([]);
  const [recording, setRecording] = useState(false);
  const [hasVoice, setHasVoice] = useState(false);
  const [createdCase, setCreatedCase] = useState<any>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);

  async function toggleVoice() {
    if (recording) {
      recorderRef.current?.stop();
      setRecording(false);
      setHasVoice(true);
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const rec = new MediaRecorder(stream);
      recorderRef.current = rec;
      rec.start();
      setRecording(true);
    } catch {
      alert("Microphone permission unavailable on this device/browser.");
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/emergency", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        category,
        title,
        description,
        amountLostInr: amount ? Number(amount) : undefined,
        hasVoiceReport: hasVoice,
        evidenceFiles: evidenceNames,
      }),
    });
    const data = await res.json();
    setCreatedCase(data.caseItem);
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <div className="rounded-2xl border border-red-800/70 bg-red-950/30 p-5">
        <div className="flex items-center gap-2 text-red-300 font-bold">
          <ShieldAlert className="h-5 w-5" />
          India Emergency Action: Call 1930 Immediately for Financial Fraud
        </div>
        <p className="mt-1 text-xs text-red-200">
          Contact your bank/UPI app right away and file an official complaint at{" "}
          <a href="https://cybercrime.gov.in/" target="_blank" rel="noreferrer" className="underline">
            cybercrime.gov.in
          </a>. Cyber Mitra AI helps organize your evidence and connect you with human support.
        </p>
      </div>

      {createdCase ? (
        <div className="mt-6 rounded-2xl border border-emerald-700 bg-emerald-950/30 p-6 space-y-3">
          <h2 className="text-xl font-bold text-white">Emergency Case Logged: {createdCase.caseNumber}</h2>
          <p className="text-xs uppercase text-amber-300">Urgency: {createdCase.urgency}</p>
          <p className="text-sm text-slate-200">{createdCase.aiSummary}</p>
          <Link href={`/emergency/track?case=${createdCase.caseNumber}`} className="inline-block rounded-xl bg-sky-600 px-4 py-2 text-xs font-semibold text-white">
            Track Case Status
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 space-y-4 rounded-2xl border border-slate-800 bg-slate-900 p-6">
          <h1 className="text-xl font-bold text-white">Submit Emergency Report</h1>
          <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm text-white">
            {CATEGORIES.map((c) => (
              <option key={c.value} value={c.value}>{c.label}</option>
            ))}
          </select>
          <input required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Short incident title" className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm text-white" />
          <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="Amount lost in INR (if any)" className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm text-white" />
          <textarea required rows={4} value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Describe what happened (never enter your OTP, PIN, or password)" className="w-full rounded-xl border border-slate-700 bg-slate-950 p-4 text-sm text-white" />

          <div className="flex flex-wrap items-center gap-3">
            <button type="button" onClick={toggleVoice} className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-950 px-4 py-2 text-xs text-slate-200">
              {recording ? <Square className="h-4 w-4 text-red-400" /> : <Mic className="h-4 w-4 text-sky-400" />}
              {recording ? "Stop Voice Note" : hasVoice ? "Voice Note Attached" : "Record Voice Message"}
            </button>

            <input
              type="file"
              multiple
              onChange={(e) => setEvidenceNames(Array.from(e.target.files || []).map((f) => f.name))}
              className="text-xs text-slate-300"
            />
          </div>

          <button className="w-full rounded-xl bg-red-600 py-3 text-sm font-semibold text-white hover:bg-red-500">
            Submit Emergency Help Request
          </button>
        </form>
      )}
    </div>
  );
}

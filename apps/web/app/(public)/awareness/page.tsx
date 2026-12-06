"use client";

import { useState } from "react";

const LESSONS = [
  {
    title: "Golden Rule of UPI",
    body: "You NEVER need to enter your UPI PIN or scan a QR code to RECEIVE money. Entering a PIN always deducts money.",
  },
  {
    title: "Screen-Sharing Trap",
    body: "Scammers posing as bank or telecom support ask you to install AnyDesk, TeamViewer, or QuickSupport. Never install them for strangers.",
  },
  {
    title: "Digital Arrest & Fake Police Calls",
    body: "Indian police and CBI never conduct arrests or demand money over WhatsApp/Skype video calls. Hang up and verify with 1930.",
  },
];

const QUIZ = [
  {
    q: "Someone sends you a QR code on OLX to 'send' you ₹5,000 for your old phone. What should you do?",
    options: ["Scan it and enter UPI PIN", "Refuse—scanning a pay QR deducts money", "Share OTP instead"],
    answer: 1,
  },
  {
    q: "What is the official national cybercrime helpline number in India for financial fraud?",
    options: ["1930", "1000", "1800-000"],
    answer: 0,
  },
];

export default function AwarenessPage() {
  const [selected, setSelected] = useState<Record<number, number>>({});

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="text-2xl font-bold text-white">Cyber Awareness Academy</h1>
      <p className="mt-1 text-sm text-slate-400">Practical lessons and quick quizzes to stay ahead of fraudsters.</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {LESSONS.map((l, i) => (
          <div key={i} className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
            <h3 className="font-semibold text-sky-300">{l.title}</h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-300">{l.body}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 rounded-2xl border border-slate-800 bg-slate-900/80 p-6">
        <h2 className="text-lg font-bold text-white">Quick Safety Quiz</h2>
        <div className="mt-4 space-y-6">
          {QUIZ.map((item, qIdx) => (
            <div key={qIdx}>
              <p className="text-sm font-medium text-white">{qIdx + 1}. {item.q}</p>
              <div className="mt-2 space-y-2">
                {item.options.map((opt, oIdx) => {
                  const chosen = selected[qIdx] === oIdx;
                  const isCorrect = oIdx === item.answer;
                  return (
                    <button
                      key={oIdx}
                      onClick={() => setSelected((prev) => ({ ...prev, [qIdx]: oIdx }))}
                      className={`block w-full rounded-xl border px-4 py-2 text-left text-xs ${
                        chosen
                          ? isCorrect
                            ? "border-emerald-500 bg-emerald-950/50 text-emerald-200"
                            : "border-red-500 bg-red-950/50 text-red-200"
                          : "border-slate-700 bg-slate-950 text-slate-300 hover:border-slate-500"
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

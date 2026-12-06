"use client";
import { useState } from "react";

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="text-2xl font-bold text-white">Contact Us</h1>
      <p className="mt-1 text-sm text-slate-400">For urgent fraud, please use the Emergency Help Center instead.</p>
      {sent ? (
        <div className="mt-6 rounded-xl border border-emerald-700 bg-emerald-950/40 p-4 text-sm text-emerald-200">
          Your message has been logged for admin review.
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
          className="mt-6 space-y-4"
        >
          <input required placeholder="Your Name" className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm text-white" />
          <input required type="email" placeholder="Your Email" className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm text-white" />
          <textarea required rows={4} placeholder="How can we help?" className="w-full rounded-xl border border-slate-700 bg-slate-900 p-4 text-sm text-white" />
          <button className="rounded-xl bg-sky-600 px-6 py-2.5 text-sm font-semibold text-white">Send Message</button>
        </form>
      )}
    </div>
  );
}

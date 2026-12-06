"use client";

import { useState } from "react";
import jsQR from "jsqr";
import { RiskResultCard } from "@/components/RiskResultCard";
import type { ScanResult } from "@/lib/heuristics";

export default function QrSafetyPage() {
  const [payload, setPayload] = useState("");
  const [decodeNote, setDecodeNote] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ScanResult | null>(null);

  function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;
        ctx.drawImage(img, 0, 0);
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const code = jsQR(imageData.data, imageData.width, imageData.height);
        if (code?.data) {
          setPayload(code.data);
          setDecodeNote("QR decoded successfully from image.");
        } else {
          setDecodeNote("Could not detect a clear QR code in that image. You can paste the QR text/URL manually below.");
        }
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  }

  async function handleCheck(e: React.FormEvent) {
    e.preventDefault();
    if (!payload.trim()) return;
    setLoading(true);
    try {
      const res = await fetch("/api/scan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ scanType: "qr_code", input: payload }),
      });
      setResult(await res.json());
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-2xl font-bold text-white">QR Code Safety Checker</h1>
      <p className="mt-1 text-sm text-slate-400">
        Upload a QR screenshot or paste a decoded QR payload (`upi://pay?...` or URL) before scanning with your payment app.
      </p>

      <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
        <label className="block text-xs font-semibold uppercase text-slate-400">Upload QR Image (PNG/JPG)</label>
        <input
          type="file"
          accept="image/*"
          onChange={handleImageUpload}
          className="mt-2 block w-full text-xs text-slate-300 file:mr-3 file:rounded-lg file:border-0 file:bg-sky-600 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-white"
        />
        {decodeNote && <p className="mt-2 text-xs text-sky-300">{decodeNote}</p>}
      </div>

      <form onSubmit={handleCheck} className="mt-4 space-y-4">
        <input
          type="text"
          value={payload}
          onChange={(e) => setPayload(e.target.value)}
          placeholder="upi://pay?pa=scammer@upi&am=2500 or https://..."
          className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm text-white outline-none focus:border-sky-500"
        />
        <button
          disabled={loading}
          className="rounded-xl bg-sky-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-sky-500 disabled:opacity-50"
        >
          {loading ? "Checking..." : "Verify QR Safety"}
        </button>
      </form>
      <RiskResultCard result={result} />
    </div>
  );
}

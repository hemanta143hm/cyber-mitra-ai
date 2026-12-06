import { NextResponse } from "next/server";
import { runDeterministicScan, type ScanType } from "@/lib/heuristics";
import { askGemini } from "@/lib/gemini";
import { readLocalDB, writeLocalDB } from "@/lib/localStore";

export async function POST(req: Request) {
  const body = (await req.json()) as {
    scanType?: ScanType;
    input?: string;
    meta?: Record<string, string>;
  };

  if (!body.scanType || !body.input) {
    return NextResponse.json({ error: "scanType and input are required" }, { status: 400 });
  }

  const workerUrl = process.env.NEXT_PUBLIC_API_URL;
  if (workerUrl) {
    try {
      const r = await fetch(`${workerUrl}/api/scan`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (r.ok) return NextResponse.json(await r.json());
    } catch {
      // Fallback to local engine if worker unreachable
    }
  }

  const result = runDeterministicScan(body.scanType, body.input, body.meta);
  const aiSummary = await askGemini(
    "You are Cyber Mitra AI. Analyze this input for cyber fraud/phishing risk in 2 concise sentences. Never ask for OTP, PIN, or passwords.",
    `Type: ${body.scanType}\nContent: ${body.input}`
  );

  if (aiSummary) {
    result.summary = aiSummary;
    result.engine = "gemini+heuristics";
  }

  const db = readLocalDB();
  db.scans.unshift({
    id: `scan-${Date.now()}`,
    scanType: body.scanType,
    inputPreview: body.input.slice(0, 80),
    riskScore: result.riskScore,
    riskLevel: result.riskLevel,
    createdAt: new Date().toISOString(),
  });
  db.scans = db.scans.slice(0, 50);
  writeLocalDB(db);

  return NextResponse.json(result);
}

export async function GET() {
  const db = readLocalDB();
  return NextResponse.json({ scans: db.scans });
}

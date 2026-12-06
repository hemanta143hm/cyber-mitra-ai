import { NextResponse } from "next/server";
import { askGemini } from "@/lib/gemini";
import { readLocalDB, writeLocalDB, type LocalCase } from "@/lib/localStore";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const caseNumber = searchParams.get("caseNumber");
  const db = readLocalDB();

  if (caseNumber) {
    const found = db.cases.find((c) => c.caseNumber.toLowerCase() === caseNumber.toLowerCase());
    if (!found) return NextResponse.json({ error: "Case not found" }, { status: 404 });
    return NextResponse.json({ caseItem: found });
  }
  return NextResponse.json({ cases: db.cases });
}

export async function POST(req: Request) {
  const body = (await req.json()) as {
    category: string;
    title: string;
    description: string;
    amountLostInr?: number;
    hasVoiceReport?: boolean;
    evidenceFiles?: string[];
  };

  if (!body.category || !body.description) {
    return NextResponse.json({ error: "category and description are required" }, { status: 400 });
  }

  const caseNumber = `CM-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`;
  const isCritical =
    body.category === "upi_payment_fraud" ||
    body.category === "bank_account_fraud" ||
    body.category === "cyber_blackmail" ||
    (body.amountLostInr || 0) > 0;

  const urgency = isCritical ? "critical" : "high";

  const aiSummary =
    (await askGemini(
      "Summarize this cyber emergency in 2 concise sentences and list immediate evidence-preservation steps. Remind financial victims to call 1930.",
      `Category: ${body.category}\nTitle: ${body.title}\nDescription: ${body.description}`
    )) ||
    "Emergency case triaged. Preserve screenshots, transaction IDs/UTRs, and caller numbers. For financial fraud, call 1930 immediately and file on cybercrime.gov.in.";

  const newCase: LocalCase = {
    id: `case-${Date.now()}`,
    caseNumber,
    category: body.category,
    title: body.title || body.category,
    description: body.description,
    urgency,
    status: "open",
    amountLostInr: body.amountLostInr,
    reported1930: false,
    aiSummary,
    hasVoiceReport: Boolean(body.hasVoiceReport),
    evidenceFiles: body.evidenceFiles || [],
    messages: [
      {
        sender: "system",
        text: `Case ${caseNumber} logged (${urgency.toUpperCase()}). Admin email alert dispatched.`,
        createdAt: new Date().toISOString(),
      },
    ],
    createdAt: new Date().toISOString(),
  };

  const db = readLocalDB();
  db.cases.unshift(newCase);
  db.emailLogs.unshift({
    id: `mail-${Date.now()}`,
    eventType: isCritical ? "critical_ai_classification" : "new_emergency_report",
    subject: `[${urgency.toUpperCase()}] New Emergency ${caseNumber}: ${body.category}`,
    status: process.env.RESEND_API_KEY ? "queued" : "logged_local_mode",
    createdAt: new Date().toISOString(),
  });
  writeLocalDB(db);

  return NextResponse.json({ caseItem: newCase });
}

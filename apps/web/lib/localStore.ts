import fs from "fs";
import path from "path";

export interface LocalCase {
  id: string;
  caseNumber: string;
  category: string;
  title: string;
  description: string;
  urgency: "low" | "medium" | "high" | "critical";
  status: "open" | "in_review" | "waiting_user" | "resolved" | "closed";
  amountLostInr?: number;
  reported1930: boolean;
  aiSummary: string;
  hasVoiceReport: boolean;
  evidenceFiles: string[];
  messages: { sender: "user" | "admin" | "system"; text: string; createdAt: string }[];
  createdAt: string;
}

export interface LocalScan {
  id: string;
  scanType: string;
  inputPreview: string;
  riskScore: number;
  riskLevel: string;
  createdAt: string;
}

export interface LocalEmailLog {
  id: string;
  eventType: string;
  subject: string;
  status: string;
  createdAt: string;
}

export interface LocalDB {
  cases: LocalCase[];
  scans: LocalScan[];
  emailLogs: LocalEmailLog[];
  auditLogs: { id: string; action: string; target: string; createdAt: string }[];
}

const DB_PATH = path.join(process.cwd(), ".cyber-mitra-local-db.json");

const DEFAULT_DB: LocalDB = {
  cases: [
    {
      id: "demo-1",
      caseNumber: "CM-2026-104821",
      category: "upi_payment_fraud",
      title: "Fake Electricity Bill UPI Collect Request",
      description: "Received SMS claiming power disconnection tonight and asked to pay Rs 1,450 via UPI link.",
      urgency: "critical",
      status: "in_review",
      amountLostInr: 1450,
      reported1930: true,
      aiSummary: "High-probability utility-bill impersonation fraud. User advised to freeze UPI channel and preserve SMS/UTR.",
      hasVoiceReport: false,
      evidenceFiles: ["sms_screenshot.png"],
      messages: [
        {
          sender: "system",
          text: "Case created. Priority set to CRITICAL. Reminder: Call 1930 & report at cybercrime.gov.in.",
          createdAt: new Date().toISOString(),
        },
        {
          sender: "admin",
          text: "Hello, I have reviewed your case. Please keep your bank UTR number ready for your 1930 complaint.",
          createdAt: new Date().toISOString(),
        },
      ],
      createdAt: new Date().toISOString(),
    },
  ],
  scans: [],
  emailLogs: [
    {
      id: "mail-1",
      eventType: "critical_ai_classification",
      subject: "[CRITICAL] New Cyber Emergency CM-2026-104821: upi_payment_fraud",
      status: "logged_local_mode",
      createdAt: new Date().toISOString(),
    },
  ],
  auditLogs: [
    {
      id: "audit-1",
      action: "CASE_STATUS_UPDATED",
      target: "CM-2026-104821 -> in_review",
      createdAt: new Date().toISOString(),
    },
  ],
};

export function readLocalDB(): LocalDB {
  try {
    if (!fs.existsSync(DB_PATH)) {
      fs.writeFileSync(DB_PATH, JSON.stringify(DEFAULT_DB, null, 2));
      return DEFAULT_DB;
    }
    return JSON.parse(fs.readFileSync(DB_PATH, "utf-8")) as LocalDB;
  } catch {
    return DEFAULT_DB;
  }
}

export function writeLocalDB(db: LocalDB): void {
  try {
    fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2));
  } catch {
    // ignore in read-only environments
  }
}

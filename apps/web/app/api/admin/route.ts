import { NextResponse } from "next/server";
import { readLocalDB, writeLocalDB } from "@/lib/localStore";

export async function GET() {
  const db = readLocalDB();
  return NextResponse.json({
    cases: db.cases,
    scans: db.scans,
    emailLogs: db.emailLogs,
    auditLogs: db.auditLogs,
  });
}

export async function PATCH(req: Request) {
  const body = (await req.json()) as {
    caseNumber: string;
    status?: "open" | "in_review" | "waiting_user" | "resolved" | "closed";
    replyMessage?: string;
  };

  const db = readLocalDB();
  const target = db.cases.find((c) => c.caseNumber === body.caseNumber);
  if (!target) {
    return NextResponse.json({ error: "Case not found" }, { status: 404 });
  }

  if (body.status) {
    target.status = body.status;
    db.auditLogs.unshift({
      id: `audit-${Date.now()}`,
      action: "CASE_STATUS_UPDATED",
      target: `${body.caseNumber} -> ${body.status}`,
      createdAt: new Date().toISOString(),
    });
  }

  if (body.replyMessage) {
    target.messages.push({
      sender: "admin",
      text: body.replyMessage,
      createdAt: new Date().toISOString(),
    });
    db.auditLogs.unshift({
      id: `audit-${Date.now()}-msg`,
      action: "ADMIN_REPLY_SENT",
      target: body.caseNumber,
      createdAt: new Date().toISOString(),
    });
  }

  writeLocalDB(db);
  return NextResponse.json({ caseItem: target });
}

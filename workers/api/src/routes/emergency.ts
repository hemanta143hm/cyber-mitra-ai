import type { Env } from "../types";
import { jsonResponse } from "../middleware/securityHeaders";
import { callGeminiJSON } from "../ai/gemini";
import { sendAdminEmailAlert } from "../notifications/email";

export async function handleEmergencyCreate(request: Request, env: Env): Promise<Response> {
  const body = (await request.json()) as {
    category: string;
    title: string;
    description: string;
    amountLostInr?: number;
    hasVoiceReport?: boolean;
  };

  if (!body.category || !body.description) {
    return jsonResponse({ error: "category and description are required" }, 400);
  }

  const caseNumber = `CM-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`;
  const isCritical =
    body.category === "upi_payment_fraud" ||
    body.category === "bank_account_fraud" ||
    body.category === "cyber_blackmail" ||
    (body.amountLostInr || 0) > 0;

  const urgency = isCritical ? "critical" : "high";
  const aiSummary = await callGeminiJSON(
    env,
    "Triage this Indian cyber emergency case. Give a 2-sentence summary and remind financial fraud victims to call 1930 and report at cybercrime.gov.in.",
    `Category: ${body.category}\nTitle: ${body.title}\nDescription: ${body.description}`
  );

  await sendAdminEmailAlert(env, {
    eventType: isCritical ? "critical_ai_classification" : "new_emergency_report",
    idempotencyKey: `case-${caseNumber}`,
    subject: `[${urgency.toUpperCase()}] New Cyber Emergency ${caseNumber}: ${body.category}`,
    htmlBody: `<h2>New Emergency Case: ${caseNumber}</h2><p><strong>Category:</strong> ${body.category}</p><p><strong>Urgency:</strong> ${urgency}</p><p>${body.description}</p>`,
  });

  return jsonResponse({
    caseNumber,
    urgency,
    status: "open",
    aiSummary:
      aiSummary ||
      "Case logged for human admin review. For financial/UPI fraud, call 1930 immediately and file a report at cybercrime.gov.in.",
    indiaEmergencyGuidance: {
      helpline: "1930",
      portal: "https://cybercrime.gov.in/",
      disclaimer: "Cyber Mitra AI is a private support platform, not a police or government agency.",
    },
  });
}

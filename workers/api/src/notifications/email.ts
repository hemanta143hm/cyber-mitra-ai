import type { Env } from "../types";

export interface EmailEventPayload {
  eventType:
    | "new_emergency_report"
    | "critical_ai_classification"
    | "new_user_message"
    | "new_voice_report"
    | "new_contact_request"
    | "new_case_created"
    | "suspicious_admin_login";
  idempotencyKey: string;
  subject: string;
  htmlBody: string;
}

const sentKeys = new Set<string>();

export async function sendAdminEmailAlert(env: Env, payload: EmailEventPayload): Promise<{ status: string; provider: string }> {
  if (sentKeys.has(payload.idempotencyKey)) {
    return { status: "deduplicated", provider: env.EMAIL_PROVIDER || "resend" };
  }
  sentKeys.add(payload.idempotencyKey);

  const recipient = env.ADMIN_ALERT_EMAIL;
  const from = env.EMAIL_FROM || "alerts@cybermitra.local";
  if (!recipient) {
    return { status: "skipped_no_recipient", provider: "none" };
  }

  if (env.EMAIL_PROVIDER === "brevo" && env.BREVO_API_KEY) {
    const res = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "api-key": env.BREVO_API_KEY,
      },
      body: JSON.stringify({
        sender: { email: from, name: "Cyber Mitra AI Alerts" },
        to: [{ email: recipient }],
        subject: payload.subject,
        htmlContent: payload.htmlBody,
      }),
    });
    return { status: res.ok ? "sent" : "failed", provider: "brevo" };
  }

  if (env.RESEND_API_KEY) {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from,
        to: [recipient],
        subject: payload.subject,
        html: payload.htmlBody,
      }),
    });
    return { status: res.ok ? "sent" : "failed", provider: "resend" };
  }

  return { status: "logged_no_api_key", provider: "mock" };
}

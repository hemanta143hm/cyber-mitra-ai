import type { Env } from "../types";
import { jsonResponse } from "../middleware/securityHeaders";
import { callGeminiJSON } from "../ai/gemini";

export async function handleChat(request: Request, env: Env): Promise<Response> {
  const body = (await request.json()) as { message?: string; language?: "en" | "hi" | "or" };
  if (!body.message) {
    return jsonResponse({ error: "message is required" }, 400);
  }

  const langMap = { en: "English", hi: "Hindi", or: "Odia" };
  const langName = langMap[body.language || "en"];

  const aiReply = await callGeminiJSON(
    env,
    `You are Cyber Mitra AI, a helpful Indian cyber safety assistant. Reply in ${langName}. Never ask for OTP, UPI PIN, CVV, or passwords. For financial fraud, always mention calling 1930 and reporting at cybercrime.gov.in.`,
    body.message
  );

  const fallback =
    body.language === "hi"
      ? "सुरक्षित रहें: कभी भी OTP, UPI PIN या CVV साझा न करें। यदि ऑनलाइन धोखाधड़ी हुई है, तो तुरंत 1930 पर कॉल करें और cybercrime.gov.in पर रिपोर्ट करें।"
      : body.language === "or"
      ? "ସୁରକ୍ଷିତ ରୁହନ୍ତୁ: କେବେବି OTP, UPI PIN କିମ୍ବା CVV ସେୟାର କରନ୍ତୁ ନାହିଁ। ଅନଲାଇନ୍ ଠକେଇ ହେଲେ ତୁରନ୍ତ 1930 କୁ କଲ୍ କରନ୍ତୁ ଏବଂ cybercrime.gov.in ରେ ରିପୋର୍ଟ କରନ୍ତୁ।"
      : "Stay safe: Never share your OTP, UPI PIN, or CVV. If you have experienced financial fraud, call 1930 immediately and report at cybercrime.gov.in.";

  return jsonResponse({
    reply: aiReply || fallback,
    language: body.language || "en",
  });
}

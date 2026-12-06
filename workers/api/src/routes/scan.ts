import type { Env, ScanType } from "../types";
import { jsonResponse } from "../middleware/securityHeaders";
import { runDeterministicScan } from "../security/heuristics";
import { callGeminiJSON } from "../ai/gemini";

export async function handleScan(request: Request, env: Env): Promise<Response> {
  const body = (await request.json()) as {
    scanType?: ScanType;
    input?: string;
    meta?: Record<string, string>;
  };

  if (!body.scanType || !body.input) {
    return jsonResponse({ error: "scanType and input are required" }, 400);
  }

  const base = runDeterministicScan(body.scanType, body.input, body.meta);
  const aiText = await callGeminiJSON(
    env,
    "You are Cyber Mitra AI. Analyze the input for fraud/phishing indicators in 2 concise sentences and list 2 practical safety steps. Never ask for OTP, PIN, or passwords.",
    `ScanType: ${body.scanType}\nInput: ${body.input}`
  );

  if (aiText) {
    base.summary = aiText.slice(0, 500);
    base.engine = "gemini+heuristics";
  }

  return jsonResponse(base);
}

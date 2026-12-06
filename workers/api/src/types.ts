export interface Env {
  APP_NAME: string;
  GEMINI_API_KEY?: string;
  GEMINI_MODEL?: string;
  SUPABASE_URL?: string;
  SUPABASE_SERVICE_ROLE_KEY?: string;
  EMAIL_PROVIDER?: string;
  RESEND_API_KEY?: string;
  BREVO_API_KEY?: string;
  EMAIL_FROM?: string;
  ADMIN_ALERT_EMAIL?: string;
  JWT_SIGNING_SECRET?: string;
}

export type ScanType = "scam_message" | "url" | "job_offer" | "qr_code" | "email";
export type RiskLevel = "safe" | "low" | "medium" | "high" | "critical";

export interface ScanResult {
  scanType: ScanType;
  riskScore: number;
  riskLevel: RiskLevel;
  summary: string;
  warningSigns: string[];
  advice: string[];
  engine: "gemini+heuristics" | "heuristics_fallback";
}

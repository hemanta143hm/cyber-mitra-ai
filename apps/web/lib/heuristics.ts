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

function scoreToLevel(score: number): RiskLevel {
  if (score >= 80) return "critical";
  if (score >= 60) return "high";
  if (score >= 35) return "medium";
  if (score >= 15) return "low";
  return "safe";
}

export function maskSensitivePII(text: string): string {
  return text
    .replace(/\b\d{12,16}\b/g, "[MASKED_NUMBER]")
    .replace(/\b\d{4,6}\b(?=\s*(otp|pin|cvv))/gi, "[MASKED_OTP]");
}

export function runDeterministicScan(
  scanType: ScanType,
  input: string,
  meta?: Record<string, string>
): ScanResult {
  const lower = input.toLowerCase();
  const warnings: string[] = [];
  let score = 5;

  if (scanType === "scam_message") {
    if (/(kyc|pan card|aadhaar|account.*block|suspend|verify immediately|24 hours|electricity.*disconnect)/i.test(lower)) {
      score += 35;
      warnings.push("Urgent KYC, bill disconnection, or account-suspension threat detected.");
    }
    if (/(lottery|prize|won rs|crore|jackpot|gift voucher|cashback claim)/i.test(lower)) {
      score += 35;
      warnings.push("Unrealistic prize, cashback, or lottery claim detected.");
    }
    if (/(upi|paytm|phonepe|gpay|pin|otp|cvv|anydesk|teamviewer|quicksupport)/i.test(lower)) {
      score += 35;
      warnings.push("Requests sensitive banking/UPI action or remote screen-sharing app.");
    }
    if (/https?:\/\/(bit\.ly|tinyurl|t\.co|rb\.gy|shorturl)/i.test(lower)) {
      score += 20;
      warnings.push("Contains a shortened URL hiding the real destination.");
    }
  } else if (scanType === "url") {
    if (/^http:\/\//i.test(input.trim())) {
      score += 25;
      warnings.push("Uses unencrypted HTTP instead of HTTPS.");
    }
    if (/https?:\/\/\d{1,3}(\.\d{1,3}){3}/i.test(input)) {
      score += 45;
      warnings.push("Uses a raw IP address instead of a legitimate domain name.");
    }
    if (/(sbi-|hdfc-|icici-|axis-|paytm-|upi-|gov-in|nic-in|kyc-update|verify-login|secure-bank)/i.test(lower)) {
      score += 40;
      warnings.push("Lookalike or brand-impersonation domain pattern detected.");
    }
    if (/\.(xyz|top|tk|ml|ga|cf|gq|click|loan|buzz)(\/|$)/i.test(lower)) {
      score += 25;
      warnings.push("High-risk or frequently abused top-level domain.");
    }
  } else if (scanType === "job_offer") {
    if (/(registration fee|security deposit|processing fee|training fee|pay.*rs|upi.*join|refundable deposit)/i.test(lower)) {
      score += 50;
      warnings.push("Asks for a registration, training, or security fee (classic job scam indicator).");
    }
    if (/(telegram|whatsapp only|no interview|earn 5000 daily|work from home.*instant|like youtube video)/i.test(lower)) {
      score += 30;
      warnings.push("Promises unrealistic daily payouts or conducts hiring solely via Telegram/WhatsApp.");
    }
    if (meta?.recruiterEmail && /@(gmail\.com|yahoo\.com|outlook\.com|hotmail\.com)$/i.test(meta.recruiterEmail)) {
      score += 20;
      warnings.push("Recruiter uses a free personal email address instead of an official corporate domain.");
    }
  } else if (scanType === "qr_code") {
    if (lower.startsWith("upi://pay")) {
      score += 40;
      warnings.push("UPI Payment QR: Entering your UPI PIN always DEDUCTS money—you never need a PIN to receive money.");
      if (/am=\d+/.test(lower)) {
        score += 25;
        warnings.push("Pre-filled payment amount detected in QR code.");
      }
    } else if (/^https?:\/\//i.test(lower)) {
      const urlRes = runDeterministicScan("url", input);
      score = Math.max(score, urlRes.riskScore);
      warnings.push(...urlRes.warningSigns);
    } else {
      warnings.push("Non-URL QR payload detected. Verify content carefully before taking action.");
    }
  } else if (scanType === "email") {
    const sender = (meta?.sender || "").toLowerCase();
    const attachment = (meta?.attachment || "").toLowerCase();
    if (/\.(exe|scr|bat|vbs|js|iso|html|hta|zip|rar)$/i.test(attachment)) {
      score += 40;
      warnings.push("Potentially dangerous or executable attachment extension detected.");
    }
    if (sender && /(support|security|bank|hr|alert).*@(gmail|yahoo|outlook|mail\.ru)/i.test(sender)) {
      score += 35;
      warnings.push("Sender claims official authority while using a free/unverified email provider.");
    }
    if (/(urgent|suspend|unauthorized login|click below|reset password immediately|verify account)/i.test(lower)) {
      score += 25;
      warnings.push("High-pressure phishing urgency language detected.");
    }
  }

  const finalScore = Math.min(100, score);
  const riskLevel = scoreToLevel(finalScore);
  const advice =
    finalScore >= 60
      ? [
          "Do NOT click links, scan payment QRs, or share OTP/UPI PIN.",
          "Block the sender and save screenshots as evidence.",
          "If financial loss occurred, call 1930 immediately and report on cybercrime.gov.in.",
        ]
      : finalScore >= 30
      ? [
          "Verify independently via the official bank/company app or website.",
          "Never install remote-access apps (AnyDesk, TeamViewer) on someone's call.",
        ]
      : [
          "No major red flags detected, though you should always verify before sending money or personal data.",
        ];

  return {
    scanType,
    riskScore: finalScore,
    riskLevel,
    summary:
      warnings.length > 0
        ? `Detected ${warnings.length} potential risk indicator(s).`
        : "No obvious fraud indicators detected by baseline security rules.",
    warningSigns: warnings,
    advice,
    engine: "heuristics_fallback",
  };
}

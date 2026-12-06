import type { RiskLevel, ScanResult, ScanType } from "../types";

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

export function runDeterministicScan(scanType: ScanType, input: string, meta?: Record<string, string>): ScanResult {
  const lower = input.toLowerCase();
  const warnings: string[] = [];
  let score = 5;

  if (scanType === "scam_message") {
    if (/(kyc|pan card|aadhaar|account.*block|suspend|verify immediately|24 hours)/i.test(lower)) {
      score += 35;
      warnings.push("Urgent KYC/account suspension threat detected.");
    }
    if (/(lottery|prize|won rs|crore|jackpot|gift voucher|cashback claim)/i.test(lower)) {
      score += 35;
      warnings.push("Unrealistic prize or lottery claim detected.");
    }
    if (/(upi|paytm|phonepe|gpay|pin|otp|cvv|anydesk|teamviewer|quicksupport)/i.test(lower)) {
      score += 35;
      warnings.push("Requests sensitive banking/UPI action or remote screen-sharing app.");
    }
    if (/https?:\/\/(bit\.ly|tinyurl|t\.co|rb\.gy|shorturl)/i.test(lower)) {
      score += 20;
      warnings.push("Contains shortened URL hiding the final destination.");
    }
  } else if (scanType === "url") {
    if (/^http:\/\//i.test(input.trim())) {
      score += 25;
      warnings.push("Website uses insecure HTTP instead of HTTPS.");
    }
    if (/https?:\/\/\d{1,3}(\.\d{1,3}){3}/i.test(input)) {
      score += 45;
      warnings.push("URL uses a raw IP address instead of a registered domain.");
    }
    if (/(sbi-|hdfc-|icici-|axis-|paytm-|upi-|gov-in|nic-in|kyc-update|verify-login)/i.test(lower)) {
      score += 40;
      warnings.push("Possible lookalike or impersonation domain pattern.");
    }
    if (/\.(xyz|top|tk|ml|ga|cf|gq|click|loan|buzz)(\/|$)/i.test(lower)) {
      score += 25;
      warnings.push("High-risk or frequently abused top-level domain.");
    }
  } else if (scanType === "job_offer") {
    if (/(registration fee|security deposit|processing fee|training fee|pay.*rs|upi.*join)/i.test(lower)) {
      score += 50;
      warnings.push("Legitimate employers never ask candidates for registration or security fees.");
    }
    if (/(telegram|whatsapp only|no interview|earn 5000 daily|work from home.*instant)/i.test(lower)) {
      score += 30;
      warnings.push("Unrealistic daily income or informal Telegram/WhatsApp-only hiring.");
    }
    if (meta?.recruiterEmail && /@(gmail\.com|yahoo\.com|outlook\.com|hotmail\.com)$/i.test(meta.recruiterEmail)) {
      score += 20;
      warnings.push("Recruiter uses a free personal email domain instead of an official company domain.");
    }
  } else if (scanType === "qr_code") {
    if (lower.startsWith("upi://pay")) {
      score += 35;
      warnings.push("UPI payment QR detected: scanning and entering PIN will DEDUCT money, never receive money.");
      if (/am=\d+/.test(lower)) {
        score += 25;
        warnings.push("Pre-filled payment amount detected inside the QR payload.");
      }
    } else if (/^https?:\/\//i.test(lower)) {
      const urlCheck = runDeterministicScan("url", input);
      score = Math.max(score, urlCheck.riskScore);
      warnings.push(...urlCheck.warningSigns);
    }
  } else if (scanType === "email") {
    const sender = (meta?.sender || "").toLowerCase();
    const attachment = (meta?.attachment || "").toLowerCase();
    if (/\.(exe|scr|bat|vbs|js|iso|html|hta|zip|rar)$/i.test(attachment)) {
      score += 40;
      warnings.push("Dangerous or executable attachment type detected.");
    }
    if (sender && /(support|security|bank|hr).*@(gmail|yahoo|outlook|mail\.ru)/i.test(sender)) {
      score += 35;
      warnings.push("Sender claims institutional authority from a free/unverified email provider.");
    }
    if (/(urgent|suspend|unauthorized login|click below|reset password immediately)/i.test(lower)) {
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
          "Block the sender and take screenshots as evidence.",
          "If money was lost, call 1930 immediately and report on cybercrime.gov.in.",
        ]
      : finalScore >= 30
      ? [
          "Verify independently through official app or bank customer care.",
          "Never install screen-sharing apps like AnyDesk or TeamViewer.",
        ]
      : [
          "No major red flags found, but stay cautious before sharing personal or financial details.",
        ];

  return {
    scanType,
    riskScore: finalScore,
    riskLevel,
    summary:
      warnings.length > 0
        ? `Detected ${warnings.length} potential risk indicator(s).`
        : "No obvious fraud indicators detected by baseline rules.",
    warningSigns: warnings,
    advice,
    engine: "heuristics_fallback",
  };
}

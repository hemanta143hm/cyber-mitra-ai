# Cyber Mitra AI

**AI INTELLIGENCE · HUMAN SUPPORT · SAFER INTERNET**

Cyber Mitra AI is a personal cyber safety platform built to protect everyday users from online fraud and provide structured AI + human admin support during cyber emergencies.

> **Important Disclaimer:** Cyber Mitra AI is an independent cyber safety and emergency assistance platform. It is **not** a police department or government agency. For financial/UPI fraud in India, always contact your bank immediately, call **1930**, and file an official complaint at [cybercrime.gov.in](https://cybercrime.gov.in/).

---

## Modules Included

1. **AI Scam Detector** — SMS, WhatsApp, and email message analysis, screenshot OCR text extraction, payment-request detection, risk score, and safety advice.
2. **Website & URL Checker** — Lookalike domain detection, HTTPS/domain indicators, IP-URL & shortener checks, and reputation heuristics.
3. **Fake Job & Internship Detector** — Recruitment scam detection, registration fee flags, suspicious offer letter checks.
4. **QR Code Safety Checker** — Client-side/upload QR decoding, `upi://pay` payment intent inspection, and destination URL risk checks.
5. **Email & Phishing Analyzer** — Sender domain spoofing, suspicious attachment extensions, urgency/phishing language detection.
6. **Cyber Emergency Help Center** — UPI fraud, hacking, blackmail, and identity misuse reporting with text, voice notes, evidence upload, AI triage, and 1930 checklist.
7. **AI Cyber Mitra Chatbot** — Multilingual support in **English, Hindi (हिन्दी), and Odia (ଓଡ଼ିଆ)**.
8. **Personal Security Dashboard** — Scan history, emergency case tracking, and interactive security checklist.
9. **Cyber Awareness Academy** — Practical fraud lessons and interactive quizzes.
10. **Admin Control Center** — 13-section Super Admin console (Overview, Emergency Inbox, Live Support, Voice Reports, Case Management, AI Analysis, User Management, Evidence Vault, Email Center, Security Monitor, Website Monitor, Settings, Audit Logs).

---

## Quick Start in Termux (Android)

You can test the complete web app and local API engines directly in **Termux** without needing external cloud keys first (built-in deterministic security engines + local fallback store work offline/out-of-the-box; add `GEMINI_API_KEY` for live Gemini AI).

```bash
# 1. Update Termux packages and install Node.js + unzip
pkg update && pkg upgrade -y
pkg install nodejs-lts unzip -y

# 2. Unzip the project
unzip cyber-mitra-ai.zip
cd cyber-mitra-ai

# 3. Copy environment file
cp .env.example apps/web/.env.local

# 4. Install web dependencies
cd apps/web
npm install

# 5. Start the development server
npm run dev
```

Open `http://localhost:3000` in your Android browser!

### Termux Troubleshooting Tips
- If `npm install` hits memory limits on low-RAM devices, run: `NODE_OPTIONS="--max-old-space-size=1536" npm run dev`
- To test Gemini AI live in Termux, add your `GEMINI_API_KEY` inside `apps/web/.env.local`.
- To access the Admin Control Center in local test mode, visit `/admin/login` (default dev credentials are shown in `.env.example` — change them before hosting!).

---

## Production Hosting Setup

1. **Supabase**:
   - Create a project on Supabase.
   - Run `supabase/migrations/001_initial_schema.sql`, `supabase/policies/002_rls_policies.sql`, and `supabase/seed.sql` in the SQL Editor.
   - Create private storage buckets: `case-evidence`, `voice-reports`, `profile-files`.
2. **Cloudflare Workers (`workers/api`)**:
   - `cd workers/api && npm install`
   - Configure `wrangler.toml` and secrets (`wrangler secret put GEMINI_API_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `RESEND_API_KEY`, `ADMIN_ALERT_EMAIL`, `JWT_SIGNING_SECRET`).
   - Deploy with `npm run deploy`.
3. **Next.js Frontend (`apps/web`)**:
   - Set `NEXT_PUBLIC_API_URL` to your deployed Cloudflare Worker URL, plus `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
   - Deploy on Cloudflare Pages or Vercel.
4. **Uptime Monitoring**:
   - Configure an external monitor (e.g., UptimeRobot / Better Stack) against `/api/health` to alert your admin email if the site goes down.

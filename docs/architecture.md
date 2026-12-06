# Cyber Mitra AI - System Architecture

## Overview
- **Frontend (`apps/web`)**: Next.js (App Router) + Tailwind CSS, mobile-first UI supporting English, Hindi, and Odia.
- **Edge API (`workers/api`)**: Cloudflare Workers TypeScript API handling security rules, deterministic fallback heuristics, Gemini AI analysis, rate limiting, and email alerts.
- **Database & Storage (`supabase`)**: PostgreSQL with Row-Level Security (RLS), Auth, Realtime chat updates, and private storage buckets (`case-evidence`, `voice-reports`, `profile-files`).
- **Notifications**: Independent event-to-email pipeline using Resend/Brevo with idempotency keys and `email_logs`.
- **Resilience**: If Gemini API is unavailable or rate-limited, deterministic heuristics still score scams, URLs, jobs, QR codes, and emails so users are never left unprotected.

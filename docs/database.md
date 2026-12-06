# Database Design

Twelve core tables in `public` schema:
1. `users` — User profile and language preference (`en`, `hi`, `or`).
2. `admin_users` — Admin role definitions (`super_admin`, `support_agent`, `read_only`) and MFA status.
3. `support_cases` — Emergency incident reports with category, urgency, status, and 1930 tracking.
4. `case_messages` — Real-time messages between user and human admin.
5. `voice_reports` — Audio report metadata linked to private `voice-reports` bucket.
6. `case_evidence` — Screenshot/document metadata with SHA-256 hash linked to `case-evidence` bucket.
7. `ai_case_analysis` — Gemini triage output (incident type, urgency, risk score, summary, actions).
8. `notifications` — In-app user notifications.
9. `email_logs` — Idempotent audit trail of admin alerts.
10. `security_logs` — Login attempts, rate-limit hits, and suspicious activity.
11. `admin_audit_logs` — Every admin action recorded for accountability.
12. `scan_history` — User scan history across all 5 detector modules.

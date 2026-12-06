# Security & Privacy Policy Implementation

1. **Zero Sensitive Credential Collection**: The platform never requests or stores OTPs, UPI PINs, CVV, or banking passwords.
2. **Data Minimization for AI**: Before sending user text to Gemini, obvious PII patterns (12-digit Aadhaar-like numbers, 16-digit card numbers, OTPs) are masked.
3. **Private Evidence Buckets**: All uploaded evidence and voice notes are stored in private Supabase buckets accessed only via short-lived signed URLs.
4. **Admin Security**: Role-based access control, mandatory MFA verification step, login rate limiting, and full `admin_audit_logs`.
5. **Legal Boundary**: Cyber Mitra AI clearly states it is not a police or government authority and guides users to call **1930** and report on **cybercrime.gov.in**.

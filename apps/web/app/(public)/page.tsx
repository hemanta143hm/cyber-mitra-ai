"use client";

import Link from "next/link";
import {
  ShieldAlert,
  MessageSquareWarning,
  Link2,
  Briefcase,
  QrCode,
  MailWarning,
  Bot,
  LayoutDashboard,
  GraduationCap,
  ShieldCheck,
} from "lucide-react";
import { useLang } from "@/components/LanguageProvider";

const MODULES = [
  { href: "/scam-detector", title: "AI Scam Detector", desc: "Analyze SMS, WhatsApp & payment requests", icon: MessageSquareWarning },
  { href: "/url-checker", title: "Website & URL Checker", desc: "Detect lookalike domains & phishing links", icon: Link2 },
  { href: "/job-scam-checker", title: "Fake Job Detector", desc: "Spot registration fee & fake offer scams", icon: Briefcase },
  { href: "/qr-safety", title: "QR Code Safety", desc: "Decode QR & inspect UPI payment risks", icon: QrCode },
  { href: "/email-analyzer", title: "Email Phishing Analyzer", desc: "Check sender spoofing & risky attachments", icon: MailWarning },
  { href: "/emergency", title: "Emergency Help Center", desc: "UPI fraud, hacking & blackmail support", icon: ShieldAlert },
  { href: "/chat", title: "AI Cyber Mitra Chat", desc: "24/7 guidance in English, Hindi & Odia", icon: Bot },
  { href: "/dashboard", title: "Security Dashboard", desc: "Scan history, case status & checklist", icon: LayoutDashboard },
  { href: "/awareness", title: "Awareness Academy", desc: "Fraud lessons & interactive quizzes", icon: GraduationCap },
];

export default function HomePage() {
  const { t } = useLang();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <section className="rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-950 to-sky-950/40 p-6 sm:p-10">
        <span className="inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 text-xs font-medium text-sky-300">
          <ShieldCheck className="h-4 w-4" />
          {t("tagline")}
        </span>
        <h1 className="mt-4 max-w-3xl text-3xl font-bold tracking-tight text-white sm:text-5xl">
          {t("heroTitle")}
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
          {t("heroSubtitle")}
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link
            href="/emergency"
            className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-red-900/30 hover:bg-red-500"
          >
            <ShieldAlert className="h-4 w-4" />
            {t("emergencyBtn")}
          </Link>
          <Link
            href="/scam-detector"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-5 py-3 text-sm font-semibold text-slate-100 hover:bg-slate-800"
          >
            {t("scanBtn")}
          </Link>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-bold text-white">10 Core Cyber Safety Modules</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {MODULES.map((m) => {
            const Icon = m.icon;
            return (
              <Link
                key={m.href}
                href={m.href}
                className="group rounded-2xl border border-slate-800 bg-slate-900/70 p-5 transition hover:border-sky-500/50 hover:bg-slate-900"
              >
                <Icon className="h-6 w-6 text-sky-400 group-hover:text-sky-300" />
                <h3 className="mt-3 font-semibold text-white">{m.title}</h3>
                <p className="mt-1 text-xs text-slate-400">{m.desc}</p>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}

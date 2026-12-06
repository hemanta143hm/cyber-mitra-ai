"use client";

import Link from "next/link";
import { useState } from "react";
import { ShieldAlert, ShieldCheck, Menu, X, Globe } from "lucide-react";
import { useLang } from "./LanguageProvider";
import { LANGUAGES, Lang } from "@/lib/i18n";

export function Navbar() {
  const { lang, setLang, t } = useLang();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/90 backdrop-blur">
      <div className="bg-red-950/80 border-b border-red-900/60 px-4 py-1.5 text-center text-xs text-red-200">
        {t("indiaAlert")}
      </div>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2 font-bold text-white">
          <ShieldCheck className="h-6 w-6 text-sky-400" />
          <span className="text-lg tracking-tight">{t("brand")}</span>
        </Link>

        <nav className="hidden items-center gap-5 text-sm text-slate-300 md:flex">
          <Link href="/" className="hover:text-white">{t("navHome")}</Link>
          <Link href="/scam-detector" className="hover:text-white">{t("navTools")}</Link>
          <Link href="/chat" className="hover:text-white">{t("navChat")}</Link>
          <Link href="/dashboard" className="hover:text-white">{t("navDashboard")}</Link>
          <Link href="/awareness" className="hover:text-white">{t("navAcademy")}</Link>
          <Link href="/admin/login" className="hover:text-white">{t("navAdmin")}</Link>
        </nav>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-900 px-2 py-1 text-xs">
            <Globe className="h-3.5 w-3.5 text-sky-400" />
            <select
              aria-label="Language"
              value={lang}
              onChange={(e) => setLang(e.target.value as Lang)}
              className="bg-transparent text-slate-200 outline-none"
            >
              {LANGUAGES.map((l) => (
                <option key={l.code} value={l.code} className="bg-slate-900">
                  {l.label}
                </option>
              ))}
            </select>
          </div>

          <Link
            href="/emergency"
            className="hidden items-center gap-1.5 rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-500 sm:flex"
          >
            <ShieldAlert className="h-4 w-4" />
            {t("navEmergency")}
          </Link>

          <button
            onClick={() => setOpen(!open)}
            className="rounded-lg border border-slate-800 p-1.5 text-slate-300 md:hidden"
            aria-label="Toggle Menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-slate-800 bg-slate-950 px-4 py-3 md:hidden">
          <div className="flex flex-col gap-2 text-sm text-slate-200">
            <Link href="/" onClick={() => setOpen(false)}>{t("navHome")}</Link>
            <Link href="/scam-detector" onClick={() => setOpen(false)}>Scam Detector</Link>
            <Link href="/url-checker" onClick={() => setOpen(false)}>URL Checker</Link>
            <Link href="/job-scam-checker" onClick={() => setOpen(false)}>Job Scam Checker</Link>
            <Link href="/qr-safety" onClick={() => setOpen(false)}>QR Safety Checker</Link>
            <Link href="/email-analyzer" onClick={() => setOpen(false)}>Email Analyzer</Link>
            <Link href="/chat" onClick={() => setOpen(false)}>{t("navChat")}</Link>
            <Link href="/emergency" onClick={() => setOpen(false)} className="font-semibold text-red-400">
              {t("emergencyBtn")}
            </Link>
            <Link href="/dashboard" onClick={() => setOpen(false)}>{t("navDashboard")}</Link>
            <Link href="/awareness" onClick={() => setOpen(false)}>{t("navAcademy")}</Link>
            <Link href="/admin/login" onClick={() => setOpen(false)}>{t("navAdmin")}</Link>
          </div>
        </div>
      )}
    </header>
  );
}

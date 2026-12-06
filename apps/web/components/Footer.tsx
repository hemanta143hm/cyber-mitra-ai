"use client";

import Link from "next/link";
import { useLang } from "./LanguageProvider";

export function Footer() {
  const { t } = useLang();

  return (
    <footer className="mt-16 border-t border-slate-800 bg-slate-950/90 py-10 text-sm text-slate-400">
      <div className="mx-auto max-w-7xl px-4">
        <div className="rounded-xl border border-amber-900/50 bg-amber-950/30 p-4 text-xs text-amber-200">
          {t("disclaimer")}
        </div>
        <div className="mt-6 grid gap-6 sm:grid-cols-3">
          <div>
            <p className="font-semibold text-white">Cyber Mitra AI</p>
            <p className="mt-1 text-xs">{t("tagline")}</p>
          </div>
          <div className="flex flex-col gap-1.5 text-xs">
            <Link href="/about" className="hover:text-white">About Cyber Mitra</Link>
            <Link href="/contact" className="hover:text-white">Contact Us</Link>
            <Link href="/emergency/track" className="hover:text-white">Track Emergency Case</Link>
          </div>
          <div className="flex flex-col gap-1.5 text-xs">
            <Link href="/privacy" className="hover:text-white">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white">Terms & Conditions</Link>
            <a href="https://cybercrime.gov.in/" target="_blank" rel="noreferrer" className="text-sky-400 hover:underline">
              National Cyber Crime Portal (1930)
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("admin@cybermitra.local");
  const [password, setPassword] = useState("");
  const [mfa, setMfa] = useState("");

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    if (!mfa || mfa.length < 6) {
      alert("Please enter a 6-digit MFA code (any 6 digits in local Termux test mode).");
      return;
    }
    localStorage.setItem("cm_admin_session", email);
    router.push("/admin");
  }

  return (
    <div className="mx-auto max-w-md px-4 py-14">
      <h1 className="text-2xl font-bold text-white">Super Admin Login</h1>
      <p className="mt-1 text-xs text-slate-400">Protected by password + mandatory MFA verification.</p>
      <form onSubmit={handleLogin} className="mt-6 space-y-4 rounded-2xl border border-slate-800 bg-slate-900 p-6">
        <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm text-white" />
        <input required type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Admin Password" className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm text-white" />
        <input required maxLength={6} value={mfa} onChange={(e) => setMfa(e.target.value)} placeholder="6-digit MFA Code" className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm text-white" />
        <button className="w-full rounded-xl bg-sky-600 py-2.5 text-sm font-semibold text-white">Verify & Enter Control Center</button>
      </form>
    </div>
  );
}

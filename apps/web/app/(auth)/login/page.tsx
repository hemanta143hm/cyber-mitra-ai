"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  return (
    <div className="mx-auto max-w-md px-4 py-14">
      <h1 className="text-2xl font-bold text-white">Sign In</h1>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          localStorage.setItem("cm_user", email);
          router.push("/dashboard");
        }}
        className="mt-6 space-y-4 rounded-2xl border border-slate-800 bg-slate-900 p-6"
      >
        <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm text-white" />
        <input required type="password" placeholder="Password" className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm text-white" />
        <button className="w-full rounded-xl bg-sky-600 py-2.5 text-sm font-semibold text-white">Sign In</button>
        <p className="text-center text-xs text-slate-400">
          New user? <Link href="/register" className="text-sky-400 hover:underline">Create account</Link>
        </p>
      </form>
    </div>
  );
}

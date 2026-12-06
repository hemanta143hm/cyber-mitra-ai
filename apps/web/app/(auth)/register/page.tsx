"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  return (
    <div className="mx-auto max-w-md px-4 py-14">
      <h1 className="text-2xl font-bold text-white">Create Cyber Mitra Account</h1>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          localStorage.setItem("cm_user", name);
          router.push("/dashboard");
        }}
        className="mt-6 space-y-4 rounded-2xl border border-slate-800 bg-slate-900 p-6"
      >
        <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Full Name" className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm text-white" />
        <input required type="email" placeholder="Email Address" className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm text-white" />
        <input required type="tel" placeholder="Mobile Number" className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm text-white" />
        <select className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm text-white">
          <option value="en">Preferred Language: English</option>
          <option value="hi">Preferred Language: हिन्दी</option>
          <option value="or">Preferred Language: ଓଡ଼ିଆ</option>
        </select>
        <input required type="password" placeholder="Strong Password" className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm text-white" />
        <button className="w-full rounded-xl bg-sky-600 py-2.5 text-sm font-semibold text-white">Register</button>
      </form>
    </div>
  );
}

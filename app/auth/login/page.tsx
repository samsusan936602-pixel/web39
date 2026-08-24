"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // API placeholder - POST to /api/auth/login
    try {
      // const res = await fetch("/api/auth/login", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify(form),
      // });
      router.push("/");
    } catch {
      // handle error
    }
  };

  return (
    <div className="bg-cream min-h-screen flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold font-display text-ink mb-2">Welcome Back</h1>
          <p className="text-ink-muted">Sign in to your account</p>
        </div>
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8 space-y-4">
          <div>
            <label className="text-sm font-medium text-ink mb-1 block">Email Address</label>
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-sand focus:border-clay focus:outline-none transition-colors"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-ink mb-1 block">Password</label>
            <input
              type="password"
              required
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-sand focus:border-clay focus:outline-none transition-colors"
              placeholder="••••••••"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-clay hover:bg-clay-dark text-cream font-semibold py-3 rounded-xl transition-colors"
          >
            Sign In
          </button>
        </form>
        <p className="text-center text-sm text-ink-muted mt-6">
          Don&apos;t have an account?{" "}
          <Link href="/auth/register" className="text-clay font-semibold hover:text-clay-dark">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    if (form.password.length < 8) {
      setError("Password must be at least 8 characters");
      return;
    }

    // API placeholder - POST to /api/auth/register
    try {
      // const res = await fetch("/api/auth/register", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify(form),
      // });
      router.push("/");
    } catch {
      setError("Registration failed. Please try again.");
    }
  };

  return (
    <div className="bg-cream min-h-screen flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold font-display text-ink mb-2">Create Account</h1>
          <p className="text-ink-muted">Join the Kiln &amp; Hand community</p>
        </div>
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-ink mb-1 block">First Name</label>
              <input
                type="text"
                required
                value={form.firstName}
                onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-sand focus:border-clay focus:outline-none transition-colors"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-ink mb-1 block">Last Name</label>
              <input
                type="text"
                required
                value={form.lastName}
                onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-sand focus:border-clay focus:outline-none transition-colors"
              />
            </div>
          </div>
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
              placeholder="At least 8 characters"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-ink mb-1 block">Confirm Password</label>
            <input
              type="password"
              required
              value={form.confirmPassword}
              onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-sand focus:border-clay focus:outline-none transition-colors"
              placeholder="Re-enter password"
            />
          </div>
          {error && (
            <p className="text-sm text-clay bg-clay/10 rounded-lg px-4 py-2">{error}</p>
          )}
          <button
            type="submit"
            className="w-full bg-clay hover:bg-clay-dark text-cream font-semibold py-3 rounded-xl transition-colors"
          >
            Create Account
          </button>
        </form>
        <p className="text-center text-sm text-ink-muted mt-6">
          Already have an account?{" "}
          <Link href="/auth/login" className="text-clay font-semibold hover:text-clay-dark">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Logo } from "@/components/brand/Logo";
import { LeopardFigure } from "@/components/brand/LeopardFigure";
import { Button } from "@/components/ui/Button";
import { useAuth } from "@/components/auth/AuthProvider";

export default function SignupPage() {
  const { signUp } = useAuth();
  const router = useRouter();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    setBusy(true);
    setError(null);
    const err = await signUp({ fullName, email, phone, password });
    setBusy(false);
    if (err) {
      setError(err);
      return;
    }
    router.push("/dashboard");
  }

  const field =
    "w-full rounded-xl border border-[var(--lbl-line)] bg-white px-4 py-3 text-sm outline-none focus:border-[var(--lbl-pink-deep)] focus:ring-2 focus:ring-[var(--lbl-pink-soft)]";
  const label = "mb-1 block text-sm font-medium text-[var(--lbl-ink)]/80";

  return (
    <main className="flex min-h-screen items-center justify-center px-5 py-12 leopard">
      <div className="w-full max-w-md rounded-3xl bg-[var(--lbl-cream)] p-8 shadow-2xl sm:p-10">
        <div className="flex flex-col items-center text-center">
          <LeopardFigure className="h-16 w-16" />
          <Logo className="mt-3" />
          <h1 className="serif mt-4 text-3xl font-black text-[var(--lbl-ink)]">
            Create your account
          </h1>
          <p className="mt-1 text-sm text-[var(--lbl-ink)]/60">
            So you can track every appointment in one place.
          </p>
        </div>

        <form onSubmit={onSubmit} className="mt-8 space-y-4">
          <div>
            <label className={label}>Full name</label>
            <input
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className={field}
              placeholder="Jasmine Carter"
            />
          </div>
          <div>
            <label className={label}>Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={field}
              placeholder="you@email.com"
            />
          </div>
          <div>
            <label className={label}>Phone (for appointment texts)</label>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className={field}
              placeholder="+1 210 555 0142"
            />
          </div>
          <div>
            <label className={label}>Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={field}
              placeholder="At least 6 characters"
            />
          </div>

          {error && (
            <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
              {error}
            </p>
          )}

          <Button type="submit" size="lg" className="w-full" disabled={busy}>
            {busy ? "Creating account…" : "Create account"}
          </Button>

          <p className="pt-2 text-center text-sm text-[var(--lbl-ink)]/60">
            Already have an account?{" "}
            <Link href="/login" className="font-semibold text-[var(--lbl-pink-deep)] hover:underline">
              Sign in
            </Link>
          </p>
        </form>

        <p className="mt-6 text-center text-xs text-[var(--lbl-ink)]/40">
          <Link href="/" className="hover:underline">← Back to home</Link>
        </p>
      </div>
    </main>
  );
}

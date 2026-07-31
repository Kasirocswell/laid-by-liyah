"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Logo } from "@/components/brand/Logo";
import { LeopardFigure } from "@/components/brand/LeopardFigure";
import { Button } from "@/components/ui/Button";
import { useAuth } from "@/components/auth/AuthProvider";
import { DEMO_EMAIL, DEMO_PASSWORD } from "@/lib/backend/seed";

function LoginForm() {
  const { signIn } = useAuth();
  const router = useRouter();
  const params = useSearchParams();
  const next = params.get("next") || "/dashboard";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    const err = await signIn(email, password);
    setBusy(false);
    if (err) {
      setError(err);
      return;
    }
    router.push(next);
  }

  function fillDemo() {
    setEmail(DEMO_EMAIL);
    setPassword(DEMO_PASSWORD);
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div>
        <label className="mb-1 block text-sm font-medium text-[var(--lbl-ink)]/80">
          Email
        </label>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-xl border border-[var(--lbl-line)] bg-white px-4 py-3 text-sm outline-none focus:border-[var(--lbl-pink-deep)] focus:ring-2 focus:ring-[var(--lbl-pink-soft)]"
          placeholder="you@email.com"
        />
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-[var(--lbl-ink)]/80">
          Password
        </label>
        <input
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full rounded-xl border border-[var(--lbl-line)] bg-white px-4 py-3 text-sm outline-none focus:border-[var(--lbl-pink-deep)] focus:ring-2 focus:ring-[var(--lbl-pink-soft)]"
          placeholder="••••••••"
        />
      </div>

      {error && (
        <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
          {error}
        </p>
      )}

      <Button type="submit" size="lg" className="w-full" disabled={busy}>
        {busy ? "Signing in…" : "Sign in"}
      </Button>

      <button
        type="button"
        onClick={fillDemo}
        className="w-full rounded-xl border border-dashed border-[var(--lbl-pink)] bg-[var(--lbl-pink-soft)]/30 px-4 py-2 text-xs font-medium text-[var(--lbl-pink-deep)] hover:bg-[var(--lbl-pink-soft)]/60"
      >
        ✨ Use demo account ({DEMO_EMAIL})
      </button>

      <p className="pt-2 text-center text-sm text-[var(--lbl-ink)]/60">
        New here?{" "}
        <Link href="/signup" className="font-semibold text-[var(--lbl-pink-deep)] hover:underline">
          Create an account
        </Link>
      </p>
    </form>
  );
}

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-5 py-12 leopard">
      <div className="w-full max-w-md rounded-3xl bg-[var(--lbl-cream)] p-8 shadow-2xl sm:p-10">
        <div className="flex flex-col items-center text-center">
          <LeopardFigure className="h-16 w-16" />
          <Logo className="mt-3" />
          <h1 className="serif mt-4 text-3xl font-black text-[var(--lbl-ink)]">
            Welcome back, love
          </h1>
          <p className="mt-1 text-sm text-[var(--lbl-ink)]/60">
            Log in to see your appointments.
          </p>
        </div>
        <div className="mt-8">
          <Suspense fallback={<p className="text-center text-sm text-[var(--lbl-ink)]/50">Loading…</p>}>
            <LoginForm />
          </Suspense>
        </div>
        <p className="mt-6 text-center text-xs text-[var(--lbl-ink)]/40">
          <Link href="/" className="hover:underline">← Back to home</Link>
        </p>
      </div>
    </main>
  );
}

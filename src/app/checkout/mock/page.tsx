"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { LeopardFigure } from "@/components/brand/LeopardFigure";
import { Button } from "@/components/ui/Button";
import { brand } from "@/lib/brand";

/**
 * MOCK CHECKOUT — stands in for Stripe Checkout while no Stripe key is set.
 * It simulates a successful (or cancelled) deposit and returns to the
 * dashboard exactly like the real Stripe success/cancel redirects will.
 */
function MockCheckoutInner() {
  const router = useRouter();
  const params = useSearchParams();
  const appt = params.get("appt") ?? "";
  const amount = params.get("amount") ?? String(brand.deposit);
  const [processing, setProcessing] = useState(false);

  function pay() {
    setProcessing(true);
    setTimeout(() => {
      router.push(`/dashboard?deposit=success&appt=${encodeURIComponent(appt)}`);
    }, 900);
  }

  function cancel() {
    router.push(`/dashboard?deposit=cancelled&appt=${encodeURIComponent(appt)}`);
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[var(--lbl-cream)] px-5 py-12">
      <div className="w-full max-w-md rounded-3xl border border-[var(--lbl-line)] bg-white p-8 shadow-xl">
        <div className="flex items-center justify-between">
          <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700">
            ⚙ Mock checkout (no Stripe key)
          </span>
          <LeopardFigure className="h-10 w-10" />
        </div>

        <h1 className="serif mt-6 text-2xl font-black text-[var(--lbl-ink)]">
          Secure your appointment
        </h1>
        <p className="mt-1 text-sm text-[var(--lbl-ink)]/60">
          This screen simulates Stripe Checkout so you can test the full flow.
          Add a Stripe key and this becomes the real hosted checkout.
        </p>

        <div className="mt-6 rounded-2xl bg-[var(--lbl-pink-soft)]/40 p-5 text-center">
          <p className="text-xs uppercase tracking-wide text-[var(--lbl-ink)]/50">
            {brand.name} · non-refundable deposit
          </p>
          <p className="mt-1 text-4xl font-black text-[var(--lbl-ink)]">
            ${amount}.00
          </p>
        </div>

        <div className="mt-6 space-y-3">
          <Button
            size="lg"
            className="w-full"
            onClick={pay}
            disabled={processing}
          >
            {processing ? "Processing…" : `Pay $${amount} deposit`}
          </Button>
          <button
            onClick={cancel}
            disabled={processing}
            className="w-full rounded-full px-4 py-2 text-sm font-medium text-[var(--lbl-ink)]/50 hover:text-[var(--lbl-ink)]"
          >
            Cancel and go back
          </button>
        </div>

        <p className="mt-6 text-center text-[10px] text-[var(--lbl-ink)]/30">
          No real card is charged. Test mode only.
        </p>
      </div>
    </main>
  );
}

export default function MockCheckoutPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center text-[var(--lbl-ink)]/50">
          Loading…
        </div>
      }
    >
      <MockCheckoutInner />
    </Suspense>
  );
}

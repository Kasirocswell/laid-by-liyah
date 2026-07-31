"use client";

import { Suspense, useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { Button } from "@/components/ui/Button";
import { LeopardFigure } from "@/components/brand/LeopardFigure";
import { useAuth } from "@/components/auth/AuthProvider";
import { getBackend } from "@/lib/backend";
import {
  services,
  serviceCategories,
  getService,
  formatPrice,
  formatDuration,
} from "@/lib/services";
import { slotsForDate, minBookableDate, labelForSlot } from "@/lib/slots";
import { formatDateShort } from "@/lib/appointments";
import { brand } from "@/lib/brand";
import { cn } from "@/lib/cn";

type Step = 1 | 2 | 3;

function BookInner() {
  const { client, loading } = useAuth();
  const router = useRouter();
  const params = useSearchParams();
  const backend = getBackend();

  const [step, setStep] = useState<Step>(1);
  const [serviceId, setServiceId] = useState<string>(
    params.get("service") ?? ""
  );
  const [travel, setTravel] = useState(false);
  const [date, setDate] = useState("");
  const [slot, setSlot] = useState("");
  const [notes, setNotes] = useState("");
  const [busy, setBusy] = useState(false);

  const categories = serviceCategories();
  const service = getService(serviceId);
  const slots = useMemo(() => slotsForDate(date), [date]);

  // If a valid service was passed in the URL, jump ahead.
  useEffect(() => {
    if (params.get("service") && getService(params.get("service")!)) {
      setStep(2);
    }
  }, [params]);

  const goCheckout = useCallback(
    async () => {
      if (!client || !service || !slot) return;
      setBusy(true);

      const appt = await backend.createAppointment({
        clientId: client.id,
        serviceId: service.id,
        start: slot,
        travel,
        notes: notes.trim() || undefined,
      });

      // Booking-received text via the SMS seam (console in POC).
      void fetch("/api/notify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "bookingReceived",
          phone: client.phone,
          name: client.fullName.split(" ")[0],
          serviceName: service.name,
          when: formatDateShort(slot),
        }),
      });

      // Kick off deposit checkout (mock or live Stripe).
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          appointmentId: appt.id,
          serviceId: service.id,
          clientEmail: client.email,
        }),
      });
      const data = (await res.json()) as { url?: string };
      window.location.href = data.url ?? "/dashboard";
    },
    [client, service, slot, travel, notes, backend]
  );

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center text-[var(--lbl-ink)]/50">
        Loading…
      </div>
    );
  }

  // Require an account to book (mirrors the deck: booking goes through Liyah).
  if (!client) {
    const next = `/book${serviceId ? `?service=${serviceId}` : ""}`;
    return (
      <>
        <Nav />
        <main className="mx-auto flex min-h-[60vh] max-w-md flex-1 flex-col items-center justify-center px-5 text-center">
          <LeopardFigure className="h-20 w-20" />
          <h1 className="serif mt-4 text-3xl font-black text-[var(--lbl-ink)]">
            Let&apos;s get you booked
          </h1>
          <p className="mt-2 text-sm text-[var(--lbl-ink)]/60">
            Log in or create an account so you can track your appointment and
            deposit.
          </p>
          <div className="mt-6 flex gap-3">
            <Button onClick={() => router.push(`/login?next=${encodeURIComponent(next)}`)}>
              Log in
            </Button>
            <Button
              variant="outline"
              onClick={() => router.push(`/signup`)}
            >
              Create account
            </Button>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Nav />
      <main className="mx-auto w-full max-w-3xl flex-1 px-5 py-10">
        <Stepper step={step} />

        {/* STEP 1 — service */}
        {step === 1 && (
          <div className="mt-8">
            <h1 className="serif text-3xl font-black text-[var(--lbl-ink)]">
              Choose your style
            </h1>
            <p className="mt-1 text-sm text-[var(--lbl-ink)]/60">
              Every price includes your ${brand.deposit} deposit.
            </p>

            <div className="mt-6 space-y-8">
              {categories.map((cat) => (
                <div key={cat}>
                  <h2 className="script text-2xl text-[var(--lbl-pink-deep)]">
                    {cat}
                  </h2>
                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    {services
                      .filter((s) => s.category === cat)
                      .map((s) => (
                        <button
                          key={s.id}
                          onClick={() => setServiceId(s.id)}
                          className={cn(
                            "rounded-2xl border p-4 text-left transition-all",
                            serviceId === s.id
                              ? "border-[var(--lbl-pink-deep)] bg-[var(--lbl-pink-soft)]/40 ring-2 ring-[var(--lbl-pink-soft)]"
                              : "border-[var(--lbl-line)] bg-white hover:border-[var(--lbl-pink)]"
                          )}
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-[var(--lbl-ink)]">
                              {s.name}
                            </span>
                            <span className="font-bold text-[var(--lbl-pink-deep)]">
                              {formatPrice(s.price)}
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-[var(--lbl-ink)]/60">
                            {s.description}
                          </p>
                          <p className="mt-2 text-xs text-[var(--lbl-ink)]/40">
                            ⏱ {formatDuration(s.durationMinutes)}
                          </p>
                        </button>
                      ))}
                  </div>
                </div>
              ))}
            </div>

            <label className="mt-6 flex items-center gap-3 rounded-xl border border-dashed border-[var(--lbl-pink)] bg-[var(--lbl-pink-soft)]/20 px-4 py-3">
              <input
                type="checkbox"
                checked={travel}
                onChange={(e) => setTravel(e.target.checked)}
                className="h-4 w-4 accent-[var(--lbl-pink-deep)]"
              />
              <span className="text-sm text-[var(--lbl-ink)]/80">
                ✈ Make this a <strong>travel appointment</strong> (Liyah comes to
                you — fee depends on location)
              </span>
            </label>

            <div className="mt-8 flex justify-end">
              <Button
                size="lg"
                disabled={!serviceId}
                onClick={() => setStep(2)}
              >
                Continue →
              </Button>
            </div>
          </div>
        )}

        {/* STEP 2 — date & time */}
        {step === 2 && (
          <div className="mt-8">
            <h1 className="serif text-3xl font-black text-[var(--lbl-ink)]">
              Pick a date & time
            </h1>
            <p className="mt-1 text-sm text-[var(--lbl-ink)]/60">
              Appointments require at least 24 hours&apos; notice.
            </p>

            <div className="mt-6">
              <label className="mb-1 block text-sm font-medium text-[var(--lbl-ink)]/80">
                Date
              </label>
              <input
                type="date"
                min={minBookableDate()}
                value={date}
                onChange={(e) => {
                  setDate(e.target.value);
                  setSlot("");
                }}
                className="rounded-xl border border-[var(--lbl-line)] bg-white px-4 py-3 text-sm outline-none focus:border-[var(--lbl-pink-deep)]"
              />
            </div>

            {date && (
              <div className="mt-6">
                <p className="mb-2 text-sm font-medium text-[var(--lbl-ink)]/80">
                  Available times · {formatDateShort(date)}
                </p>
                {slots.length ? (
                  <div className="flex flex-wrap gap-2">
                    {slots.map((s) => (
                      <button
                        key={s}
                        onClick={() => setSlot(s)}
                        className={cn(
                          "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                          slot === s
                            ? "border-[var(--lbl-pink-deep)] bg-[var(--lbl-pink-deep)] text-white"
                            : "border-[var(--lbl-line)] bg-white text-[var(--lbl-ink)] hover:border-[var(--lbl-pink)]"
                        )}
                      >
                        {labelForSlot(s)}
                      </button>
                    ))}
                  </div>
                ) : (
                  <p className="rounded-xl bg-[var(--lbl-cream)] px-4 py-3 text-sm text-[var(--lbl-ink)]/60">
                    No slots for that day. Try another date, or text{" "}
                    {brand.contact.phone} to arrange a time.
                  </p>
                )}
              </div>
            )}

            <div className="mt-8 flex justify-between">
              <Button variant="ghost" onClick={() => setStep(1)}>
                ← Back
              </Button>
              <Button size="lg" disabled={!slot} onClick={() => setStep(3)}>
                Continue →
              </Button>
            </div>
          </div>
        )}

        {/* STEP 3 — review */}
        {step === 3 && service && (
          <div className="mt-8">
            <h1 className="serif text-3xl font-black text-[var(--lbl-ink)]">
              Review & secure your spot
            </h1>

            <div className="mt-6 overflow-hidden rounded-2xl border border-[var(--lbl-line)] bg-white">
              <Row label="Service" value={service.name} />
              <Row label="Duration" value={formatDuration(service.durationMinutes)} />
              <Row
                label="Date & time"
                value={`${formatDateShort(slot)} · ${labelForSlot(slot)}`}
              />
              <Row label="Location" value={travel ? "Travel to you" : "Home studio (San Antonio)"} />
              <Row label="Total" value={formatPrice(service.price)} />
              <Row
                label="Due now (deposit)"
                value={formatPrice(brand.deposit)}
                highlight
              />
            </div>

            <div className="mt-4">
              <label className="mb-1 block text-sm font-medium text-[var(--lbl-ink)]/80">
                Notes for Liyah (optional)
              </label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={3}
                placeholder="Hair color, length, inspo pics you'll send, allergies…"
                className="w-full rounded-xl border border-[var(--lbl-line)] bg-white px-4 py-3 text-sm outline-none focus:border-[var(--lbl-pink-deep)]"
              />
            </div>

            <p className="mt-4 rounded-xl bg-[var(--lbl-cream)] px-4 py-3 text-xs text-[var(--lbl-ink)]/60">
              By continuing you agree to the ${brand.deposit} non-refundable
              deposit and{" "}
              <Link href="/#policies" className="underline">
                booking policies
              </Link>
              . Next you&apos;ll pay your deposit to lock in the time.
            </p>

            <div className="mt-8 flex justify-between">
              <Button variant="ghost" onClick={() => setStep(2)}>
                ← Back
              </Button>
              <Button size="lg" disabled={busy} onClick={goCheckout}>
                {busy ? "Securing…" : `Pay $${brand.deposit} deposit →`}
              </Button>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}

function Stepper({ step }: { step: Step }) {
  const labels = ["Style", "Date & time", "Deposit"];
  return (
    <div className="flex items-center gap-2">
      {labels.map((l, i) => {
        const n = (i + 1) as Step;
        const active = step >= n;
        return (
          <div key={l} className="flex flex-1 items-center gap-2">
            <div
              className={cn(
                "flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold",
                active
                  ? "bg-[var(--lbl-pink-deep)] text-white"
                  : "bg-[var(--lbl-pink-soft)] text-[var(--lbl-pink-deep)]"
              )}
            >
              {n}
            </div>
            <span
              className={cn(
                "text-xs font-medium",
                active ? "text-[var(--lbl-ink)]" : "text-[var(--lbl-ink)]/40"
              )}
            >
              {l}
            </span>
            {i < labels.length - 1 && (
              <div className="h-px flex-1 bg-[var(--lbl-line)]" />
            )}
          </div>
        );
      })}
    </div>
  );
}

function Row({
  label,
  value,
  highlight,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex items-center justify-between border-b border-[var(--lbl-line)] px-5 py-3 last:border-0",
        highlight && "bg-[var(--lbl-pink-soft)]/40"
      )}
    >
      <span className="text-sm text-[var(--lbl-ink)]/60">{label}</span>
      <span
        className={cn(
          "text-sm font-semibold text-[var(--lbl-ink)]",
          highlight && "text-[var(--lbl-pink-deep)]"
        )}
      >
        {value}
      </span>
    </div>
  );
}

export default function BookPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center text-[var(--lbl-ink)]/50">
          Loading…
        </div>
      }
    >
      <BookInner />
    </Suspense>
  );
}

"use client";

import { Suspense, useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { ButtonLink } from "@/components/ui/Button";
import {
  AppointmentCard,
  EmptyState,
} from "@/components/dashboard/AppointmentCard";
import { useAuth } from "@/components/auth/AuthProvider";
import { getBackend } from "@/lib/backend";
import { getService } from "@/lib/services";
import { isUpcoming, formatDateShort } from "@/lib/appointments";
import { brand } from "@/lib/brand";
import type { Appointment } from "@/lib/types";

function DashboardInner() {
  const { client, loading, signOut } = useAuth();
  const router = useRouter();
  const params = useSearchParams();
  const backend = getBackend();

  const [appointments, setAppointments] = useState<Appointment[] | null>(null);
  const [payingId, setPayingId] = useState<string | null>(null);
  const [banner, setBanner] = useState<string | null>(null);

  // Redirect unauthenticated visitors to login.
  useEffect(() => {
    if (!loading && !client) router.replace("/login?next=/dashboard");
  }, [loading, client, router]);

  const refresh = useCallback(async () => {
    if (!client) return;
    setAppointments(await backend.listAppointments(client.id));
  }, [client, backend]);

  // Handle return from (mock or live) Stripe checkout.
  useEffect(() => {
    const deposit = params.get("deposit");
    const appt = params.get("appt");
    if (!client) return;

    (async () => {
      if (deposit === "success" && appt) {
        await backend.updateAppointment(appt, {
          status: "confirmed",
          depositPaid: brand.deposit,
        });
        // Fire confirmation SMS through the SMS seam (console in POC).
        const confirmed = (await backend.listAppointments(client.id)).find(
          (a) => a.id === appt
        );
        const svc = getService(confirmed?.serviceId ?? "");
        void fetch("/api/notify", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            type: "depositConfirmed",
            phone: client.phone,
            name: client.fullName.split(" ")[0],
            serviceName: svc?.name,
            when: confirmed ? formatDateShort(confirmed.start) : undefined,
          }),
        });
        setBanner("Deposit received — your appointment is confirmed! 💗");
      } else if (deposit === "cancelled") {
        setBanner("Deposit payment was cancelled. Your spot is still on hold.");
      }
      if (deposit) router.replace("/dashboard");
      await refresh();
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [client, params]);

  useEffect(() => {
    if (client) void refresh();
  }, [client, refresh]);

  const onPayDeposit = useCallback(
    async (appt: Appointment) => {
      if (!client) return;
      setPayingId(appt.id);
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          appointmentId: appt.id,
          serviceId: appt.serviceId,
          clientEmail: client.email,
        }),
      });
      const data = (await res.json()) as { url?: string; error?: string };
      if (data.url) {
        window.location.href = data.url;
      } else {
        setBanner(data.error ?? "Could not start checkout.");
        setPayingId(null);
      }
    },
    [client]
  );

  if (loading || !client) {
    return (
      <div className="flex min-h-screen items-center justify-center text-[var(--lbl-ink)]/50">
        Loading your dashboard…
      </div>
    );
  }

  const upcoming = (appointments ?? []).filter(isUpcoming);
  const past = (appointments ?? []).filter((a) => !isUpcoming(a));
  const firstName = client.fullName.split(" ")[0];

  return (
    <>
      <Nav />
      <main className="mx-auto w-full max-w-4xl flex-1 px-5 py-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow text-[var(--lbl-pink-deep)]">Your dashboard</p>
            <h1 className="serif mt-1 text-4xl font-black text-[var(--lbl-ink)]">
              Hey {firstName} 💗
            </h1>
            <p className="mt-1 text-sm text-[var(--lbl-ink)]/60">
              {client.email} · {client.phone}
            </p>
          </div>
          <div className="flex gap-2">
            <ButtonLink href="/book" size="sm">
              Book again
            </ButtonLink>
            <button
              onClick={async () => {
                await signOut();
                router.push("/");
              }}
              className="rounded-full border border-[var(--lbl-line)] px-4 py-2 text-xs font-semibold text-[var(--lbl-ink)]/70 hover:bg-[var(--lbl-pink-soft)]/40"
            >
              Sign out
            </button>
          </div>
        </div>

        {banner && (
          <div className="mt-6 rounded-xl border border-[var(--lbl-pink)] bg-[var(--lbl-pink-soft)]/40 px-4 py-3 text-sm font-medium text-[var(--lbl-ink)]">
            {banner}
          </div>
        )}

        <section className="mt-10">
          <h2 className="text-lg font-bold text-[var(--lbl-ink)]">
            Upcoming appointments
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {upcoming.length ? (
              upcoming.map((a) => (
                <AppointmentCard
                  key={a.id}
                  appt={a}
                  onPayDeposit={onPayDeposit}
                  paying={payingId === a.id}
                />
              ))
            ) : (
              <div className="sm:col-span-2">
                <EmptyState />
              </div>
            )}
          </div>
        </section>

        {past.length > 0 && (
          <section className="mt-12">
            <h2 className="text-lg font-bold text-[var(--lbl-ink)]">History</h2>
            <div className="mt-4 grid gap-4 opacity-80 sm:grid-cols-2">
              {past.map((a) => (
                <AppointmentCard key={a.id} appt={a} />
              ))}
            </div>
          </section>
        )}

        <p className="mt-12 text-center text-xs text-[var(--lbl-ink)]/40">
          Need to reschedule? Text {brand.contact.phone} at least 72 hours ahead.{" "}
          <Link href="/#policies" className="underline">
            See policies
          </Link>
        </p>
      </main>
      <Footer />
    </>
  );
}

export default function DashboardPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center text-[var(--lbl-ink)]/50">
          Loading…
        </div>
      }
    >
      <DashboardInner />
    </Suspense>
  );
}

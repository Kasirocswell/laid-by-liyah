import Link from "next/link";
import type { Appointment } from "@/lib/types";
import { getService, formatPrice, formatDuration } from "@/lib/services";
import { brand } from "@/lib/brand";
import { statusMeta, formatDateShort, formatTime } from "@/lib/appointments";
import { cn } from "@/lib/cn";

export function AppointmentCard({
  appt,
  onPayDeposit,
  paying,
}: {
  appt: Appointment;
  onPayDeposit?: (appt: Appointment) => void;
  paying?: boolean;
}) {
  const service = getService(appt.serviceId);
  const meta = statusMeta[appt.status];
  const balanceDue = service ? service.price - appt.depositPaid : 0;

  return (
    <div className="overflow-hidden rounded-2xl border border-[var(--lbl-line)] bg-white shadow-sm">
      <div className="flex items-center justify-between gap-3 border-b border-[var(--lbl-line)] bg-[var(--lbl-pink-soft)]/30 px-5 py-3">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-[var(--lbl-ink)]/50">
            {formatDateShort(appt.start)}
          </p>
          <p className="text-lg font-bold text-[var(--lbl-ink)]">
            {formatTime(appt.start)}
          </p>
        </div>
        <span
          className={cn(
            "rounded-full px-3 py-1 text-xs font-semibold",
            meta.className
          )}
        >
          {meta.label}
        </span>
      </div>

      <div className="px-5 py-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-semibold text-[var(--lbl-ink)]">
              {service?.name ?? "Service"}
              {appt.travel && (
                <span className="ml-2 rounded-full bg-[var(--lbl-pink-soft)] px-2 py-0.5 text-xs font-medium text-[var(--lbl-pink-deep)]">
                  ✈ Travel
                </span>
              )}
            </h3>
            {service && (
              <p className="mt-0.5 text-xs text-[var(--lbl-ink)]/50">
                {formatDuration(service.durationMinutes)}
              </p>
            )}
          </div>
          {service && (
            <p className="text-right font-bold text-[var(--lbl-ink)]">
              {formatPrice(service.price)}
            </p>
          )}
        </div>

        {appt.notes && (
          <p className="mt-3 rounded-lg bg-[var(--lbl-cream)] px-3 py-2 text-sm text-[var(--lbl-ink)]/70">
            📝 {appt.notes}
          </p>
        )}

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--lbl-line)] pt-3 text-sm">
          <span className="text-[var(--lbl-ink)]/60">
            Deposit{" "}
            <strong className="text-[var(--lbl-ink)]">
              {formatPrice(appt.depositPaid)}
            </strong>{" "}
            / {formatPrice(brand.deposit)}
            {appt.status !== "pending_deposit" && balanceDue > 0 && (
              <span className="ml-2 text-[var(--lbl-ink)]/50">
                · Balance {formatPrice(balanceDue)} due at service
              </span>
            )}
          </span>

          {appt.status === "pending_deposit" && onPayDeposit && (
            <button
              onClick={() => onPayDeposit(appt)}
              disabled={paying}
              className="rounded-full bg-[var(--lbl-pink-deep)] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[var(--lbl-ink)] disabled:opacity-50"
            >
              {paying ? "Opening…" : `Pay $${brand.deposit} deposit`}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export function EmptyState() {
  return (
    <div className="rounded-2xl border border-dashed border-[var(--lbl-pink)] bg-white p-10 text-center">
      <p className="text-[var(--lbl-ink)]/60">No appointments here yet.</p>
      <Link
        href="/book"
        className="mt-3 inline-block rounded-full bg-[var(--lbl-pink-deep)] px-5 py-2 text-sm font-semibold text-white hover:bg-[var(--lbl-ink)]"
      >
        Book your first appointment
      </Link>
    </div>
  );
}

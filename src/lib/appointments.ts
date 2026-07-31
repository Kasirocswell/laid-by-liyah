import type { Appointment, AppointmentStatus } from "./types";

export const statusMeta: Record<
  AppointmentStatus,
  { label: string; className: string }
> = {
  pending_deposit: {
    label: "Deposit due",
    className: "bg-amber-100 text-amber-700",
  },
  confirmed: {
    label: "Confirmed",
    className: "bg-green-100 text-green-700",
  },
  completed: {
    label: "Completed",
    className: "bg-[var(--lbl-pink-soft)] text-[var(--lbl-pink-deep)]",
  },
  cancelled: {
    label: "Cancelled",
    className: "bg-gray-200 text-gray-600",
  },
};

export function formatDateTime(iso: string): string {
  return new Date(iso).toLocaleString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export function formatDateShort(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
}

export function formatTime(iso: string): string {
  return new Date(iso).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });
}

export function isUpcoming(a: Appointment): boolean {
  return (
    (a.status === "confirmed" || a.status === "pending_deposit") &&
    +new Date(a.start) >= Date.now()
  );
}

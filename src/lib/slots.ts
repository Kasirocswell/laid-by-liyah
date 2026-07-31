/**
 * Simple availability generator for the POC. Produces hourly slots inside the
 * business hours for a given date. Live scheduling (real availability, buffers,
 * conflicts) would come from Supabase — this keeps the booking flow demoable.
 */

// Open/close hour (24h) per weekday. 0 = Sunday … 6 = Saturday.
const HOURS: Record<number, { open: number; close: number } | null> = {
  0: { open: 11, close: 15 }, // Sun — "times may vary", show a friendly window
  1: { open: 9, close: 13 }, // Mon
  2: { open: 9, close: 13 },
  3: { open: 9, close: 13 },
  4: { open: 9, close: 13 },
  5: { open: 9, close: 13 }, // Fri
  6: { open: 10, close: 13 }, // Sat
};

export function slotsForDate(dateStr: string): string[] {
  if (!dateStr) return [];
  const date = new Date(`${dateStr}T00:00:00`);
  const weekday = date.getDay();
  const window = HOURS[weekday];
  if (!window) return [];

  const slots: string[] = [];
  for (let h = window.open; h < window.close; h++) {
    const d = new Date(date);
    d.setHours(h, 0, 0, 0);
    // Don't offer past slots for today.
    if (+d < Date.now()) continue;
    slots.push(d.toISOString());
  }
  return slots;
}

/** Minimum bookable date (today + 1, since bookings need 24h notice). */
export function minBookableDate(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().slice(0, 10);
}

export function labelForSlot(iso: string): string {
  return new Date(iso).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });
}

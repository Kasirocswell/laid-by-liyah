import type { Appointment, Client } from "@/lib/types";

/**
 * Demo data for the POC. On first load the mock backend seeds this so the
 * client dashboard has something to show. A demo account is included so you
 * can log in immediately without signing up.
 *
 *   Demo login →  email: demo@laidbyliyah.com   password: demo1234
 */

export const DEMO_EMAIL = "demo@laidbyliyah.com";
export const DEMO_PASSWORD = "demo1234";

const demoClientId = "client_demo";

export const seedClients: Array<Client & { password: string }> = [
  {
    id: demoClientId,
    fullName: "Jasmine Carter",
    email: DEMO_EMAIL,
    phone: "+12105550142",
    password: DEMO_PASSWORD,
  },
];

/** Build seed appointments relative to "now" so they always look current. */
export function buildSeedAppointments(): Appointment[] {
  const now = Date.now();
  const day = 24 * 60 * 60 * 1000;

  const at = (offsetDays: number, hour: number) => {
    const d = new Date(now + offsetDays * day);
    d.setHours(hour, 0, 0, 0);
    return d.toISOString();
  };

  return [
    {
      id: "appt_seed_1",
      clientId: demoClientId,
      serviceId: "boho-medium",
      start: at(6, 10),
      status: "confirmed",
      travel: false,
      notes: "Bringing my own curly pieces.",
      depositPaid: 25,
      createdAt: new Date(now - 2 * day).toISOString(),
    },
    {
      id: "appt_seed_2",
      clientId: demoClientId,
      serviceId: "knotless-medium",
      start: at(20, 11),
      status: "pending_deposit",
      travel: true,
      depositPaid: 0,
      createdAt: new Date(now - 1 * day).toISOString(),
    },
    {
      id: "appt_seed_3",
      clientId: demoClientId,
      serviceId: "feedin-cornrows",
      start: at(-14, 10),
      status: "completed",
      travel: false,
      depositPaid: 25,
      createdAt: new Date(now - 30 * day).toISOString(),
    },
  ];
}

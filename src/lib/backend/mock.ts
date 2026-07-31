import type { Appointment, Client } from "@/lib/types";
import type {
  Backend,
  AuthResult,
  NewAppointmentInput,
  SignUpInput,
} from "./types";
import { buildSeedAppointments, seedClients } from "./seed";

/**
 * Mock backend — browser localStorage. Mirrors what Supabase Auth + Postgres
 * will do later, so the UI is written against a stable interface.
 *
 * NOTE: passwords are stored in plaintext in localStorage. This is fine for a
 * local POC ONLY. Real auth is handled by Supabase (hashed, server-side) once
 * the seam is switched over — never ship this mock to production.
 */

const KEYS = {
  clients: "lbl.clients",
  appointments: "lbl.appointments",
  session: "lbl.session", // holds the signed-in client id
} as const;

type StoredClient = Client & { password: string };

function canUseStorage(): boolean {
  return typeof window !== "undefined" && !!window.localStorage;
}

function read<T>(key: string, fallback: T): T {
  if (!canUseStorage()) return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write<T>(key: string, value: T): void {
  if (!canUseStorage()) return;
  window.localStorage.setItem(key, JSON.stringify(value));
}

/** Seed demo data once. */
function ensureSeeded(): void {
  if (!canUseStorage()) return;
  if (!window.localStorage.getItem(KEYS.clients)) {
    write<StoredClient[]>(KEYS.clients, seedClients);
  }
  if (!window.localStorage.getItem(KEYS.appointments)) {
    write<Appointment[]>(KEYS.appointments, buildSeedAppointments());
  }
}

function publicClient(c: StoredClient): Client {
  const { password: _pw, ...rest } = c;
  void _pw;
  return rest;
}

function newId(prefix: string): string {
  const rand =
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.floor(Math.random() * 1e6)}`;
  return `${prefix}_${rand}`;
}

export const mockBackend: Backend = {
  name: "mock",

  async signUp(input: SignUpInput): Promise<AuthResult> {
    ensureSeeded();
    const email = input.email.trim().toLowerCase();
    const clients = read<StoredClient[]>(KEYS.clients, []);
    if (clients.some((c) => c.email.toLowerCase() === email)) {
      return { ok: false, error: "An account with that email already exists." };
    }
    const client: StoredClient = {
      id: newId("client"),
      fullName: input.fullName.trim(),
      email,
      phone: input.phone.trim(),
      password: input.password,
    };
    write(KEYS.clients, [...clients, client]);
    write(KEYS.session, client.id);
    return { ok: true, client: publicClient(client) };
  },

  async signIn(email: string, password: string): Promise<AuthResult> {
    ensureSeeded();
    const clients = read<StoredClient[]>(KEYS.clients, []);
    const match = clients.find(
      (c) => c.email.toLowerCase() === email.trim().toLowerCase()
    );
    if (!match || match.password !== password) {
      return { ok: false, error: "Incorrect email or password." };
    }
    write(KEYS.session, match.id);
    return { ok: true, client: publicClient(match) };
  },

  async signOut(): Promise<void> {
    if (canUseStorage()) window.localStorage.removeItem(KEYS.session);
  },

  async getCurrentClient(): Promise<Client | null> {
    ensureSeeded();
    const id = read<string | null>(KEYS.session, null);
    if (!id) return null;
    const clients = read<StoredClient[]>(KEYS.clients, []);
    const match = clients.find((c) => c.id === id);
    return match ? publicClient(match) : null;
  },

  async listAppointments(clientId: string): Promise<Appointment[]> {
    ensureSeeded();
    const all = read<Appointment[]>(KEYS.appointments, []);
    return all
      .filter((a) => a.clientId === clientId)
      .sort((a, b) => +new Date(a.start) - +new Date(b.start));
  },

  async createAppointment(input: NewAppointmentInput): Promise<Appointment> {
    ensureSeeded();
    const all = read<Appointment[]>(KEYS.appointments, []);
    const appt: Appointment = {
      id: newId("appt"),
      clientId: input.clientId,
      serviceId: input.serviceId,
      start: input.start,
      status: "pending_deposit",
      travel: input.travel,
      notes: input.notes,
      depositPaid: 0,
      createdAt: new Date().toISOString(),
    };
    write(KEYS.appointments, [...all, appt]);
    return appt;
  },

  async updateAppointment(
    id: string,
    patch: Partial<
      Pick<Appointment, "status" | "depositPaid" | "start" | "notes">
    >
  ): Promise<Appointment> {
    const all = read<Appointment[]>(KEYS.appointments, []);
    const idx = all.findIndex((a) => a.id === id);
    if (idx === -1) throw new Error("Appointment not found");
    all[idx] = { ...all[idx], ...patch };
    write(KEYS.appointments, all);
    return all[idx];
  },
};

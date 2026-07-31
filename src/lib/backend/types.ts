import type { Appointment, Client } from "@/lib/types";

/**
 * The Backend interface is the seam between the app and its data layer.
 * `mockBackend` implements it with browser localStorage (POC).
 * A future `supabaseBackend` will implement the same interface against
 * Supabase Auth + Postgres — pages never change.
 */

export interface SignUpInput {
  fullName: string;
  email: string;
  phone: string;
  password: string;
}

export interface NewAppointmentInput {
  clientId: string;
  serviceId: string;
  start: string; // ISO
  travel: boolean;
  notes?: string;
}

export type AuthResult =
  | { ok: true; client: Client }
  | { ok: false; error: string };

export interface Backend {
  /** Name of the active backend, e.g. "mock" or "supabase". */
  readonly name: string;

  signUp(input: SignUpInput): Promise<AuthResult>;
  signIn(email: string, password: string): Promise<AuthResult>;
  signOut(): Promise<void>;
  /** Currently signed-in client, or null. */
  getCurrentClient(): Promise<Client | null>;

  listAppointments(clientId: string): Promise<Appointment[]>;
  createAppointment(input: NewAppointmentInput): Promise<Appointment>;
  updateAppointment(
    id: string,
    patch: Partial<Pick<Appointment, "status" | "depositPaid" | "start" | "notes">>
  ): Promise<Appointment>;
}

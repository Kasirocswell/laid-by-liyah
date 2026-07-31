/** Shared domain types for Laid by Liyah. */

export type ServiceCategory =
  | "Knotless Braids"
  | "Boho / Goddess"
  | "Cornrows / Feed-in"
  | "Twists & Locs"
  | "Kids"
  | "Add-ons";

export interface Service {
  id: string;
  name: string;
  category: ServiceCategory;
  /** Total price in USD. The $25 deposit is included in this price. */
  price: number;
  durationMinutes: number;
  description: string;
  /** Optional add-on (styling, provided hair, travel) rather than a base style. */
  addOn?: boolean;
}

export type AppointmentStatus =
  | "pending_deposit" // booked but deposit not yet paid
  | "confirmed" // deposit received
  | "completed"
  | "cancelled";

export interface Appointment {
  id: string;
  clientId: string;
  serviceId: string;
  /** ISO datetime of the appointment start. */
  start: string;
  status: AppointmentStatus;
  /** Whether this is a travel (mobile) appointment. */
  travel: boolean;
  notes?: string;
  /** Amount paid toward the deposit so far, in USD. */
  depositPaid: number;
  createdAt: string;
}

export interface Client {
  id: string;
  fullName: string;
  email: string;
  phone: string;
}

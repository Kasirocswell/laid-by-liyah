/**
 * SMS SEAM — provider-agnostic messaging.
 *
 * The app only ever imports `sendSms` and the message builders. Swapping SMS
 * vendors (Twilio → Vonage → Plivo → TextGrid) means changing ONE file:
 * `provider.ts`. Nothing else in the app needs to know who sends the text.
 *
 * Free-tier friendly: with no credentials configured, the "console" provider is
 * used and messages are logged to the server console. Perfect for the POC —
 * flip on a real provider when Liyah is ready to send live texts.
 */

import { brand } from "@/lib/brand";
import { getSmsProvider } from "./provider";

export interface SmsMessage {
  to: string; // E.164, e.g. +12105551234
  body: string;
}

export interface SmsResult {
  ok: boolean;
  id?: string;
  provider: string;
  error?: string;
}

export interface SmsProvider {
  name: string;
  send(msg: SmsMessage): Promise<SmsResult>;
}

/** Send a single SMS through the configured provider. */
export async function sendSms(msg: SmsMessage): Promise<SmsResult> {
  const provider = getSmsProvider();
  try {
    return await provider.send(msg);
  } catch (err) {
    return {
      ok: false,
      provider: provider.name,
      error: err instanceof Error ? err.message : "Unknown SMS error",
    };
  }
}

/* ------------------------------------------------------------------ */
/* Message templates — one place for every text the business sends.    */
/* ------------------------------------------------------------------ */

export const smsTemplates = {
  bookingReceived: (name: string, serviceName: string, when: string) =>
    `Hey ${name}! 💗 Your ${serviceName} with ${brand.name} is booked for ${when}. ` +
    `Please send your $${brand.deposit} deposit to secure it — see you soon!`,

  depositConfirmed: (name: string, when: string) =>
    `${name}, your deposit is received and your appointment on ${when} is confirmed! ` +
    `Reply here if anything changes. — ${brand.stylistFirst}`,

  reminder: (name: string, when: string) =>
    `Reminder 💅 ${name}, your appointment with ${brand.name} is ${when}. ` +
    `15-min grace period applies. Can't make it? Reschedule 72+ hrs ahead.`,

  rescheduled: (name: string, when: string) =>
    `${name}, your ${brand.name} appointment is now ${when}. A $15 reschedule fee applies. See you then!`,
};

/**
 * SMS provider selection — the ONLY file to touch when changing SMS vendors.
 *
 * Default: "console" provider (logs to server console, zero setup, free).
 * Recommended production vendor: Twilio (pay-as-you-go, ~$0.008/SMS, trial
 * credit to start). The Twilio implementation is included below and activates
 * automatically once these env vars are set:
 *
 *   TWILIO_ACCOUNT_SID=ACxxxxxxxx
 *   TWILIO_AUTH_TOKEN=xxxxxxxx
 *   TWILIO_FROM_NUMBER=+1XXXXXXXXXX
 *
 * To move to another vendor (Vonage, Plivo, TextGrid), write a new provider
 * object with a `send()` method and return it here. The rest of the app is
 * untouched.
 */

import type { SmsProvider, SmsMessage, SmsResult } from "./index";

/** Logs messages instead of sending — used when no vendor is configured. */
const consoleProvider: SmsProvider = {
  name: "console",
  async send(msg: SmsMessage): Promise<SmsResult> {
    console.log(
      `\n[SMS · console] → ${msg.to}\n${"─".repeat(40)}\n${msg.body}\n${"─".repeat(40)}\n` +
        `(No SMS vendor configured — set TWILIO_* env vars to send for real.)\n`
    );
    return { ok: true, provider: "console", id: `console_${Date.now()}` };
  },
};

/**
 * Twilio provider — uses the REST API directly (no SDK dependency needed for a
 * POC). Activates when TWILIO_* env vars are present.
 */
function twilioProvider(): SmsProvider {
  const sid = process.env.TWILIO_ACCOUNT_SID!;
  const token = process.env.TWILIO_AUTH_TOKEN!;
  const from = process.env.TWILIO_FROM_NUMBER!;

  return {
    name: "twilio",
    async send(msg: SmsMessage): Promise<SmsResult> {
      const url = `https://api.twilio.com/2010-04-01/Accounts/${sid}/Messages.json`;
      const auth = Buffer.from(`${sid}:${token}`).toString("base64");
      const form = new URLSearchParams({ To: msg.to, From: from, Body: msg.body });

      const res = await fetch(url, {
        method: "POST",
        headers: {
          Authorization: `Basic ${auth}`,
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: form.toString(),
      });

      if (!res.ok) {
        const text = await res.text();
        return { ok: false, provider: "twilio", error: `${res.status} ${text}` };
      }
      const data = (await res.json()) as { sid?: string };
      return { ok: true, provider: "twilio", id: data.sid };
    },
  };
}

export function getSmsProvider(): SmsProvider {
  if (
    process.env.TWILIO_ACCOUNT_SID &&
    process.env.TWILIO_AUTH_TOKEN &&
    process.env.TWILIO_FROM_NUMBER
  ) {
    return twilioProvider();
  }
  return consoleProvider;
}

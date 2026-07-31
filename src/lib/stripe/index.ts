/**
 * STRIPE SEAM — deposit checkout.
 *
 * The app calls `createDepositCheckout()` and gets back a URL to redirect to.
 *
 * • No keys configured  → MOCK mode: returns an in-app `/checkout/mock` URL that
 *   simulates a successful $25 deposit. The whole booking flow works end-to-end
 *   with zero Stripe setup — ideal for the POC.
 * • STRIPE_SECRET_KEY set → LIVE mode: creates a real Stripe Checkout Session.
 *
 * Wiring Stripe for real:
 *   1. npm i stripe
 *   2. Set env vars:
 *        STRIPE_SECRET_KEY=sk_test_...
 *        STRIPE_WEBHOOK_SECRET=whsec_...        (for the webhook route)
 *        NEXT_PUBLIC_SITE_URL=https://your-domain
 *   3. Uncomment the `stripe` import + live block below.
 */

import { brand } from "@/lib/brand";
import { getService } from "@/lib/services";

export interface DepositCheckoutInput {
  appointmentId: string;
  serviceId: string;
  clientEmail: string;
}

export interface CheckoutSession {
  url: string;
  mode: "mock" | "live";
}

export function isStripeLive(): boolean {
  return Boolean(process.env.STRIPE_SECRET_KEY);
}

function siteUrl(): string {
  return process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
}

export async function createDepositCheckout(
  input: DepositCheckoutInput
): Promise<CheckoutSession> {
  const service = getService(input.serviceId);
  const label = service ? `${service.name} deposit` : "Appointment deposit";

  // ---- MOCK MODE -------------------------------------------------------
  if (!isStripeLive()) {
    const url = `/checkout/mock?appt=${encodeURIComponent(
      input.appointmentId
    )}&amount=${brand.deposit}`;
    return { url, mode: "mock" };
  }

  // ---- LIVE MODE -------------------------------------------------------
  // Uncomment after `npm i stripe` and setting STRIPE_SECRET_KEY.
  //
  // const Stripe = (await import("stripe")).default;
  // const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);
  // const session = await stripe.checkout.sessions.create({
  //   mode: "payment",
  //   customer_email: input.clientEmail,
  //   line_items: [
  //     {
  //       quantity: 1,
  //       price_data: {
  //         currency: "usd",
  //         unit_amount: brand.deposit * 100,
  //         product_data: { name: `${brand.name} — ${label}` },
  //       },
  //     },
  //   ],
  //   metadata: { appointmentId: input.appointmentId, serviceId: input.serviceId },
  //   success_url: `${siteUrl()}/dashboard?deposit=success&appt=${input.appointmentId}`,
  //   cancel_url: `${siteUrl()}/dashboard?deposit=cancelled&appt=${input.appointmentId}`,
  // });
  // return { url: session.url!, mode: "live" };

  // Fallback until the live block is enabled:
  void label;
  void siteUrl;
  throw new Error(
    "Stripe live mode not wired yet — uncomment the live block in src/lib/stripe/index.ts"
  );
}

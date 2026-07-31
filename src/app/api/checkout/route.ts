import type { NextRequest } from "next/server";
import { createDepositCheckout } from "@/lib/stripe";

/**
 * POST /api/checkout
 * Body: { appointmentId, serviceId, clientEmail }
 * Returns: { url } — where the client should go to pay the deposit.
 * In POC (no Stripe key) this is the in-app mock checkout; with a key it's a
 * real Stripe Checkout Session.
 */
export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      appointmentId?: string;
      serviceId?: string;
      clientEmail?: string;
    };

    if (!body.appointmentId || !body.serviceId || !body.clientEmail) {
      return Response.json(
        { error: "Missing appointmentId, serviceId, or clientEmail." },
        { status: 400 }
      );
    }

    const session = await createDepositCheckout({
      appointmentId: body.appointmentId,
      serviceId: body.serviceId,
      clientEmail: body.clientEmail,
    });

    return Response.json({ url: session.url, mode: session.mode });
  } catch (err) {
    return Response.json(
      { error: err instanceof Error ? err.message : "Checkout failed." },
      { status: 500 }
    );
  }
}

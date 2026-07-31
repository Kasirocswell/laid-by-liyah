import type { NextRequest } from "next/server";
import { sendSms, smsTemplates } from "@/lib/sms";

/**
 * POST /api/notify — sends an appointment SMS through the SMS seam.
 * Body: { type, phone, name, serviceName?, when? }
 *
 * With no SMS vendor configured, messages are logged to the server console
 * (check your terminal). Set TWILIO_* env vars to send real texts.
 */
export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      type?: keyof typeof smsTemplates;
      phone?: string;
      name?: string;
      serviceName?: string;
      when?: string;
    };

    const { type, phone, name = "love", serviceName = "appointment", when = "your scheduled time" } =
      body;

    if (!type || !phone || !(type in smsTemplates)) {
      return Response.json(
        { error: "Missing or invalid 'type'/'phone'." },
        { status: 400 }
      );
    }

    let text: string;
    switch (type) {
      case "bookingReceived":
        text = smsTemplates.bookingReceived(name, serviceName, when);
        break;
      case "depositConfirmed":
        text = smsTemplates.depositConfirmed(name, when);
        break;
      case "reminder":
        text = smsTemplates.reminder(name, when);
        break;
      case "rescheduled":
        text = smsTemplates.rescheduled(name, when);
        break;
      default:
        return Response.json({ error: "Unknown type." }, { status: 400 });
    }

    const result = await sendSms({ to: phone, body: text });
    return Response.json(result, { status: result.ok ? 200 : 502 });
  } catch (err) {
    return Response.json(
      { error: err instanceof Error ? err.message : "Notify failed." },
      { status: 500 }
    );
  }
}

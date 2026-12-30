import {
  verifyCancellationToken,
  type CancellationBooking,
} from "@/lib/booking-cancellation";
import { buildBookingCancellationEmail } from "@/lib/booking-emails";
import { deleteCalendarEvent, GoogleCalendarError } from "@/lib/google-calendar";
import { sendEmail } from "@/lib/send-email";
import { resolveSiteOrigin } from "@/lib/site";

export const runtime = "nodejs";

const MAX_TOKEN_LENGTH = 2_000;

function jsonResponse(
  body: { ok: boolean; error?: string; cancelled?: boolean; emailSent?: boolean },
  status: number,
) {
  return Response.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

async function sendCancellationEmail(booking: CancellationBooking, request: Request) {
  const agendaUrl = `${resolveSiteOrigin(request).replace(/\/+$/, "")}/agenda`;
  const email = buildBookingCancellationEmail(booking, { agendaUrl });

  await sendEmail({
    to: booking.email,
    replyTo: process.env.GMAIL_USER?.trim(),
    subject: email.subject,
    text: email.text,
    html: email.html,
  });
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return jsonResponse({ ok: false, error: "Invalid request." }, 400);
  }

  const token =
    body && typeof body === "object" && typeof (body as Record<string, unknown>).token === "string"
      ? ((body as Record<string, unknown>).token as string).trim()
      : "";

  if (!token || token.length > MAX_TOKEN_LENGTH) {
    return jsonResponse({ ok: false, error: "Invalid cancellation link." }, 400);
  }

  const result = verifyCancellationToken(token);

  if (result.status === "expired") {
    return jsonResponse({ ok: false, error: "This cancellation link has expired." }, 400);
  }

  if (result.status === "invalid") {
    return jsonResponse({ ok: false, error: "Invalid cancellation link." }, 400);
  }

  const booking = result.booking;

  try {
    const deleted = await deleteCalendarEvent(booking.eventId);

    if (!deleted) {
      return jsonResponse({ ok: true, cancelled: false }, 200);
    }

    let emailSent = false;
    try {
      await sendCancellationEmail(booking, request);
      emailSent = true;
    } catch (error) {
      console.error(
        "Booking cancellation email failed:",
        error instanceof Error ? error.message : "Unknown error",
      );
    }

    return jsonResponse({ ok: true, cancelled: true, emailSent }, 200);
  } catch (error) {
    console.error(
      "Booking cancellation failed:",
      error instanceof Error ? error.message : "Unknown error",
    );
    return jsonResponse(
      { ok: false, error: "The booking could not be cancelled." },
      error instanceof GoogleCalendarError ? error.status : 502,
    );
  }
}

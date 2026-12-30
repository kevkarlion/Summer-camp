import {
  buildCancellationUrl,
  createCancellationToken,
  getCancellationExpiry,
} from "@/lib/booking-cancellation";
import { buildBookingConfirmationEmail } from "@/lib/booking-emails";
import {
  buildSlotRange,
  getBookingDateBounds,
  isWeekday,
  VIDEO_CALL_TIME_SLOTS,
} from "@/lib/calendar-slots";
import {
  createCalendarEvent,
  GoogleCalendarError,
  queryFreeBusy,
} from "@/lib/google-calendar";
import { sendEmail } from "@/lib/send-email";
import { resolveSiteOrigin } from "@/lib/site";

export const runtime = "nodejs";

const MAX_NAME_LENGTH = 120;
const MAX_EMAIL_LENGTH = 254;
const MAX_PHONE_LENGTH = 40;
const MAX_TOPIC_LENGTH = 120;
const MAX_LANGUAGE_LENGTH = 30;
const MAX_MESSAGE_LENGTH = 2_000;

type BookingPayload = {
  name: string;
  email: string;
  phone: string;
  topic: string;
  language: string;
  message: string;
  date: string;
  time: string;
  website: string;
};

function jsonResponse(
  body: {
    ok: boolean;
    error?: string;
    meetingLink?: string;
    eventId?: string;
    emailSent?: boolean;
  },
  status: number,
) {
  return Response.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

function readText(value: unknown, maxLength: number) {
  if (typeof value !== "string") {
    return null;
  }

  const text = value.trim();
  return text.length > maxLength ? null : text;
}

function readOptionalText(value: unknown, maxLength: number) {
  if (value === undefined || value === null) {
    return "";
  }

  return readText(value, maxLength);
}

function validatePayload(value: unknown): BookingPayload | null {
  if (!value || typeof value !== "object") {
    return null;
  }

  const payload = value as Record<string, unknown>;
  const name = readText(payload.name, MAX_NAME_LENGTH);
  const email = readText(payload.email, MAX_EMAIL_LENGTH);
  const phone = readOptionalText(payload.phone, MAX_PHONE_LENGTH);
  const topic = readText(payload.topic, MAX_TOPIC_LENGTH);
  const language = readText(payload.language, MAX_LANGUAGE_LENGTH);
  const message = readOptionalText(payload.message, MAX_MESSAGE_LENGTH);
  const date = readText(payload.date, 10);
  const time = readText(payload.time, 5);
  const website = readOptionalText(payload.website, 200);

  if (
    name === null ||
    email === null ||
    phone === null ||
    topic === null ||
    language === null ||
    message === null ||
    date === null ||
    time === null ||
    website === null
  ) {
    return null;
  }

  if (
    name.length < 2 ||
    !/^\S+@\S+\.\S+$/.test(email) ||
    !topic ||
    !language ||
    !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
    !isWeekday(date) ||
    !VIDEO_CALL_TIME_SLOTS.includes(time as (typeof VIDEO_CALL_TIME_SLOTS)[number])
  ) {
    return null;
  }

  const { todayIso, maximumIso } = getBookingDateBounds();
  if (date < todayIso || date > maximumIso) {
    return null;
  }

  return {
    name,
    email: email.toLowerCase(),
    phone,
    topic,
    language,
    message,
    date,
    time,
    website,
  };
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return jsonResponse({ ok: false, error: "Invalid request." }, 400);
  }

  const booking = validatePayload(body);
  if (!booking) {
    return jsonResponse({ ok: false, error: "Invalid request." }, 400);
  }

  if (booking.website) {
    return jsonResponse({ ok: true }, 200);
  }

  const range = buildSlotRange(booking.date, booking.time);

  try {
    const { busy } = await queryFreeBusy(range.start, range.end);
    if (busy.length > 0) {
      return jsonResponse({ ok: false, error: "That slot is no longer available." }, 409);
    }

    const event = await createCalendarEvent({
      ...booking,
      start: range.start,
      end: range.end,
    });
    const meetingLink = event.hangoutLink;
    let emailSent = false;
    let cancelUrl: string | null = null;

    try {
      const token = createCancellationToken(
        {
          eventId: event.id,
          date: booking.date,
          time: booking.time,
          email: booking.email,
          name: booking.name,
        },
        getCancellationExpiry(booking.date, booking.time),
      );
      cancelUrl = buildCancellationUrl(token, resolveSiteOrigin(request));
    } catch (error) {
      console.error(
        "Booking cancellation link failed:",
        error instanceof Error ? error.message : "Unknown error",
      );
    }

    try {
      const email = buildBookingConfirmationEmail(booking, { meetingLink, cancelUrl });

      await sendEmail({
        to: booking.email,
        replyTo: process.env.GMAIL_USER?.trim(),
        subject: email.subject,
        text: email.text,
        html: email.html,
      });
      emailSent = true;
    } catch (error) {
      console.error(
        "Calendar booking email failed:",
        error instanceof Error ? error.message : "Unknown error",
      );
    }

    return jsonResponse(
      { ok: true, meetingLink, eventId: event.id, emailSent },
      201,
    );
  } catch (error) {
    console.error(
      "Google Calendar booking failed:",
      error instanceof Error ? error.message : "Unknown error",
    );
    return jsonResponse(
      { ok: false, error: "The slot could not be booked." },
      error instanceof GoogleCalendarError ? error.status : 502,
    );
  }
}

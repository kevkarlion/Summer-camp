import { JWT } from "google-auth-library";

import { CALENDAR_TIME_ZONE, type BusyPeriod } from "@/lib/calendar-slots";

const CALENDAR_SCOPE = "https://www.googleapis.com/auth/calendar";
const CALENDAR_API_BASE = "https://www.googleapis.com/calendar/v3";

type GoogleCalendarConfig = {
  calendarId: string;
  serviceAccountEmail: string;
  privateKey: string;
};

type FreeBusyResponse = {
  calendars?: Record<
    string,
    {
      busy?: Array<{ start: string; end: string }>;
      errors?: Array<{ domain: string; reason: string }>;
    }
  >;
};

export type CalendarBooking = {
  name: string;
  email: string;
  phone: string;
  topic: string;
  language: string;
  message: string;
  date: string;
  time: string;
  start: string;
  end: string;
};

export type CreatedCalendarEvent = {
  id: string;
  htmlLink?: string;
  hangoutLink?: string;
};

export type CalendarEventDetails = {
  id: string;
  summary?: string;
  start?: string;
  end?: string;
};

export class GoogleCalendarError extends Error {
  status: number;

  constructor(message: string, status = 502) {
    super(message);
    this.name = "GoogleCalendarError";
    this.status = status;
  }
}

function getGoogleCalendarConfig(): GoogleCalendarConfig {
  const calendarId = process.env.GOOGLE_CALENDAR_ID?.trim();
  const serviceAccountEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL?.trim();
  const privateKey = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n").trim();

  if (!calendarId || !serviceAccountEmail || !privateKey) {
    throw new GoogleCalendarError("Google Calendar is not configured.", 503);
  }

  return { calendarId, serviceAccountEmail, privateKey };
}

async function getAccessToken(config: GoogleCalendarConfig) {
  const auth = new JWT({
    email: config.serviceAccountEmail,
    key: config.privateKey,
    scopes: [CALENDAR_SCOPE],
  });
  const token = await auth.getAccessToken();
  const accessToken = typeof token === "string" ? token : token.token;

  if (!accessToken) {
    throw new GoogleCalendarError("Google Calendar authentication failed.", 502);
  }

  return accessToken;
}

async function calendarRequest<T>(config: GoogleCalendarConfig, path: string, init: RequestInit) {
  const accessToken = await getAccessToken(config);
  const response = await fetch(`${CALENDAR_API_BASE}${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
      ...init.headers,
    },
  });
  const body = (await response.json().catch(() => ({}))) as T & {
    error?: { message?: string };
  };

  if (!response.ok) {
    const message = body.error?.message || "Google Calendar request failed.";
    throw new GoogleCalendarError(message, response.status);
  }

  return body;
}

export async function queryFreeBusy(
  timeMin: string,
  timeMax: string,
): Promise<{ calendarId: string; busy: BusyPeriod[] }> {
  const config = getGoogleCalendarConfig();
  const body = await calendarRequest<FreeBusyResponse>(config, "/freeBusy", {
    method: "POST",
    body: JSON.stringify({
      timeMin,
      timeMax,
      timeZone: CALENDAR_TIME_ZONE,
      items: [{ id: config.calendarId }],
    }),
  });
  const calendar = body.calendars?.[config.calendarId];

  if (calendar?.errors?.length) {
    throw new GoogleCalendarError("The calendar is not accessible to the service account.", 404);
  }

  if (!calendar) {
    throw new GoogleCalendarError("The calendar response did not include the configured calendar.", 502);
  }

  return {
    calendarId: config.calendarId,
    busy: calendar?.busy ?? [],
  };
}

export async function createCalendarEvent(
  booking: CalendarBooking,
): Promise<CreatedCalendarEvent> {  const config = getGoogleCalendarConfig();
  const calendarPath = encodeURIComponent(config.calendarId);
  const description = [
    "Videollamada reservada desde Patagonia Summer Camp 2027.",
    "",
    `Nombre: ${booking.name}`,
    `Correo: ${booking.email}`,
    `Teléfono: ${booking.phone || "No informado"}`,
    `Motivo: ${booking.topic}`,
    `Idioma: ${booking.language}`,
    ...(booking.message ? ["", `Mensaje: ${booking.message}`] : []),
  ].join("\n");

  const event = await calendarRequest<CreatedCalendarEvent>(
    config,
    `/calendars/${calendarPath}/events?sendUpdates=none`,
    {
      method: "POST",
      body: JSON.stringify({
        id: `pscvc${booking.date.replaceAll("-", "")}${booking.time.replace(":", "")}`,
        summary: `Videollamada · ${booking.name}`,
        description,
        start: {
          dateTime: booking.start,
          timeZone: CALENDAR_TIME_ZONE,
        },
        end: {
          dateTime: booking.end,
          timeZone: CALENDAR_TIME_ZONE,
        },
        guestsCanInviteOthers: false,
        guestsCanModify: false,
      }),
    },
  );

  return event;
}

function eventPath(config: GoogleCalendarConfig, eventId: string) {
  return `/calendars/${encodeURIComponent(config.calendarId)}/events/${encodeURIComponent(
    eventId,
  )}`;
}

/**
 * Reads a single event. Returns null when the event no longer exists, which is
 * how the cancellation page tells "already cancelled" apart from "invalid link".
 */
export async function getCalendarEvent(
  eventId: string,
): Promise<CalendarEventDetails | null> {
  const config = getGoogleCalendarConfig();

  try {
    const event = await calendarRequest<{
      id: string;
      status?: string;
      summary?: string;
      start?: { dateTime?: string };
      end?: { dateTime?: string };
    }>(config, eventPath(config, eventId), { method: "GET" });

    // Google keeps deleted events around with status "cancelled" instead of a 404.
    if (event.status === "cancelled") {
      return null;
    }

    return {
      id: event.id,
      summary: event.summary,
      start: event.start?.dateTime,
      end: event.end?.dateTime,
    };
  } catch (error) {
    if (error instanceof GoogleCalendarError && (error.status === 404 || error.status === 410)) {
      return null;
    }

    throw error;
  }
}

/**
 * Deletes a booking event. Returns false when the event was already gone.
 */
export async function deleteCalendarEvent(eventId: string): Promise<boolean> {
  const config = getGoogleCalendarConfig();

  try {
    await calendarRequest<unknown>(config, eventPath(config, eventId), { method: "DELETE" });
    return true;
  } catch (error) {
    if (error instanceof GoogleCalendarError && (error.status === 404 || error.status === 410)) {
      return false;
    }

    throw error;
  }
}

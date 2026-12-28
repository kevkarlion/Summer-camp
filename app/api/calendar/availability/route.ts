import {
  enumerateDates,
  isWeekday,
  slotOverlapsBusy,
  VIDEO_CALL_TIME_SLOTS,
} from "@/lib/calendar-slots";
import { GoogleCalendarError, queryFreeBusy } from "@/lib/google-calendar";

export const runtime = "nodejs";

const MAX_RANGE_DAYS = 62;

function isIsoDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const parsed = new Date(`${value}T12:00:00Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}

function jsonResponse(body: { ok: boolean; error?: string; busySlots?: Array<{ date: string; time: string }> }, status: number) {
  return Response.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const start = url.searchParams.get("start")?.trim() ?? "";
  const end = url.searchParams.get("end")?.trim() ?? "";

  if (!isIsoDate(start) || !isIsoDate(end) || start > end) {
    return jsonResponse({ ok: false, error: "Invalid date range." }, 400);
  }

  const dates = enumerateDates(start, end);
  if (dates.length > MAX_RANGE_DAYS) {
    return jsonResponse({ ok: false, error: "Date range is too large." }, 400);
  }

  try {
    const { busy } = await queryFreeBusy(`${start}T00:00:00-03:00`, `${end}T23:59:59-03:00`);
    const busySlots = dates.flatMap((date) => {
      if (!isWeekday(date)) {
        return [];
      }

      return VIDEO_CALL_TIME_SLOTS.filter((time) => slotOverlapsBusy(date, time, busy)).map(
        (time) => ({ date, time }),
      );
    });

    return jsonResponse({ ok: true, busySlots }, 200);
  } catch (error) {
    console.error(
      "Google Calendar availability failed:",
      error instanceof Error ? error.message : "Unknown error",
    );
    return jsonResponse(
      { ok: false, error: "Calendar availability is temporarily unavailable." },
      error instanceof GoogleCalendarError ? error.status : 502,
    );
  }
}

import type { Metadata } from "next";

import { verifyCancellationToken } from "@/lib/booking-cancellation";
import { getCalendarEvent } from "@/lib/google-calendar";

import { CancelBookingView, type CancelBookingState } from "./cancel-view";

import "../agenda.css";

export const metadata: Metadata = {
  title: "Cancel your video call | Patagonia Summer Camp 2027",
  description: "Cancel a booked video call with the Patagonia Summer Camp team.",
  robots: { index: false, follow: false },
};

export default async function CancelBookingPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  const { token } = await searchParams;
  const result = verifyCancellationToken(token);

  if (result.status === "expired") {
    return <CancelBookingView state="expired" />;
  }

  if (result.status === "invalid") {
    return <CancelBookingView state="invalid" />;
  }

  const booking = result.booking;

  let eventExists = true;
  let calendarUnavailable = false;

  try {
    eventExists = (await getCalendarEvent(booking.eventId)) !== null;
  } catch {
    calendarUnavailable = true;
  }

  const state: CancelBookingState = calendarUnavailable
    ? "error"
    : eventExists
      ? "active"
      : "alreadyCancelled";

  return (
    <CancelBookingView
      state={state}
      booking={booking}
      token={calendarUnavailable ? undefined : token}
    />
  );
}

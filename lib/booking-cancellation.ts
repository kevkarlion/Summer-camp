import { createHmac, timingSafeEqual } from "node:crypto";

import { buildSlotRange } from "./calendar-slots.ts";

export const CANCELLATION_TOKEN_VERSION = "v1";
export const CANCELLATION_LINK_TTL_DAYS = 30;

export class CancellationConfigurationError extends Error {
  status = 503;

  constructor() {
    super("Booking cancellation is not configured.");
    this.name = "CancellationConfigurationError";
  }
}

export type CancellationBooking = {
  eventId: string;
  date: string;
  time: string;
  email: string;
  name: string;
};

export type CancellationTokenResult =
  | { status: "valid"; booking: CancellationBooking }
  | { status: "expired" }
  | { status: "invalid" };

type TokenPayload = CancellationBooking & {
  v: string;
  exp: number;
};

function getCancellationSecret() {
  const secret = process.env.BOOKING_CANCEL_SECRET?.trim();

  if (!secret) {
    throw new CancellationConfigurationError();
  }

  return secret;
}

function sign(payload: string, secret: string) {
  return createHmac("sha256", secret).update(payload).digest("base64url");
}

function safeEqual(left: string, right: string) {
  const leftBuffer = Buffer.from(left);
  const rightBuffer = Buffer.from(right);

  if (leftBuffer.length !== rightBuffer.length) {
    return false;
  }

  return timingSafeEqual(leftBuffer, rightBuffer);
}

/**
 * The link stays usable until a month after the call, so a family can cancel
 * weeks ahead without the token expiring before the booking does.
 */
export function getCancellationExpiry(date: string, time: string) {
  const slot = buildSlotRange(date, time);
  const slotStart = new Date(slot.start).getTime();

  return Math.floor((slotStart + CANCELLATION_LINK_TTL_DAYS * 86_400_000) / 1000);
}

export function createCancellationToken(booking: CancellationBooking, expiresAt: number) {
  const secret = getCancellationSecret();
  const payload: TokenPayload = {
    v: CANCELLATION_TOKEN_VERSION,
    eventId: booking.eventId,
    date: booking.date,
    time: booking.time,
    email: booking.email,
    name: booking.name,
    exp: expiresAt,
  };
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");

  return `${encoded}.${sign(encoded, secret)}`;
}

export function verifyCancellationToken(
  token: string | undefined | null,
  now = Date.now(),
): CancellationTokenResult {
  if (!token) {
    return { status: "invalid" };
  }

  let secret: string;
  try {
    secret = getCancellationSecret();
  } catch {
    return { status: "invalid" };
  }

  const [encoded, signature] = token.split(".");
  if (!encoded || !signature || !safeEqual(signature, sign(encoded, secret))) {
    return { status: "invalid" };
  }

  let payload: TokenPayload;
  try {
    payload = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8")) as TokenPayload;
  } catch {
    return { status: "invalid" };
  }

  if (
    payload?.v !== CANCELLATION_TOKEN_VERSION ||
    !payload.eventId ||
    !payload.email ||
    !payload.date ||
    !payload.time ||
    typeof payload.exp !== "number"
  ) {
    return { status: "invalid" };
  }

  if (payload.exp * 1000 <= now) {
    return { status: "expired" };
  }

  return {
    status: "valid",
    booking: {
      eventId: payload.eventId,
      date: payload.date,
      time: payload.time,
      email: payload.email,
      name: payload.name,
    },
  };
}

export function buildCancellationUrl(token: string, siteUrl: string) {
  const base = siteUrl.replace(/\/+$/, "");
  return `${base}/agenda/cancelar?token=${encodeURIComponent(token)}`;
}

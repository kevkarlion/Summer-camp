import assert from "node:assert/strict";
import { test } from "node:test";

process.env.BOOKING_CANCEL_SECRET = "test-secret-for-cancellation-tokens";

const {
  buildCancellationUrl,
  createCancellationToken,
  getCancellationExpiry,
  verifyCancellationToken,
} = await import("../lib/booking-cancellation.ts");

const booking = {
  eventId: "pscvc202712061700",
  date: "2027-12-06",
  time: "17:00",
  email: "familia@email.com",
  name: "Familia Test",
};

test("a signed token verifies back to the booking it was created for", () => {
  const token = createCancellationToken(booking, getCancellationExpiry(booking.date, booking.time));
  const result = verifyCancellationToken(token);

  assert.equal(result.status, "valid");
  assert.deepEqual(result.status === "valid" ? result.booking : null, booking);
});

test("a tampered token is rejected as invalid", () => {
  const token = createCancellationToken(booking, getCancellationExpiry(booking.date, booking.time));
  const [encoded, signature] = token.split(".");
  const payload = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8"));
  payload.email = "attacker@email.com";
  const forged = `${Buffer.from(JSON.stringify(payload), "utf8").toString("base64url")}.${signature}`;

  assert.equal(verifyCancellationToken(forged).status, "invalid");
  assert.equal(verifyCancellationToken(`${encoded}.wrong-signature`).status, "invalid");
  assert.equal(verifyCancellationToken("not-a-token").status, "invalid");
  assert.equal(verifyCancellationToken("").status, "invalid");
  assert.equal(verifyCancellationToken(undefined).status, "invalid");
});

test("an expired token is reported as expired, not as invalid", () => {
  const token = createCancellationToken(booking, Math.floor(Date.now() / 1000) - 60);

  assert.equal(verifyCancellationToken(token).status, "expired");
});

test("the token expires a month after the call, not before it", () => {
  const expiry = getCancellationExpiry("2027-12-06", "17:00");
  const slotStart = new Date("2027-12-06T17:00:00-03:00").getTime();

  assert.ok(expiry * 1000 > slotStart);
  assert.equal(expiry * 1000 - slotStart, 30 * 86_400_000);
});

test("the cancellation URL points at the agenda cancel route", () => {
  const token = createCancellationToken(booking, getCancellationExpiry(booking.date, booking.time));
  const url = new URL(buildCancellationUrl(token, "https://www.patagoniasummercamp.com/"));

  assert.equal(url.pathname, "/agenda/cancelar");
  assert.equal(url.searchParams.get("token"), token);
});

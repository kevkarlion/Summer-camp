import assert from "node:assert/strict";
import { test } from "node:test";

import {
  buildBookingCancellationEmail,
  buildBookingConfirmationEmail,
} from "../lib/booking-emails.ts";

const booking = {
  name: "Familia Test",
  email: "familia@email.com",
  date: "2027-12-06",
  time: "17:00",
  topic: "The residence and accommodation",
  language: "English",
  message: "",
};

const cancelUrl =
  "https://www.patagoniasummercamp.com/agenda/cancelar?token=abc.def";

test("the confirmation email carries the cancellation link", () => {
  const email = buildBookingConfirmationEmail(booking, { cancelUrl });

  assert.ok(email.text.includes(cancelUrl));
  assert.ok(email.html.includes(cancelUrl));
  assert.ok(email.html.includes("Cancelar la videollamada"));
  assert.equal(email.subject, "Videollamada reservada · 2027-12-06 17:00");
});

test("the confirmation email still works without a cancellation link", () => {
  const email = buildBookingConfirmationEmail(booking, { cancelUrl: null });

  assert.ok(!email.text.includes("cancelarlo"));
  assert.ok(!email.html.includes(cancelUrl));
  assert.ok(email.text.includes("El equipo te enviará el enlace de la videollamada por separado."));
});

test("the confirmation email carries the meeting link when the calendar gives one", () => {
  const meetingLink = "https://meet.google.com/abc-defg-hij";
  const email = buildBookingConfirmationEmail(booking, { meetingLink, cancelUrl });

  assert.ok(email.text.includes(meetingLink));
  assert.ok(email.html.includes(meetingLink));
});

test("the confirmation email escapes what the family typed", () => {
  const email = buildBookingConfirmationEmail(
    { ...booking, name: "<script>alert(1)</script>", message: "5 > 3 & 2 < 4" },
    { cancelUrl },
  );

  assert.ok(!email.html.includes("<script>"));
  assert.ok(email.html.includes("&lt;script&gt;"));
  assert.ok(email.html.includes("5 &gt; 3 &amp; 2 &lt; 4"));
});

test("the cancellation email confirms the slot is free again and links to the agenda", () => {
  const email = buildBookingCancellationEmail(
    { name: "Familia Test", date: "2027-12-06", time: "17:00" },
    { agendaUrl: "https://www.patagoniasummercamp.com/agenda" },
  );

  assert.ok(email.text.includes("Tu videollamada quedó cancelada."));
  assert.ok(email.text.includes("https://www.patagoniasummercamp.com/agenda"));
  assert.ok(email.html.includes("https://www.patagoniasummercamp.com/agenda"));
  assert.equal(email.subject, "Videollamada cancelada · 2027-12-06 17:00");
});

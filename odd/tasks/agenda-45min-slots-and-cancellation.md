# Agenda: 45-minute slots and cancellation from email

Two changes to the `/agenda` booking flow: the video call slots become 45 minutes long
instead of 30, and every booking can be cancelled from the confirmation email.

## Specs

- S1 — "quiero que los horarios sean cada 45min, no cada 30". The slot grid steps by 45 minutes
  from 17:00 to 21:30 (7 slots: 17:00, 17:45, 18:30, 19:15, 20:00, 20:45, 21:30), each call lasts
  45 minutes, so the last call ends at 22:15 (Argentina time, UTC−3).
- S2 — Every "30 minutes" claim in the agenda copy (ES/EN) becomes "45 minutes", and the slot
  window copy says the calls run "between 17:00 and 22:15".
- S3 — "llega al mail una confirmacion de videollamada. es posible cancelarla tambien desde el mail?"
  The booking confirmation email carries a cancellation link built from a signed token; the token
  identifies the booking and cannot be forged or edited.
- S4 — The link opens a cancellation page that shows the booking details (date, time, name, topic)
  and requires an explicit "Cancel booking" action; the link alone never cancels anything.
- S5 — Cancelling deletes the Google Calendar event and sends a cancellation confirmation email
  to the address that booked the call.
- S6 — Invalid, tampered, expired, and already-cancelled tokens render an honest state page
  instead of an error; the cancellation page is never indexed by search engines.
- S7 — Deterministic tests cover the 45-minute slot math and the cancellation token sign/verify
  round trip, including tamper and expiry rejection; the existing availability and booking
  behaviour keeps working.

## Tasks

- T1 — S1, S2 — 45-minute slot grid, duration and agenda copy (ES/EN). Route: inline. Commit: `feat(agenda): 45-minute call slots`.
- T2 — S3, S6 — Cancellation token library, Google Calendar event read/delete, cancellation API route. Route: inline. Commit: `feat(agenda): signed cancellation tokens`.
- T3 — S4, S5 — Cancellation page with booking details, cancel button, cancellation email, cancellation link in the confirmation email. Route: inline. Commit: `feat(agenda): cancel booking from email`.
- T4 — S7, S6 — Tests for slot math and tokens, README documentation of the new secret. Route: inline. Commit: `test(agenda): cover slots and cancellation tokens`.

## Log

L1 — "vamos a realizar una serie de modificaciones. /agenda tiene una agenda donde podemos solicitar cada 30 min una reserva. quiero que los horarios sean cada 45min, no cada 30. A su vez, llega al mail una confirmacion de videollamada. es posible cancelarla tambien desde el mail? es decir implementar un sistema para poder cancelar esa reserva en la agenda?"

L2 — Decision (user): slot grid runs 17:00 → 21:30 in 45-minute steps, 7 slots, last call ends 22:15.

L3 — Decision (user): cancellation uses a link in the email that opens a confirmation page with an
explicit cancel action ("Link con confirmación"). No instant-cancel link, no reply-to-cancel flow.

L4 — Decision (implementer): the token is an HMAC-SHA256 signature over a compact payload
(`eventId|date|time|email|expiry`) using a new `BOOKING_CANCEL_SECRET` environment variable. Google
Calendar stays the single source of truth for the booking: the page reads the event to render
details and to tell "already cancelled" apart from "invalid link".

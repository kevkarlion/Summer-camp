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

- T1 — S1, S2 — 45-minute slot grid, duration and agenda copy (ES/EN). Route: inline. Commit: `b0fa666` `feat(agenda): 45-minute call slots`.
- T2 — S3, S6 — Cancellation token library, Google Calendar event read/delete, cancellation API route. Route: inline. Commit: `f95fa61` `feat(agenda): signed cancellation tokens and calendar deletion`.
- T3 — S4, S5 — Cancellation page with booking details, cancel button, cancellation email, cancellation link in the confirmation email. Route: inline. Commit: `c9a2236` `feat(agenda): cancel a booking from the confirmation email`.
- T4 — S7, S6 — Tests for slot math and tokens, README documentation of the new secret. Route: inline. Commit: `docs(agenda): document the cancellation flow`.

## Log

L1 — "vamos a realizar una serie de modificaciones. /agenda tiene una agenda donde podemos solicitar cada 30 min una reserva. quiero que los horarios sean cada 45min, no cada 30. A su vez, llega al mail una confirmacion de videollamada. es posible cancelarla tambien desde el mail? es decir implementar un sistema para poder cancelar esa reserva en la agenda?"

L2 — Decision (user): slot grid runs 17:00 → 21:30 in 45-minute steps, 7 slots, last call ends 22:15.

L3 — Decision (user): cancellation uses a link in the email that opens a confirmation page with an
explicit cancel action ("Link con confirmación"). No instant-cancel link, no reply-to-cancel flow.

L4 — Decision (implementer): the token is an HMAC-SHA256 signature over a compact payload
(`eventId|date|time|email|expiry`) using a new `BOOKING_CANCEL_SECRET` environment variable. Google
Calendar stays the single source of truth for the booking: the page reads the event to render
details and to tell "already cancelled" apart from "invalid link".

L5 — Discovery (implementer, live run against Google Calendar and Gmail): after a delete,
`events.get` answers `200` with `"status": "cancelled"` instead of `404`, while a second
`events.delete` answers `410`. The event lookup treats the cancelled status as "the booking is
gone", so the page stops offering a cancel action for a booking that no longer exists.

L6 — Delivery (implementer): the feature went out as three work-unit commits on
`feat/agenda-45min-cancellation` — slots (`b0fa666`), token and calendar layer (`f95fa61`), email and
cancellation page (`c9a2236`) — plus the documentation commit. The token layer lands before the
page because the endpoint it serves is what the page calls.

L7 — Evidence (implementer): `npm test` (17 tests), `npm run typecheck`, `npm run lint` and
`npm run build` pass. The end-to-end flow was verified against the real calendar and mailbox:
booking `201` with `emailSent: true`, cancel page shows the booking details, a tampered token
renders the invalid state, cancelling deletes the event with `emailSent: true`, the page then
renders "already cancelled" and a second cancellation is idempotent (`cancelled: false`).

L8 — Bug (reported by the user): clicking the cancellation link in the email opened
"No se puede acceder a este sitio". Cause: the email links were built from `siteConfig.url`, and
`www.patagoniasummercamp.com` has no DNS, so the link pointed to a domain that does not exist.
Fix (commit `e593b04`): `resolveSiteOrigin(request)` in `lib/site.ts` sends local bookings to the
origin that served them and every other host to the configured domain, so a spoofed `Host` cannot
redirect a family's link. `NEXT_PUBLIC_SITE_URL` was added to the Vercel production environment
pointing at `https://summer-camp-alpha.vercel.app`, the URL that is actually public today; it
takes effect on the next deploy and must be switched to the final domain when its DNS exists.

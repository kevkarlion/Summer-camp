import assert from "node:assert/strict";
import { test } from "node:test";

import { resolveSiteOrigin } from "../lib/site.ts";

test("a local booking keeps links on the running origin", () => {
  const request = new Request("http://localhost:3000/api/calendar/bookings");

  assert.equal(resolveSiteOrigin(request), "http://localhost:3000");
});

test("a booking made on the configured domain keeps the canonical origin", () => {
  const request = new Request("https://www.patagoniasummercamp.com/api/calendar/bookings");

  assert.equal(
    resolveSiteOrigin(request),
    new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.patagoniasummercamp.com").origin,
  );
});

test("a spoofed host cannot redirect the links away from the configured domain", () => {
  const request = new Request("https://attacker.example.com/api/calendar/bookings");

  assert.equal(
    resolveSiteOrigin(request),
    new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.patagoniasummercamp.com").origin,
  );
});

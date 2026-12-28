import assert from "node:assert/strict";
import { test } from "node:test";

import {
  buildSlotRange,
  enumerateDates,
  getBookingDateBounds,
  isWeekday,
  slotOverlapsBusy,
} from "../lib/calendar-slots.ts";

test("buildSlotRange uses a fixed -03:00 offset and 30 minutes", () => {
  assert.deepEqual(buildSlotRange("2027-12-06", "17:00"), {
    start: "2027-12-06T17:00:00-03:00",
    end: "2027-12-06T17:30:00-03:00",
  });
  assert.equal(buildSlotRange("2027-12-06", "22:00").end, "2027-12-06T22:30:00-03:00");
});

test("slotOverlapsBusy treats adjacent intervals as non-overlapping", () => {
  const busy = [{ start: "2027-12-06T17:30:00-03:00", end: "2027-12-06T18:00:00-03:00" }];
  assert.equal(slotOverlapsBusy("2027-12-06", "17:00", busy), false);
  assert.equal(slotOverlapsBusy("2027-12-06", "17:30", busy), true);
  assert.equal(slotOverlapsBusy("2027-12-06", "18:00", busy), false);
  assert.equal(slotOverlapsBusy("2027-12-06", "16:30", busy), false);
});

test("enumerateDates includes both boundary dates", () => {
  assert.deepEqual(enumerateDates("2027-12-01", "2027-12-03"), [
    "2027-12-01",
    "2027-12-02",
    "2027-12-03",
  ]);
});

test("isWeekday accepts Monday through Friday only", () => {
  assert.equal(isWeekday("2027-12-06"), true);
  assert.equal(isWeekday("2027-12-04"), false);
  assert.equal(isWeekday("2027-12-05"), false);
});

test("the booking window includes the camp week", () => {
  const bounds = getBookingDateBounds(new Date("2026-12-28T12:00:00Z"));
  assert.equal(bounds.todayIso, "2026-12-28");
  assert.equal(bounds.maximumIso, "2027-12-28");
  assert.ok("2027-12-06" <= bounds.maximumIso);
});

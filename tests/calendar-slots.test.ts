import assert from "node:assert/strict";
import { test } from "node:test";

import {
  buildSlotRange,
  enumerateDates,
  getBookingDateBounds,
  isWeekday,
  slotOverlapsBusy,
  VIDEO_CALL_DURATION_MINUTES,
  VIDEO_CALL_TIME_SLOTS,
} from "../lib/calendar-slots.ts";

test("buildSlotRange uses a fixed -03:00 offset and 45 minutes", () => {
  assert.deepEqual(buildSlotRange("2027-12-06", "17:00"), {
    start: "2027-12-06T17:00:00-03:00",
    end: "2027-12-06T17:45:00-03:00",
  });
  assert.equal(buildSlotRange("2027-12-06", "21:30").end, "2027-12-06T22:15:00-03:00");
});

test("slotOverlapsBusy treats adjacent intervals as non-overlapping", () => {
  const busy = [{ start: "2027-12-06T17:45:00-03:00", end: "2027-12-06T18:30:00-03:00" }];
  assert.equal(slotOverlapsBusy("2027-12-06", "17:00", busy), false);
  assert.equal(slotOverlapsBusy("2027-12-06", "17:45", busy), true);
  assert.equal(slotOverlapsBusy("2027-12-06", "18:30", busy), false);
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

test("the slot grid steps by 45 minutes from 17:00 to 21:30", () => {
  assert.equal(VIDEO_CALL_DURATION_MINUTES, 45);
  assert.deepEqual(VIDEO_CALL_TIME_SLOTS, [
    "17:00",
    "17:45",
    "18:30",
    "19:15",
    "20:00",
    "20:45",
    "21:30",
  ]);
});

test("every slot lasts 45 minutes and the last one ends at 22:15", () => {
  const last = VIDEO_CALL_TIME_SLOTS[VIDEO_CALL_TIME_SLOTS.length - 1];
  assert.equal(buildSlotRange("2027-12-06", last).end, "2027-12-06T22:15:00-03:00");

  for (const time of VIDEO_CALL_TIME_SLOTS) {
    const range = buildSlotRange("2027-12-06", time);
    const minutes =
      (new Date(range.end).getTime() - new Date(range.start).getTime()) / 60_000;
    assert.equal(minutes, 45);
  }
});

test("the booking window includes the camp week", () => {
  const bounds = getBookingDateBounds(new Date("2026-12-28T12:00:00Z"));
  assert.equal(bounds.todayIso, "2026-12-28");
  assert.equal(bounds.maximumIso, "2027-12-28");
  assert.ok("2027-12-06" <= bounds.maximumIso);
});

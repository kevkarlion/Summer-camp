export const CALENDAR_TIME_ZONE = "America/Argentina/Buenos_Aires";
export const VIDEO_CALL_DURATION_MINUTES = 30;
export const BOOKING_WINDOW_DAYS = 365;

export const VIDEO_CALL_TIME_SLOTS = [
  "17:00",
  "17:30",
  "18:00",
  "18:30",
  "19:00",
  "19:30",
  "20:00",
  "20:30",
  "21:00",
  "21:30",
  "22:00",
] as const;

export type CalendarSlot = {
  date: string;
  time: string;
};

export type BusyPeriod = {
  start: string;
  end: string;
};

export function getBookingDateBounds(referenceDate = new Date()) {
  const today = new Date(
    Date.UTC(
      referenceDate.getUTCFullYear(),
      referenceDate.getUTCMonth(),
      referenceDate.getUTCDate(),
      12,
    ),
  );
  const todayIso = today.toISOString().slice(0, 10);
  const maximumDate = new Date(today);
  maximumDate.setUTCDate(maximumDate.getUTCDate() + BOOKING_WINDOW_DAYS);

  return {
    todayIso,
    maximumIso: maximumDate.toISOString().slice(0, 10),
  };
}

export function isWeekday(date: string) {
  const weekday = new Date(`${date}T12:00:00Z`).getUTCDay();
  return weekday >= 1 && weekday <= 5;
}

export function buildSlotRange(date: string, time: string) {
  const [hours, minutes] = time.split(":").map(Number);
  const endMinutes = hours * 60 + minutes + VIDEO_CALL_DURATION_MINUTES;
  const endHours = Math.floor(endMinutes / 60);
  const endMinute = endMinutes % 60;
  const endTime = `${String(endHours).padStart(2, "0")}:${String(endMinute).padStart(2, "0")}`;

  return {
    start: `${date}T${time}:00-03:00`,
    end: `${date}T${endTime}:00-03:00`,
  };
}

export function slotOverlapsBusy(date: string, time: string, busyPeriods: BusyPeriod[]) {
  const slot = buildSlotRange(date, time);
  const slotStart = new Date(slot.start).getTime();
  const slotEnd = new Date(slot.end).getTime();

  return busyPeriods.some((period) => {
    const busyStart = new Date(period.start).getTime();
    const busyEnd = new Date(period.end).getTime();
    return slotStart < busyEnd && slotEnd > busyStart;
  });
}

export function enumerateDates(start: string, end: string) {
  const dates: string[] = [];
  const current = new Date(`${start}T12:00:00Z`);
  const last = new Date(`${end}T12:00:00Z`);

  while (current <= last) {
    dates.push(current.toISOString().slice(0, 10));
    current.setUTCDate(current.getUTCDate() + 1);
  }

  return dates;
}

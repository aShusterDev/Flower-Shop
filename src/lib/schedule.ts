export type FulfillmentMode = "delivery" | "pickup";

export type TimeWindowOption = {
  id: string;
  label: string;
  startHour: number;
  endHour: number;
};

export type DaySchedule = {
  isoDate: string;
  shortLabel: string;
  weekdayName: string;
  dayOfWeek: number; // 0 = Sunday, 1-6 = Mon-Sat
  isToday: boolean;
  isSunday: boolean;
  openHoursLabel: string;
  windows: TimeWindowOption[];
};

const MON_SAT_DELIVERY_WINDOWS: TimeWindowOption[] = [
  { id: "del-9-12", label: "9:00 AM – 12:00 PM", startHour: 9, endHour: 12 },
  { id: "del-12-15", label: "12:00 PM – 3:00 PM", startHour: 12, endHour: 15 },
  { id: "del-15-18", label: "3:00 PM – 6:00 PM", startHour: 15, endHour: 18 },
];

const SUN_DELIVERY_WINDOWS: TimeWindowOption[] = [
  { id: "del-10-13", label: "10:00 AM – 1:00 PM", startHour: 10, endHour: 13 },
  { id: "del-13-16", label: "1:00 PM – 4:00 PM", startHour: 13, endHour: 16 },
];

const MON_SAT_PICKUP_WINDOWS: TimeWindowOption[] = [
  { id: "pick-9-11", label: "9:00 AM – 11:00 AM", startHour: 9, endHour: 11 },
  { id: "pick-11-13", label: "11:00 AM – 1:00 PM", startHour: 11, endHour: 13 },
  { id: "pick-13-15", label: "1:00 PM – 3:00 PM", startHour: 13, endHour: 15 },
  { id: "pick-15-18", label: "3:00 PM – 6:00 PM", startHour: 15, endHour: 18 },
];

const SUN_PICKUP_WINDOWS: TimeWindowOption[] = [
  { id: "pick-10-12", label: "10:00 AM – 12:00 PM", startHour: 10, endHour: 12 },
  { id: "pick-12-14", label: "12:00 PM – 2:00 PM", startHour: 12, endHour: 14 },
  { id: "pick-14-16", label: "2:00 PM – 4:00 PM", startHour: 14, endHour: 16 },
];

function formatIsoLocal(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function getAvailableSchedule(
  mode: FulfillmentMode,
  daysAhead = 10,
  now: Date = new Date()
): DaySchedule[] {
  const currentHour = now.getHours() + now.getMinutes() / 60;
  const result: DaySchedule[] = [];

  for (let offset = 0; offset < daysAhead; offset++) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + offset);
    const dow = d.getDay();
    const isSunday = dow === 0;
    const isToday = offset === 0;

    const baseWindows =
      mode === "delivery"
        ? isSunday
          ? SUN_DELIVERY_WINDOWS
          : MON_SAT_DELIVERY_WINDOWS
        : isSunday
        ? SUN_PICKUP_WINDOWS
        : MON_SAT_PICKUP_WINDOWS;

    let windows = baseWindows;

    if (isToday) {
      if (mode === "delivery") {
        // Same-day delivery cutoff is 2:00 PM (14:00) and requires at least 2 hours prep
        if (currentHour >= 14) {
          windows = [];
        } else {
          windows = baseWindows.filter((w) => w.endHour - 1.5 > currentHour);
        }
      } else {
        // Studio pickup requires at least 1.5 hours prep within open hours
        const closeHour = isSunday ? 16 : 18;
        if (currentHour >= closeHour - 1.5) {
          windows = [];
        } else {
          windows = baseWindows.filter((w) => w.endHour - 1 > currentHour);
        }
      }
    }

    if (windows.length === 0) continue;

    const weekdayName = d.toLocaleDateString("en-CA", { weekday: "short" });
    const monthDay = d.toLocaleDateString("en-CA", { month: "short", day: "numeric" });

    result.push({
      isoDate: formatIsoLocal(d),
      shortLabel: isToday ? `Today · ${monthDay}` : offset === 1 ? `Tomorrow · ${monthDay}` : `${weekdayName} · ${monthDay}`,
      weekdayName,
      dayOfWeek: dow,
      isToday,
      isSunday,
      openHoursLabel: isSunday ? "Sun 10:00 AM – 4:00 PM" : "Mon–Sat 9:00 AM – 6:00 PM",
      windows,
    });
  }

  return result;
}

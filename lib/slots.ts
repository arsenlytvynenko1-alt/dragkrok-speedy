// Generate mock availability for the next 14 weekdays, slots 08-10, 10-12, 13-15, 15-17.
// 70% available / 30% taken — deterministic from date+slot index so re-renders are stable.

export type Slot = {
  id: string;          // ISO start
  start: string;       // ISO
  end: string;         // ISO
  available: boolean;
};

const SLOT_TIMES = [
  { startHour: 8, endHour: 10 },
  { startHour: 10, endHour: 12 },
  { startHour: 13, endHour: 15 },
  { startHour: 15, endHour: 17 },
];

function hash(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
}

export function generateSlots(fromDate: Date = new Date(), days: number = 14): Slot[] {
  const slots: Slot[] = [];
  const start = new Date(fromDate);
  start.setHours(0, 0, 0, 0);

  let added = 0;
  let offset = 1; // skip today
  while (added < days) {
    const day = new Date(start);
    day.setDate(start.getDate() + offset);
    offset++;
    const dow = day.getDay(); // 0 = Sun, 6 = Sat
    if (dow === 0 || dow === 6) continue;

    for (let i = 0; i < SLOT_TIMES.length; i++) {
      const s = new Date(day);
      s.setHours(SLOT_TIMES[i].startHour, 0, 0, 0);
      const e = new Date(day);
      e.setHours(SLOT_TIMES[i].endHour, 0, 0, 0);
      const id = s.toISOString();
      const available = hash(id) % 10 < 7;
      slots.push({ id, start: s.toISOString(), end: e.toISOString(), available });
    }
    added++;
  }
  return slots;
}

export function groupSlotsByDay(slots: Slot[]): { date: string; slots: Slot[] }[] {
  const map = new Map<string, Slot[]>();
  for (const slot of slots) {
    const date = slot.start.slice(0, 10);
    if (!map.has(date)) map.set(date, []);
    map.get(date)!.push(slot);
  }
  return Array.from(map.entries()).map(([date, slots]) => ({ date, slots }));
}

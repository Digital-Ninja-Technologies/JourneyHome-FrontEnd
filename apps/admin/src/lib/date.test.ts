import { afterAll, beforeAll, describe, expect, it } from "vitest";
import {
  matchPreset,
  PERIOD_PRESETS,
  type PeriodPreset,
  parseDay,
  presetRange,
  toDay,
} from "./date";

/**
 * Period presets are computed from the browser's local clock, so they are
 * checked in several timezones: Lagos (where the team works), UTC, both ends
 * of the UTC offset range, and zones whose DST switch happens at midnight,
 * where `new Date(y, m, d)` can't land on 00:00.
 */
const TIMEZONES = [
  "Africa/Lagos",
  "UTC",
  "Europe/London",
  "America/Los_Angeles",
  "America/Santiago",
  "America/Havana",
  "Pacific/Kiritimati",
  "Pacific/Pago_Pago",
  "Australia/Lord_Howe",
];

/** Local wall-clock moments around week, month, year and DST boundaries. */
const MOMENTS: [number, number, number, number, number][] = [
  [2026, 11, 27, 10, 0], // Friday
  [2026, 11, 29, 23, 59], // Sunday, last minute of the week
  [2026, 11, 30, 0, 0], // Monday, first minute of the week
  [2026, 11, 30, 12, 0], // 30th of a 30-day month
  [2026, 12, 31, 23, 59], // last minute of the year
  [2027, 1, 1, 0, 0], // first minute of the year (a Friday)
  [2027, 1, 4, 0, 30], // first Monday of the year
  [2027, 3, 1, 9, 0], // after a 28-day February
  [2028, 2, 29, 12, 0], // leap day
  [2028, 3, 1, 0, 0], // after a 29-day February
  [2026, 3, 29, 12, 0], // Europe DST starts
  [2026, 10, 25, 12, 0], // Europe DST ends
  [2026, 9, 6, 12, 0], // Chile DST starts at midnight
  [2026, 3, 8, 12, 0], // US and Cuba DST start
  [2026, 10, 4, 12, 0], // Lord Howe DST starts (30-minute shift)
  [2026, 1, 31, 23, 0], // 31st, late evening
];

/** Inclusive number of calendar days from `from` to `to`, ignoring DST. */
function spanDays(from: string, to: string) {
  const utc = (s: string) => {
    const [y, m, d] = s.split("-").map(Number);
    return Date.UTC(y, m - 1, d);
  };
  return (utc(to) - utc(from)) / 86_400_000 + 1;
}

const daysInMonth = (y: number, m: number) => new Date(y, m + 1, 0).getDate();
const DAY_RE = /^\d{4}-\d{2}-\d{2}$/;
const label = (m: (typeof MOMENTS)[number]) =>
  `${m[0]}-${String(m[1]).padStart(2, "0")}-${String(m[2]).padStart(2, "0")} ${m[3]}:${String(m[4]).padStart(2, "0")}`;

const originalTz = process.env.TZ;
afterAll(() => {
  process.env.TZ = originalTz;
});

describe.each(TIMEZONES)("period presets in %s", (tz) => {
  beforeAll(() => {
    process.env.TZ = tz;
  });

  it.each(MOMENTS.map((m) => [label(m), m] as const))("at %s", (_, m) => {
    const now = new Date(m[0], m[1] - 1, m[2], m[3], m[4]);
    const today = toDay(now);

    // The local date is the date the person sees on their clock, not UTC's.
    expect(today).toBe(
      new Intl.DateTimeFormat("en-CA", { timeZone: tz }).format(now),
    );

    const r = Object.fromEntries(
      PERIOD_PRESETS.map((p) => [p.value, presetRange(p.value, now)]),
    ) as Record<PeriodPreset, { from: string; to: string }>;

    for (const [preset, { from, to }] of Object.entries(r)) {
      expect(from, preset).toMatch(DAY_RE);
      expect(to, preset).toMatch(DAY_RE);
      expect(parseDay(from), preset).not.toBeNull();
      expect(parseDay(to), preset).not.toBeNull();
      expect(from <= to, `${preset}: ${from} > ${to}`).toBe(true);
    }

    // Presets that contain today.
    for (const p of [
      "this_week",
      "this_month",
      "last_14",
      "last_30",
      "last_90",
      "this_year",
    ] as const) {
      expect(r[p].from <= today && today <= r[p].to, p).toBe(true);
    }
    // Rolling windows end today.
    for (const p of ["last_14", "last_30", "last_90"] as const)
      expect(r[p].to, p).toBe(today);

    // Weeks: Monday to Sunday, seven days, last week right before this one.
    expect(parseDay(r.this_week.from)?.getDay()).toBe(1);
    expect(parseDay(r.this_week.to)?.getDay()).toBe(0);
    expect(spanDays(r.this_week.from, r.this_week.to)).toBe(7);
    expect(parseDay(r.last_week.from)?.getDay()).toBe(1);
    expect(spanDays(r.last_week.from, r.last_week.to)).toBe(7);
    expect(spanDays(r.last_week.to, r.this_week.from)).toBe(2);

    expect(spanDays(r.last_14.from, r.last_14.to)).toBe(14);
    expect(spanDays(r.last_30.from, r.last_30.to)).toBe(30);
    expect(spanDays(r.last_90.from, r.last_90.to)).toBe(90);

    // Months and year: whole calendar periods.
    const [y, mo] = [now.getFullYear(), now.getMonth()];
    expect(r.this_month.from.endsWith("-01")).toBe(true);
    expect(spanDays(r.this_month.from, r.this_month.to)).toBe(
      daysInMonth(y, mo),
    );
    expect(r.last_month.from.endsWith("-01")).toBe(true);
    expect(spanDays(r.last_month.from, r.last_month.to)).toBe(
      daysInMonth(y, mo - 1),
    );
    expect(spanDays(r.last_month.to, r.this_month.from)).toBe(2);
    expect(r.this_year).toEqual({ from: `${y}-01-01`, to: `${y}-12-31` });

    // Every range reads back as a preset with that same range, so the
    // dropdown shows a selection instead of "Custom".
    for (const p of PERIOD_PRESETS) {
      const matched = matchPreset(r[p.value].from, r[p.value].to, now);
      expect(matched, p.value).toBeDefined();
      expect(r[matched as PeriodPreset]).toEqual(r[p.value]);
    }
  });
});

describe("exact ranges in Lagos", () => {
  beforeAll(() => {
    process.env.TZ = "Africa/Lagos";
  });

  it("on Friday 27 November 2026", () => {
    const now = new Date(2026, 10, 27, 10, 0);
    expect(presetRange("this_week", now)).toEqual({
      from: "2026-11-23",
      to: "2026-11-29",
    });
    expect(presetRange("last_week", now)).toEqual({
      from: "2026-11-16",
      to: "2026-11-22",
    });
    expect(presetRange("last_14", now)).toEqual({
      from: "2026-11-14",
      to: "2026-11-27",
    });
    expect(presetRange("last_30", now)).toEqual({
      from: "2026-10-29",
      to: "2026-11-27",
    });
    expect(presetRange("this_month", now)).toEqual({
      from: "2026-11-01",
      to: "2026-11-30",
    });
    expect(presetRange("last_month", now)).toEqual({
      from: "2026-10-01",
      to: "2026-10-31",
    });
  });

  it("on a Sunday, this week is the week ending today", () => {
    const now = new Date(2026, 10, 29, 23, 59);
    expect(presetRange("this_week", now)).toEqual({
      from: "2026-11-23",
      to: "2026-11-29",
    });
  });

  it("across the new year", () => {
    const now = new Date(2027, 0, 1, 0, 0); // Friday
    expect(presetRange("this_week", now)).toEqual({
      from: "2026-12-28",
      to: "2027-01-03",
    });
    expect(presetRange("last_week", now)).toEqual({
      from: "2026-12-21",
      to: "2026-12-27",
    });
    expect(presetRange("last_month", now)).toEqual({
      from: "2026-12-01",
      to: "2026-12-31",
    });
    expect(presetRange("last_14", now)).toEqual({
      from: "2026-12-19",
      to: "2027-01-01",
    });
  });

  it("an empty or partial range is not a preset", () => {
    expect(matchPreset(undefined, undefined)).toBeUndefined();
    expect(matchPreset("2026-11-23", undefined)).toBeUndefined();
    expect(
      matchPreset("2026-11-01", "2026-11-05", new Date(2026, 10, 27)),
    ).toBeUndefined();
  });
});

describe("parseDay", () => {
  it("rejects dates that don't exist", () => {
    expect(parseDay("2026-02-29")).toBeNull();
    expect(parseDay("2026-11-31")).toBeNull();
    expect(parseDay("2026-13-01")).toBeNull();
    expect(parseDay("2026-11-5")).toBeNull();
    expect(parseDay("2028-02-29")).not.toBeNull();
  });
});

/** Easter Sunday, at local midnight (Meeus). Carnival is counted from it. */
export function easter(year: number): Date {
  const a = year % 19, b = Math.floor(year / 100), c = year % 100;
  const h = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30;
  const l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - (c % 4)) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451), n = h + l - 7 * m + 114;
  return new Date(year, Math.floor(n / 31) - 1, (n % 31) + 1);
}

const from = (day: Date, days: number): Date => new Date(day.getFullYear(), day.getMonth(), day.getDate() + days);

/** The first Carnival of the game opened early, on December 29, 2026. */
const EARLY_START = new Date(2026, 11, 29);

/** Carnival runs from 11 days before Carnival Tuesday to the Sunday after it, in the player's own calendar. */
export function inCarnival(now: Date): boolean {
  const tuesday = from(easter(now.getFullYear()), -47), end = from(tuesday, 6);
  if (now >= EARLY_START && now < from(easter(2027), -41)) return true;
  return now >= from(tuesday, -11) && now < end;
}

export function isAshWednesday(now: Date): boolean {
  const day = from(easter(now.getFullYear()), -46);
  return now >= day && now < from(day, 1);
}

/** Chance that a reveler potato brings a costume piece: each one owned makes the next harder. */
export const costumeChance = (owned: number): number => 1 / (2 + owned);

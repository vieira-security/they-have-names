/** Easter Sunday, at local midnight (Meeus). Ash Wednesday is counted from it. */
export function easter(year: number): Date {
  const a = year % 19, b = Math.floor(year / 100), c = year % 100;
  const h = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30;
  const l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - (c % 4)) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451), n = h + l - 7 * m + 114;
  return new Date(year, Math.floor(n / 31) - 1, (n % 31) + 1);
}

const from = (day: Date, days: number): Date => new Date(day.getFullYear(), day.getMonth(), day.getDate() + days);

/** A season lasts the whole month of its holiday, in the player's own calendar. Carnival is February. */
export const inCarnival = (now: Date): boolean => now.getMonth() === 1;

export function isAshWednesday(now: Date): boolean {
  const day = from(easter(now.getFullYear()), -46);
  return now >= day && now < from(day, 1);
}

/** Chance that a reveler potato brings a costume piece: each one owned makes the next harder. */
export const costumeChance = (owned: number): number => 1 / (2 + owned);

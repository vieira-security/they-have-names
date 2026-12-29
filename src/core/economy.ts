// The numbers of the game, with no screen and no state: easy to read, test and reuse.
// Everything here is a pure function. The scripts in src/js use it through the global `Core`.

/** Each unit makes the next one 15% more expensive. */
export const COST_GROWTH = 1.15;
/** Every 25 units of the same generator double what all of them produce. */
export const MILESTONE = 25;

export interface Price {
  /** Price of the very first unit. */
  base: number;
  /** 1 is full price, 0.9 is 10% off. */
  discount: number;
  owned: number;
}

/** Price of the next `amount` units, bought together. */
export function costOf({ base, discount, owned }: Price, amount = 1): number {
  return base * discount * COST_GROWTH ** owned * (COST_GROWTH ** amount - 1) / (COST_GROWTH - 1);
}

/** How many units the money buys at once. */
export function affordable({ base, discount, owned }: Price, money: number): number {
  const next = base * discount * COST_GROWTH ** owned;
  return Math.max(0, Math.floor(Math.log(money * (COST_GROWTH - 1) / next + 1) / Math.log(COST_GROWTH)));
}

export const milestoneBonus = (owned: number): number => 2 ** Math.floor(owned / MILESTONE);

const SEED_RATE = .35, SEED_CURVE = .22;

/** Seeds earned in this life. Each one needs far more potatoes than the one before. */
export function seedsFrom(harvested: number, bonus = 1): number {
  return Math.floor(SEED_RATE * bonus * (harvested / 1e6) ** SEED_CURVE + 1e-9);
}

/** Potatoes a life has to harvest to reach that many seeds. */
export function harvestForSeeds(seeds: number, bonus = 1): number {
  return 1e6 * (seeds / (SEED_RATE * bonus)) ** (1 / SEED_CURVE);
}

/** Permanent production bonus, in %. The first 50 seeds spent on the tree give 1% each, the rest a bit less. */
export function plantedSeedBonus(spent: number): number {
  return spent <= 50 ? spent : 50 + (spent - 50) ** .65;
}

/** Where the potatoes' mood is heading, from 0 to 100. Later eras are harder to please. */
export function moodTarget(o: { era: number; rights: number; extra?: number }): number {
  return Math.max(0, Math.min(100, 64 - (o.era - 2) * 20 + o.rights * 15 + (o.extra ?? 0)));
}

/** Seconds of production that count while the game is closed. */
export function offlineSeconds(away: number, limit: number): number {
  return Math.max(0, Math.min(away, limit));
}

const SUPREME_GROWTH = 1.07;

/** Seeds that the next level of a supreme power asks for. These powers never end, so the price never stops rising. */
export const supremeCost = (base: number, level: number): number => Math.round(base * SUPREME_GROWTH ** level);

/** How many levels fit in the seeds left, and what they cost together. */
export function supremeLevels(base: number, level: number, seeds: number): { levels: number; cost: number } {
  let levels = 0, cost = 0;
  for (let next = supremeCost(base, level); cost + next <= seeds && levels < 1000; next = supremeCost(base, level + levels)) { cost += next; levels++; }
  return { levels, cost };
}

/** Seconds a solid gold potato takes to ripen. It counts real time, so it grows while the game is closed. */
export const GOLD_GROWS = 24 * 3600;

/** 0 sprouting, 1 growing, 2 ripe. */
export const goldStage = (seconds: number): 0 | 1 | 2 => seconds >= GOLD_GROWS ? 2 : seconds >= GOLD_GROWS / 2 ? 1 : 0;

/** Solid gold potatoes that the next generator level asks for: 1, then 2, then 3... */
export const goldCost = (level: number): number => level + 1;

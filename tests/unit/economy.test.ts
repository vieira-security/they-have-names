import { describe, expect, it } from 'vitest';
import { affordable, costOf, harvestForSeeds, milestoneBonus, moodTarget, offlineSeconds, plantedSeedBonus, seedsFrom, supremeCost, supremeLevels, goldCost, goldStage, GOLD_GROWS } from '../../src/core/economy';

const hoe = (owned = 0, discount = 1) => ({ base: 15, discount, owned });

describe('prices', () => {
  it('starts at the base price and grows 15% per unit', () => {
    expect(costOf(hoe())).toBeCloseTo(15);
    expect(costOf(hoe(1))).toBeCloseTo(17.25);
  });
  it('charges the same for ten at once as for ten in a row', () => {
    let sum = 0;
    for (let i = 0; i < 10; i++) sum += costOf(hoe(i));
    expect(costOf(hoe(), 10)).toBeCloseTo(sum);
  });
  it('applies discounts', () => expect(costOf(hoe(7, .9))).toBeCloseTo(costOf(hoe(7)) * .9));
  it.each([0, 14.9, 15.1, 1000, 1e9, 1e18])('never lets %d potatoes buy more than they can pay for', money => {
    for (const owned of [0, 24, 150]) {
      const n = affordable(hoe(owned), money);
      if (n) expect(costOf(hoe(owned), n)).toBeLessThanOrEqual(money * (1 + 1e-9));
      expect(costOf(hoe(owned), n + 1)).toBeGreaterThan(money);
    }
  });
});

describe('milestones', () => {
  it('doubles at every 25 units', () => expect([0, 24, 25, 49, 50, 100].map(milestoneBonus)).toEqual([1, 1, 2, 2, 4, 16]));
});

describe('seeds', () => {
  it('gives nothing early on and the first seed near 118 million', () => {
    expect(seedsFrom(0)).toBe(0);
    expect(seedsFrom(1.17e8)).toBe(0);
    expect(seedsFrom(1.2e8)).toBe(1);
  });
  it('gives each seed exactly at the amount shown to the player', () => {
    for (const bonus of [1, 1.1, 1.25]) for (let n = 1; n <= 70; n++) {
      expect(seedsFrom(harvestForSeeds(n, bonus), bonus)).toBe(n);
      expect(seedsFrom(harvestForSeeds(n, bonus) * .999, bonus)).toBe(n - 1);
    }
  });
  it('makes every seed harder than the last', () => {
    for (let n = 2; n < 60; n++) expect(harvestForSeeds(n + 1) - harvestForSeeds(n)).toBeGreaterThan(harvestForSeeds(n) - harvestForSeeds(n - 1));
  });
  it('never lets the permanent bonus shrink or explode', () => {
    for (let n = 0; n < 2000; n++) expect(plantedSeedBonus(n + 1)).toBeGreaterThan(plantedSeedBonus(n));
    expect(plantedSeedBonus(50)).toBe(50);
    expect(plantedSeedBonus(2000)).toBeLessThan(200);
  });
});

describe('mood and time away', () => {
  it('stays between 0 and 100', () => {
    expect(moodTarget({ era: 7, rights: 0 })).toBe(0);
    expect(moodTarget({ era: 3, rights: 6, extra: 40 })).toBe(100);
    expect(moodTarget({ era: 4, rights: 2 })).toBe(54);
  });
  it('caps the time away and ignores a clock set back', () => {
    expect(offlineSeconds(3600, 28800)).toBe(3600);
    expect(offlineSeconds(1e9, 28800)).toBe(28800);
    expect(offlineSeconds(-500, 28800)).toBe(0);
  });
});

describe('supreme powers', () => {
  it('always ask for more seeds', () => {
    for (let n = 0; n < 300; n++) expect(supremeCost(100, n + 1)).toBeGreaterThan(supremeCost(100, n));
  });
  it('buying many at once costs the same as one by one, and never more than the seeds left', () => {
    const { levels, cost } = supremeLevels(100, 7, 5000);
    let sum = 0;
    for (let i = 0; i < levels; i++) sum += supremeCost(100, 7 + i);
    expect(cost).toBe(sum);
    expect(cost).toBeLessThanOrEqual(5000);
    expect(cost + supremeCost(100, 7 + levels)).toBeGreaterThan(5000);
    expect(supremeLevels(100, 0, 99)).toEqual({ levels: 0, cost: 0 });
  });
  it('level 50 takes tens of thousands of seeds and level 100 more than a million', () => {
    const total = (n: number) => Array.from({ length: n }, (_, i) => supremeCost(150, i)).reduce((a, b) => a + b, 0);
    expect(total(50)).toBeGreaterThan(5e4);
    expect(total(100)).toBeGreaterThan(1e6);
  });
});

describe('solid gold potato', () => {
  it('sprouts, grows and ripens in one day', () => expect([0, 11.9, 12, 23.9, 24, 500].map(h => goldStage(h * 3600))).toEqual([0, 0, 1, 1, 2, 2]));
  it('takes 55 days to bring one generator to level 10', () => {
    const potatoes = Array.from({ length: 10 }, (_, i) => goldCost(i)).reduce((a, b) => a + b, 0);
    expect(potatoes * GOLD_GROWS / 86400).toBe(55);
  });
});

import { expect, it } from 'vitest';
import { costumeChance, easter, inCarnival, isAshWednesday } from '../../src/core/seasons';

const at = (y: number, m: number, d: number, h = 12) => new Date(y, m - 1, d, h);

it('finds Easter', () => {
  expect([2024, 2025, 2026, 2027, 2028, 2038].map(y => { const e = easter(y); return [e.getMonth() + 1, e.getDate()]; }))
    .toEqual([[3, 31], [4, 20], [4, 5], [3, 28], [4, 16], [4, 25]]);
});
it('opened early the first time and closed on the Sunday after Carnival', () => {
  expect([at(2026, 12, 28, 23), at(2026, 12, 29, 0), at(2027, 1, 15), at(2027, 2, 9), at(2027, 2, 14, 23), at(2027, 2, 15, 0)].map(inCarnival))
    .toEqual([false, true, true, true, true, false]);
});
it('in other years it is just around the date', () => {
  // Carnival Tuesday is February 29 in 2028
  expect([at(2027, 12, 29), at(2028, 2, 17), at(2028, 2, 18), at(2028, 2, 29), at(2028, 3, 5, 23), at(2028, 3, 6), at(2028, 7, 1)].map(inCarnival))
    .toEqual([false, false, true, true, true, false, false]);
});
it('knows Ash Wednesday', () => expect([at(2027, 2, 9, 23), at(2027, 2, 10, 0), at(2027, 2, 10, 23), at(2027, 2, 11, 0)].map(isAshWednesday)).toEqual([false, true, true, false]));
it('the last costume piece is much rarer than the first', () => expect([costumeChance(0), costumeChance(11)]).toEqual([1 / 2, 1 / 13]));

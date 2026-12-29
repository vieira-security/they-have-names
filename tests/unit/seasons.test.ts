import { expect, it } from 'vitest';
import { costumeChance, easter, inCarnival, isAshWednesday } from '../../src/core/seasons';

const at = (y: number, m: number, d: number, h = 12) => new Date(y, m - 1, d, h);

it('finds Easter', () => {
  expect([2024, 2025, 2026, 2027, 2028, 2038].map(y => { const e = easter(y); return [e.getMonth() + 1, e.getDate()]; }))
    .toEqual([[3, 31], [4, 20], [4, 5], [3, 28], [4, 16], [4, 25]]);
});
it('Carnival is February, from the first day to the last', () => {
  expect([at(2026, 12, 29), at(2027, 1, 31, 23), at(2027, 2, 1, 0), at(2027, 2, 28, 23), at(2027, 3, 1, 0), at(2028, 2, 29, 23), at(2028, 3, 1, 0)].map(inCarnival))
    .toEqual([false, false, true, true, false, true, false]);
});
it('knows Ash Wednesday', () => expect([at(2027, 2, 9, 23), at(2027, 2, 10, 0), at(2027, 2, 10, 23), at(2027, 2, 11, 0)].map(isAshWednesday)).toEqual([false, true, true, false]));
it('the last costume piece is much rarer than the first', () => expect([costumeChance(0), costumeChance(11)]).toEqual([1 / 2, 1 / 13]));

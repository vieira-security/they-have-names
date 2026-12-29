import { expect, lateGame, open, openWithSave, test } from './game';

test('a new player taps, buys a hoe and starts earning', async ({ page, isMobile }) => {
  await open(page);
  for (let i = 0; i < 16; i++) await page.locator('#pot').click({ position: { x: 90 + i, y: 80 } });
  await expect.poll(() => page.evaluate(() => window.batata.S.b)).toBeGreaterThanOrEqual(15);
  if (isMobile) await page.locator('#nav [data-t=loja]').click();
  await page.locator('#loja [data-k=g0]').click();
  expect(await page.evaluate(() => [window.batata.S.g[0], window.batata.pps() > 0])).toEqual([1, true]);
});

test('every generator can be bought from the shop, listed from cheapest to most expensive', async ({ page, isMobile }) => {
  await openWithSave(page, lateGame);
  if (isMobile) await page.locator('#nav [data-t=loja]').click();
  const keys = await page.locator('#loja .i[data-k]').evaluateAll(l => l.map(e => (e as HTMLElement).dataset.k!));
  expect(keys).toHaveLength(14);
  const base = await page.evaluate(ks => ks.map(k => window.batata.GEN[+k.slice(1)]![2]), keys);
  expect(base).toEqual([...base].sort((a, b) => a - b));
  const before = await page.evaluate(() => [...window.batata.S.g]);
  for (const k of keys) await page.locator(`#loja [data-k=${k}]`).click();
  const after = await page.evaluate(() => window.batata.S.g);
  expect(after).toEqual(before.map(n => n + 1));
});

test('nothing can be bought without enough potatoes', async ({ page }) => {
  await openWithSave(page, { ...lateGame, b: 1, d: 3 });
  const same = await page.evaluate(() => {
    const B = window.batata, before = JSON.stringify([B.S.g, B.S.u, B.S.d]);
    B.S.b = 1;
    for (const k of ['g0', 'g13', 'uluva', 'Bu', 'd']) B.act(k);
    return before === JSON.stringify([B.S.g, B.S.u, B.S.d]) && B.S.b >= 0;
  });
  expect(same).toBe(true);
});

test('a strike cuts production, and giving in ends it', async ({ page }) => {
  await openWithSave(page, lateGame);
  const [calm, strike] = await page.evaluate(() => {
    const B = window.batata;
    B.S.hap = 10; // happy potatoes settle by themselves
    const a = B.pps();
    B.S.gre = 1; B.greve();
    return [a, B.pps()];
  });
  expect(strike / calm).toBeCloseTo(0.5, 1);
  await page.waitForTimeout(500); // the dialog ignores taps in its first moments
  await page.locator('#dec [data-o="0"]').click();
  expect(await page.evaluate(() => window.batata.S.gre)).toBe(0);
});

test('the buy button stays still while the player looks through the upgrades', async ({ page, isMobile }) => {
  await openWithSave(page, lateGame);
  if (isMobile) await page.locator('#nav [data-t=loja]').click();
  if (isMobile) await page.locator('#loja [data-k=L1]').click();
  const icons = page.locator('#ups button:not(.lk)'), buy = page.locator('#inf .b');
  // measured from the panel's own top, because the test itself may scroll the shop
  const place = async () => Math.round((await buy.boundingBox())!.y - (await page.locator(isMobile ? '#inf' : '#ups').boundingBox())!.y);
  const places = new Set<number>(), total = Math.min(8, await icons.count());
  expect(total).toBeGreaterThan(2);
  for (let i = 0; i < total; i++) {
    await icons.nth(i).click(); // the mouse goes to the icon...
    places.add(await place());
    if (!isMobile) await buy.hover(); // ...and then to the button, which used to run away
    await page.waitForTimeout(250);
    places.add(await place());
  }
  expect(Math.max(...places) - Math.min(...places)).toBeLessThan(4); // the press effect alone moves it a little
});

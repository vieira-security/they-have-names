import { expect, lateGame, openWithSave, test } from './game';

test('powers cannot be bought before replanting', async ({ page }) => {
  await openWithSave(page, { ...lateGame, sem: 50, gas: 0 });
  await page.evaluate(() => { window.batata.act('oarv'); window.batata.act('nr1'); window.batata.act('tr1'); });
  expect(await page.evaluate(() => window.batata.S.tree)).toEqual({});
});

test('replant, choose powers and start over with them', async ({ page, isMobile }) => {
  await openWithSave(page, lateGame);
  const earned = await page.evaluate(() => window.batata.sementes());
  expect(earned).toBeGreaterThan(20);
  await page.locator(isMobile ? '#nav [data-t=sem]' : '#mn [data-t=sem]').click();
  await page.locator('[data-k=rep]').click();
  await page.locator('#dlg [data-e="1"]').click();

  // the farm is already gone, and the game waits here, even after a reload
  await expect(page.locator('#asc')).toBeVisible();
  await page.locator('.nd[data-k=nr1]').click();
  await page.locator('[data-k=tr1]').click();
  await page.waitForTimeout(100);
  await page.evaluate(() => { Object.defineProperty(document, 'hidden', { get: () => true }); document.dispatchEvent(new Event('visibilitychange')); });
  await page.reload();
  await expect(page.locator('#asc')).toBeVisible();
  expect(await page.evaluate(() => [window.batata.S.b, Object.keys(window.batata.S.tree)])).toEqual([0, ['r1']]);

  // leaving with seeds to spend asks first; what is left is lost
  await page.locator('[data-k=onas]').click();
  await page.locator('#dlg [data-e="0"]').click();
  await expect(page.locator('#asc')).toBeHidden();
  const s = await page.evaluate(() => window.batata.S);
  expect(s.sem - s.gas).toBe(0);
  expect(s.g.slice(0, 3)).toEqual([10, 10, 0]);
  expect(s.era).toBe(0);
});

test('every power is reachable and affordable within one good life', async ({ page }) => {
  await openWithSave(page, lateGame);
  const r = await page.evaluate(() => {
    const N = window.batata.NOS as unknown as [string, string, string, number, number, number, number, string[]][];
    const own = new Set<string>(); let grew = true;
    while (grew) { grew = false; for (const n of N) if (!own.has(n[0]) && (!n[7].length || n[7].some(k => own.has(k)))) { own.add(n[0]); grew = true; } }
    return { total: N.length, reachable: own.size, dearest: Math.max(...N.map(n => n[3])), spots: new Set(N.map(n => n[5] + ',' + n[6])).size };
  });
  expect(r.reachable).toBe(r.total);
  expect(r.spots).toBe(r.total);
  expect(r.dearest).toBeLessThanOrEqual(60);
});

test('coming back from the tree is light: nothing left behind and one era scene at a time', async ({ page }) => {
  await openWithSave(page, lateGame);
  await page.evaluate(() => { const S = window.batata.S; S.era = 0; S.run = S.b = 0; S.g = S.g.map(() => 0); S.asc = 1; S.res = 1; for (const x of window.batata.NOS) S.tree[x[0]] = 1; window.batata.act('oarv'); });
  expect(await page.locator('#asc .nd').count()).toBe(60);
  await page.evaluate(() => window.batata.act('onas'));
  await expect(page.locator('#asc')).toBeHidden();
  expect(await page.locator('#asc *').count()).toBe(0);

  // with every power, several eras go by in seconds: they used to cut each other's scene in half
  const scenes = await page.evaluate(async () => {
    const seen = new Set<string>(), S = window.batata.S, passa = (window.batata as unknown as { passa(n: number): void }).passa;
    const look = () => { const h = document.querySelector('#cen.on h2'); if (h) seen.add(h.textContent!); };
    for (const run of [2e3, 1e5, 3e6]) { S.run = run; passa(1); look(); await new Promise(r => setTimeout(r, 300)); look(); }
    return [seen.size, S.era];
  });
  expect(scenes[0]).toBe(1);
  expect(scenes[1]).toBeGreaterThanOrEqual(2);
  await expect(page.locator('#cen')).not.toHaveClass(/on/, { timeout: 6000 });
});

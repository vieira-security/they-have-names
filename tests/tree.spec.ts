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
  expect(await page.locator('#asc .nd').count()).toBe(64);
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

test.describe('supreme powers', () => {
  /** A farm waiting in the tree screen, with that many powers owned and seeds to spend. */
  const choosing = async (page: import('@playwright/test').Page, seeds: number) => {
    await openWithSave(page, lateGame);
    await page.evaluate(seeds => {
      const S = window.batata.S;
      S.asc = 1; S.res = 1; S.fim = 1; S.gas = 1500; S.sem = 1500 + seeds;
      for (const x of window.batata.NOS) S.tree[x[0]] = 1;
      window.batata.act('oarv');
    }, seeds);
  };
  const sup = (page: import('@playwright/test').Page) => page.evaluate(() => window.batata.S.sup);

  test('only open at the end: game finished once and the whole tree owned', async ({ page }) => {
    await choosing(page, 5000);
    const tries = await page.evaluate(() => {
      const B = window.batata, S = B.S, count = () => { B.act('ti1'); return Object.keys(S.sup as object).length; };
      S.fim = 0; const unfinished = count();
      S.fim = 1; delete S.tree.f7; const oneMissing = count();
      S.tree.f7 = 1; return [unfinished, oneMissing, count()];
    });
    expect(tries).toEqual([0, 0, 1]);
  });

  test('each level costs more, pays more and never ends', async ({ page }) => {
    await choosing(page, 2000);
    const before = await page.evaluate(() => [window.batata.pps(), window.batata.clique(), window.batata.sementes()]);
    await page.locator('.nd[data-k=ni1]').click();
    await expect(page.locator('#asc footer')).toContainText('150');
    await page.locator('[data-k=ti1]').click();
    expect(await sup(page)).toEqual({ i1: 1 });
    expect(await page.evaluate(() => window.batata.S.sem - window.batata.S.gas)).toBe(1850);
    await expect(page.locator('#asc footer')).toContainText('161');
    expect(await page.evaluate(() => window.batata.pps()) / before[0]!).toBeCloseTo(1.05, 5);

    await page.locator('[data-k=Ti1]').click(); // everything that fits
    const many = await sup(page) as Record<string, number>;
    expect(many.i1).toBeGreaterThan(5);
    expect(await page.evaluate(() => window.batata.S.sem - window.batata.S.gas)).toBeGreaterThanOrEqual(0);
    await expect(page.locator('[data-k=ti1]')).toBeDisabled();
    // the seeds spent up here give nothing by themselves, only the levels do
    expect(await page.evaluate(() => window.batata.pps()) / before[0]!).toBeCloseTo(1 + .05 * many.i1!, 5);
  });

  test('survive replanting, reload and backup; a tampered backup cannot break them', async ({ page }) => {
    await choosing(page, 900);
    await page.evaluate(() => { for (const k of ['ti1', 'ti2', 'ti3', 'ti4']) window.batata.act(k); });
    const all = { i1: 1, i2: 1, i3: 1, i4: 1 };
    expect(await sup(page)).toEqual(all);
    const back = await page.evaluate(() => {
      const B = window.batata, o = JSON.parse(JSON.stringify(B.S));
      const good = B.limpo(o)!.sup, bad = B.limpo({ ...o, sup: { i1: -4, i2: 'x', i3: 2.7, zz: 9 } })!.sup, old = { ...o }; delete old.sup;
      return { good, bad, old: B.limpo(old)!.sup };
    });
    expect(back).toEqual({ good: all, bad: { i3: 2 }, old: {} });
    await page.evaluate(() => { window.batata.act('oarv'); (document.querySelector('[data-k=onas]') as HTMLElement).click(); });
    const ask = page.locator('#dlg [data-e="0"]');
    if (await ask.isVisible()) await ask.click();
    await expect(page.locator('#asc')).toBeHidden();
    expect(await sup(page)).toEqual(all);
    expect(await page.evaluate(() => window.batata.S.tree.p12)).toBe(1);
  });
});

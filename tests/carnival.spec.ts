import { expect, lateGame, openWithSave, test } from './game';

type P = import('@playwright/test').Page;
const PIECES = ['conf', 'serp', 'tamb', 'surd', 'apit', 'esta', 'sand', 'trio', 'masc', 'coro', 'asas', 'somb'];
const day = (page: P, when: string) => page.clock.install({ time: new Date(when) });
const rv = { loja: 1, lav: 1, mel: 1, mid: 1, era: 1, sem: 1, exp: 1, our: 1 };
/** Dice the test can load: the game keeps its own reference to Math.random from the start. */
const loadDice = (page: P) => page.addInitScript(() => { const r = Math.random; Math.random = () => (window as unknown as { luck?: number }).luck ?? r(); });
/** Sends a rare across the screen and catches it. */
const catchOne = (page: P, luck: number) => page.evaluate(luck => {
  const w = window as unknown as { luck?: number }; w.luck = luck; window.batata.rara();
  const all = document.querySelectorAll<HTMLElement>('#voo .tr'), b = all[all.length - 1]!, name = b.getAttribute('aria-label');
  b.dispatchEvent(new PointerEvent('pointerdown')); delete w.luck;
  return name;
}, luck);

test('during Carnival, party potatoes fly by and leave costume pieces for good', async ({ page }) => {
  await day(page, '2027-02-06T12:00:00'); await loadDice(page);
  await openWithSave(page, { ...lateGame, rv });
  const before = await page.evaluate(() => window.batata.pps());
  expect(await catchOne(page, .01)).toBe('Party potato');
  expect(await page.evaluate(() => Object.keys(window.batata.S.cn as object))).toHaveLength(1);
  expect(await page.evaluate(() => window.batata.pps()) / before).toBeGreaterThan(1.008); // the mood drifts a little meanwhile
  await page.evaluate(() => { const S = window.batata.S; S.sem = 0; window.batata.act('rep'); });
  await page.locator('#dlg [data-e="1"]').click();
  expect(await page.evaluate(() => Object.keys(window.batata.S.cn as object))).toHaveLength(1);
});

test('out of season nothing changes, but the pieces already found keep paying', async ({ page }) => {
  await day(page, '2027-07-10T12:00:00'); await loadDice(page);
  const asked: string[] = []; page.on('request', r => asked.push(r.url()));
  await openWithSave(page, { ...lateGame, rv, cn: { conf: 1 } });
  expect(await catchOne(page, .01)).not.toBe('Party potato');
  await page.clock.runFor(1000);
  await page.evaluate(() => window.batata.vai('alb'));
  await expect(page.locator('#fol')).toContainText('come back next Carnival');
  await expect(page.locator('[data-k=ofes]')).toHaveCount(0);
  const [one, none] = await page.evaluate(() => { const S = window.batata.S, a = window.batata.pps(); S.cn = {}; return [a, window.batata.pps()]; });
  expect(one! / none!).toBeCloseTo(1.01, 4);
});

test('the full costume pays 15%, and the decorations can be switched off', async ({ page }) => {
  await day(page, '2027-02-06T12:00:00');
  await openWithSave(page, { ...lateGame, rv, a: { cnc: 1 } });
  const r = await page.evaluate(ids => { const S = window.batata.S, a = window.batata.pps(); S.cn = Object.fromEntries(ids.map(i => [i, 1])); return window.batata.pps() / a; }, PIECES);
  expect(r).toBeCloseTo(1.15, 6);
  await page.evaluate(() => window.batata.vai('alb'));
  await expect(page.locator('.fan > div:not(.off)')).toHaveCount(12);
  await page.locator('[data-k=ofes]').click();
  await expect(page.locator('[data-k=ofes]')).toContainText('off');
  expect(await page.evaluate(() => window.batata.S.ce)).toBe(1);
});

test('Ash Wednesday has its own achievement', async ({ page }) => {
  await day(page, '2027-02-10T09:00:00');
  await openWithSave(page, { ...lateGame, rv });
  await page.clock.runFor(1000);
  expect(await page.evaluate(() => (window.batata.S.a as Record<string, 1>).cnz)).toBe(1);
});

test('a tampered backup only keeps real pieces', async ({ page }) => {
  await openWithSave(page, lateGame);
  expect(await page.evaluate(() => { const B = window.batata; return B.limpo({ ...JSON.parse(JSON.stringify(B.S)), cn: { conf: 1, zzz: 1, coro: 0 } })!.cn; })).toEqual({ conf: 1 });
});

import { expect, lateGame, openWithSave, test } from './game';

const DAY = 24 * 3600 * 1000;
const S = <T>(page: import('@playwright/test').Page, f: string) => page.evaluate(k => (window.batata.S as Record<string, unknown>)[k], f) as Promise<T>;

test('it sprouts after the first eras, not in a brand new game', async ({ page }) => {
  await openWithSave(page, { b: 0, run: 0, all: 0, era: 0 });
  await expect(page.locator('#our')).toBeHidden();
  expect(await S(page, 'op')).toBe(0);
  await openWithSave(page, lateGame);
  await expect(page.locator('#our')).toBeVisible();
  expect(Date.now() - await S<number>(page, 'op')).toBeLessThan(20000);
});

test('grows with the game closed, one per day, and levels up a generator', async ({ page }) => {
  await openWithSave(page, { ...lateGame, rv: { our: 1 }, op: Date.now() - DAY * 3 });
  await expect(page.locator('#our')).toHaveClass(/ok/);
  await page.locator('#our').click();
  await page.locator('#dlg [data-z=c]').click();
  expect(await S(page, 'oq')).toBe(1); // three days away still give one
  await expect(page.locator('#dlg [data-z=c]')).toHaveCount(0);
  await expect(page.locator('#dlg')).toContainText('Sprouting');
  await expect(page.locator('#dlg .row')).toHaveText('Back');
  await page.evaluate(() => { window.batata.S.oq = 2; });

  await page.locator('#dlg [data-z="0"]').click();
  expect(await S(page, 'ol')).toEqual({ 0: 1 });
  expect(await S(page, 'oq')).toBe(1);
  await expect(page.locator('#dlg [data-z="0"]')).toBeDisabled(); // the second level asks for two
  await expect(page.locator('#dlg [data-z="1"]')).toBeEnabled();
});

test('each level gives exactly 1% to its own generator', async ({ page }) => {
  await openWithSave(page, { ...lateGame, g: [100, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] });
  const r = await page.evaluate(() => {
    const B = window.batata, L = B.S.ol as Record<number, number>, p0 = B.pps();
    L[0] = 5; const own = B.pps() / p0; delete L[0]; L[1] = 50; const other = B.pps() / p0; delete L[1];
    return [own, other];
  });
  expect(r[0]).toBeCloseTo(1.05, 6);
  expect(r[1]).toBeCloseTo(1, 6);
});

test('survives a new life and a backup; a clock set back does not lock it', async ({ page }) => {
  await openWithSave(page, { ...lateGame, rv: { our: 1 }, op: Date.now() - DAY / 2, oq: 3, oc: 4, ol: { 2: 6 } });
  const r = await page.evaluate(() => {
    const B = window.batata, o = JSON.parse(JSON.stringify(B.S)), bad = B.limpo({ ...o, ol: { 0: -1, 1: 'x', 2: 6, 99: 5 } })!, old = { ...o };
    delete old.ol; delete old.op;
    return { bad: bad.ol, good: B.limpo(o)!.oq, old: [B.limpo(old)!.ol, B.limpo(old)!.op] };
  });
  expect(r).toEqual({ bad: { 2: 6 }, good: 3, old: [{}, 0] });
  await page.evaluate(() => (window.batata as unknown as { act(k: string): void }).act('rep'));
  await page.locator('#dlg [data-e="1"]').click();
  expect(await page.evaluate(() => { const s = window.batata.S; return [s.oq, s.oc, s.ol, Object.keys(s.tree).length]; })).toEqual([3, 4, { 2: 6 }, 0]);

  await openWithSave(page, { ...lateGame, rv: { our: 1 }, op: Date.now() + DAY * 400 });
  await expect(page.locator('#our em')).toHaveText(/24 h|23 h/);
});

test('the corner potato does not cover the big one', async ({ page }) => {
  await openWithSave(page, lateGame);
  const a = (await page.locator('#our').boundingBox())!, b = (await page.locator('#pot').boundingBox())!, s = (await page.locator('#stage').boundingBox())!;
  const overlap = Math.max(0, Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x)) * Math.max(0, Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y));
  expect(overlap / (b.width * b.height)).toBeLessThan(.06);
  expect(a.y + a.height).toBeLessThanOrEqual(s.y + s.height + 1);
});

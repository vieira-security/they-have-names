import { expect, lateGame, openWithSave, test } from './game';

test('expeditions and the museum live in their own tab, not on the main screen', async ({ page }, info) => {
  await openWithSave(page, lateGame);
  await expect(page.locator('#mid #exp')).toHaveCount(0);
  await page.locator('#mn [data-t=exp]').click();
  await expect(page.locator('#fol #mus span')).toHaveCount(12);
  await page.locator('#fol [data-k=e0]').click();
  expect(await page.evaluate(() => (window.batata.S.ex as { d: number }).d)).toBe(0);
  await expect(page.locator('#fol #exb')).toBeVisible();
  await page.waitForTimeout(400);
  await page.screenshot({ path: `test-results/exp-${info.project.name}.png` });
  await page.evaluate(() => { (window.batata.S.ex as { f: number }).f = 0; });
  await page.locator('#fol [data-k=erec]').click();
  await page.locator('#dlg [data-m=g]').click();
  await expect(page.locator('#fol #mus span:not(.sb)')).toHaveCount(1);
  await page.locator('#fol .x').click();
  await page.waitForTimeout(400);
  await page.screenshot({ path: `test-results/exp2-${info.project.name}.png` });
});

test('the tab only shows up when there is something in it', async ({ page }) => {
  await openWithSave(page, { ...lateGame, rv: { loja: 1, lav: 1, era: 1 }, era: 2, run: 1e6, g: [10, 5, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] });
  await expect(page.locator('#mn [data-t=exp]')).toBeHidden();
});

test('the top bar fits at every desktop width, with all its buttons', async ({ page, isMobile }) => {
  test.skip(isMobile);
  await openWithSave(page, lateGame);
  for (const width of [780, 1000, 1160, 1366, 1440, 1660, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    const r = await page.evaluate(() => { const b = (s: string) => document.querySelector(s)!.getBoundingClientRect(), et = b('#et'), en = b('#en'), mn = b('#mn'), bar = b('#bar'); return { text: Math.max(et.width ? et.right : 0, en.right), icons: mn.left, end: mn.right, bar: bar.right }; });
    expect(r.text, `text over the icons at ${width}`).toBeLessThanOrEqual(r.icons + 1);
    expect(r.end, `icons out of the bar at ${width}`).toBeLessThanOrEqual(r.bar + 1);
  }
});

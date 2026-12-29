import { readFileSync } from 'node:fs';
import { expect, lateGame, open, openWithSave, test } from './game';

const news = (page: import('@playwright/test').Page) => page.locator('#nvs');

test('returning players see what changed once, and it closes on the X', async ({ page }, info) => {
  await openWithSave(page, { ...lateGame, vn: 112 });
  await expect(news(page)).toBeVisible();
  await expect(page.locator('#nvs .nv')).toHaveCount(2); // only what is newer than 1.1.2 is marked as new
  await page.waitForTimeout(400);
  await page.screenshot({ path: `test-results/news-${info.project.name}.png` });
  const bar = await page.evaluate(() => { const r = document.querySelector('#dlg .rol')!, b = r.getBoundingClientRect(); return { scrolls: r.scrollHeight > r.clientHeight, whole: document.querySelector('#dlg')!.scrollHeight <= document.querySelector('#dlg')!.clientHeight + 1, wide: b.width }; });
  expect(bar.scrolls && bar.whole).toBe(true); // the page scrolls, never the frame around it
  if (info.project.name === 'desktop') {
    expect(bar.wide).toBeGreaterThan(800);
    await page.locator('[data-w="1"]').click();
    await expect.poll(() => page.evaluate(() => document.querySelector('#dlg .rol')!.scrollTop)).toBeGreaterThan(200);
  }
  await page.locator('#dlg .x').click();
  await expect(news(page)).toBeHidden();
  await page.waitForTimeout(500);
  await expect(news(page)).toBeHidden();
  const seen = await page.evaluate(() => JSON.parse(localStorage.getItem('batata-clicker')!).vn);
  expect(seen).toBe(await page.evaluate(() => (window.batata as unknown as { NOVI: [number][] }).NOVI[0]![0]));
});

test('a farm from before this screen existed also gets the news', async ({ page }) => {
  await openWithSave(page, { ...lateGame, vn: undefined });
  await expect(news(page)).toBeVisible();
});

test('a new player is not interrupted, and finds the news in the options', async ({ page }) => {
  await open(page);
  await page.waitForTimeout(600);
  await expect(news(page)).toBeHidden();
  await page.evaluate(() => { window.batata.vai('opc'); });
  await page.locator('[data-k=onov]').click();
  await expect(news(page)).toBeVisible();
});

test('the newest entry is the version being published', async ({ page }) => {
  await open(page);
  const top = await page.evaluate(() => (window.batata as unknown as { NOVI: [number, string][] }).NOVI[0]![1]);
  expect(top).toBe(JSON.parse(readFileSync('package.json', 'utf8')).version);
});

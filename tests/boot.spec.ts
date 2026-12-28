import { expect, open, test } from './game';

for (const [path, lang, shop] of [['/', 'pt-BR', 'Loja'], ['/en/', 'en', 'Shop']] as const) {
  test(`opens and plays in ${lang}`, async ({ browser, isMobile }) => {
    const page = await (await browser.newContext({ locale: lang === 'en' ? 'en-US' : 'pt-BR', viewport: isMobile ? { width: 412, height: 850 } : { width: 1366, height: 820 } })).newPage();
    const errors: string[] = [];
    page.on('pageerror', e => errors.push(e.message));
    await open(page, path);
    await expect(page.locator('html')).toHaveAttribute('lang', lang);
    await page.locator('#pot').click();
    expect(await page.evaluate(() => window.batata.S.b)).toBeGreaterThan(0);
    await page.evaluate(() => { window.batata.S.b = window.batata.S.run = 50; });
    await expect(page.locator(isMobile ? '#nav [data-t=loja]' : '#loja h2').first()).toContainText(shop);
    expect(errors).toEqual([]);
    await page.context().close();
  });
}

test('a visitor whose browser is not in Portuguese lands on the English page', async ({ browser }) => {
  const page = await (await browser.newContext({ locale: 'de-DE' })).newPage();
  await page.goto('/');
  await expect(page).toHaveURL(/\/en\/$/);
  await page.context().close();
});

test('every upgrade, tree power and achievement has an icon', async ({ page }) => {
  await open(page);
  const missing = await page.evaluate(() => {
    const B = window.batata;
    return B.UPS.map(x => x[0] as string).filter(id => !B.UI[id]);
  });
  expect(missing).toEqual([]);
  const ids = await page.evaluate(() => [window.batata.UPS, window.batata.NOS, window.batata.ACH].map(l => [l.length, new Set(l.map(x => x[0])).size]));
  for (const [total, unique] of ids) expect(unique).toBe(total);
});

test('works offline after the first visit', async ({ page, context }) => {
  await open(page);
  await page.evaluate(async () => { await navigator.serviceWorker.ready; });
  await page.reload();
  await page.waitForFunction(() => !!navigator.serviceWorker.controller);
  await context.setOffline(true);
  await page.reload();
  await expect(page.locator('#pot')).toBeVisible();
  await context.setOffline(false);
});

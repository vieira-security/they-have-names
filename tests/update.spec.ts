import { expect, lateGame, openWithSave, test } from './game';

type P = import('@playwright/test').Page;
/** What the site says the newest version is. */
const published = (page: P, v: string) => page.context().route('**/versao.json*', r => r.fulfill({ json: { v } }));
const look = (page: P) => page.evaluate(() => (window.batata as unknown as { temVersao(): Promise<void> }).temVersao());

test('an open tab is told about a new version, and updating keeps the farm', async ({ page }, info) => {
  await published(page, '9.0.0');
  await openWithSave(page, { ...lateGame, nome: 'Keep Me' });
  await look(page);
  await expect(page.locator('#atu')).toContainText('New version');
  await page.screenshot({ path: `test-results/update-${info.project.name}.png` });
  await page.evaluate(() => { (window as unknown as { old: 1 }).old = 1; });
  await Promise.all([page.waitForEvent('load'), page.locator('#atu [data-a="1"]').click()]);
  await page.waitForFunction(() => !!window.batata);
  expect(await page.evaluate(() => [(window as unknown as { old?: 1 }).old, window.batata.S.nome])).toEqual([undefined, 'Keep Me']);
});

test('no notice for the same or an older version, and it can be dismissed', async ({ page }) => {
  await published(page, '1.1.0');
  await openWithSave(page, lateGame);
  await look(page);
  await expect(page.locator('#atu')).toHaveCount(0);
  await page.context().unroute('**/versao.json*');
  const real = await page.request.get('/versao.json');
  expect((await real.json()).v).toBe(await page.evaluate(() => (window.batata as unknown as { NOVI: [number, string][] }).NOVI[0]![1]));
  await published(page, '1.10.0'); // ten is newer than one, even if it sorts before
  await page.reload(); await page.waitForFunction(() => !!window.batata);
  await look(page);
  await page.locator('#atu [data-a="0"]').click();
  await expect(page.locator('#atu')).toHaveCount(0);
});

import type { Page } from '@playwright/test';
// @ts-expect-error plain JavaScript on purpose: the build runs with Node alone
import { movingPage } from '../scripts/moving.mjs';
import { expect, lateGame, open, openWithSave, test } from './game';

// Saves are kept per address. When the game moved, the old address had to hand each farm over.
const OLD = 'http://old.localhost:4173/they-have-names/', NEW = 'http://localhost:4173/';

/** Puts a save in the old address and opens it, as a returning player would. */
async function visitOld(page: Page, save: object | null, lang = '', idioma = '') {
  await page.route(OLD + '**', r => r.fulfill({ contentType: 'text/html', body: r.request().url().endsWith('seed') ? '<p>seed</p>' : movingPage(lang, NEW) }));
  await page.goto(OLD + 'seed');
  await page.evaluate(([s, i]) => { if (s) localStorage.setItem('batata-clicker', s); if (i) localStorage.setItem('batata-idioma', i); }, [save && JSON.stringify(save), idioma] as const);
  await page.goto(OLD + lang);
  await page.waitForURL(NEW + '**');
  await page.waitForFunction(() => !!window.batata);
}
const farm = async (page: Page, extra: object) => {
  await open(page);
  const s = await page.evaluate(() => JSON.parse(JSON.stringify(window.batata.S)));
  await page.evaluate(() => { localStorage.clear(); Storage.prototype.setItem = () => {}; });
  return { ...s, tut: 9, last: Date.now() - 1000, ...lateGame, ...extra };
};
const now = (page: Page) => page.evaluate(() => ({ nome: window.batata.S.nome, g: window.batata.S.g.slice(0, 3), tree: Object.keys(window.batata.S.tree), a: Object.keys(window.batata.S.a as object) }));

test('the farm arrives whole, in the same language, and the address is left clean', async ({ page }) => {
  await visitOld(page, await farm(page, { nome: 'Sítio Açaí 🥔', tree: { r1: 1, p1: 1 }, sem: 5, gas: 2 }), 'en/');
  expect(page.url()).toBe(NEW + 'en/');
  expect(await now(page)).toMatchObject({ nome: 'Sítio Açaí 🥔', g: [60, 50, 40], tree: ['r1', 'p1'] });
  await page.reload();
  await page.waitForFunction(() => !!window.batata);
  expect((await now(page)).nome).toBe('Sítio Açaí 🥔');
});

test('a Portuguese player on an English browser stays in Portuguese', async ({ page }) => {
  await visitOld(page, await farm(page, { nome: 'Roça' }), '', 'pt');
  expect(page.url()).toBe(NEW);
  expect((await now(page)).nome).toBe('Roça');
});

test('a new visitor is just redirected', async ({ page }) => {
  await visitOld(page, null, 'en/');
  expect(page.url()).toBe(NEW + 'en/');
  expect((await now(page)).g).toEqual([0, 0, 0]);
});

test('with farms on both sides, the player chooses, and is asked only once', async ({ page }) => {
  const old = await farm(page, { nome: 'Old Farm' });
  await openWithSave(page, { ...lateGame, nome: 'New Farm' });
  await visitOld(page, old, 'en/');
  await expect(page.locator('#dlg')).toContainText('Old Farm');
  expect((await now(page)).nome).toBe('New Farm');
  await page.getByRole('button', { name: 'Use the one that came' }).click();
  expect((await now(page)).nome).toBe('Old Farm');
  await page.goto(OLD + 'en/');
  await page.waitForURL(NEW + '**');
  await page.waitForFunction(() => !!window.batata);
  await expect(page.locator('#dlg')).toBeHidden();
});

test('a broken or invented link changes nothing', async ({ page }) => {
  await openWithSave(page, { ...lateGame, nome: 'Safe Farm' });
  for (const h of ['BATATA1.xxxx', 'BATATA1.' + btoa('{"v":1,"g":"x"}'), 'BATATA1.' + btoa('null')]) {
    await page.goto('about:blank');
    await open(page, '/en/#fazenda=' + h);
    expect((await now(page)).nome).toBe('Safe Farm');
    await expect(page.locator('#dlg')).toBeHidden();
  }
});

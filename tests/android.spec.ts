import { existsSync, readFileSync } from 'node:fs';
import { extname, join } from 'node:path';
import type { Page } from '@playwright/test';
// @ts-expect-error plain JavaScript on purpose: the build runs with Node alone
import { build } from '../scripts/build.mjs';
import { expect, test } from './game';

// The Android app opens this same package from inside itself, at an address that exists only there.
// Here the browser plays the part of the app: same address, same bridge, nothing else reachable.
const HOME = 'https://appassets.androidplatform.net/';
const TYPES: Record<string, string> = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2', '.ico': 'image/x-icon' };
type Shell = { shared: [string, string][]; copied: string[] };
let dir = '';
test.beforeAll(({}, info) => { dir = build({ out: `test-results/android-${info.workerIndex}`, isAndroid: true }); });

async function openApp(page: Page) {
  const missing: string[] = [];
  await page.route('**/*', r => {
    const url = new URL(r.request().url()), path = url.pathname.replace(/\/$/, '/index.html'), file = join(dir, path);
    if (url.origin + '/' !== HOME || !existsSync(file)) { missing.push(url.href); return r.abort(); }
    return r.fulfill({ body: readFileSync(file), contentType: TYPES[extname(file)] ?? 'text/plain' });
  });
  await page.addInitScript(() => {
    const w = window as unknown as { Casca: object; shell: Shell };
    w.shell = { shared: [], copied: [] };
    w.Casca = { compartilha: (png: string, text: string) => w.shell.shared.push([png, text]), copia: (t: string) => w.shell.copied.push(t) };
  });
  await page.goto(HOME);
  await page.waitForFunction(() => !!window.batata);
  await page.evaluate(() => { window.batata.S.tut = 9; });
  return missing;
}
const shell = (page: Page) => page.evaluate(() => (window as unknown as { shell: Shell }).shell);
const back = (page: Page) => page.evaluate(() => (window.batata as unknown as { voltar(): boolean }).voltar());

test('the app opens complete, without a service worker and without reaching outside', async ({ page }) => {
  const missing = await openApp(page);
  await page.waitForTimeout(1500);
  expect(missing.filter(u => !/manifest|favicon/.test(u))).toEqual([]);
  expect(await page.evaluate(() => navigator.serviceWorker.getRegistrations().then(r => r.length))).toBe(0);
  await page.evaluate(() => window.batata.vai('opc'));
  await expect(page.locator('[data-k=oins]')).toHaveCount(0);
});

test('sharing and copying go through Android', async ({ page }) => {
  await openApp(page);
  await page.evaluate(() => (window.batata as unknown as { act(k: string): void }).act('ocar'));
  await page.locator('#lc').click();
  await expect(page.locator('#ls')).toBeHidden();
  await expect(page.locator('#lx')).toBeHidden();
  const { shared } = await shell(page);
  expect(shared).toHaveLength(1);
  expect(shared[0]![0]).toMatch(/^iVBOR/);
  expect(shared[0]![1]).toContain('theyhavenames.app');
});

test('the back button closes one thing at a time and then lets the app go', async ({ page }) => {
  await openApp(page);
  expect(await back(page)).toBe(false);
  await page.evaluate(() => window.batata.vai('opc'));
  expect(await back(page)).toBe(true);
  expect(await back(page)).toBe(false);
});

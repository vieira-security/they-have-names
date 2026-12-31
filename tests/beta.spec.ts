import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { expect, test } from './game';

test.use({ serviceWorkers: 'block' }); // it would answer in place of the page set up here

test('the test channel opens a farm near the end, away from the real one', async ({ page }) => {
  execFileSync('node', ['--input-type=module', '-e', "import { build } from './scripts/build.mjs'; build({ out: 'dist-beta', isBeta: true });", 'x']);
  const html = readFileSync('dist-beta/index.html', 'utf8'), english = readFileSync('dist-beta/en/index.html', 'utf8');
  await page.route('**/beta-test/**', r => new URL(r.request().url()).pathname.match(/beta-test\/(en\/)?$/) ? r.fulfill({ contentType: 'text/html', body: r.request().url().includes('/en/') ? english : html }) : r.continue({ url: r.request().url().replace('/beta-test/', '/') }));
  await page.goto('/en/'); await expect.poll(() => page.evaluate(() => !!window.batata)).toBe(true);
  await page.evaluate(() => { window.batata.S.b = 77; dispatchEvent(new Event('pagehide')); localStorage.setItem('batata-clicker', JSON.stringify(window.batata.S)); Storage.prototype.setItem = () => {}; });
  const real = await page.evaluate(() => localStorage.getItem('batata-clicker'));
  await page.goto('/beta-test/?era8'); await page.waitForURL('**/beta-test/en/'); // an English browser is sent there, and the request goes along
  await expect.poll(() => page.evaluate(() => !!window.batata)).toBe(true);
  const S = await page.evaluate(() => { const B = window.batata; return { era: B.S.era, run: B.S.run as number, url: location.search, et: document.querySelector('#et')!.textContent }; });
  expect(S.era).toBe(7);
  expect(S.et).toMatch(/^(39|4\d)%/);
  expect(S.url).toBe(''); // reloading goes on from where it stopped
  expect(await page.evaluate(() => localStorage.getItem('batata-clicker'))).toBe(real);
  expect(readFileSync('dist/index.html', 'utf8')).toContain('const TESTE=null;');
});

import { expect, open, test } from './game';

for (const [path, privacy, terms] of [['/', 'Privacidade', 'Termos de uso'], ['/en/', 'Privacy', 'Terms of use']] as const)
  test(`privacy and terms open from the options in ${path}`, async ({ page, context }) => {
    await page.addInitScript(l => localStorage.setItem('batata-idioma', l), path === '/' ? 'pt' : 'en');
    await open(page, path);
    await page.evaluate(() => { window.batata.S.tut = 9; window.batata.vai('opc'); });
    for (const name of [privacy, terms]) {
      const link = page.getByRole('link', { name, exact: true });
      await expect(link).toBeVisible();
      const [tab] = await Promise.all([context.waitForEvent('page'), link.click()]);
      await expect(tab.getByRole('heading', { level: 1 })).toHaveText(name);
      await tab.close();
    }
  });

test('the game talks to nobody but its own address', async ({ page }) => {
  const hosts = new Set<string>();
  page.on('request', r => { if (/^http/.test(r.url())) hosts.add(new URL(r.url()).host); });
  await open(page);
  await page.waitForTimeout(1500);
  expect([...hosts]).toEqual(['localhost:4173']);
  expect(await page.context().cookies()).toEqual([]);
});

test('a script that does not belong to the game cannot run', async ({ browser }) => {
  const page = await browser.newPage(); // on purpose outside the fixture that fails on policy errors
  await page.goto('http://localhost:4173/en/');
  const ran = await page.evaluate(async () => {
    document.body.insertAdjacentHTML('beforeend', '<img src="nope.png" onerror="window.hacked=1">');
    const s = document.createElement('script'); s.textContent = 'window.hacked=2'; document.body.append(s);
    await new Promise(r => setTimeout(r, 500));
    return (window as unknown as { hacked?: number }).hacked;
  });
  expect(ran).toBeUndefined();
  await page.close();
});

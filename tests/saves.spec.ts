import { expect, lateGame, open, openWithSave, test } from './game';

// Players keep their progress in the browser. A release that breaks an old save cannot ship.

test('opens a save made when the game had 10 generators', async ({ page }) => {
  await openWithSave(page, { ...lateGame, g: [120, 110, 100, 90, 70, 55, 40, 20, 8, 2], u: { luva: 1, g0a: 1, s3: 1 }, nome: 'Old Farm' });
  const s = await page.evaluate(() => ({ g: window.batata.S.g, u: window.batata.S.u, nome: window.batata.S.nome, pps: window.batata.pps() }));
  expect(s.g.slice(0, 10)).toEqual([120, 110, 100, 90, 70, 55, 40, 20, 8, 2]);
  expect(s.g).toHaveLength(14);
  expect(s.u).toMatchObject({ luva: 1, g0a: 1, s3: 1 });
  expect(s.nome).toBe('Old Farm');
  expect(s.pps).toBeGreaterThan(0);
});

test('keeps powers and unspent seeds from before the tree screen existed', async ({ page }) => {
  await openWithSave(page, { ...lateGame, sem: 62, gas: 20, res: 2, tree: { r1: 1, r2: 1, p1: 1, c1: 1 }, asc: undefined });
  const s = await page.evaluate(() => window.batata.S);
  expect(Object.keys(s.tree).sort()).toEqual(['c1', 'p1', 'r1', 'r2']);
  expect(s.sem - s.gas).toBe(42);
});

test('backup code restores the farm, and a broken one is refused', async ({ page }) => {
  await openWithSave(page, { ...lateGame, nome: 'Backup Farm' });
  const code = await page.evaluate(() => window.batata.codigo());
  await page.evaluate(() => { window.batata.S.g = window.batata.S.g.map(() => 0); window.batata.act('ores'); });
  await page.fill('#cb1', 'BATATA1.nonsense');
  await page.locator('#dlg [data-e="1"]').click();
  await expect(page.locator('#cb2')).toContainText('BATATA1');
  await page.fill('#cb1', code);
  await page.locator('#dlg [data-e="1"]').click();
  expect(await page.evaluate(() => [window.batata.S.nome, window.batata.S.g[0]])).toEqual(['Backup Farm', 60]);
});

test('a tampered backup does not get into the game', async ({ page }) => {
  await open(page);
  const results = await page.evaluate(() => {
    const copy = () => JSON.parse(JSON.stringify(window.batata.S));
    return [{ ...copy(), raras: '<img src=x onerror=alert(1)>' }, { ...copy(), g: 'x' }, { ...copy(), b: -5 }, null, 42].map(o => window.batata.limpo(o));
  });
  expect(results).toEqual([null, null, null, null, null]);
});

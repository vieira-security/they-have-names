import { expect, lateGame, openWithSave, test } from './game';

type Up = [string, string, string, number, number, number | null, number];
type Ach = [string, string, string, () => boolean, number, (() => [number, number]) | null];

test('every generator has levels at 200 and 250 units, each one doubling it', async ({ page }) => {
  await openWithSave(page, { ...lateGame, era: 7 });
  const r = await page.evaluate(() => {
    const B = window.batata as unknown as { UPS: Up[]; GEN: unknown[]; S: { g: number[]; u: object; b: number }; gu(i: number): number; vis(x: Up): boolean; act(k: string): void };
    return B.GEN.map((_, i) => ['h', 'i'].map((k, n) => {
      const id = 'g' + i + k, x = B.UPS.find(u => u[0] === id)!, need = [200, 250][n]!;
      B.S.g[i] = need - 1; const early = B.vis(x);
      B.S.g[i] = need; const open = B.vis(x), before = B.gu(i);
      B.S.b = x[3] * 2; B.act('u' + id);
      return [early, open, B.gu(i) / before];
    }));
  });
  expect(r).toHaveLength(14);
  for (const levels of r) for (const l of levels) expect(l).toEqual([false, true, 2]);
});

test('ids never repeat and the supreme achievement asks for all the others', async ({ page }) => {
  await openWithSave(page, lateGame);
  const r = await page.evaluate(() => {
    const B = window.batata as unknown as { UPS: Up[]; ACH: Ach[]; S: { a: Record<string, number> } };
    const ups = B.UPS.map(x => x[0]), ach = B.ACH.map(x => x[0]), plat = B.ACH.find(x => x[0] === 'plat')!;
    B.S.a = Object.fromEntries(ach.filter(k => k !== 'plat' && k !== 'vid100').map(k => [k, 1]));
    const missingOne = plat[3](); B.S.a.vid100 = 1;
    return { ups: ups.length - new Set(ups).size, ach: ach.length - new Set(ach).size, missingOne, all: plat[3](), progress: plat[5]!(), order: ach.indexOf('plat') };
  });
  expect(r).toEqual({ ups: 0, ach: 0, missingOne: false, all: true, progress: [84, 84], order: 67 });
});

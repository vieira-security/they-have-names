import { expect, lateGame, openWithSave, test } from './game';

const farm = { ...lateGame, b: 5e6, run: 3e4, all: 3e4, era: 1, d: 0, g: [25, 14, 12, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], u: { luva: 1, dedo: 1 }, rv: { loja: 1, lav: 1, mel: 1, era: 1 }, tree: {} } as const;

test('buying changes only what was bought: nothing else is redrawn or moves', async ({ page, isMobile }) => {
  await openWithSave(page, farm as never);
  if (isMobile) await page.evaluate(() => window.batata.vai('loja'));
  await page.waitForTimeout(800);
  const r = await page.evaluate(async isMobile => {
    const all = () => [...document.querySelectorAll<HTMLElement>('#loja [data-k], #loja img, #mid img')];
    const place = () => ['#loja', '#vit', '#stage', '#inf', '#tudo', '#qt', '#loja [data-k=g1]'].map(s => { const b = document.querySelector(s)?.getBoundingClientRect(); return b ? Math.round(b.x) + ',' + Math.round(b.y) + ',' + Math.round(b.height) : s; }).join(' ');
    const before = all(), at = place();
    window.batata.act('g0');
    const lost = before.filter(e => !e.isConnected).length;
    await new Promise(f => setTimeout(f, 500));
    const generator = [lost, at === place()];
    if (isMobile) return { generator, upgrade: [0, true], own: window.batata.S.g[0] };
    // now enough upgrades to take a whole row away
    const imgs = all().filter(e => e.tagName === 'IMG');
    let gone = 0; const n = document.querySelectorAll('#ups [data-u]').length;
    for (let i = 0; i < Math.min(8, n); i++) { window.batata.act('u' + document.querySelector<HTMLElement>('#ups [data-u]')!.dataset.u); gone++; }
    await new Promise(f => setTimeout(f, 500));
    return { generator, upgrade: [Math.max(0, imgs.filter(e => !e.isConnected).length - gone - 6), at === place()], own: window.batata.S.g[0] };
  }, isMobile);
  expect(r).toEqual({ generator: [0, true], upgrade: [0, true], own: 26 });
});

test('the patched panels always show what a fresh drawing would', async ({ page, isMobile }) => {
  await openWithSave(page, { ...lateGame, tut: 9 });
  const bad = await page.evaluate(async isMobile => {
    const B = window.batata, S = B.S, bad: string[] = [], look = (id: string) => document.querySelector(id)!.innerHTML.replace(/<(\w+)((?: [\w-]+="[^"]*")+)>/g, (_, t: string, a: string) => `<${t} ${a.match(/[\w-]+="[^"]*"/g)!.sort().join(' ')}>`).replace(/ class=""| style="[^"]*"|\bpop\b/g, '').replace(/class="([^"]*)"/g, (_, c: string) => 'c=' + c.trim().split(/\s+/).sort().join('.'));
    const steps: [string, () => void][] = [
      ['buy', () => B.act('g3')], ['max', () => { B.act('q0'); B.act('g1'); }], ['upgrades', () => B.act('Bu')], ['strike', () => { S.gre = 1; B.build(); }], ['calm', () => { S.gre = 0; S.d = 2; B.build(); }],
      ['missions', () => B.vai('alb')], ['seeds', () => B.vai('sem')], ['options', () => B.vai('opc')], ['trip', () => { B.vai('exp'); B.act('e0'); }], ['missions again', () => B.vai('alb')],
      ['new life', () => { S.g = S.g.map(() => 0); S.u = {}; S.era = 0; S.run = 0; S.b = 20; B.build(); }], ['first hoe', () => B.act('g0')]];
    for (const [name, go] of steps) {
      go(); B.build();
      const patched = ['#loja', '#mid', '#fol'].map(look);
      for (const id of ['#loja', '#mid', '#fol']) document.querySelector(id)!.innerHTML = '';
      B.build(); if (document.querySelector('#fol')!.innerHTML === '' && patched[2]) patched[2] = '';
      const fresh = ['#loja', '#mid', '#fol'].map(look);
      patched.forEach((p, i) => { if (p !== fresh[i]) { let k = 0; while (p[k] === fresh[i]![k]) k++; bad.push(`${name} ${['shop', 'mood', 'sheet'][i]}: ${p.slice(k - 40, k + 60)} <> ${fresh[i]!.slice(k - 40, k + 60)}`); } });
    }
    return bad;
  }, isMobile);
  expect(bad).toEqual([]);
});

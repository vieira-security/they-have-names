import { expect, lateGame, openWithSave, test } from './game';

const full = { ...lateGame, run: 3.4e15, all: 4e15, g: [182, 173, 159, 136, 109, 85, 67, 42, 15, 6, 78, 43, 14, 3], b: 1e17 };
type Extra = { eco: number; diagnostico(): string; falha(e: unknown): void };

test('past 40% of the last era, with a full farm, taps and purchases always answer', async ({ page, isMobile }) => {
  await openWithSave(page, full as never);
  await page.waitForTimeout(1500);
  const pot = (await page.locator('#pot').boundingBox())!;
  const before = await page.evaluate(() => window.batata.S.clk as number);
  for (let i = 0; i < 12; i++) await page.mouse.click(pot.x + pot.width / 2, pot.y + pot.height / 2);
  expect(await page.evaluate(() => window.batata.S.clk as number) - before).toBe(12);
  if (isMobile) await page.evaluate(() => window.batata.vai('loja'));
  await page.locator('#loja [data-k=g0]').click();
  expect(await page.evaluate(() => window.batata.S.g[0])).toBe(183);
});

test('the field takes turns: one frame never draws the whole crowd', async ({ page, isMobile }) => {
  test.skip(isMobile);
  await page.addInitScript(() => {
    const w = window as unknown as { most: number; n: number; on?: 1 }, draw = CanvasRenderingContext2D.prototype.drawImage; w.most = 0; w.n = 0;
    CanvasRenderingContext2D.prototype.drawImage = function (this: CanvasRenderingContext2D, ...a: unknown[]) { if (w.on && (this.canvas.parentElement?.className === 'lt')) w.n++; return (draw as (...x: unknown[]) => void).apply(this, a); } as never;
    const raf = window.requestAnimationFrame.bind(window);
    window.requestAnimationFrame = f => raf(t => { w.n = 0; f(t); w.most = Math.max(w.most, w.n); });
  });
  await page.setViewportSize({ width: 1998, height: 1150 });
  await openWithSave(page, full as never);
  await page.waitForTimeout(1500);
  await page.evaluate(() => { const w = window as unknown as { most: number; on: 1 }; w.most = 0; w.on = 1; });
  await page.waitForTimeout(1500);
  const most = await page.evaluate(() => (window as unknown as { most: number }).most);
  expect(most).toBeGreaterThan(20);
  expect(most).toBeLessThan(300); // each generator draws 25 at most, however many the farm has
});

test('a slow device makes the drawing lighter by itself, and the report says so', async ({ page }) => {
  await page.addInitScript(() => { // frames 60 ms apart
    let last = 0; const q: FrameRequestCallback[] = [];
    window.requestAnimationFrame = f => q.push(f);
    setInterval(() => { last = performance.now(); for (const f of q.splice(0)) f(last); }, 60);
  });
  await openWithSave(page, full as never);
  await expect.poll(() => page.evaluate(() => (window.batata as unknown as Extra).eco), { timeout: 20000 }).toBeGreaterThanOrEqual(3);
  await page.screenshot({ path: `test-results/light-${test.info().project.name}.png` });
  const r = JSON.parse(await page.evaluate(() => (window.batata as unknown as Extra).diagnostico()));
  expect(r.leve).toBeGreaterThanOrEqual(3);
  expect(r.sobre).toBe('pot');
  expect(r.erros).toEqual([]);
});

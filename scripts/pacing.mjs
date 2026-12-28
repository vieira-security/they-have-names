// Plays whole lives at high speed and fails if the game got too fast or too slow.
//   npm run pacing              first life, then a life with the whole seed tree
//   npm run pacing -- --lives 5 five lives in a row, buying the cheapest powers each time
// The player it imitates taps for 30 minutes, then 10 minutes every hour, and buys what pays back soonest.
// It ignores rares, pests, boiling and Tapping Fever, so a very active person finishes earlier than this.
import { chromium } from '@playwright/test';
import { page as buildPage } from './build.mjs';

const lives = +(process.argv[process.argv.indexOf('--lives') + 1] || 1) || 1;
const LIMITS = { first: [20, 36], fullTree: [1.2, 6] }; // hours

const html = buildPage()
  .replace('window.batata={', 'window.batata={step,nasce,replantar,aberto,livre,')
  .replace('setInterval(loop,100)', '0');

function live() {
  const B = window.batata, S = B.S, eras = [];
  S.tut = 9;
  let era = S.era, t = 0;
  const sum = () => B.GEN.reduce((q, g, i) => q + S.g[i] * g[3] * B.gu(i) * 2 ** Math.floor(S.g[i] / 25), 0);
  for (; t < 400000 && !S.fim; t++) {
    const active = t < 1800 || t % 3600 < 600, taps = t < 1800 ? 3 : active ? 2 : 0;
    if (taps) { const n = B.clique() * taps; S.b += n; S.run += n; S.all += n; S.clk += taps; }
    B.step(1);
    if (t % 140 === 139 && S.era >= 3) S.hap = Math.max(0, Math.min(100, S.hap + [12, -12, 8, -10][(t / 140 | 0) % 4]));
    if (active && t % 3 === 0) {
      if (S.gre) B.act('neg');
      const up = B.UPS.filter(x => !S.u[x[0]] && B.vis(x)).map(x => [x[3], 'u' + x[0]]);
      if (S.era >= 3 && S.d < 6) up.push([B.DIR[S.d][2], 'd']);
      up.sort((a, b) => a[0] - b[0]);
      if (up[0] && S.b >= up[0][0]) B.act(up[0][1]);
      const income = Math.max(B.pps(), .1), scale = income / Math.max(1, sum());
      const options = B.GEN.flatMap((g, i) => {
        if (g[4] > S.era) return [];
        const c = B.cost(i);
        return [[Math.max(0, c - S.b) / income + c / (g[3] * B.gu(i) * 2 ** Math.floor(S.g[i] / 25) * scale), i, c]];
      }).sort((a, b) => a[0] - b[0]);
      const pick = options.find(o => o[2] <= S.b && o[0] <= options[0][0] * 4);
      for (let k = 0; pick && k < 3 && S.b >= B.cost(pick[1]); k++) B.act('g' + pick[1]);
    }
    if (S.era > era) { era = S.era; eras.push(Math.round(t / 60)); }
  }
  return { hours: +(t / 3600).toFixed(1), done: !!S.fim, eras, seeds: B.sementes(), powers: Object.keys(S.tree).length };
}

const browser = await chromium.launch();
const fresh = async () => {
  const p = await (await browser.newContext({ locale: 'pt-BR' })).newPage();
  p.on('pageerror', e => { console.error(e); process.exitCode = 1; });
  await p.route('http://game.test/**', r => r.request().url() === 'http://game.test/' ? r.fulfill({ contentType: 'text/html; charset=utf-8', body: html }) : r.fulfill({ status: 204, body: '' }));
  await p.goto('http://game.test/');
  await p.waitForFunction(() => !!window.batata);
  return p;
};
const check = (name, r, [min, max]) => {
  const ok = r.done && r.hours >= min && r.hours <= max;
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}: ${r.hours} h (allowed ${min} to ${max}), eras at minutes ${r.eras.join(', ')}, ${r.seeds} seeds, ${r.powers} powers`);
  if (!ok) process.exitCode = 1;
};

const p = await fresh();
let r = await p.evaluate(live);
check('first life', r, LIMITS.first);
for (let n = 2; n <= lives; n++) {
  await p.evaluate(() => {
    const B = window.batata;
    B.replantar('');
    for (;;) { const x = B.NOS.filter(x => !B.S.tree[x[0]] && B.aberto(x) && B.livre() >= x[3]).sort((a, b) => a[3] - b[3])[0]; if (!x) break; B.act('t' + x[0]); }
    B.nasce(); B.S.fim = 0;
  });
  r = await p.evaluate(live);
  console.log(`     life ${n}: ${r.hours} h, eras at minutes ${r.eras.join(', ')}, ${r.powers} powers`);
}
const q = await fresh();
await q.evaluate(() => {
  const B = window.batata;
  B.S.asc = 1;
  B.NOS.forEach(x => { B.S.tree[x[0]] = 1; });
  B.S.sem = B.S.gas = B.NOS.reduce((a, x) => a + x[3], 0);
  B.nasce();
});
check('life with the whole tree', await q.evaluate(live), LIMITS.fullTree);
await browser.close();

import { test as base, expect, type Page } from '@playwright/test';

/** What a save looks like. Old saves lack the newer fields, so everything is optional here. */
export type Save = {
  v: number; mg?: number; b: number; run: number; all: number; era: number; g: number[]; u: Record<string, 1>;
  tree: Record<string, 1>; sem: number; gas: number; res: number; asc?: number; [k: string]: unknown;
};

/** The handle the game exposes for the console (window.batata). */
export type Batata = {
  S: Save; act(k: string): void; vai(tab: string): void; build(): void; pps(): number; clique(): number; cost(i: number): number;
  sementes(): number; rara(): void; greve(): void; codigo(): string; limpo(o: unknown): Save | null;
  GEN: [string, string, number, number, number][]; UPS: unknown[][]; NOS: [string, ...unknown[]][]; ACH: [string, ...unknown[]][];
  UI: Record<string, string>; D: { t: string } | null;
};
declare global { interface Window { batata: Batata } }

/** Fails any test in which the page throws or a file is missing. */
export const test = base.extend<{ quiet: void }>({
  quiet: [async ({ page }, use) => {
    const problems: string[] = [];
    page.on('pageerror', e => problems.push('script error: ' + e.message));
    page.on('response', r => { if (r.status() >= 400) problems.push(`${r.status()} ${r.url()}`); });
    page.on('console', m => { if (/Content Security Policy/i.test(m.text())) problems.push(m.text()); });
    await use();
    expect(problems).toEqual([]);
  }, { auto: true }],
});
export { expect };

export async function open(page: Page, path = '/en/') {
  await page.goto(path);
  await page.waitForFunction(() => !!window.batata);
}

/** Reloads the page on top of a given save. */
export async function openWithSave(page: Page, save: Partial<Save>, path = '/en/') {
  await open(page, path);
  const full = await page.evaluate(s => JSON.stringify({ ...JSON.parse(JSON.stringify(window.batata.S)), tut: 9, last: Date.now(), ...s }), save);
  await page.evaluate(s => {
    const set = Storage.prototype.setItem;
    set.call(localStorage, 'batata-clicker', s);
    Storage.prototype.setItem = () => {}; // the leaving page must not overwrite it
  }, full);
  await page.reload();
  await page.waitForFunction(() => !!window.batata);
}

/** A farm in the last era, rich enough to do anything. */
export const lateGame: Partial<Save> = {
  b: 1e16, run: 5e14, all: 6e14, era: 7, g: [60, 50, 40, 30, 25, 20, 15, 12, 10, 8, 10, 8, 6, 4], hap: 85, d: 6, sus: 3,
  rv: { loja: 1, lav: 1, mel: 1, era: 1, mid: 1, app: 1, exp: 1, sem: 1 },
};

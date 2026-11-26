// Visual QA capture: node tools/shots.mjs <baseUrl> <outDir> [prefix]
import { chromium } from '@playwright/test';
const [base, out, prefix = ''] = process.argv.slice(2);
const b = await chromium.launch();
const shot = async (name, path, vp, opts = {}, before) => {
  const p = await b.newPage({ viewport: vp, deviceScaleFactor: vp.width < 500 ? 2 : 1 });
  const errs = [];
  p.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
  p.on('pageerror', (e) => errs.push(e.message));
  await p.goto(new URL(path, base).href, { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(1900);
  if (before) await before(p);
  await p.screenshot({ path: `${out}/${prefix}${name}.png`, fullPage: !!opts.full });
  if (errs.length) console.log(name, 'ERRORS', errs);
  await p.close();
};
const D = { width: 1440, height: 900 }, M = { width: 375, height: 812 };
const only = process.env.ONLY?.split(',');
// full-page captures: scroll through so reveal-on-scroll sections are shown
async function revealAll(p) { await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { window.scrollTo({ top: y, behavior: 'instant' }); await new Promise((r) => setTimeout(r, 80)); } window.scrollTo({ top: 0, behavior: 'instant' }); }); await p.waitForTimeout(900); }
const jobs = [
  ['desktop-home', '', D],
  ['mobile-home', '', M],
  ['desktop-home-full', '', D, { full: true }, async (p) => { await revealAll(p); }],
  ['mobile-home-full', '', M, { full: true }, async (p) => { await revealAll(p); }],
  ['mobile-nav-open', '', M, {}, async (p) => { await p.click('[data-menu-open]'); await p.waitForTimeout(400); }],
  ['desktop-contact', '', D, {}, async (p) => { await p.locator('#contact').scrollIntoViewIfNeeded(); await p.waitForTimeout(1200); }],
  ['mobile-contact', '', M, {}, async (p) => { await p.locator('#contact').scrollIntoViewIfNeeded(); await p.waitForTimeout(1200); }],
  ['desktop-professeur', '', D, {}, async (p) => { await p.evaluate(() => document.getElementById('professeur').scrollIntoView()); await p.waitForTimeout(1200); }],
  ['mobile-professeur', '', M, {}, async (p) => { await p.evaluate(() => document.getElementById('professeur').scrollIntoView()); await p.waitForTimeout(1200); }],
  ['desktop-methode', '', D, {}, async (p) => { await p.evaluate(() => document.getElementById('methode').scrollIntoView()); await p.waitForTimeout(1200); }],
  ['desktop-videos', '', D, {}, async (p) => { await p.evaluate(() => document.getElementById('videos').scrollIntoView()); await p.waitForTimeout(1200); }],
];

for (const [n, path, vp, o, fn] of jobs) { if (only && !only.includes(n)) continue; await shot(n, path, vp, o, fn); }
await b.close();
console.log('done');

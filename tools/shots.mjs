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
const jobs = [
  ['desktop-home', '', D],
  ['mobile-home', '', M],
  ['desktop-home-full', '', D, { full: true }],
  ['mobile-home-full', '', M, { full: true }],
  ['mobile-nav-open', '', M, {}, async (p) => { await p.click('[data-menu-open]'); await p.waitForTimeout(400); }],
  ['desktop-cours', 'cours/', D, { full: true }],
  ['mobile-cours', 'cours/?niveau=2BAC', M],
  ['desktop-course-detail', 'cours/dipole-rc/', D, { full: true }],
  ['mobile-course-detail', 'cours/ondes-mecaniques-progressives/', M, { full: true }],
  ['desktop-lab', 'laboratoire/', D, {}, async (p) => { await p.$eval('[data-play]', (b) => b.click()); await p.waitForTimeout(2600); }],
  ['mobile-lab', 'laboratoire/', M, { full: true }, async (p) => { await p.click('[data-play]'); await p.waitForTimeout(3000); }],
  ['desktop-ressources', 'ressources/', D, {}, async (p) => { await p.click('[data-open="methode-tau"]'); await p.waitForTimeout(400); }],
  ['desktop-espace', 'espace-eleve/', D, { full: true }, async (p) => { await p.click('[data-start]'); await p.waitForTimeout(300); await p.click('.qz__opt >> nth=1'); await p.waitForTimeout(300); }],
  ['mobile-espace', 'espace-eleve/', M, { full: true }, async (p) => { await p.click('[data-start]'); await p.waitForTimeout(300); }],
  ['desktop-apropos', 'a-propos/', D, { full: true }],
  ['desktop-contact', 'contact/', D],
  ['mobile-contact', 'contact/', M, { full: true }],
];
for (const [n, path, vp, o, fn] of jobs) { if (only && !only.includes(n)) continue; await shot(n, path, vp, o, fn); }
await b.close();
console.log('done');

import { test, expect, type Page } from '@playwright/test';

export const PAGES = [
  './',
  'a-propos/',
  'cours/',
  'cours/dipole-rc/',
  'cours/ondes-mecaniques-progressives/',
  'cours/loi-d-ohm/',
  'ressources/',
  'laboratoire/',
  'espace-eleve/',
  'contact/',
];
const WIDTHS = [320, 375, 390, 430, 768, 1024, 1440, 1920];
const NOTICE = 'Concept de site internet proposé par Mansour Technologies — Démonstration non officielle.';

function watch(page: Page) {
  const errors: string[] = [];
  const failed: string[] = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('response', (r) => {
    const u = new URL(r.url());
    if (r.status() >= 400 && !/youtube/.test(u.host)) failed.push(`${r.status()} ${r.url()}`);
  });
  page.on('requestfailed', (r) => { if (!/youtube/.test(r.url())) failed.push(`failed ${r.url()}`); });
  return { errors, failed };
}

for (const path of PAGES) {
  test(`page ${path}: loads, notice, noindex, no console errors, no missing assets`, async ({ page }) => {
    const w = watch(page);
    const res = await page.goto(path, { waitUntil: 'networkidle' });
    expect(res?.status()).toBe(200);
    await expect(page.locator('[data-demo-notice]')).toHaveText(NOTICE);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, nofollow');
    await expect(page.locator('footer a[href="https://mansourtechnologies.com/"]')).toContainText('Concept digital proposé par Mansour Technologies.');
    await expect(page.locator('h1:visible')).toHaveCount(1);
    expect(await page.locator('a[href="#"]').count()).toBe(0);
    expect(w.errors, w.errors.join('\n')).toEqual([]);
    expect(w.failed, w.failed.join('\n')).toEqual([]);
  });
}

test('no horizontal overflow at target widths', async ({ page }) => {
  test.setTimeout(180_000);
  const offenders: string[] = [];
  for (const width of WIDTHS) {
    await page.setViewportSize({ width, height: 900 });
    for (const path of PAGES) {
      await page.goto(path, { waitUntil: 'load' });
      // body uses overflow-x: clip, so also look for elements that poke past the viewport
      const res = await page.evaluate(() => {
        const vw = document.documentElement.clientWidth;
        const scroll = document.documentElement.scrollWidth - vw;
        const clipped = (el: Element) => {
          for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
            const o = getComputedStyle(p).overflowX;
            if (o !== 'visible') return true;
          }
          return false;
        };
        const bad: string[] = [];
        document.querySelectorAll('body *').forEach((el) => {
          const r = el.getBoundingClientRect();
          if (!r.width || getComputedStyle(el).visibility === 'hidden') return;
          if ((r.right > vw + 1 || r.left < -1) && !clipped(el) && !el.closest('dialog:not([open]), [hidden], .sr-only, .skip')) bad.push(`${el.tagName.toLowerCase()}.${(el as HTMLElement).className || ''} right=${Math.round(r.right)}`);
        });
        return { scroll, bad: bad.slice(0, 3) };
      });
      if (res.scroll > 0 || res.bad.length) offenders.push(`${path} @${width}px: scroll+${res.scroll} ${res.bad.join(' | ')}`);
    }
  }
  expect(offenders, offenders.join('\n')).toEqual([]);
});

test('internal links are not broken', async ({ page, request, baseURL }) => {
  test.setTimeout(120_000);
  const seen = new Set<string>();
  for (const path of PAGES) {
    await page.goto(path);
    const hrefs = await page.$$eval('a[href]', (as) => as.map((a) => (a as HTMLAnchorElement).href));
    hrefs.filter((h) => h.startsWith(new URL(baseURL!).origin)).forEach((h) => seen.add(h.split('#')[0]));
  }
  const bad: string[] = [];
  for (const u of seen) {
    const r = await request.get(u);
    if (r.status() !== 200) bad.push(`${r.status()} ${u}`);
  }
  expect(seen.size).toBeGreaterThan(30);
  expect(bad, bad.join('\n')).toEqual([]);
});

test('og image, favicon and robots.txt exist', async ({ request }) => {
  for (const p of ['og.png', 'favicon.svg', 'robots.txt']) {
    const r = await request.get(p);
    expect(r.status(), p).toBe(200);
  }
  expect(await (await request.get('robots.txt')).text()).toContain('Disallow: /');
});

test('keyboard: skip link and main navigation are reachable', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./');
  await page.keyboard.press('Tab');
  await expect(page.locator('.skip')).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.locator('.brand')).toBeFocused();
  for (const label of ['Accueil', 'À propos', 'Cours']) {
    await page.keyboard.press('Tab');
    await expect(page.locator('.nav a', { hasText: label })).toBeFocused();
  }
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/cours\/$/);
});

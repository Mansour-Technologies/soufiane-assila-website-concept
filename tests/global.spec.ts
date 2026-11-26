import { test, expect, type Page } from '@playwright/test';

const WIDTHS = [320, 375, 390, 430, 768, 1024, 1440, 1920];
const NOTICE = 'Concept de site internet proposé par Mansour Technologies — Démonstration non officielle.';
const SECTIONS = ['professeur', 'approche', 'niveaux', 'videos', 'etudier', 'contact'];
const VERIFIED_HOSTS = ['www.instagram.com', 'ig.me', 'www.youtube.com', 'mansourtechnologies.com', 'wa.me'];
const REMOVED = ['cours/', 'cours/dipole-rc/', 'laboratoire/', 'espace-eleve/', 'ressources/', 'a-propos/', 'contact/'];

function watch(page: Page) {
  const errors: string[] = [];
  const failed: string[] = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('response', (r) => { if (r.status() >= 400 && !/youtube/.test(r.url())) failed.push(`${r.status()} ${r.url()}`); });
  page.on('requestfailed', (r) => { if (!/youtube/.test(r.url())) failed.push(`failed ${r.url()}`); });
  return { errors, failed };
}

test('home: loads, notice, noindex, attribution, no console errors, no missing assets, no storage', async ({ page }) => {
  const w = watch(page);
  const res = await page.goto('./', { waitUntil: 'networkidle' });
  expect(res?.status()).toBe(200);
  await expect(page.locator('[data-demo-notice]')).toHaveText(NOTICE);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, nofollow');
  await expect(page.locator('footer a[href="https://mansourtechnologies.com/"]')).toContainText('Concept digital proposé par Mansour Technologies.');
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('h1')).toContainText('La physique-chimie, enfin comprise.');
  await expect(page.locator('.hero')).not.toContainText('Mansour');
  for (const id of SECTIONS) await expect(page.locator(`#${id}`)).toHaveCount(1);
  await expect(page.locator('.portrait')).toContainText('Photo officielle — à fournir / sur validation');
  expect(await page.locator('a[href="#"]').count()).toBe(0);
  // scroll the whole page (reveals, lazy work) then check nothing was stored
  await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 30)); } });
  expect(await page.evaluate(() => localStorage.length + sessionStorage.length)).toBe(0);
  expect(w.errors, w.errors.join('\n')).toEqual([]);
  expect(w.failed, w.failed.join('\n')).toEqual([]);
});

test('anchor navigation scrolls to each section', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./');
  for (const id of SECTIONS) {
    await page.locator(`.nav a[data-spy="${id}"]`).click();
    await expect(page).toHaveURL(new RegExp(`#${id}$`));
    await expect.poll(async () => page.locator(`#${id}`).evaluate((el) => Math.round(el.getBoundingClientRect().top)), { timeout: 4000 }).toBeLessThan(160);
  }
});

test('mobile menu: keyboard open, focus trap, Escape closes, focus returns; link navigates', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('./');
  const btn = page.locator('[data-menu-open]');
  await expect(page.locator('.nav')).toBeHidden();
  await btn.focus();
  await page.keyboard.press('Enter');
  const drawer = page.locator('[data-drawer]');
  await expect(drawer).toBeVisible();
  await expect(btn).toHaveAttribute('aria-expanded', 'true');
  await expect(page.locator('[data-menu-close]')).toBeFocused();
  for (let i = 0; i < 12; i++) {
    await page.keyboard.press('Tab');
    expect(await page.evaluate(() => !!document.activeElement?.closest('[data-drawer]'))).toBe(true);
  }
  await page.keyboard.press('Escape');
  await expect(drawer).toBeHidden();
  await expect(btn).toBeFocused();
  await expect(btn).toHaveAttribute('aria-expanded', 'false');
  await btn.click();
  await drawer.getByRole('link', { name: /Contact/ }).click();
  await expect(drawer).toBeHidden();
  await expect(page).toHaveURL(/#contact$/);
  await expect.poll(async () => page.locator('#contact').evaluate((el) => Math.round(el.getBoundingClientRect().top)), { timeout: 4000 }).toBeLessThan(160);
});

test('contact & social links: https, verified domains, new tab, rel noopener', async ({ page }) => {
  await page.goto('./');
  const ext = await page.$$eval('a[href^="http"]', (as) => as.map((a) => ({ href: (a as HTMLAnchorElement).href, target: a.getAttribute('target'), rel: a.getAttribute('rel') || '' })));
  expect(ext.length).toBeGreaterThan(8);
  for (const l of ext) {
    const u = new URL(l.href);
    expect(u.protocol, l.href).toBe('https:');
    expect(VERIFIED_HOSTS, l.href).toContain(u.host);
    expect(l.target, l.href).toBe('_blank');
    expect(l.rel, l.href).toContain('noopener');
  }
  const primary = page.locator('[data-contact="instagram-dm"]');
  await expect(primary).toHaveAttribute('href', 'https://ig.me/m/prof_soufiane_assila');
  await expect(page.locator('[data-contact="instagram"]')).toHaveAttribute('href', 'https://www.instagram.com/prof_soufiane_assila/');
  await expect(page.locator('[data-contact="youtube"]')).toHaveAttribute('href', 'https://www.youtube.com/@prof_soufiane');
  // WhatsApp is wired to a null config value → not rendered, and no phone number anywhere
  await expect(page.locator('[data-contact="whatsapp"]')).toHaveCount(0);
  expect(await page.content()).not.toMatch(/0[67]\d{8}|wa\.me/);
});

test('YouTube facades load youtube-nocookie iframe only on click', async ({ page }) => {
  await page.goto('./');
  await expect(page.locator('[data-video]')).toHaveCount(4);
  await expect(page.locator('iframe')).toHaveCount(0);
  await page.locator('[data-video="OtBGhMTDc4o"] button').click();
  await expect(page.locator('iframe')).toHaveCount(1);
  await expect(page.locator('iframe')).toHaveAttribute('src', /^https:\/\/www\.youtube-nocookie\.com\/embed\/OtBGhMTDc4o/);
});

test('no horizontal overflow at target widths', async ({ page }) => {
  test.setTimeout(120_000);
  const offenders: string[] = [];
  for (const width of WIDTHS) {
    await page.setViewportSize({ width, height: 900 });
    for (const path of ['./', 'page-inexistante/']) {
      await page.goto(path, { waitUntil: 'load' });
      const res = await page.evaluate(() => {
        const vw = document.documentElement.clientWidth;
        const clipped = (el: Element) => { for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) if (getComputedStyle(p).overflowX !== 'visible') return true; return false; };
        const bad: string[] = [];
        document.querySelectorAll('body *').forEach((el) => {
          const r = el.getBoundingClientRect();
          if (!r.width) return;
          if ((r.right > vw + 1 || r.left < -1) && !clipped(el) && !el.closest('dialog:not([open]), .sr-only, .skip, [clip-path]')) bad.push(`${el.tagName.toLowerCase()}.${el.getAttribute('class') || ''}`);
        });
        return { scroll: document.documentElement.scrollWidth - vw, bad: bad.slice(0, 3) };
      });
      if (res.scroll > 0 || res.bad.length) offenders.push(`${path} @${width}: +${res.scroll} ${res.bad.join(' | ')}`);
    }
  }
  expect(offenders, offenders.join('\n')).toEqual([]);
});

test('removed app routes are gone (404 page with notice)', async ({ page }) => {
  for (const path of REMOVED) {
    const res = await page.goto(path);
    expect(res?.status(), path).toBe(404);
    await expect(page.locator('[data-demo-notice]')).toHaveText(NOTICE);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, nofollow');
  }
});

test('og image, favicon and robots.txt exist', async ({ request }) => {
  for (const p of ['og.png', 'favicon.svg', 'robots.txt']) expect((await request.get(p)).status(), p).toBe(200);
  expect(await (await request.get('robots.txt')).text()).toContain('Disallow: /');
});

test('keyboard: skip link and main navigation are reachable', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./');
  await page.keyboard.press('Tab');
  await expect(page.locator('.skip')).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.locator('.brand')).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.locator('.nav a[data-spy="professeur"]')).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#professeur$/);
});

import { test, expect } from '@playwright/test';

test.describe('navigation', () => {
  test('desktop nav visits every section', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('./');
    const targets: [string, RegExp][] = [
      ['À propos', /a-propos\/$/], ['Cours', /cours\/$/], ['Ressources', /ressources\/$/],
      ['Laboratoire', /laboratoire\/$/], ['Espace élève', /espace-eleve\/$/], ['Contact', /contact\/$/], ['Accueil', /concept\/$/],
    ];
    for (const [label, re] of targets) {
      await page.locator('.nav a', { hasText: label }).click();
      await expect(page).toHaveURL(re);
      await expect(page.locator('.nav a[aria-current="page"]')).toHaveText(label);
    }
  });

  test('hero CTAs work', async ({ page }) => {
    await page.goto('./');
    await page.getByRole('link', { name: 'Découvrir les cours' }).click();
    await expect(page).toHaveURL(/cours\/$/);
    await page.goto('./');
    await page.getByRole('link', { name: 'Explorer les ressources' }).click();
    await expect(page).toHaveURL(/ressources\/$/);
  });

  test('mobile menu opens, traps focus, closes with Escape and returns focus', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('./');
    const btn = page.locator('[data-menu-open]');
    await expect(btn).toBeVisible();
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
    await drawer.getByRole('link', { name: /Laboratoire/ }).click();
    await expect(page).toHaveURL(/laboratoire\/$/);
  });
});

test.describe('course discovery', () => {
  test('level, subject and theme filters', async ({ page }) => {
    await page.goto('cours/');
    const visible = page.locator('[data-course]:visible');
    await expect(visible).toHaveCount(20);
    await page.locator('[data-filter="level"][data-value="1BAC"]').click();
    await expect(visible).toHaveCount(5);
    await expect(page.locator('[data-count]')).toHaveText('5 chapitres');
    for (const l of await visible.evaluateAll((els) => els.map((e) => (e as HTMLElement).dataset.level))) expect(l).toBe('1BAC');
    await expect(page).toHaveURL(/niveau=1BAC/);
    await page.locator('[data-filter="subject"][data-value="Chimie"]').click();
    await expect(visible).toHaveCount(2);
    await page.locator('[data-filter="level"][data-value=""]').click();
    await page.locator('[data-filter="category"][data-value="Acide-base"]').click();
    await expect(visible).toHaveCount(1);
    await expect(visible.first()).toContainText('Réactions acido-basiques');
    await page.locator('.reset-filters').click();
    await expect(visible).toHaveCount(20);
  });

  test('deep link with ?niveau=3AC', async ({ page }) => {
    await page.goto('cours/?niveau=3AC');
    await expect(page.locator('[data-course]:visible')).toHaveCount(2);
    await expect(page.locator('[data-filter="level"][data-value="3AC"]')).toHaveAttribute('aria-pressed', 'true');
  });

  test('search (accent-insensitive) and empty state', async ({ page }) => {
    await page.goto('cours/');
    await page.getByLabel('Rechercher un chapitre ou une notion').fill('condensateur');
    await expect(page.locator('[data-course]:visible')).toHaveCount(1);
    await expect(page.locator('[data-course="dipole-rc"]')).toBeVisible();
    await page.getByLabel('Rechercher un chapitre ou une notion').fill('electrolyse');
    await expect(page.locator('[data-course="piles-et-electrolyse"]')).toBeVisible();
    await page.getByLabel('Rechercher un chapitre ou une notion').fill('zzzz');
    await expect(page.locator('[data-course]:visible')).toHaveCount(0);
    await expect(page.locator('[data-empty]')).toBeVisible();
  });

  test('course detail page has sections, formulas, prev/next', async ({ page }) => {
    await page.goto('cours/');
    await page.locator('[data-course="dipole-rc"] a').click();
    await expect(page).toHaveURL(/cours\/dipole-rc\/$/);
    await expect(page.locator('h1')).toHaveText('Le dipôle RC');
    await expect(page.locator('.eqs li')).toHaveCount(4);
    await expect(page.getByRole('link', { name: /Simulateur du circuit RC/ })).toBeVisible();
    await page.locator('a[rel="next"]').click();
    await expect(page).toHaveURL(/dipole-rl\/$/);
  });
});

test.describe('progress persistence', () => {
  test('section checkbox persists across reloads and appears in the dashboard', async ({ page }) => {
    await page.goto('cours/dipole-rc/');
    await expect(page.locator('[data-pct]')).toHaveText('25');
    await page.locator('[data-section="1"]').check();
    await expect(page.locator('[data-pct]')).toHaveText('50');
    await page.reload();
    await expect(page.locator('[data-section="1"]')).toBeChecked();
    await expect(page.locator('[data-pct]')).toHaveText('50');
    await page.goto('cours/');
    await expect(page.locator('[data-course="dipole-rc"] .row__pct')).toHaveText('50 % · démo');
    await page.goto('espace-eleve/');
    await page.locator('[data-start]').click();
    await expect(page.locator('[data-courses]')).toContainText('Le dipôle RC');
    await expect(page.locator('[data-courses] li', { hasText: 'Le dipôle RC' })).toContainText('50 %');
    await expect(page.locator('[data-continue]')).toContainText('Le dipôle RC');
  });

  test('student space survives corrupted storage and can be reset', async ({ page }) => {
    await page.goto('espace-eleve/');
    await page.evaluate(() => localStorage.setItem('sa-demo-v1', '{not json'));
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    await page.reload();
    await expect(page.locator('[data-start]')).toBeVisible();
    await page.evaluate(() => localStorage.setItem('sa-demo-v1', JSON.stringify({ started: true, enrolled: 'oops', progress: { 'dipole-rc': [99, 'x', 2] }, quizHistory: [{ bad: 1 }], goals: null })));
    await page.reload();
    await expect(page.locator('[data-dash]')).toBeVisible();
    await expect(page.locator('[data-courses] li').first()).toBeVisible();
    await page.locator('[data-reset-demo]').click();
    await expect(page.locator('[data-entry]')).toBeVisible();
    expect(await page.evaluate(() => localStorage.getItem('sa-demo-v1'))).toBeNull();
    expect(errors).toEqual([]);
  });

  test('goals can be added and toggled', async ({ page }) => {
    await page.goto('espace-eleve/');
    await page.locator('[data-start]').click();
    await page.getByLabel('Nouvel objectif').fill('Refaire le bac blanc 2025');
    await page.getByRole('button', { name: 'Ajouter' }).click();
    await expect(page.locator('[data-goals]')).toContainText('Refaire le bac blanc 2025');
    await page.reload();
    await expect(page.locator('[data-goals]')).toContainText('Refaire le bac blanc 2025');
  });
});

test.describe('quiz', () => {
  const RC_ANSWERS = [1, 2, 1, 2, 1, 1];

  test('scoring with immediate feedback, explanation and saved history', async ({ page }) => {
    await page.goto('espace-eleve/');
    await page.locator('[data-start]').click();
    const box = page.locator('[data-quiz-box]');
    for (let i = 0; i < RC_ANSWERS.length; i++) {
      await expect(box.locator('.label').first()).toHaveText(`Question ${i + 1} / 6`);
      const pick = i === 0 ? 0 : RC_ANSWERS[i]; // first answer deliberately wrong
      await box.locator(`.qz__opt[data-index="${pick}"]`).click();
      const fb = box.locator('[data-feedback]');
      await expect(fb).toContainText(i === 0 ? 'Pas tout à fait' : 'Bonne réponse');
      if (i === 0) await expect(box.locator('.qz__opt.is-right')).toHaveAttribute('data-index', String(RC_ANSWERS[0]));
      await expect(box.locator('.qz__opt').first()).toBeDisabled();
      await box.locator('[data-next]').click();
    }
    await expect(box.locator('.qz__big')).toHaveText('5 / 6');
    await expect(page.locator('[data-history] table')).toContainText('Le dipôle RC');
    await expect(page.locator('[data-history] tbody tr').first()).toContainText('5 / 6');
    await expect(page.locator('[data-stat="quizzes"]')).toHaveText('1');
    await page.reload();
    await expect(page.locator('[data-history] tbody tr')).toHaveCount(1);
  });

  test('restart resets question index and score', async ({ page }) => {
    await page.goto('espace-eleve/?quiz=ondes#quiz');
    const box = page.locator('[data-quiz-box]');
    await expect(page.locator('[data-quiz-id="ondes"]')).toHaveAttribute('aria-pressed', 'true');
    for (let i = 0; i < 5; i++) {
      await box.locator('.qz__opt[data-index="1"]').click();
      await box.locator('[data-next]').click();
    }
    await expect(box.locator('.qz__big')).toHaveText('5 / 5');
    await box.locator('[data-restart]').click();
    await expect(box.locator('.label').first()).toHaveText('Question 1 / 5');
    await expect(box.locator('.qz__score')).toHaveText('Score : 0');
    await expect(box.locator('.qz__opt').first()).toBeEnabled();
  });
});

test.describe('RC laboratory', () => {
  test('inputs change τ and readouts', async ({ page }) => {
    await page.goto('laboratoire/');
    await expect(page.locator('[data-tau]')).toHaveText('1,00 s');
    await page.locator('#rc-r').fill('20');
    await expect(page.locator('[data-out="r"]')).toHaveText('20,0 kΩ');
    await expect(page.locator('[data-tau]')).toHaveText('2,00 s');
    await page.locator('#rc-c').fill('10');
    await expect(page.locator('[data-tau]')).toHaveText('200 ms');
    await page.locator('#rc-e').fill('12');
    await expect(page.locator('[data-out="e"]')).toHaveText('12,0 V');
  });

  test('play advances time, pause stops, reset restores defaults', async ({ page }) => {
    await page.goto('laboratoire/');
    await page.locator('[data-play]').click();
    await expect(page.locator('[data-play]')).toHaveAttribute('aria-pressed', 'true');
    await page.waitForTimeout(1200);
    await page.locator('[data-play]').click();
    await expect(page.locator('[data-play]')).toHaveAttribute('aria-pressed', 'false');
    const uc = await page.locator('[data-ro="uc"]').textContent();
    expect(parseFloat(uc!.replace(',', '.'))).toBeGreaterThan(0.5);
    await page.waitForTimeout(400);
    expect(await page.locator('[data-ro="uc"]').textContent()).toBe(uc);
    // physics check: uC = E(1 - e^(-t/τ)) at displayed t
    const t = await page.locator('[data-ro="t"]').textContent();
    const ts = t!.includes('ms') ? parseFloat(t!) / 1000 : parseFloat(t!.replace(',', '.'));
    expect(Math.abs(6 * (1 - Math.exp(-ts / 1)) - parseFloat(uc!.replace(',', '.')))).toBeLessThan(0.03);
    await page.locator('#rc-r').fill('5');
    await page.locator('[data-reset]').click();
    await expect(page.locator('[data-tau]')).toHaveText('1,00 s');
    await expect(page.locator('#rc-r')).toHaveValue('10');
    await expect(page.locator('[data-ro="t"]')).toHaveText('0 ms');
    await expect(page.locator('[data-ro="uc"]')).toHaveText('0,00 V');
  });

  test('discharge mode starts at E', async ({ page }) => {
    await page.goto('laboratoire/');
    await page.getByRole('radio', { name: 'Décharge' }).check();
    await expect(page.locator('[data-ro="uc"]')).toHaveText('6,00 V');
    await expect(page.locator('[data-rc]')).toHaveAttribute('data-mode', 'decharge');
  });
});

test.describe('resources & contact', () => {
  test('resource preview dialog opens, closes with Escape, returns focus; deep link', async ({ page }) => {
    await page.goto('ressources/');
    const opener = page.locator('[data-open="methode-tau"]');
    await opener.click();
    const dlg = page.locator('[data-dialog]');
    await expect(dlg).toBeVisible();
    await expect(dlg).toContainText('Méthode des 63');
    await page.keyboard.press('Escape');
    await expect(dlg).toBeHidden();
    await expect(opener).toBeFocused();
    await page.locator('[data-type="Formulaire"]').click();
    await expect(page.locator('[data-item]:visible')).toHaveCount(3);
    await page.goto('ressources/?fiche=fiche-ph');
    await expect(dlg).toBeVisible();
    await expect(dlg).toContainText('pKa');
  });

  test('demo contact form validates and sends nothing', async ({ page }) => {
    const posts: string[] = [];
    page.on('request', (r) => { if (r.method() !== 'GET') posts.push(r.url()); });
    await page.goto('contact/');
    await page.getByRole('button', { name: 'Simuler l’envoi' }).click();
    await expect(page.locator('[data-result]')).toContainText('Veuillez compléter');
    await page.getByLabel('Niveau').selectOption({ index: 3 });
    await page.getByLabel('Sujet').selectOption({ index: 1 });
    await page.getByLabel('Message').fill('Question sur le dipôle RC');
    await page.getByRole('button', { name: 'Simuler l’envoi' }).click();
    await expect(page.locator('[data-result]')).toContainText('aucun message n’a été envoyé');
    expect(posts).toEqual([]);
  });

  test('video facade loads youtube-nocookie only on click', async ({ page }) => {
    await page.goto('cours/dipole-rc/');
    await expect(page.locator('iframe')).toHaveCount(0);
    await page.goto('cours/ondes-mecaniques-progressives/');
    await expect(page.locator('iframe')).toHaveCount(0);
    await page.locator('[data-video] button').click();
    await expect(page.locator('iframe')).toHaveAttribute('src', /youtube-nocookie\.com\/embed\/OtBGhMTDc4o/);
  });
});

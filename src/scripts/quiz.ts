import type { Quiz } from '../data/quizzes';
import { update } from '../lib/store';
import { sub } from '../lib/sub';

/** Renders an accessible quiz with immediate feedback, explanations, score, restart, saved history. */
export function mountQuiz(box: HTMLElement, quiz: Quiz, onFinish?: () => void) {
  let idx = 0;
  let score = 0;
  let answered = false;

  const el = (tag: string, cls?: string, text?: string) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  };

  function renderQuestion() {
    answered = false;
    const q = quiz.questions[idx];
    box.replaceChildren();
    const head = el('div', 'qz__head');
    head.append(el('p', 'label', `Question ${idx + 1} / ${quiz.questions.length}`), el('p', 'label qz__score', `Score : ${score}`));
    const bar = el('div', 'meter');
    bar.setAttribute('aria-hidden', 'true');
    bar.style.setProperty('--p', `${(idx / quiz.questions.length) * 100}%`);
    bar.append(el('span'));
    const fs = document.createElement('fieldset');
    fs.className = 'qz__fs';
    const lg = el('legend', 'qz__q');
    lg.innerHTML = sub(q.q);
    fs.append(lg);
    const opts = el('div', 'qz__opts');
    q.options.forEach((o, i) => {
      const b = el('button', 'qz__opt') as HTMLButtonElement;
      b.type = 'button';
      b.dataset.index = String(i);
      const letter = el('span', 'qz__letter', String.fromCharCode(65 + i));
      letter.setAttribute('aria-hidden', 'true');
      const txt = el('span');
      txt.innerHTML = sub(o);
      b.append(letter, txt);
      b.addEventListener('click', () => choose(i));
      opts.append(b);
    });
    fs.append(opts);
    const fb = el('div', 'qz__fb');
    fb.setAttribute('role', 'status');
    fb.setAttribute('aria-live', 'polite');
    fb.dataset.feedback = '';
    const nav = el('div', 'qz__nav');
    const next = el('button', 'btn', idx === quiz.questions.length - 1 ? 'Voir mon score' : 'Question suivante') as HTMLButtonElement;
    next.type = 'button';
    next.dataset.next = '';
    next.hidden = true;
    next.addEventListener('click', () => {
      idx++;
      if (idx < quiz.questions.length) renderQuestion();
      else finish();
    });
    nav.append(next);
    box.append(head, bar, fs, fb, nav);
  }

  function choose(i: number) {
    if (answered) return;
    answered = true;
    const q = quiz.questions[idx];
    const ok = i === q.answer;
    if (ok) score++;
    box.querySelectorAll<HTMLButtonElement>('.qz__opt').forEach((b) => {
      const k = Number(b.dataset.index);
      b.disabled = true;
      if (k === q.answer) b.classList.add('is-right');
      if (k === i && !ok) b.classList.add('is-wrong');
      if (k === i) b.setAttribute('aria-describedby', 'qz-fb');
    });
    const fb = box.querySelector<HTMLElement>('[data-feedback]')!;
    fb.id = 'qz-fb';
    fb.className = `qz__fb ${ok ? 'is-right' : 'is-wrong'}`;
    fb.replaceChildren(el('strong', '', ok ? 'Bonne réponse. ' : `Pas tout à fait — la bonne réponse est ${String.fromCharCode(65 + q.answer)}. `), (() => { const x = el('span'); x.innerHTML = sub(q.explain); return x; })());
    box.querySelector<HTMLElement>('.qz__score')!.textContent = `Score : ${score}`;
    const next = box.querySelector<HTMLButtonElement>('[data-next]')!;
    next.hidden = false;
    next.focus();
  }

  function finish() {
    const total = quiz.questions.length;
    update((s) => {
      s.quizHistory.push({ quiz: quiz.id, title: quiz.title, score, total, date: new Date().toISOString() });
      s.quizHistory = s.quizHistory.slice(-20);
    });
    box.replaceChildren();
    const res = el('div', 'qz__result');
    res.setAttribute('role', 'status');
    res.append(
      el('p', 'label', 'Résultat'),
      el('p', 'qz__big', `${score} / ${total}`),
      el('p', 'qz__msg', score === total ? 'Parfait : la méthode est acquise.' : score >= total / 2 ? 'Bonne base. Relisez les explications des questions manquées.' : 'Reprenez la section « Les lois et relations » du cours, puis recommencez.'),
      el('p', 'qz__saved', 'Score enregistré dans votre historique (sur cet appareil uniquement).'),
    );
    const again = el('button', 'btn', 'Recommencer le quiz') as HTMLButtonElement;
    again.type = 'button';
    again.dataset.restart = '';
    again.addEventListener('click', () => { idx = 0; score = 0; renderQuestion(); box.querySelector<HTMLButtonElement>('.qz__opt')?.focus(); });
    res.append(again);
    box.append(res);
    again.focus();
    onFinish?.();
  }

  renderQuestion();
  return { restart: () => { idx = 0; score = 0; renderQuestion(); } };
}

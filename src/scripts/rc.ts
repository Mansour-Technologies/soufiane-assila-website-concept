/**
 * RC circuit simulator.
 * Charge:    uC(t) = E(1 − e^(−t/τ)),  i(t) = (E/R) e^(−t/τ)
 * Décharge:  uC(t) = E e^(−t/τ),       i(t) = −(E/R) e^(−t/τ)
 * τ = R·C
 */
type Mode = 'charge' | 'decharge';

export const DEFAULTS = { R: 10, C: 100, E: 6 } as const; // kΩ, µF, V
const SCALES = [0.1, 0.2, 0.5, 1, 2, 5, 10, 20];
const PLAY_SECONDS = 6; // real seconds to sweep the full axis

const fmt = (v: number, d = 2) => v.toLocaleString('fr-FR', { minimumFractionDigits: d, maximumFractionDigits: d });
function fmtTime(s: number) {
  return s < 0.9995 ? `${fmt(s * 1000, 0)} ms` : `${fmt(s, 2)} s`;
}
function fmtCurrent(a: number) {
  const abs = Math.abs(a);
  if (abs >= 1e-3) return `${fmt(a * 1e3, 2)} mA`;
  return `${fmt(a * 1e6, 0)} µA`;
}

export function initRC(root: HTMLElement) {
  const $ = <T extends Element>(s: string) => root.querySelector<T>(s)!;
  const inR = $<HTMLInputElement>('#rc-r');
  const inC = $<HTMLInputElement>('#rc-c');
  const inE = $<HTMLInputElement>('#rc-e');
  const outR = $<HTMLOutputElement>('[data-out="r"]');
  const outC = $<HTMLOutputElement>('[data-out="c"]');
  const outE = $<HTMLOutputElement>('[data-out="e"]');
  const tauEl = $<HTMLElement>('[data-tau]');
  const tau5El = $<HTMLElement>('[data-tau5]');
  const play = $<HTMLButtonElement>('[data-play]');
  const resetBtn = $<HTMLButtonElement>('[data-reset]');
  const modeInputs = Array.from(root.querySelectorAll<HTMLInputElement>('input[name="rc-mode"]'));
  const tangent = $<HTMLInputElement>('#rc-tangent');
  const ro = {
    t: $<HTMLElement>('[data-ro="t"]'),
    uc: $<HTMLElement>('[data-ro="uc"]'),
    ur: $<HTMLElement>('[data-ro="ur"]'),
    i: $<HTMLElement>('[data-ro="i"]'),
    q: $<HTMLElement>('[data-ro="q"]'),
    w: $<HTMLElement>('[data-ro="w"]'),
    pct: $<HTMLElement>('[data-ro="pct"]'),
  };
  const live = $<HTMLElement>('[data-live]');
  const speedEl = $<HTMLElement>('[data-speed]');
  const canvas = $<HTMLCanvasElement>('canvas');
  const ctx = canvas.getContext('2d')!;
  const plates = $<SVGGElement>('[data-plates]');
  const dots = Array.from(root.querySelectorAll<SVGCircleElement>('[data-dot]'));
  const loopC = $<SVGPathElement>('[data-loop="charge"]');
  const loopD = $<SVGPathElement>('[data-loop="decharge"]');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  let mode: Mode = 'charge';
  let t = 0;
  let running = false;
  let last = 0;
  let ghost: { tau: number; E: number; mode: Mode } | null = null;
  let dotPhase = 0;

  const params = () => {
    const R = Number(inR.value) * 1e3;
    const C = Number(inC.value) * 1e-6;
    const E = Number(inE.value);
    return { R, C, E, tau: R * C };
  };
  const scaleFor = (tau: number) => SCALES.find((s) => s >= 5 * tau) ?? SCALES[SCALES.length - 1];

  const uc = (time: number, E: number, tau: number, m: Mode) => (m === 'charge' ? E * (1 - Math.exp(-time / tau)) : E * Math.exp(-time / tau));

  // ───── canvas sizing ─────
  let W = 0, H = 0;
  function resize() {
    const r = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = r.width; H = r.height;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw();
  }

  const css = getComputedStyle(document.documentElement);
  const col = {
    ink: css.getPropertyValue('--ink').trim() || '#0c1a36',
    muted: css.getPropertyValue('--muted').trim() || '#5b6579',
    rule: css.getPropertyValue('--rule').trim() || '#d6cfbd',
    grid: 'rgba(12,26,54,0.07)',
    electric: css.getPropertyValue('--electric').trim() || '#2346d8',
    signal: css.getPropertyValue('--signal').trim() || '#a8401f',
    paper: css.getPropertyValue('--paper').trim() || '#fbf9f2',
  };

  function draw() {
    if (!W) return;
    const { E, tau } = params();
    const T = scaleFor(tau);
    const Umax = 12;
    const padL = W < 480 ? 40 : 52, padR = 16, padT = 18, padB = 36;
    const gw = W - padL - padR, gh = H - padT - padB;
    const X = (s: number) => padL + (s / T) * gw;
    const Y = (u: number) => padT + gh - (u / Umax) * gh;
    ctx.clearRect(0, 0, W, H);

    // grid
    ctx.lineWidth = 1;
    ctx.strokeStyle = col.grid;
    ctx.beginPath();
    for (let i = 0; i <= 10; i++) { const x = Math.round(padL + (i / 10) * gw) + 0.5; ctx.moveTo(x, padT); ctx.lineTo(x, padT + gh); }
    for (let v = 0; v <= Umax; v += 2) { const y = Math.round(Y(v)) + 0.5; ctx.moveTo(padL, y); ctx.lineTo(padL + gw, y); }
    ctx.stroke();

    // axes
    ctx.strokeStyle = col.ink;
    ctx.beginPath();
    ctx.moveTo(padL + 0.5, padT); ctx.lineTo(padL + 0.5, padT + gh + 0.5); ctx.lineTo(padL + gw, padT + gh + 0.5);
    ctx.stroke();
    ctx.fillStyle = col.muted;
    ctx.font = '11px "JetBrains Mono Variable", ui-monospace, monospace';
    ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
    for (let v = 0; v <= Umax; v += W < 480 ? 4 : 2) ctx.fillText(`${v}`, padL - 8, Y(v));
    ctx.textAlign = 'center'; ctx.textBaseline = 'top';
    const step = W < 480 ? 2 : 1;
    for (let i = 0; i <= 10; i += step) {
      const s = (i / 10) * T;
      ctx.fillText(s < 1 && T < 1 ? `${Math.round(s * 1000)}` : fmt(s, T < 1 ? 2 : s % 1 ? 1 : 0), X(s), padT + gh + 8);
    }
    ctx.textAlign = 'left'; ctx.textBaseline = 'top';
    ctx.fillText('uC (V)', padL + 6, padT - 2);
    ctx.textAlign = 'right'; ctx.textBaseline = 'bottom';
    ctx.fillText(T < 1 ? 't (ms)' : 't (s)', padL + gw, padT + gh - 4);

    // ghost of previous settings
    if (ghost && (ghost.tau !== tau || ghost.E !== E || ghost.mode !== mode)) {
      ctx.setLineDash([4, 4]); ctx.strokeStyle = col.muted; ctx.lineWidth = 1.2;
      ctx.beginPath();
      for (let i = 0; i <= 200; i++) { const s = (i / 200) * T; const v = uc(s, ghost.E, ghost.tau, ghost.mode); i ? ctx.lineTo(X(s), Y(v)) : ctx.moveTo(X(s), Y(v)); }
      ctx.stroke(); ctx.setLineDash([]);
    }

    // asymptote / initial level E
    ctx.setLineDash([6, 5]); ctx.strokeStyle = col.electric; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(padL, Y(E)); ctx.lineTo(padL + gw, Y(E)); ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = col.electric; ctx.textAlign = 'right'; ctx.textBaseline = 'bottom';
    ctx.fillText(`E = ${fmt(E, 1)} V`, padL + gw, Y(E) - 4);

    // tangent at origin
    if (tangent.checked) {
      ctx.strokeStyle = col.signal; ctx.lineWidth = 1.2;
      ctx.beginPath();
      const te = Math.min(tau * 1.2, T);
      if (mode === 'charge') { ctx.moveTo(X(0), Y(0)); ctx.lineTo(X(te), Y((E * te) / tau)); }
      else { ctx.moveTo(X(0), Y(E)); ctx.lineTo(X(Math.min(tau, T)), Y(Math.max(0, E - (E * Math.min(tau, T)) / tau))); }
      ctx.stroke();
    }

    // theoretical full curve (faint)
    ctx.strokeStyle = col.rule; ctx.lineWidth = 2;
    ctx.beginPath();
    for (let i = 0; i <= 300; i++) { const s = (i / 300) * T; const v = uc(s, E, tau, mode); i ? ctx.lineTo(X(s), Y(v)) : ctx.moveTo(X(s), Y(v)); }
    ctx.stroke();

    // τ markers
    const ut = uc(tau, E, tau, mode);
    if (tau <= T) {
      ctx.setLineDash([2, 4]); ctx.strokeStyle = col.ink; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(X(tau), Y(0)); ctx.lineTo(X(tau), Y(ut)); ctx.lineTo(padL, Y(ut)); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = col.ink; ctx.font = 'italic 17px "Newsreader Variable", Georgia, serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
      ctx.fillText('τ', X(tau) + 9, Y(0) - 4);
      ctx.font = '11px "JetBrains Mono Variable", ui-monospace, monospace';
      ctx.textAlign = 'left'; ctx.textBaseline = 'bottom';
      ctx.fillText(mode === 'charge' ? '63 % de E' : '37 % de E', padL + 6, Y(ut) - 4);
      ctx.beginPath(); ctx.arc(X(tau), Y(ut), 5, 0, Math.PI * 2); ctx.fillStyle = col.paper; ctx.fill(); ctx.strokeStyle = col.ink; ctx.stroke();
    }

    // traced curve up to t
    const tEnd = Math.min(t, T);
    ctx.strokeStyle = col.electric; ctx.lineWidth = 2.6; ctx.lineJoin = 'round';
    ctx.beginPath();
    const n = Math.max(2, Math.round((tEnd / T) * 300));
    for (let i = 0; i <= n; i++) { const s = (i / n) * tEnd; const v = uc(s, E, tau, mode); i ? ctx.lineTo(X(s), Y(v)) : ctx.moveTo(X(s), Y(v)); }
    ctx.stroke();
    // current point
    ctx.fillStyle = col.electric;
    ctx.beginPath(); ctx.arc(X(tEnd), Y(uc(tEnd, E, tau, mode)), 5.5, 0, Math.PI * 2); ctx.fill();
  }

  function readouts() {
    const { R, C, E, tau } = params();
    const T = scaleFor(tau);
    const u = uc(t, E, tau, mode);
    const i = (mode === 'charge' ? 1 : -1) * (E / R) * Math.exp(-t / tau);
    ro.t.textContent = fmtTime(Math.min(t, T));
    ro.uc.textContent = `${fmt(u, 2)} V`;
    ro.ur.textContent = `${fmt(R * i, 2)} V`;
    ro.i.textContent = fmtCurrent(i);
    ro.q.textContent = `${fmt(C * u * 1e3, 3)} mC`;
    ro.w.textContent = `${fmt(0.5 * C * u * u * 1e3, 2)} mJ`;
    ro.pct.textContent = `${fmt((u / E) * 100, 0)} %`;
    // capacitor plates: charge density
    const frac = Math.max(0, Math.min(1, u / Math.max(E, 1e-9)));
    plates.style.setProperty('--q', String(frac));
    plates.querySelectorAll<SVGElement>('[data-sign]').forEach((el, k, all) => {
      el.style.opacity = k < Math.round(frac * (all.length / 2)) * 2 ? '1' : '0.08';
    });
    root.dataset.mode = mode;
    return { i, R, E };
  }

  function updateParams(announce = true) {
    const { tau } = params();
    outR.value = `${fmt(Number(inR.value), 1)} kΩ`;
    outC.value = `${fmt(Number(inC.value), 0)} µF`;
    outE.value = `${fmt(Number(inE.value), 1)} V`;
    tauEl.textContent = fmtTime(tau);
    tau5El.textContent = fmtTime(5 * tau);
    const T = scaleFor(tau);
    const k = T / PLAY_SECONDS;
    speedEl.textContent = k < 1 ? `ralenti ×${fmt(1 / k, k > 0.2 ? 1 : 0)}` : k === 1 ? 'temps réel' : `accéléré ×${fmt(k, 1)}`;
    if (announce) {
      clearTimeout((updateParams as unknown as { h?: number }).h);
      (updateParams as unknown as { h?: number }).h = window.setTimeout(() => { live.textContent = `Constante de temps τ = ${fmtTime(tau)}.`; }, 500);
    }
    readouts(); draw();
  }

  // ───── animation ─────
  function frame(now: number) {
    const dtReal = Math.min(0.05, (now - last) / 1000);
    last = now;
    const { tau } = params();
    const T = scaleFor(tau);
    if (running) {
      t += dtReal * (T / PLAY_SECONDS);
      if (t >= T) { t = T; setRunning(false); live.textContent = 'Simulation terminée : régime permanent atteint.'; }
    }
    const { i, R, E } = readouts();
    draw();
    // current dots
    if (!reduce.matches) {
      const speed = Math.abs(i) / (E / R || 1); // 0..1
      dotPhase = (dotPhase + dtReal * 0.22 * speed * (mode === 'charge' ? 1 : -1) + 1) % 1;
    }
    const loop = mode === 'charge' ? loopC : loopD;
    const L = loop.getTotalLength();
    dots.forEach((d, k) => {
      const p = loop.getPointAtLength((((dotPhase + k / dots.length) % 1) + 1) % 1 * L);
      d.setAttribute('cx', p.x.toFixed(1)); d.setAttribute('cy', p.y.toFixed(1));
      d.style.opacity = Math.abs(i) > (E / R) * 0.01 ? '1' : '0.15';
    });
    if (running || !reduce.matches) requestAnimationFrame(frame);
  }

  function setRunning(v: boolean) {
    running = v;
    play.setAttribute('aria-pressed', String(v));
    play.querySelector('[data-play-label]')!.textContent = v ? 'Pause' : t > 0 ? 'Reprendre' : 'Lancer';
    root.dataset.running = String(v);
    if (v) { last = performance.now(); if (reduce.matches) requestAnimationFrame(frame); }
  }

  play.addEventListener('click', () => {
    const T = scaleFor(params().tau);
    if (!running && t >= T) t = 0;
    setRunning(!running);
  });
  resetBtn.addEventListener('click', () => {
    setRunning(false);
    t = 0; ghost = null;
    inR.value = String(DEFAULTS.R); inC.value = String(DEFAULTS.C); inE.value = String(DEFAULTS.E);
    modeInputs.forEach((m) => (m.checked = m.value === 'charge'));
    mode = 'charge';
    play.querySelector('[data-play-label]')!.textContent = 'Lancer';
    updateParams(false);
    live.textContent = 'Simulation réinitialisée.';
  });
  [inR, inC, inE].forEach((inp) => {
    inp.addEventListener('pointerdown', () => { const { tau, E } = params(); ghost = { tau, E, mode }; });
    inp.addEventListener('keydown', () => { if (!ghost) { const { tau, E } = params(); ghost = { tau, E, mode }; } });
    inp.addEventListener('input', () => updateParams());
  });
  modeInputs.forEach((m) => m.addEventListener('change', () => {
    if (!m.checked) return;
    const { tau, E } = params(); ghost = { tau, E, mode };
    mode = m.value as Mode; t = 0; setRunning(false);
    play.querySelector('[data-play-label]')!.textContent = 'Lancer';
    updateParams(false);
    live.textContent = mode === 'charge' ? 'Mode charge : le condensateur se charge à travers R.' : 'Mode décharge : le condensateur, initialement chargé sous E, se décharge dans R.';
  }));
  tangent.addEventListener('change', draw);

  new ResizeObserver(resize).observe(canvas);
  document.fonts?.ready.then(draw);
  updateParams(false);
  resize();
  last = performance.now();
  requestAnimationFrame(frame);
}

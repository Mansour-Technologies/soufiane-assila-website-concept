/**
 * Demo student state, persisted in localStorage only (never sent anywhere).
 * Robust to missing storage, invalid JSON and malformed shapes.
 */
export const STORE_KEY = 'sa-demo-v1';

export interface QuizRecord {
  quiz: string;
  title: string;
  score: number;
  total: number;
  date: string; // ISO
}
export interface Goal {
  id: string;
  text: string;
  done: boolean;
}
export interface DemoState {
  started: boolean;
  enrolled: string[];
  /** course slug -> indexes of studied sections */
  progress: Record<string, number[]>;
  lastCourse: string | null;
  quizHistory: QuizRecord[];
  goals: Goal[];
}

export const SECTION_COUNT = 4;

export function defaultState(): DemoState {
  return {
    started: false,
    enrolled: ['dipole-rc', 'ondes-mecaniques-progressives', 'acide-base', 'suivi-temporel'],
    progress: { 'dipole-rc': [0], 'ondes-mecaniques-progressives': [0, 1, 2] },
    lastCourse: 'dipole-rc',
    quizHistory: [],
    goals: [
      { id: 'g1', text: 'Maîtriser la lecture de τ sur une courbe de charge', done: false },
      { id: 'g2', text: 'Refaire deux exercices d’ondes en temps limité', done: true },
      { id: 'g3', text: 'Réviser le tableau d’avancement avant le contrôle', done: false },
    ],
  };
}

const isStrArr = (v: unknown): v is string[] => Array.isArray(v) && v.every((x) => typeof x === 'string');

export function sanitize(raw: unknown): DemoState {
  const d = defaultState();
  if (!raw || typeof raw !== 'object') return d;
  const r = raw as Record<string, unknown>;
  const out: DemoState = { ...d };
  if (typeof r.started === 'boolean') out.started = r.started;
  if (isStrArr(r.enrolled)) out.enrolled = r.enrolled.slice(0, 50);
  if (r.progress && typeof r.progress === 'object' && !Array.isArray(r.progress)) {
    const p: Record<string, number[]> = {};
    for (const [k, v] of Object.entries(r.progress as Record<string, unknown>)) {
      if (Array.isArray(v)) {
        const nums = Array.from(new Set(v.filter((n): n is number => Number.isInteger(n) && n >= 0 && n < SECTION_COUNT)));
        p[k] = nums.sort();
      }
    }
    out.progress = p;
  }
  if (typeof r.lastCourse === 'string' || r.lastCourse === null) out.lastCourse = r.lastCourse as string | null;
  if (Array.isArray(r.quizHistory)) {
    out.quizHistory = r.quizHistory
      .filter(
        (q): q is QuizRecord =>
          !!q && typeof q === 'object' &&
          typeof (q as QuizRecord).quiz === 'string' &&
          typeof (q as QuizRecord).title === 'string' &&
          Number.isFinite((q as QuizRecord).score) &&
          Number.isFinite((q as QuizRecord).total) &&
          typeof (q as QuizRecord).date === 'string',
      )
      .slice(-20);
  }
  if (Array.isArray(r.goals)) {
    out.goals = r.goals.filter(
      (g): g is Goal => !!g && typeof g === 'object' && typeof (g as Goal).id === 'string' && typeof (g as Goal).text === 'string' && typeof (g as Goal).done === 'boolean',
    );
  }
  return out;
}

export function load(): DemoState {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return defaultState();
    return sanitize(JSON.parse(raw));
  } catch {
    return defaultState();
  }
}

export function save(s: DemoState): void {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(s));
  } catch {
    /* storage unavailable — demo continues in memory */
  }
}

export function update(fn: (s: DemoState) => void): DemoState {
  const s = load();
  fn(s);
  save(s);
  return s;
}

export function reset(): DemoState {
  try {
    localStorage.removeItem(STORE_KEY);
  } catch {
    /* ignore */
  }
  return defaultState();
}

export function percent(s: DemoState, slug: string): number {
  return Math.round(((s.progress[slug]?.length ?? 0) / SECTION_COUNT) * 100);
}

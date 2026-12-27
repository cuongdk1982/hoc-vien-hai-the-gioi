import { QuizQuestion } from '../../types';

export function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function shuffleOptions(q: QuizQuestion): QuizQuestion {
  const indexed = q.options.map((text, idx) => ({
    text,
    isCorrect: idx === q.correctIndex,
  }));
  const mixed = shuffle(indexed);
  return {
    ...q,
    options: mixed.map((m) => m.text),
    correctIndex: mixed.findIndex((m) => m.isCorrect),
  };
}

export function makeNumericOptions(
  answer: number,
  spread = 6,
  min = 0,
  max = 100000,
  suffix = ''
): { options: string[]; correctIndex: number } {
  const set = new Set<number>([answer]);
  let tries = 0;
  while (set.size < 4 && tries < 60) {
    tries++;
    const delta = randInt(-spread, spread);
    const val = answer + delta;
    if (val >= min && val <= max && val !== answer) {
      set.add(val);
    }
  }
  let bump = 1;
  while (set.size < 4) {
    const c = answer + bump;
    if (!set.has(c)) set.add(c);
    bump++;
  }
  const list = shuffle(Array.from(set)).map((n) => (suffix ? `${n}${suffix}` : String(n)));
  const ansStr = suffix ? `${answer}${suffix}` : String(answer);
  return { options: list, correctIndex: list.indexOf(ansStr) };
}

// Persistent anti-repeat history per bank key so kids always get fresh questions
const SEEN_STORAGE_PREFIX = 'hvhtg_seen_q_v1_';

export function pickFreshQuestions(
  bankKey: string,
  pool: QuizQuestion[],
  count: number
): QuizQuestion[] {
  let seenIds: string[] = [];
  try {
    const raw = localStorage.getItem(SEEN_STORAGE_PREFIX + bankKey);
    if (raw) seenIds = JSON.parse(raw) as string[];
  } catch {
    seenIds = [];
  }

  const seenSet = new Set(seenIds);
  const unseen = pool.filter((q) => !seenSet.has(q.id));
  const picked: QuizQuestion[] = [];

  if (unseen.length >= count) {
    picked.push(...shuffle(unseen).slice(0, count));
  } else {
    picked.push(...shuffle(unseen));
    const remaining = count - picked.length;
    const recycled = shuffle(pool.filter((q) => seenSet.has(q.id))).slice(0, remaining);
    picked.push(...recycled);
    seenIds = [];
  }

  const updatedSeen = [...seenIds, ...picked.map((q) => q.id)].slice(-Math.max(400, pool.length - 20));
  try {
    localStorage.setItem(SEEN_STORAGE_PREFIX + bankKey, JSON.stringify(updatedSeen));
  } catch {
    // ignore quota
  }

  return picked.map(shuffleOptions);
}

export function detectVietnameseTone(syllable: string): string {
  const s = syllable.toLowerCase();
  if (/[áắấéếíóốớúứý]/.test(s)) return 'Dấu sắc';
  if (/[àằầèềìòồờùừỳ]/.test(s)) return 'Dấu huyền';
  if (/[ảẳẩẻểỉỏổởủửỷ]/.test(s)) return 'Dấu hỏi';
  if (/[ãẵẫẽễĩõỗỡũữỹ]/.test(s)) return 'Dấu ngã';
  if (/[ạặậẹệịọộợụựỵ]/.test(s)) return 'Dấu nặng';
  return 'Thanh ngang (không dấu)';
}

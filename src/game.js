// Spellogik för Huarong-pusslet – den kinesiska数字华容道 (nummer-Huarong Dao).
export const LEVELS = [
  { n: 3, name: 'Lätt', sub: '3 × 3 · åk 1–3', shuffle: 30, par: 40 },
  { n: 4, name: 'Mellan', sub: '4 × 4 · åk 3–6', shuffle: 70, par: 130 },
  { n: 5, name: 'Svår', sub: '5 × 5 · utmaning', shuffle: 140, par: 300 },
];

export function solved(n) {
  return Array.from({ length: n * n }, (_, i) => (i + 1) % (n * n)); // 0 = hålet, sist
}

export function isSolved(t) {
  return t.every((v, i) => v === (i + 1) % t.length);
}

function neighbors(idx, n) {
  const r = Math.floor(idx / n), c = idx % n, out = [];
  if (r > 0) out.push(idx - n);
  if (r < n - 1) out.push(idx + n);
  if (c > 0) out.push(idx - 1);
  if (c < n - 1) out.push(idx + 1);
  return out;
}

// Blanda genom slumpade drag från löst läge – alltid lösbart.
export function shuffle(n, steps) {
  const t = solved(n);
  let hole = n * n - 1, prev = -1;
  for (let i = 0; i < steps; i++) {
    const opts = neighbors(hole, n).filter((p) => p !== prev);
    const pick = opts[Math.floor(Math.random() * opts.length)];
    t[hole] = t[pick]; t[pick] = 0;
    prev = hole; hole = pick;
  }
  return isSolved(t) ? shuffle(n, steps) : t;
}

// Tryck på en bricka i hålets rad/kolumn: hela raden glider. Returnerar nya brickor + antal drag.
export function slide(tiles, idx, n) {
  const hole = tiles.indexOf(0);
  if (idx === hole) return null;
  const r1 = Math.floor(idx / n), c1 = idx % n;
  const r2 = Math.floor(hole / n), c2 = hole % n;
  if (r1 !== r2 && c1 !== c2) return null;
  const step = r1 === r2 ? (idx > hole ? 1 : -1) : (idx > hole ? n : -n);
  const t = [...tiles];
  let moved = 0;
  for (let p = hole; p !== idx; p += step) { t[p] = t[p + step]; moved++; }
  t[idx] = 0;
  return { tiles: t, moved };
}

const KEY = 'huarong:v1';
export function loadSave() {
  try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; }
}
export function storeSave(s) {
  try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* privat läge */ }
}

export function fmtTime(ms) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

// Dømming, analyse og kalibrering. Ingen DOM.
import { BAR } from './music.js';

// Tidsvindu i sekunder: e = tidlig, l = sent, p = perfekt, x = poengfaktor.
export const TIMING = {
  easy: { e: 0.4, l: 0.42, p: 0.12, x: 1 },
  normal: { e: 0.25, l: 0.28, p: 0.08, x: 1.15 },
  hard: { e: 0.15, l: 0.17, p: 0.05, x: 1.3 }
};

export const starsFor = acc => (acc >= 95 ? 3 : acc >= 80 ? 2 : acc >= 60 ? 1 : 0);
export const multFor = combo => Math.min(4, 1 + Math.floor(combo / 8));

// Hva gikk galt? notes har st (1 = treff, 2 = bom) og err (sekunder, negativ = tidlig).
export function analyze(notes, { wait = false } = {}) {
  const last = Math.max(...notes.map(n => n.b));
  const bars = Array.from({ length: Math.floor(last / BAR) + 1 }, () => ({ miss: 0, total: 0 }));
  for (const n of notes) {
    const b = bars[Math.floor(n.b / BAR)];
    b.total++;
    if (n.st == 2) b.miss++;
  }
  let worst = null;
  for (let i = 0; i < bars.length; i++) {
    if (!bars[i].miss) continue; // delen starter på en takt med bom
    const miss = bars[i].miss + (bars[i + 1]?.miss || 0);
    if (!worst || miss > worst.miss) worst = { a: i, b: Math.min(i + 1, bars.length - 1), miss };
  }
  const errs = wait ? [] : notes.filter(n => n.st == 1 && typeof n.err == 'number').map(n => n.err);
  const meanErr = errs.length ? errs.reduce((a, b) => a + b, 0) / errs.length : 0;
  return {
    bars, worst, meanErr, hits: errs.length,
    early: errs.filter(e => e < -0.06).length,
    late: errs.filter(e => e > 0.06).length
  };
}

// En kort setning om timingen, i Cuerdas rolige stemme.
export function tendency(a) {
  if (a.hits < 4) return '';
  const ms = Math.round(a.meanErr * 1000);
  if (Math.abs(ms) < 40) return 'Timingen din er jevn.';
  if (ms > 0) return `Du ligger i snitt ${ms} ms etter. Er det jevnt, kan kalibrering hjelpe.`;
  return `Du ligger i snitt ${-ms} ms foran. Prøv å vente litt på streken.`;
}

// Kalibrering: klikk og anslag i millisekunder. Gir forsinkelsen i ms, eller null hvis for få anslag ble hørt.
export function estimateLatency(clicks, onsets, { before = 100, after = 450, need = 5 } = {}) {
  const d = [];
  for (const c of clicks) {
    const o = onsets.find(t => t >= c - before && t <= c + after);
    if (o != null) d.push(o - c);
  }
  if (d.length < need) return null;
  d.sort((a, b) => a - b);
  const med = d.length % 2 ? d[(d.length - 1) / 2] : (d[d.length / 2 - 1] + d[d.length / 2]) / 2;
  return Math.max(0, Math.min(300, Math.round(med / 10) * 10));
}

// Øving på en del: øk tempoet når runden satt.
export function nextTempo(tempo, acc, { need = 90, step = 5, max = 120 } = {}) {
  return acc >= need ? Math.min(max, tempo + step) : tempo;
}

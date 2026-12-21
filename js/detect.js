// Tonegjenkjenning (YIN), akkordgjenkjenning (chroma) og anslag. Ingen DOM.
import { CLIB, norm, pc } from './music.js';

const Y = new Float32Array(1100);

export function rmsOf(b, W = 1024) {
  let s = 0;
  for (let i = 0; i < W; i++) s += b[i] * b[i];
  return Math.sqrt(s / W);
}

// YIN-algoritmen. b må være minst 1024 + sr/70 lang. Gir frekvens (0 = ingen tone) og rms.
export function yin(b, sr, thr = 0.012) {
  const W = 1024, maxT = Math.min(1000, Math.floor(sr / 70)), minT = Math.floor(sr / 1100);
  const rms = rmsOf(b, W);
  if (rms < thr) return { f: 0, rms };
  Y[0] = 1;
  let sum = 0;
  for (let t = 1; t <= maxT; t++) {
    let s = 0;
    for (let i = 0; i < W; i++) { const x = b[i] - b[i + t]; s += x * x; }
    sum += s;
    Y[t] = sum ? (s * t) / sum : 1;
  }
  let tau = -1;
  for (let t = minT; t < maxT; t++) {
    if (Y[t] < 0.15) { while (t + 1 < maxT && Y[t + 1] < Y[t]) t++; tau = t; break; }
  }
  if (tau < 1) return { f: 0, rms };
  const a = Y[tau - 1], c = Y[tau + 1], m = Y[tau], dn = a - 2 * m + c;
  const sh = dn ? (a - c) / (2 * dn) : 0;
  return { f: sr / (tau + sh), rms };
}

export const freqToMidi = f => 69 + 12 * Math.log2(f / 440);

// Treffer tonen? Med oktav = true godtas riktig tone i feil oktav.
export function pitchMatch(pitch, target, oct = true) {
  if (!pitch) return false;
  let d = pitch - target;
  if (oct) d = ((d % 12) + 18) % 12 - 6;
  return Math.abs(d) < 0.6;
}

// Chroma (styrke per tonenavn) fra et dB-spekter (AnalyserNode.getFloatFrequencyData).
export function chromaFromDb(spec, sr, N) {
  const v = new Float32Array(12);
  const k0 = Math.ceil((75 * N) / sr), k1 = Math.min(spec.length - 2, Math.floor((1050 * N) / sr));
  let any = false;
  for (let k = k0; k <= k1; k++) {
    const a = spec[k];
    if (a < spec[k - 1] || a < spec[k + 1] || a < -90) continue;
    v[pc(Math.round(freqToMidi((k * sr) / N)))] += 10 ** (a / 20);
    any = true;
  }
  return any ? norm(v) : null;
}

// Jevner ut chroma over de siste n rammene, så ett støyete bilde ikke avgjør.
export function makeSmoother(n = 3) {
  const hist = [];
  return c => {
    if (!c) { hist.length = 0; return null; }
    hist.push(c);
    if (hist.length > n) hist.shift();
    const v = new Float32Array(12);
    for (const h of hist) for (let i = 0; i < 12; i++) v[i] += h[i];
    return norm(v);
  };
}

export const cos = (a, b) => { let t = 0; for (let i = 0; i < 12; i++) t += a[i] * b[i]; return t; };

// Hvor streng akkordgjenkjenningen er: min = minste likhet, margin = hvor mye bedre en annen akkord må være for å vinne.
export const CHORD_MODES = { strict: { min: 0.8, margin: 0 }, normal: { min: 0.75, margin: 0.03 }, easy: { min: 0.68, margin: 0.06 } };

export function bestChord(chroma, thr = 0.72) {
  if (!chroma) return null;
  let b = null, bs = 0;
  for (const c of CLIB) { const v = cos(chroma, c.tpl); if (v > bs) { bs = v; b = c; } }
  return bs > thr ? b : null;
}

export function chordMatch(chroma, ch, mode = 'normal') {
  if (!chroma) return false;
  const M = CHORD_MODES[mode] || CHORD_MODES.normal;
  const v = cos(chroma, ch.tpl);
  if (v < M.min) return false;
  for (const c of CLIB) if (c.name != ch.name && cos(chroma, c.tpl) > v + M.margin) return false;
  return true;
}

// Anslag: et plutselig hopp i lydstyrke. Maks ett anslag per 120 ms.
export function makeOnset() {
  const rh = [];
  let last = -1e9;
  return (rms, now) => {
    rh.push(rms);
    if (rh.length > 8) rh.shift();
    if (rms > Math.min(...rh) * 1.6 + 0.008 && now - last > 120) { last = now; return true; }
    return false;
  };
}

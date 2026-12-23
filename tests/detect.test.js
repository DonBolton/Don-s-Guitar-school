import { test } from 'node:test';
import assert from 'node:assert/strict';
import { yin, freqToMidi, pitchMatch, bestChord, chordMatch, makeOnset, makeSmoother } from '../js/detect.js';
import { chordOf } from '../js/music.js';

const SR = 48000;
function tone(f, n = 2048) {
  const b = new Float32Array(n);
  for (let i = 0; i < n; i++) for (let h = 1; h <= 4; h++) b[i] += (0.3 / h) * Math.sin((2 * Math.PI * f * h * i) / SR);
  return b;
}

test('YIN finner tonehøyden til en gitartone', () => {
  for (const f of [82.41, 110, 196, 329.63]) {
    const r = yin(tone(f), SR);
    assert.ok(Math.abs(freqToMidi(r.f) - freqToMidi(f)) < 0.2, f + ' → ' + r.f);
  }
});

test('stillhet gir ingen tone', () => {
  assert.equal(yin(new Float32Array(2048), SR).f, 0);
});

test('tone-treff med og uten oktavslingring', () => {
  assert.ok(pitchMatch(60.2, 60, false));
  assert.ok(!pitchMatch(72, 60, false));
  assert.ok(pitchMatch(72, 60, true));
  assert.ok(!pitchMatch(0, 60, true));
});

// Kroma bygget fra akkordens egne toner, med litt overtoner.
function chromaOf(name) {
  const c = new Array(12).fill(0);
  for (const m of chordOf(name).ms) { c[m % 12] += 1; c[(m + 7) % 12] += 0.25; }
  return c;
}

test('akkordgjenkjenning skiller vanlige akkorder', () => {
  for (const n of ['Em', 'G', 'A', 'D', 'C', 'Am']) assert.equal(bestChord(chromaOf(n)).name, n);
  assert.ok(chordMatch(chromaOf('G'), chordOf('G'), 'normal'));
  assert.ok(!chordMatch(chromaOf('D'), chordOf('C'), 'easy'));
  assert.ok(!chordMatch(null, chordOf('C'), 'easy'));
});

test('kraftakkordene skilles fra hverandre', () => {
  for (const n of ['E5', 'F5', 'F#5', 'G5', 'A5', 'B5', 'C5', 'D5']) assert.equal(bestChord(chromaOf(n)).name, n);
});

test('anslag har sperretid', () => {
  const on = makeOnset(120);
  for (let t = 0; t < 100; t += 10) on(0.001, t);
  assert.equal(on(0.2, 100), true);
  on(0.001, 150);
  assert.equal(on(0.3, 180), false, 'innenfor 120 ms');
  for (let t = 190; t < 400; t += 10) on(0.001, t);
  assert.equal(on(0.3, 400), true);
});

test('glatting gir snitt og nullstilles av stillhet', () => {
  const s = makeSmoother(2);
  s([1, 0, ...new Array(10).fill(0)]);
  const v = s([0, 1, ...new Array(10).fill(0)]);
  assert.ok(Math.abs(v[0] - v[1]) < 1e-6 && v[0] > 0, 'begge rammene teller likt');
  assert.equal(s(null), null);
});

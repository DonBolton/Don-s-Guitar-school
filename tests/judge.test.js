import { test } from 'node:test';
import assert from 'node:assert/strict';
import { starsFor, multFor, analyze, tendency, estimateLatency, nextTempo } from '../js/judge.js';

test('stjerner og multiplikator', () => {
  assert.equal(starsFor(100), 3);
  assert.equal(starsFor(85), 2);
  assert.equal(starsFor(60), 1);
  assert.equal(starsFor(59), 0);
  assert.equal(multFor(0), 1);
  assert.equal(multFor(8), 2);
  assert.equal(multFor(100), 4);
});

const N = (b, st, err = 0) => ({ b, st, err });

test('analyse finner verste to takter', () => {
  const notes = [N(0, 1), N(2, 1), N(4, 2), N(6, 1), N(8, 2), N(10, 2), N(12, 1)];
  const a = analyze(notes);
  assert.deepEqual(a.bars.map(b => b.miss), [0, 1, 2, 0]);
  assert.deepEqual(a.worst, { a: 1, b: 2, miss: 3 });
});

test('verste del starter på takten med bom', () => {
  const a = analyze([N(0, 1), N(4, 2), N(5, 2), N(8, 1), N(12, 1)]);
  assert.deepEqual(a.worst, { a: 1, b: 2, miss: 2 });
});

test('ingen bom gir ingen verste del', () => {
  assert.equal(analyze([N(0, 1), N(4, 1)]).worst, null);
});

test('tendens: sen, tidlig, jevn', () => {
  const late = analyze([0, 1, 2, 3, 4].map(b => N(b, 1, 0.12)));
  assert.match(tendency(late), /etter/);
  const early = analyze([0, 1, 2, 3, 4].map(b => N(b, 1, -0.1)));
  assert.match(tendency(early), /foran/);
  assert.match(tendency(analyze([0, 1, 2, 3].map(b => N(b, 1, 0.01)))), /jevn/);
  assert.equal(tendency(analyze([N(0, 1, 0.2)])), '', 'for få treff');
  assert.equal(analyze([0, 1, 2, 3].map(b => N(b, 1, 0.2)), { wait: true }).hits, 0, 'Vent på meg gir ingen timing');
});

test('kalibrering: median, avrundet, og null med for få anslag', () => {
  const clicks = [0, 667, 1333, 2000, 2667, 3333, 4000, 4667];
  const onsets = clicks.map((c, i) => c + 120 + (i % 2 ? 8 : -6));
  assert.equal(estimateLatency(clicks, onsets), 120);
  assert.equal(estimateLatency(clicks, onsets.slice(0, 3)), null);
  assert.equal(estimateLatency(clicks, clicks.map(c => c + 420)), 300, 'tak på 300 ms');
});

test('tempo øker bare når runden satt', () => {
  assert.equal(nextTempo(70, 95), 75);
  assert.equal(nextTempo(70, 80), 70);
  assert.equal(nextTempo(118, 100), 120);
});

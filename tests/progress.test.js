import { test } from 'node:test';
import assert from 'node:assert/strict';
import { rankOf, streak, dateKey, exportBackup, importBackup } from '../js/progress.js';

test('rang følger XP', () => {
  assert.equal(rankOf(0), 0);
  assert.equal(rankOf(399), 0);
  assert.equal(rankOf(400), 1);
  assert.equal(rankOf(1e9), 6);
});

test('dager på rad, også når du ikke har spilt i dag ennå', () => {
  const now = new Date(2026, 11, 21, 12);
  const d = k => dateKey(new Date(2026, 11, 21 - k));
  assert.equal(streak([d(0), d(1), d(2)], now), 3);
  assert.equal(streak([d(1), d(2)], now), 2);
  assert.equal(streak([d(0), d(2)], now), 1);
  assert.equal(streak([], now), 0);
});

test('sikkerhetskopi tur-retur', () => {
  const store = { best: { lisa: { score: 900, stars: 3 } }, tempo: { lisa: 80 }, custom: [{ id: 'c1', title: 'Min', txt: '1:0' }], settings: { wait: true }, xp: 420, days: ['2026-12-20'], badges: { first: '2026-12-20' }, seen: { 0: true } };
  const back = importBackup(exportBackup(store));
  assert.deepEqual(back.best, store.best);
  assert.equal(back.xp, 420);
  assert.equal(back.custom[0].title, 'Min');
  assert.deepEqual(back.seen, { 0: true });
});

test('ugyldig kopi avvises, og rare verdier vaskes bort', () => {
  assert.throws(() => importBackup('ikke json'), /ugyldig/);
  assert.throws(() => importBackup('{"app":"noe annet","data":{}}'));
  const d = importBackup(JSON.stringify({ app: 'riffrush', v: 1, data: { best: { x: { score: 'mye', stars: 9 } }, tempo: { x: 999 }, xp: -5, days: ['i går'] } }));
  assert.deepEqual(d.best, {});
  assert.equal(d.tempo.x, 120);
  assert.equal(d.xp, undefined);
  assert.deepEqual(d.days, []);
});

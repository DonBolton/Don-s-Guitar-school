import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parse, n2m, pos, chordOf, kompAt, barCount, section, parseKomp } from '../js/music.js';
import { BUILTIN, LEVELS } from '../js/songs.js';

test('tonenavn blir MIDI', () => {
  assert.equal(n2m('A4'), 69);
  assert.equal(n2m('E2'), 40);
  assert.equal(n2m('C#4'), 61);
});

test('pos finner en grei streng og et bånd', () => {
  const p = pos(n2m('C4'));
  assert.ok(p.s >= 1 && p.s <= 6 && p.f >= 0);
});

test('parse leser bånd, varighet, pauser og bpm', () => {
  const s = parse('bpm=100\n1:0 1:3*2 - 2:1/2');
  assert.equal(s.bpm, 100);
  assert.equal(s.notes.length, 3);
  assert.deepEqual(s.notes.map(n => n.b), [0, 1, 4]);
  assert.equal(s.notes[1].d, 2);
  assert.equal(s.notes[2].d, 0.5);
});

test('akkorder fra navn og fra grep', () => {
  const s = parse('[Em] [x02210] [G5]');
  assert.equal(s.notes[0].c, 'Em');
  assert.equal(s.notes[1].ch.ms.length, 5);
  assert.ok(chordOf('Am').tpl.length == 12);
});

test('feil i tab gir forståelig feilmelding', () => {
  assert.throws(() => parse('7:3'));
  assert.throws(() => parse('[Xyz]'));
});

test('komp: én akkord per takt, to med skråstrek', () => {
  assert.deepEqual(parseKomp('C G/Am'), ['C', 'C', 'G', 'Am']);
  const s = parse('komp=C G/Am\n1:0*4 1:0*2 1:0*2');
  assert.equal(kompAt(s, 0).name, 'C');
  assert.equal(kompAt(s, 4).name, 'G');
  assert.equal(kompAt(s, 6).name, 'Am');
  assert.equal(kompAt(s, -1), null);
});

test('utsnitt av takter flytter tonene til start og husker hvor de var', () => {
  const s = parse('1:0*4 1:1*4 1:2*4 1:3*4');
  assert.equal(barCount(s), 4);
  const sec = section(s, 1, 2);
  assert.deepEqual(sec.notes.map(n => n.f), [1, 2]);
  assert.deepEqual(sec.notes.map(n => n.b), [0, 4]);
  assert.equal(sec.offset, 4);
  assert.equal(sec.len, 8);
  assert.equal(s.notes[1].b, 4, 'originalen er urørt');
  assert.throws(() => section(parse('1:0 - - - - - - - - 1:0'), 1, 1));
});

test('alle innebygde låter kan leses, og komp passer lengden (én akkord holdes hele låten)', () => {
  for (const song of BUILTIN) {
    const p = parse(song.txt);
    assert.ok(p.notes.length > 0, song.id);
    if (p.komp && p.komp.length > 2) assert.ok(Math.abs(p.komp.length / 2 - barCount(p)) <= 1, song.id + ' komp ' + p.komp.length / 2 + ' takter, låt ' + barCount(p));
  }
});

test('hvert nivå peker på låter som finnes', () => {
  const ids = new Set(BUILTIN.map(s => s.id));
  for (const L of LEVELS) for (const id of L.ids) assert.ok(ids.has(id), id);
});

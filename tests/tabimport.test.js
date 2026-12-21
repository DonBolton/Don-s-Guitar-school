import { test } from 'node:test';
import assert from 'node:assert/strict';
import { tabToSong } from '../js/tabimport.js';
import { parse } from '../js/music.js';

const TAB = `e|----------------|
B|----------------|
G|----------------|
D|-------2--------|
A|---2---2--------|
E|-0-----0---12---|`;

test('tekst-tab blir en spillbar låt', () => {
  const t = tabToSong(TAB, 'space', 90);
  const s = parse(t);
  assert.equal(s.bpm, 90);
  assert.equal(s.notes.length, 4);
  assert.ok(s.notes[2].ch, 'tre toner samtidig blir et grep');
  assert.equal(s.notes[3].f, 12);
});

test('jevn rytme gir like lange toner', () => {
  const s = parse(tabToSong(TAB, 'even', 90));
  assert.ok(s.notes.every(n => n.d == s.notes[0].d));
});

test('vanlig tekst gir feilmelding', () => {
  assert.throws(() => tabToSong('hei på deg', 'space', 90));
});

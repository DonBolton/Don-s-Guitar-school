// Musikkteori og låtformat. Ingen DOM her, så alt kan testes i Node.

export const OPEN = [0, 64, 59, 55, 50, 45, 40]; // MIDI for åpne strenger, indeks 1 = lyse e, 6 = tykke E
export const SNAME = [null, 'e', 'B', 'G', 'D', 'A', 'E'];
export const NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
export const BAR = 4; // slag per takt

export const pc = m => ((m % 12) + 12) % 12;
export const nm = m => NAMES[pc(m)] + (Math.floor(m / 12) - 1);

export function n2m(s) {
  const r = /^([A-Ga-g])(#|b)?(-?\d)$/.exec(s);
  if (!r) return null;
  let i = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }[r[1].toUpperCase()];
  if (r[2] == '#') i++;
  if (r[2] == 'b') i--;
  return i + 12 * (+r[3] + 1);
}

// Velger lavest mulige bånd (første posisjon) for en tone.
export function pos(m) {
  let best = null;
  for (let s = 1; s <= 6; s++) {
    const f = m - OPEN[s];
    if (f >= 0 && f <= 4 && (!best || f < best.f)) best = { s, f };
  }
  if (!best) {
    if (m > OPEN[1]) best = { s: 1, f: m - OPEN[1] };
    else throw new Error(nm(m) + ' er lavere enn gitaren går');
  }
  return best;
}

// Grep fra tykke E til lyse e. x = ikke slå an. Bånd over 9 skrives med bokstav (a = 10).
export const CHORDS = {
  E: '022100', Em: '022000', Em7: '022030', E7: '020100', A: 'x02220', Am: 'x02210', A7: 'x02020', Asus2: 'x02200',
  D: 'xx0232', Dm: 'xx0231', D7: 'xx0212', Dsus2: 'xx0230', G: '320003', G7: '320001', C: 'x32010', C7: 'x32310',
  F: 'xx3211', B7: 'x21202', Bm: 'x24432',
  E5: '022xxx', F5: '133xxx', 'F#5': '244xxx', G5: '355xxx', A5: 'x022xx', B5: 'x244xx', C5: 'x355xx', D5: 'xx023x'
};

export function norm(v) {
  let t = 0;
  for (const x of v) t += x * x;
  t = Math.sqrt(t) || 1;
  return v.map(x => x / t);
}

// Lager et akkordobjekt med grep, toner og en chroma-mal (med overtoner) for gjenkjenning.
export function chordOf(name) {
  const code = CHORDS[name] || (/^[x0-9a-m]{6}$/i.test(name) ? name.toLowerCase() : null);
  if (!code) return null;
  const fr = [...code].map(c => (c == 'x' || c == 'X' ? null : parseInt(c, 36)));
  const ms = [];
  fr.forEach((f, i) => { if (f != null) ms.push(OPEN[6 - i] + f); });
  if (ms.length < 2) return null;
  const tpl = new Float32Array(12);
  for (const m of ms) for (let h = 1; h <= 4; h++) tpl[pc(Math.round(m + 12 * Math.log2(h)))] += 0.6 ** (h - 1);
  return { name: CHORDS[name] ? name : code, fr, ms, tpl: norm(tpl), root: rootOf(name, ms) };
}

function rootOf(name, ms) {
  const r = /^([A-G])(#|b)?/.exec(name);
  if (r) return pc(n2m(r[1] + (r[2] || '') + '4'));
  return pc(Math.min(...ms));
}

export const CLIB = Object.keys(CHORDS).map(chordOf);

// Leser låtformatet. Se README for syntaks.
export function parse(txt) {
  let bpm = 90, komp = null, t = 0;
  const notes = [];
  for (const line of txt.split('\n')) {
    const l = line.trim();
    if (!l || l.startsWith('#')) continue;
    const b = /^bpm\s*=\s*(\d+)/i.exec(l);
    if (b) { bpm = Math.min(240, Math.max(30, +b[1])); continue; }
    const k = /^komp\s*=\s*(.+)$/i.exec(l);
    if (k) { komp = parseKomp(k[1]); continue; }
    for (const tok of l.split(/\s+/)) {
      if (tok == '|') continue;
      const r = /^([^*/]+)(?:([*/])([\d.]+))?$/.exec(tok);
      if (!r) throw new Error('Forstår ikke «' + tok + '»');
      let d = 1;
      if (r[2] == '*') d = +r[3];
      if (r[2] == '/') d = 1 / +r[3];
      if (!(d > 0)) throw new Error('Feil lengde i «' + tok + '»');
      const h = r[1];
      if (h == '-') { t += d; continue; }
      const ck = /^\[(.+)\]$/.exec(h);
      if (ck) {
        const c = chordOf(ck[1]);
        if (!c) throw new Error('Kjenner ikke akkorden «' + ck[1] + '». Skriv f.eks. [Em] eller [x02210]');
        const played = c.fr.map((f, i) => (f == null ? null : 6 - i)).filter(Boolean);
        notes.push({
          b: t, d, c: c.name, ch: c, s: played[Math.floor(played.length / 2)],
          smax: Math.max(...played), smin: Math.min(...played),
          f: Math.max(...c.fr.filter(f => f != null)), m: c.ms[0], key: '[' + c.name
        });
        t += d;
        continue;
      }
      let p;
      const e = /^([1-6]):(\d{1,2})$/.exec(h);
      if (e) {
        p = { s: +e[1], f: +e[2] };
        if (p.f > 22) throw new Error('Bånd over 22 i «' + tok + '»');
      } else {
        const m = n2m(h);
        if (m == null) throw new Error('Ukjent tone «' + h + '»');
        p = pos(m);
      }
      notes.push({ b: t, d, s: p.s, f: p.f, m: OPEN[p.s] + p.f, key: OPEN[p.s] + p.f });
      t += d;
    }
  }
  if (!notes.length) throw new Error('Låten har ingen toner');
  return { bpm, notes, len: t, komp, offset: 0 };
}

// komp=C G/C Am … : én akkord per takt, eller to per takt med skråstrek.
// Lagres som én akkord per halvtakt.
export function parseKomp(s) {
  const out = [];
  for (const tok of s.trim().split(/\s+/)) {
    const parts = tok.split('/');
    if (parts.length > 2) throw new Error('Komp: maks to akkorder per takt i «' + tok + '»');
    for (const p of parts) if (!chordOf(p)) throw new Error('Komp: kjenner ikke akkorden «' + p + '»');
    out.push(parts[0], parts[1] || parts[0]);
  }
  return out.length ? out : null;
}

// Akkorden som komper ved et gitt slag. Bruker komp-linjen, ellers siste akkord i låten.
export function kompAt(song, beat) {
  const b = beat + (song.offset || 0);
  if (b < 0) return null;
  if (song.komp) {
    const i = Math.min(Math.floor(b / (BAR / 2)), song.komp.length - 1);
    return chordOf(song.komp[i]);
  }
  let cur = null;
  for (const n of song.full ? song.full.notes : song.notes) {
    if (n.b > b + 1e-6) break;
    if (n.ch) cur = n.ch;
  }
  return cur;
}

export const barCount = song => Math.max(1, Math.ceil(song.len / BAR - 1e-9));

// Et utsnitt av låten, fra takt a til og med takt b (0-indeksert), flyttet så det starter på slag 0.
export function section(song, a, b) {
  const lo = a * BAR, hi = (b + 1) * BAR;
  const notes = song.notes.filter(n => n.b >= lo - 1e-6 && n.b < hi - 1e-6).map(n => ({ ...n, b: n.b - lo, st: 0, err: 0 }));
  if (!notes.length) throw new Error('Ingen toner i takt ' + (a + 1) + '–' + (b + 1));
  return { bpm: song.bpm, notes, len: Math.min(hi, song.len) - lo, komp: song.komp, offset: lo, full: song };
}

// Gjør vanlige tekst-tabs (e|--0--| osv.) om til låtformatet. Ingen DOM.

const TABLINE = /^\s*([eBGDAEbgda])?\s*[|:]?([-0-9|hpbrxX\/\\~().*<>^v=s ]*[-|][-0-9|hpbrxX\/\\~().*<>^v=s ]*)$/;

export function tabToSong(txt, mode = 'space', bpm = 90) {
  const lines = txt.replace(/\r/g, '').split('\n');
  const blocks = [];
  for (let i = 0; i + 5 < lines.length; i++) {
    const six = lines.slice(i, i + 6);
    if (!six.every(l => l.trim() && TABLINE.test(l) && (l.match(/-/g) || []).length >= 3)) continue;
    blocks.push(six.map(l => TABLINE.exec(l)[2]));
    i += 5;
  }
  if (!blocks.length) throw new Error('Fant ingen tab. Den trenger seks linjer etter hverandre, én per streng, med streker (-).');

  // Finn hver kolonne med tall. Tall på flere strenger i samme kolonne blir en akkord.
  const ev = [];
  let off = 0;
  for (const b of blocks) {
    const w = Math.max(...b.map(l => l.length)), cols = new Map();
    b.forEach((l, row) => {
      const s = row + 1, re = /\d{1,2}/g;
      let m;
      while ((m = re.exec(l))) {
        const f = +m[0];
        if (f > 24) continue;
        let c = m.index;
        for (const k of [c - 1, c + 1]) if (cols.has(k)) { c = k; break; }
        if (!cols.has(c)) cols.set(c, {});
        cols.get(c)[s] = f;
      }
    });
    [...cols.keys()].sort((a, b) => a - b).forEach(c => ev.push({ c: off + c, n: cols.get(c) }));
    off += w + 2;
  }
  if (!ev.length) throw new Error('Tabben har ingen tall (bånd).');

  const per = 4; // tegn per slag når vi følger avstanden
  const out = ev.map((e, i) => {
    let d = mode == 'even' ? 0.5 : i + 1 < ev.length ? (ev[i + 1].c - e.c) / per : 1;
    d = Math.max(0.25, Math.min(4, Math.round(d * 4) / 4));
    const ss = Object.keys(e.n).map(Number);
    const tok = ss.length == 1 ? ss[0] + ':' + e.n[ss[0]] : '[' + [6, 5, 4, 3, 2, 1].map(s => (s in e.n ? e.n[s].toString(36) : 'x')).join('') + ']';
    return tok + (d == 1 ? '' : Number.isInteger(1 / d) ? '/' + 1 / d : '*' + d);
  });
  const rows = [];
  for (let i = 0; i < out.length; i += 8) rows.push(out.slice(i, i + 8).join(' '));
  return 'bpm=' + bpm + '\n# Importert fra tab\n' + rows.join('\n');
}

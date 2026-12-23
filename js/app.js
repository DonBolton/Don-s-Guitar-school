// Gitar demo: grensesnitt, lyd, spillmotor og tegning. Ren logikk ligger i de andre modulene.
import { OPEN, SNAME, NAMES, BAR, nm, pc, CLIB, parse, kompAt, barCount, section } from './music.js';
import { yin, freqToMidi, pitchMatch, chromaFromDb, makeSmoother, cos, bestChord, chordMatch, makeOnset, CHORD_MODES } from './detect.js';
import { TIMING, starsFor, multFor, analyze, tendency, estimateLatency, nextTempo } from './judge.js';
import { tabToSong } from './tabimport.js';
import { RANKS, rankOf, dateKey, streak, BADGES, exportBackup, importBackup } from './progress.js';
import { BUILTIN, LEVELS } from './songs.js';
import { LESSONS, lessonArt } from './lessons.js';

const SCOL = [null, '#e6d6bd', '#c25a6a', '#6f9cc4', '#9aa65c', '#d9a440', '#d0693f'];
const $ = i => document.getElementById(i);
const esc = v => String(v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const today = () => dateKey(new Date());

// ---------- lagring ----------
const KEY = 'riffrush.v1';
let store = { best: {}, tempo: {}, custom: [], settings: {} };
try { const s = JSON.parse(localStorage.getItem(KEY)); if (s) store = Object.assign(store, s); } catch (e) { /* ingen lagring */ }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) { /* ingen lagring */ } };

// ---------- tilstand ----------
// full = hele låten, parsed = det som spilles nå (hele låten eller en del i øvemodus)
const G = {
  song: null, full: null, parsed: null, practice: null, playing: false, demo: false, beat: -4,
  score: 0, combo: 0, maxCombo: 0, hits: 0, perfect: 0, done: false,
  pitch: 0, pitchM: null, stable: 0, lastRaw: null, freq: 0, onsetT: 0, lastHitT: 0, lastHitM: null,
  tapT: 0, holdSince: 0, hintT: -9, fx: [], msgT: 0, lastKomp: null
};
let ac = null, an = null, an2 = null, spec = null, buf = null, master = null, micOn = false, chroma = null;
const smooth = makeSmoother(3), onset = makeOnset(120), calOnset = makeOnset(60);

const set = store.settings;
const ui = {};
for (const k of ['timing', 'tempo', 'wait', 'smart', 'drums', 'komp', 'sens', 'lat', 'oct', 'vol', 'chordmode']) ui[k] = $(k);
const BOOLS = ['wait', 'smart', 'drums', 'oct', 'komp'], NUMS = ['sens', 'lat', 'vol'], STRS = ['timing', 'chordmode'];
for (const k of BOOLS) if (k in set) ui[k].checked = set[k];
for (const k of [...NUMS, ...STRS]) if (k in set) ui[k].value = set[k];
function saveSet() {
  for (const k of BOOLS) set[k] = ui[k].checked;
  for (const k of NUMS) set[k] = +ui[k].value;
  for (const k of STRS) set[k] = ui[k].value;
  save();
  $('latv').textContent = ui.lat.value;
}
for (const k in ui) if (k != 'tempo') ui[k].addEventListener('change', saveSet);
ui.lat.addEventListener('input', () => ($('latv').textContent = ui.lat.value));
$('latv').textContent = ui.lat.value;
ui.tempo.addEventListener('input', () => {
  $('tempov').textContent = ui.tempo.value + '%';
  if (G.song && !G.practice) { store.tempo[G.song.id] = +ui.tempo.value; save(); }
});

// ---------- låtliste og nivåer ----------
const allSongs = () => BUILTIN.concat(store.custom.map(c => ({ ...c, lvl: 'Egen låt', custom: true })));
const lvStars = L => L.ids.reduce((a, id) => a + (store.best[id]?.stars || 0), 0);
const need = L => L.ids.length + 2;
// Utviklermodus: alle låter er åpne. Sett til false når spillet er ferdig, så kommer nivålåsene tilbake.
const DEV_OPEN = true;
function unlocked(i) {
  if (i <= 0 || DEV_OPEN || store.unlockAll) return true;
  return unlocked(i - 1) && lvStars(LEVELS[i - 1]) >= need(LEVELS[i - 1]);
}
const songLevel = id => LEVELS.findIndex(L => L.ids.includes(id));
const canPlay = s => s.custom || unlocked(songLevel(s.id));

function renderSongs() {
  const all = allSongs(), by = id => all.find(x => x.id == id);
  let h = LEVELS.map((L, i) => {
    const u = unlocked(i), st = lvStars(L), nx = i < LEVELS.length - 1;
    const info = !u ? `Låst. Få ${need(LEVELS[i - 1])} stjerner på nivå ${i}.`
      : `${st} av ${L.ids.length * 3} stjerner` + (nx ? (st >= need(L) ? ' · <b>Nivå ' + (i + 2) + ' er låst opp</b>' : ` · ${need(L) - st} til for å låse opp nivå ${i + 2}`) : '');
    return `<p class="lbl" style="margin:var(--space-48) 0 4px">Nivå ${i + 1}</p>
      <div class="lvlhead"><h3 style="margin-top:0">${L.n}</h3><button class="lbtn" data-l="${i}">Leksjon${store.seen?.[i] ? '' : ' · ny'}</button></div>
      <p class="lvlinfo">${info}</p><div class="grid">${L.ids.map(id => songCard(by(id), !u)).join('')}</div>`;
  }).join('');
  const own = all.filter(x => x.custom);
  if (own.length) h += `<p class="lbl" style="margin:var(--space-48) 0 4px">Ditt eget</p><h3 style="margin-top:0">Egne låter</h3><div class="grid">${own.map(x => songCard(x, false)).join('')}</div>`;
  $('songs').innerHTML = h;
  renderProfile();
}
function songCard(s, locked) {
  let info = '';
  try { const p = parse(s.txt); info = p.notes.length + ' toner · ' + p.bpm + ' bpm'; } catch (e) { info = 'Feil i tab'; }
  const b = store.best[s.id];
  const st = b ? '★'.repeat(b.stars) + '☆'.repeat(3 - b.stars) : '☆☆☆';
  return `<button class="song${G.song && G.song.id == s.id ? ' sel' : ''}" data-id="${esc(s.id)}"${locked ? ' disabled' : ''}><small>${esc(s.lvl)}</small><strong>${esc(s.title)}</strong><small>${info}${store.tempo[s.id] ? ' · ' + store.tempo[s.id] + '%' : ''}</small><span class="st">${st}${b ? ' <small>' + b.score + '</small>' : ''}</span></button>`;
}
$('songs').addEventListener('click', e => {
  const l = e.target.closest('.lbtn');
  if (l) return openLesson(+l.dataset.l);
  const b = e.target.closest('.song');
  if (b) pick(b.dataset.id, true);
});

function pick(id, fromClick) {
  const s = allSongs().find(x => x.id == id);
  if (!s || !canPlay(s)) return;
  endPractice(true);
  stop();
  G.song = s;
  try { G.full = G.parsed = parse(s.txt); } catch (e) { G.full = G.parsed = null; msg('Feil i låten', e.message); return; }
  ui.tempo.value = store.tempo[id] || (s.lvl == 'Utfordring' ? 60 : 70);
  $('tempov').textContent = ui.tempo.value + '%';
  if (s.custom) { $('ctitle').value = s.title; $('ctext').value = s.txt; }
  fillBars();
  reset();
  msg(s.title, 'Trykk Start når du er klar');
  renderSongs();
  if (fromClick) {
    $('stage').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
    const lv = songLevel(id);
    if (lv >= 0 && !store.seen?.[lv]) openLesson(lv);
  }
}

// ---------- lyd ----------
function audio() {
  if (!ac) { ac = new (window.AudioContext || window.webkitAudioContext)(); master = ac.createGain(); master.connect(ac.destination); }
  if (ac.state == 'suspended') ac.resume();
  return ac;
}
let noiseBuf = null;
function noise() {
  if (!noiseBuf) {
    noiseBuf = ac.createBuffer(1, ac.sampleRate * 0.5, ac.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  return noiseBuf;
}
function env(node, g, dec) {
  const v = ac.createGain(), t = ac.currentTime;
  v.gain.setValueAtTime(g, t);
  v.gain.exponentialRampToValueAtTime(0.001, t + dec);
  node.connect(v).connect(master);
  return v;
}
function drum(kind, force) {
  if (!ac) return;
  const vol = force ? 0.6 : ui.vol.value / 10;
  if (!vol) return;
  const t = ac.currentTime;
  if (kind == 'kick') {
    const o = ac.createOscillator();
    o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(40, t + 0.12);
    env(o, 0.9 * vol, 0.25); o.start(t); o.stop(t + 0.3);
  } else if (kind == 'click') {
    const o = ac.createOscillator();
    o.type = 'square'; o.frequency.value = 1500;
    env(o, 0.25 * vol, 0.05); o.start(t); o.stop(t + 0.06);
  } else {
    const s = ac.createBufferSource(), f = ac.createBiquadFilter();
    s.buffer = noise(); f.type = 'highpass'; f.frequency.value = kind == 'snare' ? 1200 : 7000;
    s.connect(f); env(f, (kind == 'snare' ? 0.5 : 0.15) * vol, kind == 'snare' ? 0.16 : 0.04);
    s.start(t); s.stop(t + 0.2);
  }
}
const plCache = {};
function pluck(m, vol = 0.45) {
  if (!ac) return;
  if (!plCache[m]) {
    const sr = ac.sampleRate, N = Math.floor(sr * 1.4), f = 440 * 2 ** ((m - 69) / 12), P = Math.max(2, Math.round(sr / f));
    const b = ac.createBuffer(1, N, sr), d = b.getChannelData(0);
    for (let i = 0; i < P; i++) d[i] = Math.random() * 2 - 1;
    for (let i = P; i < N; i++) d[i] = 0.497 * (d[i - P] + d[i - P - 1]);
    plCache[m] = b;
  }
  const s = ac.createBufferSource(), g = ac.createGain();
  s.buffer = plCache[m]; g.gain.value = vol;
  s.connect(g).connect(master); s.start();
}
function play(n) {
  if (!n.ch) return pluck(n.m);
  n.ch.ms.forEach((m, i) => setTimeout(() => pluck(m, 0.22), i * 28));
}
// Komp: bass på hvert slag, myk akkordflate når akkorden skifter.
const mf = m => 440 * 2 ** ((m - 69) / 12);
function tone(freq, type, gain, dur) {
  const t = ac.currentTime, o = ac.createOscillator(), g = ac.createGain();
  o.type = type; o.frequency.value = freq;
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(gain, t + 0.015); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  o.connect(g).connect(master); o.start(t); o.stop(t + dur + 0.05);
}
function komp(beat) {
  const ch = kompAt(G.parsed, beat), v = ui.vol.value / 10;
  if (!ch || !v) return;
  let m = 36 + ch.root;
  if (m > 45) m -= 12;
  tone(mf(m), 'triangle', (beat % BAR == 0 ? 0.55 : 0.4) * v, 0.45);
  if (beat % BAR == 0 || ch.name != G.lastKomp) {
    for (const p of new Set(ch.ms.map(pc))) tone(mf(60 + p), 'sine', 0.045 * v, 1.8);
    G.lastKomp = ch.name;
  }
}

// ---------- mikrofon og gjenkjenning ----------
const MIC_URL = 'https://donbolton.github.io/Don-s-Guitar-school/';
async function startMic() {
  audio();
  try {
    if (!navigator.mediaDevices?.getUserMedia) throw new Error('no');
    const st = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
    const src = ac.createMediaStreamSource(st);
    an = ac.createAnalyser(); an.fftSize = 2048; src.connect(an);
    an2 = ac.createAnalyser(); an2.fftSize = 8192; an2.smoothingTimeConstant = 0.2; src.connect(an2);
    spec = new Float32Array(an2.frequencyBinCount); buf = new Float32Array(an.fftSize);
    micOn = true;
    $('mic').textContent = 'Mikrofon på'; $('mic').classList.add('on');
    $('micnote').textContent = 'Mikrofonen lytter. Spill en tone for å teste.';
    if (!G.playing) msg('Jeg hører deg', 'Spill en streng og se «Jeg hører»');
  } catch (e) {
    micOn = false;
    $('micnote').innerHTML = `Fikk ikke mikrofonen. Inne i Claude er den blokkert, så spill på <a href="${MIC_URL}">donbolton.github.io/Don-s-Guitar-school</a>. Til da: trykk mellomrom i takt.`;
    msg('Ingen mikrofon', 'Bruk mellomrom eller trykk på scenen');
  }
}
$('mic').addEventListener('click', () => { if (!micOn) startMic(); });

function listen(now) {
  if (!micOn) return;
  an.getFloatTimeDomainData(buf);
  const thr = 0.004 * (11 - ui.sens.value), r = yin(buf, ac.sampleRate, thr);
  if (onset(r.rms, now)) G.onsetT = now;
  if (CAL.on) {
    if (calOnset(r.rms, now)) CAL.pend = now;
    if (CAL.pend && r.f > 60 && r.f < 1400) { if (now - CAL.pend < 150) CAL.onsets.push(CAL.pend); CAL.pend = 0; }
  }
  if (r.rms < thr) chroma = smooth(null);
  else { an2.getFloatFrequencyData(spec); chroma = smooth(chromaFromDb(spec, ac.sampleRate, an2.fftSize)); }
  if (now - G.hintT < 700) { chroma = null; G.pitch = 0; G.pitchM = null; return; }
  if (r.f > 60 && r.f < 1400) {
    const m = freqToMidi(r.f), rm = Math.round(m);
    G.stable = rm == G.lastRaw ? G.stable + 1 : 0;
    G.lastRaw = rm;
    if (G.stable >= 1) { G.pitch = m; G.pitchM = rm; }
    G.freq = r.f;
  } else { G.stable = 0; G.lastRaw = null; G.pitch = 0; G.pitchM = null; }
}
const matchN = n => (n.ch ? chordMatch(chroma, n.ch, ui.chordmode.value) : pitchMatch(G.pitchM ? G.pitch : 0, n.m, ui.oct.checked));

// ---------- spillmotor ----------
const spb = () => 60 / (G.parsed.bpm * ui.tempo.value / 100);
function reset() {
  Object.assign(G, { beat: -4, score: 0, combo: 0, maxCombo: 0, hits: 0, perfect: 0, done: false, fx: [], lastHitM: null, lastHitT: 0, tapT: 0, onsetT: 0, lastKomp: null });
  if (G.parsed) G.parsed.notes.forEach(n => { n.st = 0; n.err = 0; });
  $('result').classList.remove('on');
  hud();
}
function start(demo) {
  if (!G.parsed) { pick('open'); if (!G.parsed) return; }
  audio(); reset();
  G.demo = !!demo; G.playing = true; G.holdSince = 0;
  $('play').textContent = 'Pause';
}
function stop() { G.playing = false; G.demo = false; $('play').textContent = 'Start'; }
$('play').addEventListener('click', () => {
  if (G.playing) { G.playing = false; $('play').textContent = 'Fortsett'; msg('Pause', ''); }
  else if (G.parsed && G.beat > -4 && !G.done && $('play').textContent == 'Fortsett') { audio(); G.playing = true; $('play').textContent = 'Pause'; }
  else start(false);
});
$('stop').addEventListener('click', () => {
  if (G.practice) return endPractice();
  stop(); reset();
  msg(G.song ? G.song.title : 'Velg en låt', 'Trykk Start når du er klar');
});
$('demo').addEventListener('click', () => { endPractice(true); start(true); });
$('again').addEventListener('click', () => start(false));
$('close').addEventListener('click', () => { $('result').classList.remove('on'); document.querySelector('main').scrollIntoView(); });
function tap() { if (G.playing && !G.demo) { audio(); G.tapT = performance.now(); } }
$('cv').addEventListener('pointerdown', tap);
addEventListener('keydown', e => {
  const a = document.activeElement;
  if (e.code == 'Space' && G.playing && !G.demo && !/TEXTAREA|SELECT/.test(a.tagName) && a.type != 'text') { e.preventDefault(); tap(); }
});

function ticks(a, b) {
  for (let k = Math.floor(a * 2) + 1; k <= Math.floor(b * 2); k++) {
    const beat = k / 2;
    if (beat < 0) { if (k % 2 == 0) drum('click'); continue; }
    if (k % 2 == 0 && ui.komp.checked) komp(beat);
    if (!ui.drums.checked) continue;
    if (k % 2 == 0) { const i = ((beat % 4) + 4) % 4; drum(i == 0 || i == 2 ? 'kick' : 'snare'); }
    drum('hat');
  }
}
const nextPending = () => G.parsed.notes.find(n => !n.st);
function hit(n, err, now) {
  n.st = 1; n.err = err;
  G.hits++; G.combo++; G.maxCombo = Math.max(G.maxCombo, G.combo);
  const T = TIMING[ui.timing.value] || TIMING.easy, perf = Math.abs(err) < T.p || ui.wait.checked;
  if (perf) G.perfect++;
  G.score += Math.round((perf ? 100 : 60) * multFor(G.combo) * T.x);
  G.lastHitT = now; G.lastHitM = n.key;
  burst(n, perf);
  flash(perf ? 'Perfekt' : err < 0 ? 'Litt tidlig' : 'Litt sent');
}
function miss(n) { n.st = 2; G.combo = 0; flash('Ikke denne gangen'); }
function judge(now) {
  const s = spb(), L = ui.lat.value / 1000, W = ui.wait.checked, T = TIMING[ui.timing.value] || TIMING.easy;
  let first = true;
  for (const n of G.parsed.notes) {
    if (n.st) continue;
    const err = (G.beat - n.b) * s - L;
    if (err < -T.e) break;
    if (G.demo) { if (err >= -L) { play(n); hit(n, 0, now); } continue; }
    if (!W && err > T.l) { miss(n); continue; }
    const fresh = G.lastHitM !== n.key || G.onsetT > G.lastHitT;
    // Med mikrofon kan alle toner i vinduet treffes, så en sen tone ikke blokkerer den neste.
    if (micOn && matchN(n) && fresh) { hit(n, W ? 0 : err, now); break; }
    if (!micOn && first && G.tapT > G.lastHitT && now - G.tapT < 300) { G.tapT = 0; play(n); hit(n, W ? 0 : err, now); break; }
    if (W || !micOn) break;
    first = false;
  }
}
function frame(now) {
  const dt = Math.min(0.05, (now - (frame.last || now)) / 1000);
  frame.last = now;
  listen(now);
  calStep(now);
  if (G.playing && G.parsed) {
    const prev = G.beat;
    let nb = prev + dt / spb();
    if (ui.wait.checked && !G.demo) {
      const n = nextPending();
      if (n && nb >= n.b) {
        nb = Math.max(prev, n.b);
        if (!G.holdSince) G.holdSince = now;
        else if (now - G.holdSince > 3500 && now - G.hintT > 3500) { G.hintT = now; play(n); }
        sub(n.ch ? 'Slå an ' + n.c + '-akkorden. Se grepet under.' : 'Spill ' + nm(n.m) + ': ' + SNAME[n.s] + '-strengen, bånd ' + n.f);
      } else G.holdSince = 0;
    }
    G.beat = nb;
    ticks(prev, nb);
    judge(now);
    if (G.beat < 0) { const c = Math.ceil(-G.beat); msg(c ? String(c) : '', G.demo ? 'Demo: se og lytt' : G.practice ? `Runde ${G.practice.round + 1}` : ''); }
    else if (now - G.msgT > 600) msg('', '');
    if (G.practice) { if (G.beat > G.parsed.len + 0.3) roundEnd(); }
    else if (G.beat > G.parsed.len + 1.5) finish();
  }
  chordTest();
  draw(now); drawNeck(); hud();
  requestAnimationFrame(frame);
}

// ---------- resultat og analyse ----------
function finish() {
  const demo = G.demo;
  stop(); G.demo = demo; G.done = true;
  const notes = G.parsed.notes, tot = notes.length, acc = Math.round((G.hits / tot) * 100), wait = ui.wait.checked;
  let stars = starsFor(acc), tm = '';
  if (!demo && wait && stars > 1) { stars = 1; tm = 'Maks én stjerne med Vent på meg. '; }
  $('rtitle').textContent = demo ? 'Demo ferdig' : acc >= 90 ? 'Godt spilt' : acc >= 60 ? 'Fint' : 'Øv litt til';
  $('rstars').innerHTML = [0, 1, 2].map(i => `<span class="${i < stars ? 'on' : ''}">★</span>`).join('');
  $('rscore').textContent = G.score;
  $('rinfo').textContent = `${G.hits} av ${tot} toner (${acc} %) · ${G.perfect} perfekte · lengste combo ${G.maxCombo}`;
  $('ranal').innerHTML = ''; $('rprac').hidden = true;
  if (!demo) {
    const id = G.song.id, tempo = +ui.tempo.value, b = store.best[id];
    if (!b || G.score > b.score) { store.best[id] = { score: G.score, stars: Math.max(stars, b ? b.stars : 0) }; tm += 'Ny rekord. '; }
    else if (stars > b.stars) b.stars = stars;
    if (ui.smart.checked && acc >= 90 && tempo < 120) setTempo(Math.min(120, tempo + 10), t => (tm += 'Tempo økt til ' + t + ' %'));
    else if (ui.smart.checked && acc < 50 && tempo > 40) setTempo(Math.max(40, tempo - 10), t => (tm += 'Tempo senket til ' + t + ' % så du får det inn'));
    tm = progress({ score: G.score, stars, acc, tempo, wait, combo: G.maxCombo, chord: notes.some(n => n.ch) }) + (tm ? ' · ' + tm : '');
    save(); renderSongs();
    showAnalysis(analyze(notes, { wait }));
  }
  $('rtempo').textContent = tm;
  $('result').classList.add('on');
}
function setTempo(t, cb) {
  ui.tempo.value = t; store.tempo[G.song.id] = t; $('tempov').textContent = t + '%';
  if (cb) cb(t);
}
function showAnalysis(A) {
  let h = '';
  const tend = tendency(A);
  if (tend) h += `<p style="margin:0 0 8px">${tend}</p>`;
  if (A.bars.length > 1 && A.bars.some(b => b.miss)) {
    h += `<div>Bom per takt</div><div class="bars">${A.bars.map((b, i) => `<i class="${b.miss ? 'm' : ''}" style="height:${b.total ? Math.max(6, (b.miss / b.total) * 100) : 0}%" title="Takt ${i + 1}: ${b.miss} av ${b.total} bom"></i>`).join('')}</div>
      <div class="ax"><span>Takt 1</span><span>Takt ${A.bars.length}</span></div>`;
  }
  $('ranal').innerHTML = h;
  if (A.worst) {
    const w = A.worst;
    $('rprac').hidden = false;
    $('rprac').textContent = w.a == w.b ? `Øv på takt ${w.a + 1}` : `Øv på takt ${w.a + 1}–${w.b + 1}`;
    $('rprac').onclick = () => { $('pa').value = w.a; $('pb').value = w.b; $('result').classList.remove('on'); startPractice(w.a, w.b); };
  }
}

// ---------- øv på en del ----------
function fillBars() {
  const n = G.full ? barCount(G.full) : 1, opts = Array.from({ length: n }, (_, i) => `<option value="${i}">${i + 1}</option>`).join('');
  $('pa').innerHTML = opts; $('pb').innerHTML = opts;
  $('pa').value = 0; $('pb').value = Math.min(1, n - 1);
}
$('pa').addEventListener('change', () => { if (+$('pb').value < +$('pa').value) $('pb').value = $('pa').value; });
$('pb').addEventListener('change', () => { if (+$('pb').value < +$('pa').value) $('pa').value = $('pb').value; });
$('pgo').addEventListener('click', () => (G.practice ? endPractice() : startPractice(+$('pa').value, +$('pb').value)));
function startPractice(a, b) {
  if (!G.full) return;
  let sec;
  try { sec = section(G.full, a, b); } catch (e) { $('pinfo').textContent = e.message; return; }
  G.parsed = sec;
  start(false);
  G.practice = { a, b, round: 0, ups: 0 };
  $('pgo').textContent = 'Avslutt øving'; $('pgo').classList.add('on');
  $('pinfo').textContent = `Øver på takt ${a + 1}–${b + 1}. Runden starter på nytt av seg selv.`;
  $('stage').scrollIntoView({ block: 'nearest' });
}
function endPractice(quiet) {
  if (!G.practice) return;
  G.practice = null; G.parsed = G.full;
  $('pgo').textContent = 'Øv på delen'; $('pgo').classList.remove('on');
  if (G.song) { ui.tempo.value = store.tempo[G.song.id] || ui.tempo.value; $('tempov').textContent = ui.tempo.value + '%'; }
  stop(); reset();
  if (!quiet) { msg(G.song ? G.song.title : '', 'Trykk Start når du er klar'); $('pinfo').textContent = 'Delen spilles i loop. Får du 90 % eller mer i en runde, øker tempoet med 5 %.'; }
}
function roundEnd() {
  const P = G.practice, notes = G.parsed.notes, acc = Math.round((notes.filter(n => n.st == 1).length / notes.length) * 100);
  P.round++;
  let t = +ui.tempo.value, up = '';
  if ($('pauto').checked) {
    const nt = nextTempo(t, acc);
    if (nt > t) { ui.tempo.value = nt; $('tempov').textContent = nt + '%'; P.ups++; up = ` Tempo opp til ${nt} %.`; if (P.ups >= 3) award('loop'); }
  }
  $('pinfo').textContent = `Runde ${P.round}: ${acc} % treff.${up || ` Tempo ${ui.tempo.value} %.`}`;
  flash(acc + ' %');
  notes.forEach(n => { n.st = 0; n.err = 0; });
  Object.assign(G, { beat: -2, lastHitM: null, combo: 0, lastKomp: null, holdSince: 0 });
}

// ---------- tekst på scenen ----------
function msg(a, b) { $('msg').textContent = a; $('msg').classList.toggle('num', /^\d+( %)?$/.test(a)); $('sub').textContent = b ?? ''; }
function sub(b) { $('sub').textContent = b; }
function flash(t) { G.msgT = performance.now(); msg(t, ''); }
function hud() {
  $('score').textContent = G.score;
  $('combo').textContent = G.combo + ' · x' + multFor(G.combo);
  const pn = G.parsed && G.playing && nextPending();
  let hd = '–';
  if (micOn) { if (pn && pn.ch) { const c = bestChord(chroma); hd = c ? c.name : '…'; } else hd = G.pitchM ? nm(G.pitchM) : '…'; }
  $('heard').textContent = hd;
  const ns = G.parsed ? G.parsed.notes : [], judged = ns.filter(n => n.st).length;
  $('acc').textContent = judged ? Math.round((ns.filter(n => n.st == 1).length / judged) * 100) + ' %' : '–';
}

// ---------- tegning ----------
const cv = $('cv'), cx = cv.getContext('2d'), nk = $('neck'), nx = nk.getContext('2d');
function fit(c, x) {
  const r = devicePixelRatio || 1, w = c.clientWidth, h = c.clientHeight;
  if (c.width != Math.round(w * r) || c.height != Math.round(h * r)) { c.width = Math.round(w * r); c.height = Math.round(h * r); }
  x.setTransform(r, 0, 0, r, 0, 0);
  return [w, h];
}
let geo = null;
function burst(n, perf) {
  if (!geo) return;
  if (n.ch) { for (let s = n.smin; s <= n.smax; s++) if (n.ch.fr[6 - s] != null) burst({ s }, false); return; }
  const { X, P } = geo, p = P(0), x = X(n.s, p.s);
  for (let i = 0; i < (perf ? 12 : 6); i++) {
    const a = Math.random() * Math.PI * 2, v = 80 + Math.random() * 260;
    G.fx.push({ x, y: p.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 120, l: 1, c: SCOL[n.s] });
  }
}
function rr(x, X, Y, w, h, r) { x.beginPath(); x.roundRect ? x.roundRect(X, Y, w, h, r) : x.rect(X, Y, w, h); }
function draw() {
  const [W, H] = fit(cv, cx), x = cx;
  x.clearRect(0, 0, W, H);
  const small = W < 600, y0 = H * (small ? 0.24 : 0.2), y1 = H * 0.84, look = 2.4, lw = Math.min(W * 0.92, 640) / 6;
  const P = dt => { const s = 1 / (1 + (3 * Math.max(-0.2, dt)) / look); return { s, y: y0 + ((y1 - y0) * (s - 0.25)) / 0.75 }; };
  const X = (s, sc) => W / 2 + (-2.5 + (6 - s)) * lw * sc;
  geo = { X, P };
  const t = P(look), b = P(-0.35);
  x.beginPath();
  x.moveTo(W / 2 - 3 * lw * t.s, t.y); x.lineTo(W / 2 + 3 * lw * t.s, t.y); x.lineTo(W / 2 + 3 * lw * b.s, b.y); x.lineTo(W / 2 - 3 * lw * b.s, b.y);
  x.closePath(); x.fillStyle = '#3a2a21'; x.fill();
  for (let s = 1; s <= 6; s++) { x.strokeStyle = SCOL[s] + '55'; x.lineWidth = 2; x.beginPath(); x.moveTo(X(s, t.s), t.y); x.lineTo(X(s, b.s), b.y); x.stroke(); }
  if (G.parsed) {
    const sp = spb();
    for (let bt = Math.ceil(G.beat - 0.3 / sp); (bt - G.beat) * sp < look; bt++) {
      const p = P((bt - G.beat) * sp), bar = ((bt % 4) + 4) % 4 == 0;
      x.strokeStyle = bar ? '#f7f1e840' : '#f7f1e814'; x.lineWidth = bar ? 3 * p.s : 1.5 * p.s;
      x.beginPath(); x.moveTo(W / 2 - 3 * lw * p.s, p.y); x.lineTo(W / 2 + 3 * lw * p.s, p.y); x.stroke();
    }
  }
  const h = P(0);
  x.strokeStyle = '#f7f1e8'; x.lineWidth = 2; x.beginPath(); x.moveTo(W / 2 - 3 * lw, h.y); x.lineTo(W / 2 + 3 * lw, h.y); x.stroke();
  const nxt = G.parsed && nextPending();
  for (let s = 1; s <= 6; s++) {
    const cxp = X(s, 1), lit = nxt && micOn && (nxt.ch ? nxt.ch.fr[6 - s] != null : nxt.s == s) && matchN(nxt);
    x.beginPath(); x.arc(cxp, h.y, lw * 0.32, 0, 7); x.fillStyle = lit ? SCOL[s] : '#2a1d17'; x.fill();
    x.lineWidth = 2; x.strokeStyle = SCOL[s]; x.stroke();
    x.fillStyle = '#f7f1e8'; x.font = `500 ${Math.max(13, lw * 0.22)}px Jost,sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillText(SNAME[s], cxp, h.y + lw * 0.62);
  }
  if (G.parsed) {
    const sp = spb(), ns = G.parsed.notes;
    for (let i = ns.length - 1; i >= 0; i--) {
      const n = ns[i], dt = (n.b - G.beat) * sp;
      if (dt > look || dt < -0.35) continue;
      if (n.st == 1 && dt < -0.05) continue;
      const p = P(dt);
      if (n.ch) {
        const xl = X(n.smax, p.s) - lw * 0.42 * p.s, xr = X(n.smin, p.s) + lw * 0.42 * p.s, gh = lw * 0.5 * p.s, col = n.st == 2 ? '#6b5448' : '#f7f1e8';
        if (n.d > 1.01) {
          const e = P(Math.min(look, dt + (n.d - 0.3) * sp));
          x.fillStyle = col + '22'; x.beginPath(); x.moveTo(xl, p.y); x.lineTo(X(n.smax, e.s) - lw * 0.42 * e.s, e.y); x.lineTo(X(n.smin, e.s) + lw * 0.42 * e.s, e.y); x.lineTo(xr, p.y); x.fill();
        }
        rr(x, xl, p.y - gh / 2, xr - xl, gh, gh * 0.35); x.fillStyle = col; x.fill();
        for (let s = n.smin; s <= n.smax; s++) {
          if (n.ch.fr[6 - s] == null) continue;
          x.fillStyle = n.st == 2 ? '#8a7366' : SCOL[s];
          x.fillRect(X(s, p.s) - lw * 0.3 * p.s, p.y + gh * 0.28, lw * 0.6 * p.s, Math.max(2, gh * 0.14));
        }
        x.fillStyle = '#2a1d17'; x.font = `700 ${gh * 0.7}px Jost,sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle';
        x.fillText(n.c, (xl + xr) / 2, p.y - gh * 0.06);
        continue;
      }
      const cxp = X(n.s, p.s), gw = lw * 0.78 * p.s, gh = gw * 0.62, col = n.st == 2 ? '#6b5448' : SCOL[n.s];
      if (n.d > 1.01) {
        const e = P(Math.min(look, dt + (n.d - 0.3) * sp));
        x.fillStyle = col + '66'; x.beginPath(); x.moveTo(cxp - gw * 0.14, p.y); x.lineTo(X(n.s, e.s) - (gw * 0.14 * e.s) / p.s, e.y); x.lineTo(X(n.s, e.s) + (gw * 0.14 * e.s) / p.s, e.y); x.lineTo(cxp + gw * 0.14, p.y); x.fill();
      }
      rr(x, cxp - gw / 2, p.y - gh / 2, gw, gh, gh * 0.35); x.fillStyle = col; x.fill();
      x.lineWidth = Math.max(1, 2 * p.s); x.strokeStyle = '#2a1d17'; x.stroke();
      x.fillStyle = n.st == 2 ? '#cbb' : '#2a1d17'; x.font = `700 ${gh * 0.72}px Jost,sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle';
      x.fillText(n.f, cxp, p.y + gh * 0.04);
    }
  }
  const dt = 1 / 60;
  G.fx = G.fx.filter(f => (f.l -= dt * 1.6) > 0);
  for (const f of G.fx) { f.x += f.vx * dt; f.y += f.vy * dt; f.vy += 500 * dt; x.globalAlpha = f.l; x.fillStyle = f.c; x.fillRect(f.x - 2, f.y - 2, 4, 4); }
  x.globalAlpha = 1;
}
function drawNeck() {
  const [W, H] = fit(nk, nx), x = nx;
  x.clearRect(0, 0, W, H);
  const n = G.parsed && nextPending(), maxF = Math.max(5, ...(G.parsed ? G.parsed.notes.map(q => q.f) : [5])), F = Math.min(22, maxF + 1);
  const l = 58, r = W - 12, top = 14, bot = H - 14, fw = (r - l) / F, sh = (bot - top) / 5;
  x.fillStyle = '#4a3326'; x.fillRect(l, top - 6, r - l, bot - top + 12);
  for (let f = 0; f <= F; f++) {
    x.fillStyle = f == 0 ? '#ede2d0' : '#a8957f'; x.fillRect(l + f * fw - (f == 0 ? 3 : 1), top - 6, f == 0 ? 6 : 2, bot - top + 12);
    if ([3, 5, 7, 9, 12, 15, 17].includes(f)) { x.fillStyle = '#ede2d066'; x.beginPath(); x.arc(l + (f - 0.5) * fw, (top + bot) / 2, 4, 0, 7); x.fill(); }
  }
  for (let s = 1; s <= 6; s++) {
    const y = top + (s - 1) * sh;
    x.fillStyle = SCOL[s]; x.fillRect(l, y - 0.5 - s / 4, r - l, 1 + s / 2);
    x.font = '500 13px Jost,sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(SNAME[s], 14, y);
  }
  const show = (q, a) => {
    if (!q) return;
    if (q.ch) {
      if (a < 1) return;
      x.font = '500 13px Jost,sans-serif';
      q.ch.fr.forEach((f, i) => {
        const s = 6 - i, y = top + (s - 1) * sh;
        if (f == null) { x.fillStyle = '#c25a6a'; x.fillText('×', l - 24, y); }
        else if (f == 0) { x.strokeStyle = '#2a1d17'; x.lineWidth = 2; x.beginPath(); x.arc(l - 24, y, 6, 0, 7); x.stroke(); }
        else { const xx = l + (f - 0.5) * fw; x.beginPath(); x.arc(xx, y, 11, 0, 7); x.fillStyle = SCOL[s]; x.fill(); x.strokeStyle = '#2a1d17'; x.lineWidth = 2; x.stroke(); x.fillStyle = '#2a1d17'; x.fillText(f, xx, y + 1); }
      });
      x.font = '500 24px Jost,sans-serif'; x.textAlign = 'right'; x.fillStyle = '#f7f1e8'; x.fillText(q.c, r - 8, (top + bot) / 2); x.textAlign = 'center';
      return;
    }
    const y = top + (q.s - 1) * sh, xx = q.f == 0 ? l - 24 : l + (q.f - 0.5) * fw;
    x.globalAlpha = a; x.beginPath(); x.arc(xx, y, 11, 0, 7); x.fillStyle = SCOL[q.s]; x.fill(); x.strokeStyle = '#2a1d17'; x.lineWidth = 2; x.stroke();
    x.fillStyle = '#2a1d17'; x.font = '500 12px Jost,sans-serif'; x.fillText(q.f, xx, y + 1); x.globalAlpha = 1;
  };
  if (n) { const i = G.parsed.notes.indexOf(n); show(G.parsed.notes[i + 1], 0.35); show(n, 1); }
}

// ---------- stemmeapparat ----------
$('tstrs').innerHTML = [6, 5, 4, 3, 2, 1].map(s => `<span data-s="${s}">${SNAME[s]}</span>`).join('');
let tuning = false;
$('tunebtn').addEventListener('click', async () => { if (!micOn) await startMic(); $('tuner').classList.add('on'); tuning = true; tune(); });
$('tclose').addEventListener('click', () => { $('tuner').classList.remove('on'); tuning = false; });
function tune() {
  if (!tuning) return;
  if (micOn && G.pitchM) {
    const m = G.pitch, rm = Math.round(m), c = Math.round((m - rm) * 100), good = Math.abs(c) < 6;
    $('tnote').textContent = NAMES[pc(rm)];
    $('tfreq').textContent = G.freq.toFixed(1) + ' Hz · ' + nm(rm);
    $('needle').style.left = 50 + c + '%';
    $('needle').style.background = good ? 'var(--olivo)' : 'var(--terracota)';
    $('tcents').textContent = good ? 'Perfekt stemt' : c < 0 ? 'For lav. Stram strengen (' + c + ' cent)' : 'For høy. Slakk strengen (+' + c + ' cent)';
    let bs = 6, bd = 99;
    for (let s = 1; s <= 6; s++) { const d = Math.abs(m - OPEN[s]); if (d < bd) { bd = d; bs = s; } }
    document.querySelectorAll('#tstrs span').forEach(e => e.classList.toggle('on', +e.dataset.s == bs && bd < 1.5));
  } else if (!micOn) $('tfreq').textContent = 'Mikrofonen er ikke på';
  requestAnimationFrame(tune);
}

// ---------- kalibrering ----------
const CAL = { on: false, clicks: [], onsets: [], pend: 0 };
const CAL_N = 8, CAL_COUNT = 4, CAL_IV = 60000 / 90;
function calDots(done, now) { $('cdots').innerHTML = Array.from({ length: CAL_N }, (_, i) => `<i class="${i < done ? 'on' : i == now ? 'now' : ''}"></i>`).join(''); }
$('calbtn').addEventListener('click', () => { stop(); calDots(0, -1); $('cmsg').textContent = 'Bruk gjerne hodetelefoner.'; $('calib').classList.add('on'); });
$('cclose').addEventListener('click', () => { CAL.on = false; $('calib').classList.remove('on'); $('cgo').disabled = false; });
$('cgo').addEventListener('click', async () => {
  if (!micOn) await startMic();
  if (!micOn) { $('cmsg').textContent = 'Mikrofonen er ikke på. Kalibrering trenger mikrofonen.'; return; }
  audio();
  Object.assign(CAL, { on: true, t0: performance.now() + 500, k: 0, clicks: [], onsets: [], pend: 0 });
  $('cgo').disabled = true;
  $('cmsg').textContent = 'Lytt til tellingen.';
  calDots(0, -1);
});
function calStep(now) {
  if (!CAL.on) return;
  while (CAL.k < CAL_COUNT + CAL_N && now >= CAL.t0 + CAL.k * CAL_IV) {
    const i = CAL.k++;
    if (i < CAL_COUNT) { drum('click', true); $('cmsg').textContent = String(CAL_COUNT - i); }
    else { drum('snare', true); CAL.clicks.push(now); calDots(i - CAL_COUNT, i - CAL_COUNT); $('cmsg').textContent = 'Spill på klikket'; }
  }
  if (CAL.k >= CAL_COUNT + CAL_N && now > CAL.t0 + (CAL_COUNT + CAL_N) * CAL_IV + 300) {
    CAL.on = false; $('cgo').disabled = false; $('cgo').textContent = 'Prøv igjen';
    calDots(CAL_N, -1);
    const lat = estimateLatency(CAL.clicks, CAL.onsets);
    if (lat == null) {
      const heard = CAL.clicks.filter(c => CAL.onsets.some(t => t >= c - 100 && t <= c + 450)).length;
      $('cmsg').textContent = `Jeg hørte bare ${heard} av ${CAL_N} anslag. Spill litt kraftigere eller skru opp mikrofonfølsomheten, og prøv igjen.`;
    } else {
      ui.lat.value = lat; saveSet(); award('calib');
      $('cmsg').textContent = `Ferdig. Forsinkelsen er satt til ${lat} ms.`;
    }
  }
}

// ---------- akkordtest i akkordskolen ----------
let testChord = null;
function chordTest() {
  if (!testChord) return;
  const M = CHORD_MODES[ui.chordmode.value] || CHORD_MODES.normal;
  $('ctline').style.left = M.min * 100 + '%';
  if (!micOn) { $('ctstat').textContent = 'Slå på mikrofonen for å teste deg selv.'; $('ctfill').style.width = '0'; return; }
  const sim = chroma ? cos(chroma, testChord.tpl) : 0, ok = chordMatch(chroma, testChord, ui.chordmode.value), best = bestChord(chroma);
  $('ctfill').style.width = Math.round(Math.max(0, sim) * 100) + '%';
  $('ctfill').classList.toggle('ok', ok);
  $('ctstat').textContent = !chroma ? 'Spill grepet.' : ok ? 'Godkjent' : best ? `Jeg hører mest ${best.name}.` : 'Ikke helt ennå.';
}

// ---------- progresjon ----------
const medal = on => `<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M13 2h6l-3 12h-6zM21 2h6l3 12h-6z" fill="${on ? '#a84a28' : '#d9c8ae'}"/><circle cx="20" cy="25" r="12" fill="${on ? '#d9a440' : '#e6d8c2'}"/><path d="M20 17l2.4 5 5.4.6-4 3.7 1.1 5.3-4.9-2.7-4.9 2.7 1.1-5.3-4-3.7 5.4-.6z" fill="${on ? '#2a1d17' : '#d9c8ae'}"/></svg>`;
function renderProfile() {
  store.badges = store.badges || {};
  const xp = store.xp || 0, r = rankOf(xp), lo = RANKS[r][0], hi = RANKS[r + 1]?.[0];
  $('rank').textContent = RANKS[r][1];
  $('xpfill').style.width = (hi ? Math.round(((xp - lo) / (hi - lo)) * 100) : 100) + '%';
  $('xptxt').textContent = hi ? `${xp} / ${hi} XP` : `${xp} XP`;
  $('streak').textContent = streak(store.days);
  const g = store.today && store.today.d == today() ? store.today.n : 0;
  $('goal').textContent = g >= 3 ? 'Nådd' : g + '/3 låter';
  $('badges').innerHTML = BADGES.map(([id, t, d]) => `<div class="badge${store.badges[id] ? ' on' : ''}">${medal(store.badges[id])}<div><b>${t}</b><small>${d}</small></div></div>`).join('');
}
const toastQ = [];
let toastBusy = false;
function toast(t) {
  toastQ.push(t);
  if (toastBusy) return;
  toastBusy = true;
  (function nx() {
    const m = toastQ.shift();
    if (!m) { toastBusy = false; return; }
    $('toast').textContent = m; $('toast').classList.add('on');
    setTimeout(() => { $('toast').classList.remove('on'); setTimeout(nx, 400); }, 2600);
  })();
}
function award(id) {
  store.badges = store.badges || {};
  if (store.badges[id]) return;
  store.badges[id] = today(); save();
  const b = BADGES.find(x => x[0] == id);
  toast('Nytt merke: ' + b[1]);
  renderProfile();
}
function progress(r) {
  const L0 = LEVELS.map((_, i) => unlocked(i)), rk0 = rankOf(store.xp || 0), t = today();
  store.days = store.days || [];
  if (!store.days.includes(t)) store.days.push(t);
  if (store.days.length > 400) store.days.shift();
  if (!store.today || store.today.d != t) store.today = { d: t, n: 0 };
  store.today.n++;
  if (store.today.n == 3) toast('Dagens mål er nådd');
  let xp = Math.round((r.score / 10) * r.tempo / 100) + r.stars * 25;
  if (r.wait) xp = Math.round(xp / 2);
  if (store.today.n <= 3) xp += 50;
  store.xp = (store.xp || 0) + xp;
  store.plays = (store.plays || 0) + 1;
  award('first');
  if (r.stars == 3) award('star3');
  if (r.chord && r.stars) award('chord');
  if (r.combo >= 25) award('combo25');
  if (r.acc == 100 && !r.wait) award('flawless');
  if (r.tempo >= 100 && r.stars) award('tempo100');
  const st = streak(store.days);
  if (st >= 3) award('streak3');
  if (st >= 7) award('streak7');
  if (store.plays >= 25) award('plays25');
  const out = ['+' + xp + ' XP'];
  LEVELS.forEach((L, i) => { if (unlocked(i) && !L0[i]) { out.push('Nivå ' + (i + 1) + ' er låst opp'); toast('Nivå ' + (i + 1) + ': ' + L.n + ' er låst opp'); } });
  if (unlocked(1)) award('lvl2');
  if (unlocked(3)) award('lvl4');
  if (unlocked(LEVELS.length - 1)) award('lvl6');
  const rk = rankOf(store.xp);
  if (rk > rk0) { out.push('Ny rang: ' + RANKS[rk][1]); toast('Ny rang: ' + RANKS[rk][1]); }
  return out.join(' · ');
}
$('all').checked = !!store.unlockAll;
$('all').addEventListener('change', () => { store.unlockAll = $('all').checked; save(); renderSongs(); });

// ---------- leksjoner ----------
function openLesson(i) {
  const L = LESSONS[i];
  if (!L) return;
  $('llbl').textContent = 'Leksjon · nivå ' + (i + 1);
  $('ltitle').textContent = L.title;
  $('lart').innerHTML = lessonArt(L.art); // statisk innhold fra lessons.js
  $('lbody').innerHTML = L.body;
  $('lesson').classList.add('on');
  $('lesson').dataset.i = i;
  $('lesson').scrollTop = 0;
  $('lclose').focus({ preventScroll: true });
}
$('lclose').addEventListener('click', () => {
  const i = $('lesson').dataset.i;
  $('lesson').classList.remove('on');
  store.seen = store.seen || {};
  if (!store.seen[i]) { store.seen[i] = true; save(); renderSongs(); }
});
addEventListener('keydown', e => {
  if (e.key != 'Escape') return;
  for (const id of ['lesson', 'tuner', 'calib']) if ($(id).classList.contains('on')) $(id === 'lesson' ? 'lclose' : id === 'tuner' ? 'tclose' : 'cclose').click();
});

// ---------- import av tekst-tabs ----------
$('ifile').addEventListener('change', async e => {
  const f = e.target.files[0];
  if (!f) return;
  if (f.size > 500000) { $('ierr').textContent = 'Filen er for stor'; return; }
  $('itab').value = await f.text();
  if (!$('ctitle').value) $('ctitle').value = f.name.replace(/\.[^.]+$/, '');
});
$('iconv').addEventListener('click', () => {
  const bpm = Math.min(240, Math.max(30, parseInt($('ibpm').value) || 90));
  try {
    const t = tabToSong($('itab').value, $('irhythm').value, bpm);
    parse(t);
    $('ctext').value = t; $('ierr').textContent = '';
    $('cerr').textContent = 'Tabben er gjort om. Sjekk teksten over, gi låten et navn og trykk Lagre og spill.';
    $('ctext').scrollIntoView({ block: 'center' });
  } catch (err) { $('ierr').textContent = err.message; }
});

// ---------- juksekode ----------
let typed = '';
addEventListener('keydown', e => {
  const a = document.activeElement;
  if (/TEXTAREA|SELECT/.test(a.tagName) || a.type == 'text' || e.key.length != 1) return;
  typed = (typed + e.key.toLowerCase()).slice(-9);
  if (typed.endsWith('rocknroll')) {
    typed = ''; store.unlockAll = !store.unlockAll; $('all').checked = store.unlockAll; save(); renderSongs();
    toast(store.unlockAll ? 'Juksekode godtatt. Alle låter er åpne' : 'Juksekode slått av. Nivåene er låst igjen');
  }
});

// ---------- egne låter ----------
$('csave').addEventListener('click', () => {
  const title = $('ctitle').value.trim() || 'Min låt', txt = $('ctext').value;
  try { parse(txt); } catch (e) { $('cerr').textContent = e.message; return; }
  $('cerr').textContent = '';
  let c = G.song && G.song.custom ? store.custom.find(x => x.id == G.song.id) : null;
  if (c && c.title == title) c.txt = txt;
  else { c = { id: 'c' + Date.now(), title, txt }; store.custom.push(c); }
  award('own'); save(); renderSongs(); pick(c.id, true);
});
$('cdel').addEventListener('click', () => {
  if (!G.song || !G.song.custom) { $('cerr').textContent = 'Velg en av dine egne låter først'; return; }
  store.custom = store.custom.filter(x => x.id != G.song.id);
  delete store.best[G.song.id];
  save(); G.song = G.full = G.parsed = null; stop(); renderSongs(); msg('Låten er slettet', 'Velg en ny låt');
});

// ---------- sikkerhetskopi ----------
$('bdl').addEventListener('click', () => {
  try {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([exportBackup(store)], { type: 'application/json' }));
    a.download = 'gitar-demo-fremgang-' + today() + '.json';
    document.body.append(a); a.click(); a.remove();
    $('bmsg').textContent = 'Lastet ned. Skjedde ingenting, bruk Kopier i stedet.';
  } catch (e) { $('bmsg').textContent = 'Nedlasting virker ikke her. Bruk Kopier i stedet.'; }
});
$('bcopy').addEventListener('click', async () => {
  const t = exportBackup(store);
  try { await navigator.clipboard.writeText(t); $('bmsg').textContent = 'Kopiert. Lim den inn et trygt sted.'; }
  catch (e) { $('btext').value = t; $('btext').select(); $('bmsg').textContent = 'Kopier teksten i feltet over.'; }
});
$('bfile').addEventListener('change', async e => {
  const f = e.target.files[0];
  if (!f) return;
  $('btext').value = await f.text();
  $('brestore').click();
});
let restoreArmed = false;
$('brestore').addEventListener('click', () => {
  let data;
  try { data = importBackup($('btext').value); } catch (e) { $('bmsg').textContent = e.message; restoreArmed = false; return; }
  if (!restoreArmed) {
    restoreArmed = true;
    $('bmsg').textContent = `Kopien har ${Object.keys(data.best).length} låter med resultat og ${data.xp || 0} XP. Den erstatter fremgangen din. Trykk Gjenopprett igjen for å bekrefte.`;
    return;
  }
  store = Object.assign({ best: {}, tempo: {}, custom: [], settings: {} }, data);
  save();
  $('bmsg').textContent = 'Fremgangen er gjenopprettet. Laster siden på nytt.';
  setTimeout(() => location.reload(), 600);
});
$('btext').addEventListener('input', () => (restoreArmed = false));

// ---------- akkordskolen ----------
$('chords').innerHTML = CLIB.map(c => {
  const g = [], X = i => 10 + i * 13, Yf = f => 24 + f * 17;
  for (let i = 0; i < 6; i++) g.push(`<line x1="${X(i)}" y1="24" x2="${X(i)}" y2="109" stroke="#6b5448" stroke-width="${1 + (5 - i) * 0.25}"/>`);
  for (let f = 0; f <= 5; f++) g.push(`<line x1="10" x2="75" y1="${Yf(f)}" y2="${Yf(f)}" stroke="#6b5448" stroke-width="${f ? 1 : 4}"/>`);
  c.fr.forEach((f, i) => {
    if (f == null) g.push(`<text x="${X(i)}" y="16" fill="#7a2631" font-size="13" text-anchor="middle">×</text>`);
    else if (f == 0) g.push(`<circle cx="${X(i)}" cy="12" r="4.5" fill="none" stroke="#2a1d17" stroke-width="1.5"/>`);
    else g.push(`<circle cx="${X(i)}" cy="${Yf(f) - 8.5}" r="6" fill="${SCOL[6 - i]}" stroke="#2a1d17" stroke-width="1"/>`);
  });
  return `<button data-c="${c.name}"><svg viewBox="0 0 85 112" aria-hidden="true">${g.join('')}</svg>${c.name}</button>`;
}).join('');
$('chords').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  audio();
  testChord = CLIB.find(c => c.name == b.dataset.c);
  play({ ch: testChord });
  $('ctname').textContent = testChord.name;
  $('ctest').classList.add('on');
  G.hintT = performance.now(); // ikke døm vår egen avspilling
});

// ---------- oppstart ----------
if (location.search.includes('debug')) Object.assign(window, { __G: G, __CAL: CAL });
renderSongs();
const boot = d => { pick((d && d.song) || 'open', false); if (!G.song) pick('open', false); msg('Velg en låt', micOn ? '' : 'Slå på mikrofonen og trykk Start'); };
window.claude?.hot?.snapshot(() => ({ song: G.song?.id }));
window.claude?.hot?.ready ? window.claude.hot.ready(boot) : boot(window.claude?.hot?.data ?? {});
requestAnimationFrame(frame);

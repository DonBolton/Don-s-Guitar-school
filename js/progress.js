// Rang, dager på rad, merker og sikkerhetskopi. Ingen DOM.

export const RANKS = [[0, 'Nybegynner'], [400, 'Garasjegitarist'], [1200, 'Kjellerrocker'], [3000, 'Klubbspiller'], [6000, 'Turnégitarist'], [11000, 'Rockestjerne'], [20000, 'Legende']];

export function rankOf(xp) {
  let i = 0;
  while (i + 1 < RANKS.length && xp >= RANKS[i + 1][0]) i++;
  return i;
}

// Lokal dato som ÅÅÅÅ-MM-DD (ikke UTC).
export const dateKey = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');

// Antall dager på rad som slutter i dag, eller i går hvis du ikke har spilt i dag ennå.
export function streak(days, now = new Date()) {
  const ds = new Set(days || []);
  const d = new Date(now);
  if (!ds.has(dateKey(d))) d.setDate(d.getDate() - 1);
  let n = 0;
  while (ds.has(dateKey(d))) { n++; d.setDate(d.getDate() - 1); }
  return n;
}

export const BADGES = [
  ['first', 'Første låt', 'Fullfør en låt'], ['star3', 'Tre stjerner', 'Få tre stjerner på en låt'],
  ['chord', 'Akkordknuser', 'Få en stjerne på en akkordlåt'], ['combo25', 'Combokonge', 'Få 25 i combo'],
  ['flawless', 'Feilfri', '100 % treff uten Vent på meg'], ['tempo100', 'Full fart', 'Få en stjerne på 100 % tempo'],
  ['lvl2', 'Videre', 'Lås opp nivå 2'], ['lvl4', 'Halvveis', 'Lås opp nivå 4'], ['lvl6', 'Mesternivået', 'Lås opp det siste nivået'],
  ['streak3', 'Tre dager på rad', 'Øv tre dager på rad'], ['streak7', 'En hel uke', 'Øv sju dager på rad'],
  ['plays25', 'Flittig', 'Fullfør 25 låter'], ['own', 'Låtskriver', 'Lag din egen låt'],
  ['loop', 'Tålmodig', 'Øv på en del til tempoet har økt tre ganger'], ['calib', 'Finstemt', 'Kalibrer forsinkelsen']
];

// ---------- sikkerhetskopi ----------
const KEYS = ['best', 'tempo', 'custom', 'settings', 'xp', 'days', 'today', 'badges', 'plays', 'unlockAll', 'seen'];

export function exportBackup(store, now = new Date()) {
  const data = {};
  for (const k of KEYS) if (k in store) data[k] = store[k];
  return JSON.stringify({ app: 'riffrush', v: 1, saved: dateKey(now), data }, null, 1);
}

// Sjekker at teksten er en gyldig sikkerhetskopi og gir tilbake fremgangen.
export function importBackup(text) {
  let o;
  try { o = JSON.parse(text); } catch { throw new Error('Dette er ikke en sikkerhetskopi fra Gitar demo (ugyldig JSON).'); }
  if (!o || o.app != 'riffrush' || typeof o.data != 'object' || !o.data) throw new Error('Dette er ikke en sikkerhetskopi fra Gitar demo.');
  const d = o.data, out = { best: {}, tempo: {}, custom: [], settings: {} };
  const obj = x => x && typeof x == 'object' && !Array.isArray(x);
  if (obj(d.best)) for (const [id, b] of Object.entries(d.best)) {
    if (obj(b) && Number.isFinite(b.score) && Number.isInteger(b.stars) && b.stars >= 0 && b.stars <= 3) out.best[id] = { score: b.score, stars: b.stars };
  }
  if (obj(d.tempo)) for (const [id, t] of Object.entries(d.tempo)) if (Number.isFinite(t)) out.tempo[id] = Math.min(120, Math.max(40, t));
  if (Array.isArray(d.custom)) out.custom = d.custom.filter(c => obj(c) && typeof c.id == 'string' && typeof c.title == 'string' && typeof c.txt == 'string');
  if (obj(d.settings)) out.settings = d.settings;
  if (Number.isFinite(d.xp) && d.xp >= 0) out.xp = d.xp;
  if (Array.isArray(d.days)) out.days = d.days.filter(x => /^\d{4}-\d\d-\d\d$/.test(x));
  if (obj(d.today)) out.today = d.today;
  if (obj(d.badges)) out.badges = d.badges;
  if (Number.isFinite(d.plays)) out.plays = d.plays;
  if (typeof d.unlockAll == 'boolean') out.unlockAll = d.unlockAll;
  if (obj(d.seen)) out.seen = d.seen;
  return out;
}

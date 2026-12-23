// Én kort leksjon per nivå. Tegningene er tynne linjeikoner i tinta, slik Cuerda beskriver.
const INK = '#2a1d17', SOFT = '#6b5448', ACC = '#a84a28', OK = '#566233';
const svg = body => `<svg class="lesson-art" viewBox="0 0 240 140" fill="none" stroke="${INK}" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">${body}</svg>`;
const text = (x, y, t, o = '') => `<text x="${x}" y="${y}" fill="${INK}" stroke="none" font-family="Jost,sans-serif" font-size="12" text-anchor="middle" ${o}>${t}</text>`;

// Gripebrett sett forfra: 6 strenger loddrett, bånd vannrett.
function board(dots = [], open = [], muted = [], frets = 4, x0 = 75, y0 = 30) {
  let g = '';
  for (let i = 0; i < 6; i++) g += `<line x1="${x0 + i * 18}" y1="${y0}" x2="${x0 + i * 18}" y2="${y0 + frets * 22}" stroke="${SOFT}"/>`;
  for (let f = 0; f <= frets; f++) g += `<line x1="${x0}" y1="${y0 + f * 22}" x2="${x0 + 90}" y2="${y0 + f * 22}" ${f ? `stroke="${SOFT}"` : 'stroke-width="4"'}/>`;
  for (const [s, f, lab] of dots) g += `<circle cx="${x0 + s * 18}" cy="${y0 + f * 22 - 11}" r="7" fill="${ACC}" stroke="none"/>` + (lab ? `<text x="${x0 + s * 18}" y="${y0 + f * 22 - 7}" fill="#f7f1e8" stroke="none" font-family="Jost,sans-serif" font-size="10" text-anchor="middle">${lab}</text>` : '');
  for (const s of open) g += `<circle cx="${x0 + s * 18}" cy="${y0 - 10}" r="4"/>`;
  for (const s of muted) g += `<path d="M${x0 + s * 18 - 4} ${y0 - 14}l8 8m0 -8l-8 8" stroke="#7a2631"/>`;
  return g;
}

const ART = {
  strings: () => svg(board([], [0, 1, 2, 3, 4, 5]) + ['E', 'A', 'D', 'G', 'B', 'e'].map((n, i) => text(75 + i * 18, 136, n)).join('')),
  fingers: () => svg(board([[1, 1, '1'], [2, 2, '2'], [3, 3, '3'], [4, 4, '4']]) + text(205, 60, 'én finger') + text(205, 76, 'per bånd')),
  chord: () => svg(board([[1, 2, '2'], [2, 2, '3']], [0, 3, 4, 5]) + text(205, 70, 'Em', 'font-size="18"')),
  strum: () => svg(['1', '&', '2', '&', '3', '&', '4', '&'].map((t, i) => {
    const x = 30 + i * 26, down = i % 2 == 0;
    return `<path d="M${x} ${down ? 40 : 90} L${x} ${down ? 90 : 40} M${x - 6} ${down ? 82 : 48} L${x} ${down ? 90 : 40} L${x + 6} ${down ? 82 : 48}" stroke="${down ? INK : SOFT}"/>` + text(x, 115, t);
  }).join('')),
  power: () => svg(board([[1, 2, '1'], [2, 2, '3']], [0], [3, 4, 5], 4, 40) + `<path d="M150 70 h40 m-8 -6 l8 6 -8 6" stroke="${ACC}"/>` + text(205, 110, 'flytt formen')),
  box: () => svg(board([[0, 1], [0, 4], [1, 1], [1, 3], [2, 1], [2, 3], [3, 1], [3, 3], [4, 1], [4, 4], [5, 1], [5, 4]]) + text(205, 70, 'Am') + text(205, 86, 'fra 5. bånd')),
  loop: () => svg(`<path d="M70 70 a50 30 0 1 1 100 0 a50 30 0 1 1 -100 0" stroke="${OK}"/><path d="M164 58 l6 12 8 -10" stroke="${OK}"/>` + text(120, 74, 'sakte, så litt raskere')),
  mute: () => svg([0, 1, 2, 3, 4, 5].map(i => `<line x1="20" y1="${40 + i * 12}" x2="200" y2="${40 + i * 12}" stroke="${SOFT}"/>`).join('') +
    `<line x1="200" y1="32" x2="200" y2="108" stroke-width="4"/><path d="M178 26 q-14 50 6 92 l18 0 q-12 -46 0 -92z" fill="${ACC}" stroke="none" opacity=".85"/>` +
    text(110, 130, 'håndkanten hviler lett ved stolen')),
  waltz: () => svg(['1', '2', '3', '1', '2', '3'].map((t, i) => `<circle cx="${40 + i * 32}" cy="62" r="${t == '1' ? 11 : 6}" ${t == '1' ? `fill="${ACC}" stroke="none"` : ''}/>` + text(40 + i * 32, 100, t)).join('') + text(120, 128, 'tre slag i hver takt')),
  arp: () => svg(board([[2, 2, '2'], [3, 2, '3'], [4, 1, '1']], [1, 5], [0], 3) + [[1, '1'], [2, '2'], [3, '3'], [4, '4'], [5, '5']].map(([s, n], i) => text(75 + s * 18, 120, n)).join('') + text(205, 60, 'Am, én streng') + text(205, 76, 'om gangen')),
  spain: () => svg(['E', 'F', 'G', 'A', 'B', 'C', 'D', 'E'].map((t, i) => `<circle cx="${30 + i * 26}" cy="${96 - i * 8}" r="7" ${i == 1 ? `fill="${ACC}" stroke="none"` : ''}/>` + text(30 + i * 26, 122, t)).join('') + text(120, 30, 'frygisk skala: halvtone etter E'))
};

export const LESSONS = [
  {
    title: 'Første strenger', art: 'strings', body: `
<p>Hold gitaren slik at halsen peker litt opp. Plekteret ligger mellom tommelen og siden av pekefingeren, med bare spissen synlig.</p>
<ul><li>Strengene heter <b>E A D G B e</b>, fra den tykkeste til den tynneste. Husk dem med <i>Elg, And, Due, Gås, Bjørn, ekorn</i>.</li>
<li>Tallet på tonen er båndet du trykker ned. <b>0</b> betyr åpen streng.</li>
<li>Trykk like bak båndtråden, ikke midt mellom to bånd. Da låter tonen rent med lite kraft.</li></ul>
<p>Start med Vent på meg. Spillet venter til du treffer.</p>`
  },
  {
    title: 'Små melodier', art: 'fingers', body: `
<p>I første posisjon har hver finger sitt bånd: pekefinger på 1, langfinger på 2, ringfinger på 3 og lillefinger på 4.</p>
<ul><li>La fingrene hvile rett over båndene også når de ikke trykker. Da blir veien kort.</li>
<li>Slå an nedover for hver tone til det sitter. Senere kan du veksle ned og opp.</li>
<li>Edderkoppen trener alle fire fingrene. Den er kjedelig, men den virker.</li></ul>`
  },
  {
    title: 'Første akkorder', art: 'chord', body: `
<p>En akkord er flere strenger som klinger sammen. Trykk med fingertuppene, så fingrene ikke demper strengene ved siden av.</p>
<ul><li>Tommelen hviler bak halsen, omtrent bak langfingeren.</li>
<li>Sjekk grepet ved å spille én streng om gangen. Surrer en streng, flytt fingeren nærmere båndet.</li>
<li>Når du bytter, løft alle fingrene samtidig og sett dem ned som én form.</li></ul>
<p>Akkordskolen under lar deg teste hvert grep mot mikrofonen.</p>`
  },
  {
    title: 'Rytme og riff', art: 'strum', body: `
<p>Rytmen er motoren. Spanske gitarister kaller takten <i>compás</i>: det faste pulsslaget alt annet henger på.</p>
<ul><li>Tell <b>1 og 2 og 3 og 4 og</b>. Slå ned på tallene og opp på «og».</li>
<li>Hånden går ned og opp hele tiden, også når du ikke treffer strengene. Da holder du takten.</li>
<li>Et riff er en kort figur som gjentas. Lær det sakte først, så øker farten nesten av seg selv.</li></ul>`
  },
  {
    title: 'Folketoner og klassikere', art: 'waltz', body: `
<p>Dette er melodier som har levd i hundrevis av år. Flere av dem går i tretakt, som en vals: tell <b>1-2-3</b>, med tyngden på 1.</p>
<ul><li>Toner med lang hale på veien skal holdes. Noen varer halvannet slag, så den neste tonen kommer kort etter.</li>
<li>Melodiene ligger i første posisjon. La pekefingeren ta bånd 1, langfingeren bånd 2 og så videre, så slipper hånden å flytte seg.</li>
<li>Syng gjerne med inni deg. Kjenner du melodien, hører du selv når en tone er feil.</li></ul>`
  },
  {
    title: 'Rockeklubben', art: 'power', body: `
<p>Kraftakkorder er rockens grunnmur: bare grunntonen og kvinten, ofte på de to eller tre tykkeste strengene.</p>
<ul><li>Pekefingeren tar grunntonen, ringfingeren to bånd lenger opp på strengen under.</li>
<li>Formen er lik overalt. Flytt den opp og ned halsen for å bytte akkord.</li>
<li>Demp strengene du ikke bruker med undersiden av pekefingeren. Legg høyrehånden lett over strengene ved stolen for et tett, dempet lydbilde.</li></ul>`
  },
  {
    title: 'Riffverkstedet', art: 'mute', body: `
<p>Et riff er en kort figur som går igjen og bærer hele låten. Her får du blues, oktaver, punk, grunge, metall, funk og en første solo.</p>
<ul><li><b>Demping:</b> la håndkanten på slaghånden hvile lett på strengene rett ved stolen. Tonen blir kort og tung, slik rock skal låte.</li>
<li><b>Nedslag:</b> i punk og metall slår du bare nedover. Det gir jevn kraft. Hold håndleddet løst, så orker du hele låten.</li>
<li><b>Oktaver:</b> i Nattoget hopper du mellom en tone på E-strengen og samme tone en oktav opp på D-strengen. Demp strengen imellom med en ledig finger.</li>
<li>Pausene i Gummistrikk er like viktige som tonene. Løft fingrene litt, så strengene stopper.</li></ul>
<p>Lær riffet sakte med Øv på en del, og la tempoet stige av seg selv.</p>`
  },
  {
    title: 'Leirbålet', art: 'arp', body: `
<p>Nå spiller du akkordene én streng om gangen. Det kalles et <i>arpeggio</i>, en brutt akkord: tonene kommer etter hverandre i stedet for samtidig.</p>
<ul><li>Hold hele grepet nede før du begynner, og la strengene ringe ut. Bare fingrene på venstre hånd står stille.</li>
<li>Start med basstonen, den tykkeste strengen i akkorden. Så går du oppover og ned igjen.</li>
<li>Prøv tommelen på basstrengene og fingrene på de lyse, eller bruk plekter. Begge deler virker.</li></ul>`
  },
  {
    title: 'Viderekommen', art: 'box', body: `
<p>Nå kommer sjuakkorder, blues og den pentatoniske skalaen, som de fleste rocke- og bluessoloer bygger på.</p>
<ul><li>Sjuakkorder har én tone ekstra, og det gir bluesen sin farge. Merk hvordan A7 drar mot D7.</li>
<li>Pentatonisk boks i A-moll ligger fra 5. bånd: to toner per streng, pekefinger og ringfinger eller lillefinger.</li>
<li>Shuffle betyr at åttendelene svinger: den første i hvert par er litt lengre enn den andre. Tell <i>ta-da, ta-da</i>.</li></ul>`
  },
  {
    title: 'Spansk gitar', art: 'spain', body: `
<p>Den spanske lyden kommer fra den <i>frygiske</i> skalaen: E med F rett over, bare en halvtone opp. Den lille avstanden gir den mørke, glødende fargen.</p>
<ul><li>Akkordrekka Am, G, F, E heter den <i>andalusiske kadensen</i>, etter Andalucía i Sør-Spania. Den lander alltid på E.</li>
<li>Slå an kraftig på første slag og lettere på resten. Gi <i>compás</i>, den faste pulsen, tyngde.</li>
<li>I romansen ringer de åpne strengene hele tiden. Bare melodien på lyse e flytter seg.</li></ul>`
  },
  {
    title: 'Mesternivået', art: 'loop', body: `
<p>Her veksler låtene mellom melodi og akkorder, og tempoet er høyere. Nøkkelen er å øve smart, ikke lenge.</p>
<ul><li>Bruk Øv på en del. Velg de taktene du bommer på, og la tempoet stige 5 % når runden sitter.</li>
<li>Spill heller sakte og rent enn raskt og grumsete. Farten kommer når bevegelsen sitter.</li>
<li>Ta en pause når hendene blir stive. Ti fokuserte minutter slår en time på autopilot.</li></ul>`
  }
];

export const lessonArt = key => (ART[key] || ART.strings)();

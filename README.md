# Don's Guitar School – Gitar demo

Et gitarspill i nettleseren. Tonene og akkordene ruller mot deg på en vei med seks strenger, og mikrofonen hører om du spiller riktig.

## Spill

Spill på **https://donbolton.github.io/Don-s-Guitar-school/**. Trykk **Slå på mikrofon** og tillat mikrofonen. På mobil kan du legge siden til på hjemskjermen.

- Enkelttoner og akkorder gjenkjennes via mikrofonen, med tre nivåer av strenghet og en akkordtest i akkordskolen
- 50 låter og øvelser fordelt på 11 nivåer, hvert med en kort leksjon: folketoner, klassisk, rock og riff, fingerplukk og spansk gitar
- Øv på en del av låten i loop, med tempo som øker når det sitter
- Resultatskjermen viser bom per takt, om du ligger foran eller etter, og en knapp for å øve på den verste delen
- Automatisk kalibrering av forsinkelsen med åtte klikk
- Trommer, bass og komp, Vent på meg-modus, smart tempo og stemmeapparat
- XP og rang, dager på rad, dagens mål og merker
- Sikkerhetskopi av fremgangen (last ned, kopier, gjenopprett)
- Egne låter i et enkelt tab-format, eller importert fra vanlige tekst-tabs

### Tab-formatet

`6:3` (streng:bånd), `A3` (tonenavn), `[Em]` eller `[x02210]` (akkord), `*2` / `/2` for lengde, `-` for pause, `bpm=90` for tempo og `komp=C G/Am F` for kompet (én akkord per takt, to med skråstrek).

## Kjør lokalt

Koden bruker ES-moduler, så den må serveres fra en lokal server, ikke åpnes som fil:

```bash
python3 -m http.server 8000
```

Åpne så http://localhost:8000. Mikrofonen virker på `localhost` og på https.

## Tester

```bash
npm test
```

Testene bruker Node sin innebygde testløper (Node 20 eller nyere) og har ingen avhengigheter.

## Struktur

| Fil | Innhold |
| --- | --- |
| `js/music.js` | Toner, akkorder, tab-parser, komp og utsnitt av takter |
| `js/detect.js` | Tonehøyde (YIN), chroma, akkordgjenkjenning og anslag |
| `js/judge.js` | Tidsvinduer, stjerner, bom-analyse, kalibrering og tempo i øving |
| `js/progress.js` | Rang, dager på rad, merker og sikkerhetskopi |
| `js/tabimport.js` | Gjør vanlige tekst-tabs om til låter |
| `js/songs.js` | Låtene og nivåene |
| `js/lessons.js` | Leksjonene og illustrasjonene deres |
| `js/app.js` | Grensesnitt, lyd, spillmotor og tegning |

Fremgangen lagres i nettleseren (localStorage). Ingen byggesteg.

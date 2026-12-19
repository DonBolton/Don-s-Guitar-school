# Don's Guitar School – Riffrush

Et gitarspill i nettleseren. Tonene og akkordene ruller mot deg på en motorvei med seks strenger, og mikrofonen hører om du spiller riktig.

## Spill

Spill på **https://donbolton.github.io/Don-s-Guitar-school/**, eller åpne `index.html` i Chrome. Trykk **Slå på mikrofon** og tillat mikrofonen.

- Enkelttoner og akkorder (18 åpne grep og 5 kraftakkorder) gjenkjennes via mikrofonen
- 25 låter og øvelser fordelt på 6 nivåer som låses opp med stjerner
- Vent på meg-modus, smart tempo, trommer og stemmeapparat
- XP og rang, dager på rad, dagens mål og merker
- Egne låter i et enkelt tab-format: `6:3` (streng:bånd), `A3` (tonenavn), `[Em]` (akkord), `*2` / `/2` for lengde, `-` for pause

Fremgangen lagres i nettleseren (localStorage).

## Teknisk

Én HTML-fil uten byggesteg. Tonehøyde finnes med YIN-algoritmen, og akkorder med chroma-analyse av spekteret, begge via Web Audio API.

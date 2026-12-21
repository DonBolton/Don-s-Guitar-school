// Innebygde låter, nivåer og leksjoner.
// Låtformat: streng:bånd (6:3), tonenavn (A3) eller [akkord]; *2 = to slag, /2 = halvt slag, - = pause.
// komp= gir akkorder til bass og komp, én per takt (eller to med skråstrek).
export const BUILTIN = [
 {id:'rk1',title:'Tre akkorder og en drøm',lvl:'Punk',txt:`bpm=140
[A5]/2 [A5]/2 [A5]/2 [A5]/2 [D5]/2 [D5]/2 [E5]/2 [E5]/2
[A5]/2 [A5]/2 [A5]/2 [A5]/2 [D5]/2 [D5]/2 [E5]/2 [E5]/2
[D5]/2 [D5]/2 [D5]/2 [D5]/2 [A5]/2 [A5]/2 [E5]/2 [E5]/2 | [A5]*2`},
 {id:'rk2',title:'Garasjebrøl',lvl:'Garasjerock',txt:`bpm=120
[E5]/2 [E5]/2 [G5] [A5]/2 [A5]/2 [E5] | [E5]/2 [E5]/2 [G5] [C5] [D5]
[E5]/2 [E5]/2 [G5] [A5]/2 [A5]/2 [E5] | [G5] [A5] [E5]*2`},
 {id:'rk3',title:'Ørkenvei',lvl:'Bluesrock',txt:`bpm=95
komp=Am
5:0/2 5:3/2 5:0/2 4:0/2 4:2 5:3 | 5:0/2 5:3/2 5:0/2 4:0/2 6:3 6:5
5:0/2 5:3/2 5:0/2 4:0/2 4:2 4:0/2 5:3/2 | 6:5 6:3 5:0*2`},
 {id:'rk4',title:'Galoppen',lvl:'Metall',txt:`bpm=90
komp=E5
6:0/2 6:0/4 6:0/4 6:0/2 6:0/4 6:0/4 6:3 6:5 | 6:0/2 6:0/4 6:0/4 6:0/2 6:0/4 6:0/4 6:6 6:5
6:0/2 6:0/4 6:0/4 6:0/2 6:0/4 6:0/4 6:3 6:5 | 6:7 6:5 6:3 6:0*2`},
 {id:'rk5',title:'Stadionhymne',lvl:'Arenarock',txt:`bpm=110
[A]*2 [A] [E] [D]*2 [D] [A] | [A]*2 [A] [E] [D] [E] [A]*2
[D]*2 [D] [A] [E]*2 [E] [A] | [D] [E] [A] [E] [A]*4`},
 {id:'akk1',title:'Første akkorder: Em og G',lvl:'Akkorder',txt:`bpm=70
[Em]*2 [Em]*2 [G]*2 [G]*2 | [Em]*2 [Em]*2 [G]*2 [G]*2 | [Em]*2 [G]*2 [Em]*2 [G]*2 | [Em]*4`},
 {id:'akk2',title:'A og D-bytte',lvl:'Akkorder',txt:`bpm=75
[A]*2 [A]*2 [D]*2 [D]*2 | [A]*2 [A]*2 [D]*2 [D]*2 | [A]*2 [D]*2 [A]*2 [D]*2 | [A]*2 [E]*2 [A]*4`},
 {id:'akk3',title:'Firekordsløypa',lvl:'Akkorder',txt:`bpm=85
[G]*2 [G]*2 [D]*2 [D]*2 [Em]*2 [Em]*2 [C]*2 [C]*2
[G]*2 [G]*2 [D]*2 [D]*2 [Em]*2 [Em]*2 [C]*2 [C]*2 | [G]*4`},
 {id:'akk4',title:'Blues i A',lvl:'Akkorder',txt:`bpm=90
[A7]*2 [A7]*2 [A7]*2 [A7]*2 [A7]*2 [A7]*2 [A7]*2 [A7]*2
[D7]*2 [D7]*2 [D7]*2 [D7]*2 [A7]*2 [A7]*2 [A7]*2 [A7]*2
[E7]*2 [E7]*2 [D7]*2 [D7]*2 [A7]*2 [A7]*2 [E7]*4`},
 {id:'kanon',title:'Kanon-rekka',lvl:'Akkorder',txt:`bpm=80
[C]*2 [G]*2 [Am]*2 [Em]*2 [F]*2 [C]*2 [F]*2 [G]*2
[C]*2 [G]*2 [Am]*2 [Em]*2 [F]*2 [C]*2 [F]*2 [G]*2 | [C]*4`},
 {id:'rising',title:'House of the Rising Sun',lvl:'Akkorder · folketone',txt:`bpm=110
[Am]*3 [C]*3 [D]*3 [F]*3 [Am]*3 [C]*3 [E]*3 [E]*3
[Am]*3 [C]*3 [D]*3 [F]*3 [Am]*3 [E]*3 [Am]*3 [E]*3 | [Am]*6`},
 {id:'akk5',title:'Riff møter akkord',lvl:'Akkorder',txt:`bpm=90
[E]*2 6:0/2 6:0/2 6:3 | [A]*2 5:0/2 5:0/2 5:3 | [D]*2 4:0 4:2 | [E]*4
[E]*2 6:0/2 6:0/2 6:3 | [A]*2 5:0/2 5:0/2 5:3 | [G]*2 [D]*2 | [E]*4`},
 {id:'open',title:'Åpne strenger',lvl:'Start her',txt:`bpm=70
6:0*2 5:0*2 4:0*2 3:0*2 2:0*2 1:0*2 | 1:0*2 2:0*2 3:0*2 4:0*2 5:0*2 6:0*2`},
 {id:'trapp',title:'Båndtrappa',lvl:'Nybegynner',txt:`bpm=80
6:0 6:1 6:2 6:3 5:0 5:1 5:2 5:3 4:0 4:1 4:2 4:3 3:0 3:1 3:2 3:3*2 -
3:3 3:2 3:1 3:0 4:3 4:2 4:1 4:0 5:3 5:2 5:1 5:0 6:3 6:2 6:1 6:0*2`},
 {id:'lisa',title:'Lisa gikk til skolen',lvl:'Nybegynner',txt:`bpm=100
komp=C C F C F C G7 C G C
C4 D4 E4 F4 G4*2 G4*2 | A4 A4 A4 A4 G4*4 | A4 A4 A4 A4 G4*4
F4 F4 F4 F4 E4*2 E4*2 | D4 D4 D4 D4 C4*4`},
 {id:'blinke',title:'Blinke, blinke stjernelill',lvl:'Nybegynner',txt:`bpm=100
komp=C F/C F/C G/C C/F C/G C/F C/G C F/C F/C G/C
C4 C4 G4 G4 A4 A4 G4*2 | F4 F4 E4 E4 D4 D4 C4*2
G4 G4 F4 F4 E4 E4 D4*2 | G4 G4 F4 F4 E4 E4 D4*2
C4 C4 G4 G4 A4 A4 G4*2 | F4 F4 E4 E4 D4 D4 C4*2`},
 {id:'ode',title:'Ode til gleden',lvl:'Litt øvet',txt:`bpm=100
komp=C G C C/G C G C G/C
E4 E4 F4 G4 G4 F4 E4 D4 C4 C4 D4 E4 E4*1.5 D4/2 D4*2
E4 E4 F4 G4 G4 F4 E4 D4 C4 C4 D4 E4 D4*1.5 C4/2 C4*2`},
 {id:'rock',title:'Rockeriff i E',lvl:'Riff',txt:`bpm=95
komp=E5
6:0/2 6:0/2 6:3 6:0/2 6:0/2 6:5 6:0/2 6:0/2 6:3 6:2 6:0*2
6:0/2 6:0/2 6:3 6:0/2 6:0/2 6:5 5:0 5:2 6:3 6:0*2`},
 {id:'dovre',title:'I Dovregubbens hall',lvl:'Utfordring',txt:`bpm=110
B2 C#3 D3 E3 F#3 D3 F#3*2 | F3 C#3 F3*2 E3 C3 E3*2
B2 C#3 D3 E3 F#3 D3 F#3 B3 | A3 F#3 D3 F#3 A3*4`},
 {id:'spider',title:'Edderkoppen',lvl:'Fingertrening',txt:`bpm=80
6:1 6:2 6:3 6:4 5:1 5:2 5:3 5:4 4:1 4:2 4:3 4:4
3:1 3:2 3:3 3:4 2:1 2:2 2:3 2:4 1:1 1:2 1:3 1:4*2`},
 {id:'jakob',title:'Fader Jakob',lvl:'Nybegynner',txt:`bpm=100
komp=C
C4 D4 E4 C4 | C4 D4 E4 C4 | E4 F4 G4*2 | E4 F4 G4*2
G4/2 A4/2 G4/2 F4/2 E4 C4 | G4/2 A4/2 G4/2 F4/2 E4 C4 | C4 G3 C4*2 | C4 G3 C4*2`},
 {id:'ro',title:'Ro, ro, ro din båt',lvl:'Nybegynner',txt:`bpm=90
C3*1.5 C3*1.5 | C3 D3/2 E3*1.5 | E3 D3/2 E3 F3/2 | G3*3
C4/2 C4/2 C4/2 G3/2 G3/2 G3/2 | E3/2 E3/2 E3/2 C3/2 C3/2 C3/2 | G3 F3/2 E3 D3/2 | C3*3`},
 {id:'bjelle',title:'Bjelleklang',lvl:'Litt øvet',txt:`bpm=110
komp=C C C C F C G G C C C C F C G C
E4 E4 E4*2 | E4 E4 E4*2 | E4 G4 C4*1.5 D4/2 | E4*4
F4 F4 F4*1.5 F4/2 | F4 E4 E4 E4/2 E4/2 | E4 D4 D4 E4 | D4*2 G4*2
E4 E4 E4*2 | E4 E4 E4*2 | E4 G4 C4*1.5 D4/2 | E4*4
F4 F4 F4 F4 | F4 E4 E4 E4/2 E4/2 | G4 G4 F4 D4 | C4*4`},
 {id:'saints',title:'When the Saints Go Marching In',lvl:'Litt øvet',txt:`bpm=110
komp=C C C C C C C G C C F F C G C
C4 E4 F4 G4*4 - | C4 E4 F4 G4*4 - | C4 E4 F4 G4*2 E4*2 C4*2 E4*2 D4*4 -
E4 E4 D4 C4*3 C4 E4*2 G4*2 G4 F4*3 - | E4 F4 G4*2 E4*2 C4*2 D4*2 C4*4`},
 {id:'grace',title:'Amazing Grace',lvl:'Litt øvet',txt:`bpm=90
G3 | C4*2 E4/2 C4/2 | E4*2 D4 | C4*2 A3 | G3*2 G3 | C4*2 E4/2 C4/2 | E4*2 D4/2 E4/2 | G4*3 | -*2 E4
G4*1.5 E4/2 G4/2 E4/2 | C4*2 G3 | A3*1.5 C4/2 C4/2 A3/2 | G3*2 G3 | C4*2 E4/2 C4/2 | E4*2 D4 | C4*3`},
 {id:'jul',title:'Glade jul',lvl:'Litt øvet',txt:`bpm=80
G3*1.5 A3/2 G3 E3*3 | G3*1.5 A3/2 G3 E3*3 | D4*2 D4 B3*3 | C4*2 C4 G3*3
A3*2 A3 C4*1.5 B3/2 A3 | G3*1.5 A3/2 G3 E3*3 | A3*2 A3 C4*1.5 B3/2 A3 | G3*1.5 A3/2 G3 E3*3
D4*2 D4 F4*1.5 D4/2 B3 | C4*3 E4*3 | C4*1.5 G3/2 E3 G3*1.5 F3/2 D3 | C3*6`},
 {id:'elise',title:'Für Elise (start)',lvl:'Utfordring',txt:`bpm=70
E4/2 D#4/2 E4/2 D#4/2 E4/2 B3/2 D4/2 C4/2 A3 - C3/2 E3/2 A3/2 B3 - E3/2 G#3/2 B3/2 C4 -
E3/2 E4/2 D#4/2 E4/2 D#4/2 E4/2 B3/2 D4/2 C4/2 A3 - C3/2 E3/2 A3/2 B3 - E3/2 C4/2 B3/2 A3*2`},
 {id:'penta',title:'Pentatonisk løype i Am',lvl:'Fingertrening',txt:`bpm=85
6:5 6:8 5:5 5:7 4:5 4:7 3:5 3:7 2:5 2:8 1:5 1:8*2
1:8 1:5 2:8 2:5 3:7 3:5 4:7 4:5 5:7 5:5 6:8 6:5*2`},
 {id:'shuffle',title:'Shuffle i E',lvl:'Riff',txt:`bpm=100
komp=E E A E B7 A E E
6:0/2 5:2/2 6:0/2 5:2/2 6:0/2 5:4/2 6:0/2 5:4/2 | 6:0/2 5:2/2 6:0/2 5:2/2 6:0/2 5:4/2 6:0/2 5:4/2
5:0/2 4:2/2 5:0/2 4:2/2 5:0/2 4:4/2 5:0/2 4:4/2 | 6:0/2 5:2/2 6:0/2 5:2/2 6:0/2 5:4/2 6:0/2 5:4/2
5:2/2 4:4/2 5:2/2 4:4/2 5:2/2 4:6/2 5:2/2 4:6/2 | 5:0/2 4:2/2 5:0/2 4:2/2 5:0/2 4:4/2 5:0/2 4:4/2
6:0/2 5:2/2 6:0/2 5:2/2 6:0/2 5:4/2 6:0/2 5:4/2 | [E]*4`},
 {id:'kraft',title:'Kraftakkord-rock',lvl:'Riff',txt:`bpm=100
[E5]/2 [E5]/2 [G5] [A5] [E5] | [E5]/2 [E5]/2 [G5] [D5] [C5] | [E5]/2 [E5]/2 [G5] [A5] [E5] | [G5] [D5] [A5]*2
[E5]/2 [E5]/2 [G5] [A5] [E5] | [E5]/2 [E5]/2 [G5] [D5] [C5] | [C5] [D5] [E5]*2`}];

export const LEVELS = [
  { n: 'Første strenger', ids: ['open', 'trapp', 'lisa', 'jakob'] },
  { n: 'Små melodier', ids: ['blinke', 'ro', 'spider', 'ode'] },
  { n: 'Første akkorder', ids: ['akk1', 'akk2', 'bjelle', 'saints'] },
  { n: 'Rytme og riff', ids: ['rock', 'akk3', 'kraft', 'grace'] },
  { n: 'Rockeklubben', ids: ['rk1', 'rk2', 'rk3', 'rk4', 'rk5'] },
  { n: 'Viderekommen', ids: ['akk4', 'kanon', 'rising', 'jul', 'penta'] },
  { n: 'Mesternivået', ids: ['akk5', 'shuffle', 'dovre', 'elise'] }
];

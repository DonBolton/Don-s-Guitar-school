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
[E5]/2 [E5]/2 [G5] [A5] [E5] | [E5]/2 [E5]/2 [G5] [D5] [C5] | [C5] [D5] [E5]*2`},
 {id:'menuett',title:'Menuett i G',lvl:'Klassisk · 1700-tallet',txt:`bpm=100
# 3/4-takt: tell 1-2-3
D4 G3/2 A3/2 B3/2 C4/2 | D4 G3 G3 | E4 C4/2 D4/2 E4/2 F#4/2 | G4 G3 G3
C4 D4/2 C4/2 B3/2 A3/2 | B3 C4/2 B3/2 A3/2 G3/2 | F#3 G3/2 A3/2 B3/2 G3/2 | A3*3
D4 G3/2 A3/2 B3/2 C4/2 | D4 G3 G3 | E4 C4/2 D4/2 E4/2 F#4/2 | G4 G3 G3
C4 D4/2 C4/2 B3/2 A3/2 | B3 C4/2 B3/2 A3/2 G3/2 | A3 B3/2 A3/2 G3/2 F#3/2 | G3*3`},
 {id:'sailor',title:'Fyllesjømannen',lvl:'Sjømannssang',txt:`bpm=84
komp=Dm C Dm C/Dm Dm C Dm C/Dm
A3/2 A3/4 A3/4 A3/2 A3/4 A3/4 A3/2 D3/2 F3/2 A3/2 | G3/2 G3/4 G3/4 G3/2 G3/4 G3/4 G3/2 C3/2 E3/2 G3/2
A3/2 A3/4 A3/4 A3/2 A3/4 A3/4 A3/2 B3/2 C4/2 D4/2 | C4/2 A3/2 G3/2 E3/2 D3 D3
A3 A3 A3/2 D3/2 F3/2 A3/2 | G3 G3 G3/2 C3/2 E3/2 G3/2
A3 A3 A3/2 B3/2 C4/2 D4/2 | C4/2 A3/2 G3/2 E3/2 [Dm]*2`},
 {id:'gsleeves',title:'Greensleeves',lvl:'Folketone · 1500-tallet',txt:`bpm=110
# 3/4-takt: tell 1-2-3
A3 | C4*2 D4 | E4*1.5 F4/2 E4 | D4*2 B3 | G3*1.5 A3/2 B3 | C4*2 A3 | A3*1.5 G#3/2 A3 | B3*2 G#3 | E3*2 A3
C4*2 D4 | E4*1.5 F4/2 E4 | D4*2 B3 | G3*1.5 A3/2 B3 | C4*1.5 B3/2 A3 | G#3*1.5 F#3/2 G#3 | A3*3
G4*3 | G4*1.5 F#4/2 E4 | D4*2 B3 | G3*1.5 A3/2 B3 | C4*2 A3 | A3*1.5 G#3/2 A3 | B3*2 G#3 | E3*3
G4*3 | G4*1.5 F#4/2 E4 | D4*2 B3 | G3*1.5 A3/2 B3 | C4*1.5 B3/2 A3 | G#3*1.5 F#3/2 G#3 | [Am]*3`},
 {id:'auld',title:'Nyttårssang (Auld Lang Syne)',lvl:'Folketone · Skottland',txt:`bpm=90
komp=G G D G C G D Em/D G G D G C G D Em/D G
- - - D3 | G3*1.5 F#3/2 G3 B3 | A3*1.5 G3/2 A3 B3 | G3*1.5 G3/2 B3 D4 | E4*3 E4
D4*1.5 B3/2 B3 G3 | A3*1.5 G3/2 A3 B3 | G3*1.5 E3/2 E3 D3 | G3*3 D3
G3*1.5 F#3/2 G3 B3 | A3*1.5 G3/2 A3 B3 | G3*1.5 G3/2 B3 D4 | E4*3 E4
D4*1.5 B3/2 B3 G3 | A3*1.5 G3/2 A3 B3 | G3*1.5 E3/2 E3 D3 | [G]*4`},
 {id:'morgen',title:'Morgenstemning',lvl:'Klassisk · Grieg',txt:`bpm=66
D4/2 B3/2 A3/2 G3/2 A3/2 B3 -/2 | D4/2 B3/2 A3/2 G3/2 A3/2 B3/2 A3/2 B3/2
D4/2 B3/2 D4/2 E4/2 B3/2 E4/2 D4/2 B3/2 | A3/2 G3*3 -/2
D4/2 B3/2 A3/2 G3/2 A3/2 B3 -/2 | D4/2 B3/2 A3/2 G3/2 A3/2 B3/2 A3/2 B3/2
D4/2 B3/2 D4/2 E4/2 B3/2 E4/2 D4/2 B3/2 | A3/2 B3/2 [G]*3`},
 {id:'boogie',title:'Boogie i A',lvl:'Rock’n’roll',txt:`bpm=110
komp=A7 A7 A7 A7 D7 D7 A7 A7 E7 D7 A7 E7 A7
5:0/2 5:4/2 4:2/2 4:4/2 4:5/2 4:4/2 4:2/2 5:4/2 | 5:0/2 5:4/2 4:2/2 4:4/2 4:5/2 4:4/2 4:2/2 5:4/2
5:0/2 5:4/2 4:2/2 4:4/2 4:5/2 4:4/2 4:2/2 5:4/2 | 5:0/2 5:4/2 4:2/2 4:4/2 4:5/2 4:4/2 4:2/2 5:4/2
4:0/2 4:4/2 3:2/2 3:4/2 3:5/2 3:4/2 3:2/2 4:4/2 | 4:0/2 4:4/2 3:2/2 3:4/2 3:5/2 3:4/2 3:2/2 4:4/2
5:0/2 5:4/2 4:2/2 4:4/2 4:5/2 4:4/2 4:2/2 5:4/2 | 5:0/2 5:4/2 4:2/2 4:4/2 4:5/2 4:4/2 4:2/2 5:4/2
6:0/2 6:4/2 5:2/2 5:4/2 5:5/2 5:4/2 5:2/2 6:4/2 | 4:0/2 4:4/2 3:2/2 3:4/2 3:5/2 3:4/2 3:2/2 4:4/2
5:0/2 5:4/2 4:2/2 4:4/2 4:5/2 4:4/2 4:2/2 5:4/2 | 6:0/2 6:4/2 5:2/2 5:4/2 [E7]*2 | [A7]*4`},
 {id:'motorvei',title:'Motorveien',lvl:'Hardrock',txt:`bpm=104
5:0/2 4:2/2 5:0/2 4:5/2 5:0/2 4:7/2 4:5/2 4:2/2 | 5:0/2 4:2/2 5:0/2 4:5/2 [G5] [D5]
5:0/2 4:2/2 5:0/2 4:5/2 5:0/2 4:7/2 4:5/2 4:2/2 | [C5] [D5] [A5]*2
[D5]*1.5 [D5]/2 [C5] [G5] | [D5]*1.5 [D5]/2 [C5] [G5] | [C5]*1.5 [C5]/2 [D5] [E5] | [A5]*2 [G5] [A5]
5:0/2 4:2/2 5:0/2 4:5/2 5:0/2 4:7/2 4:5/2 4:2/2 | 5:0/2 4:2/2 5:0/2 4:5/2 [G5] [D5] | [A5]*4`},
 {id:'kveld',title:'Kveldsplukk',lvl:'Fingerplukk',txt:`bpm=80
komp=G D Em C G D C G Em C G D G C D G G
6:3/2 3:0/2 2:0/2 3:0/2 4:0/2 3:0/2 2:0/2 3:0/2 | 4:0/2 3:2/2 2:3/2 3:2/2 1:2/2 3:2/2 2:3/2 3:2/2
6:0/2 3:0/2 2:0/2 3:0/2 5:2/2 3:0/2 2:0/2 3:0/2 | 5:3/2 3:0/2 2:1/2 3:0/2 4:2/2 3:0/2 2:1/2 3:0/2
6:3/2 3:0/2 2:0/2 3:0/2 4:0/2 3:0/2 2:0/2 3:0/2 | 4:0/2 3:2/2 2:3/2 3:2/2 1:2/2 3:2/2 2:3/2 3:2/2
5:3/2 3:0/2 2:1/2 3:0/2 4:2/2 3:0/2 2:1/2 3:0/2 | 6:3/2 3:0/2 2:0/2 3:0/2 1:3*2
6:0/2 3:0/2 2:0/2 3:0/2 5:2/2 3:0/2 2:0/2 3:0/2 | 5:3/2 3:0/2 2:1/2 3:0/2 4:2/2 3:0/2 2:1/2 3:0/2
6:3/2 3:0/2 2:0/2 3:0/2 4:0/2 3:0/2 2:0/2 3:0/2 | 4:0/2 3:2/2 2:3/2 3:2/2 1:2/2 3:2/2 2:3/2 3:2/2
6:3/2 3:0/2 2:0/2 3:0/2 4:0/2 3:0/2 2:0/2 3:0/2 | 5:3/2 3:0/2 2:1/2 3:0/2 4:2/2 3:0/2 2:1/2 3:0/2
4:0/2 3:2/2 2:3/2 3:2/2 1:2/2 3:2/2 2:3/2 3:2/2 | 6:3/2 3:0/2 2:0/2 3:0/2 1:3*2 | [G]*4`},
 {id:'ballade',title:'Ballade i Am',lvl:'Fingerplukk',txt:`bpm=80
komp=Am C G E Am C G E F C E Am F C E E Am
5:0/2 4:2/2 3:2/2 2:1/2 1:0/2 2:1/2 3:2/2 4:2/2 | 5:3/2 4:2/2 3:0/2 2:1/2 1:0/2 2:1/2 3:0/2 4:2/2
6:3/2 5:2/2 4:0/2 3:0/2 1:3/2 3:0/2 4:0/2 5:2/2 | 6:0/2 5:2/2 4:2/2 3:1/2 2:0/2 3:1/2 4:2/2 5:2/2
5:0/2 4:2/2 3:2/2 2:1/2 1:0/2 2:1/2 3:2/2 4:2/2 | 5:3/2 4:2/2 3:0/2 2:1/2 1:0/2 2:1/2 3:0/2 4:2/2
6:3/2 5:2/2 4:0/2 3:0/2 1:3/2 3:0/2 4:0/2 5:2/2 | 6:0/2 5:2/2 4:2/2 3:1/2 2:0/2 3:1/2 4:2/2 5:2/2
4:3/2 3:2/2 2:1/2 1:1/2 2:1/2 3:2/2 4:3/2 3:2/2 | 5:3/2 4:2/2 3:0/2 2:1/2 1:0/2 2:1/2 3:0/2 4:2/2
6:0/2 5:2/2 4:2/2 3:1/2 2:0/2 3:1/2 4:2/2 5:2/2 | 5:0/2 4:2/2 3:2/2 2:1/2 1:0/2 2:1/2 3:2/2 4:2/2
4:3/2 3:2/2 2:1/2 1:1/2 2:1/2 3:2/2 4:3/2 3:2/2 | 5:3/2 4:2/2 3:0/2 2:1/2 1:0/2 2:1/2 3:0/2 4:2/2
6:0/2 5:2/2 4:2/2 3:1/2 2:0/2 3:1/2 4:2/2 5:2/2 | 6:0/2 5:2/2 4:2/2 3:1/2 [E]*2 | [Am]*4`},
 {id:'andalus',title:'Andalusisk natt',lvl:'Spansk gitar',txt:`bpm=100
komp=Am G F E Am G F E Am/G F/E Am/G F/E F/E E
[Am]*1.5 [Am]/2 [Am]*2 | [G]*1.5 [G]/2 [G]*2 | [F]*1.5 [F]/2 [F]*2 | [E]*1.5 [E]/2 [E]*2
[Am]*1.5 [Am]/2 [Am]*2 | [G]*1.5 [G]/2 [G]*2 | [F]*1.5 [F]/2 [F]*2 | [E]*1.5 [E]/2 [E]*2
[Am] [Am] [G] [G] | [F] [F] [E] [E] | [Am] [Am] [G] [G] | [F] [F] [E] [E]
[F]*2 [E]*2 | [E]*4`},
 {id:'flamenco',title:'Frygisk riff i E',lvl:'Spansk gitar',txt:`bpm=92
komp=E E E E Am/G F/E E E
6:0/2 6:1/2 6:3/2 6:1/2 6:0/2 6:1/2 6:3/2 5:0/2 | 5:1/2 5:0/2 6:3/2 6:1/2 6:0*2
4:0/2 4:2/2 4:3/2 4:2/2 4:0/2 5:3/2 5:1/2 5:0/2 | 6:3/2 6:1/2 6:0/2 6:1/2 [E]*2
[Am] [Am] [G] [G] | [F] [F] [E]*2
6:0/2 6:1/2 6:3/2 6:1/2 6:0/2 6:1/2 6:3/2 5:0/2 | 5:1/2 5:0/2 6:3/2 6:1/2 [E]*2`},
 {id:'romanse',title:'Spansk romanse (forenklet)',lvl:'Spansk gitar · anonym',txt:`bpm=60
# 3/4-takt. Hvert slag er tre toner: melodien på lyse e, så åpen B og åpen G.
1:7/3 2:0/3 3:0/3 1:7/3 2:0/3 3:0/3 1:7/3 2:0/3 3:0/3 | 1:7/3 2:0/3 3:0/3 1:5/3 2:0/3 3:0/3 1:3/3 2:0/3 3:0/3 | 1:3/3 2:0/3 3:0/3 1:2/3 2:0/3 3:0/3 1:0/3 2:0/3 3:0/3 | 1:0/3 2:0/3 3:0/3 1:3/3 2:0/3 3:0/3 1:7/3 2:0/3 3:0/3
1:12/3 2:0/3 3:0/3 1:12/3 2:0/3 3:0/3 1:12/3 2:0/3 3:0/3 | 1:12/3 2:0/3 3:0/3 1:10/3 2:0/3 3:0/3 1:8/3 2:0/3 3:0/3 | 1:8/3 2:0/3 3:0/3 1:7/3 2:0/3 3:0/3 1:5/3 2:0/3 3:0/3 | 1:5/3 2:0/3 3:0/3 1:7/3 2:0/3 3:0/3 1:8/3 2:0/3 3:0/3
1:7/3 2:0/3 3:0/3 1:7/3 2:0/3 3:0/3 1:7/3 2:0/3 3:0/3 | 1:7/3 2:0/3 3:0/3 1:5/3 2:0/3 3:0/3 1:3/3 2:0/3 3:0/3 | 1:3/3 2:0/3 3:0/3 1:2/3 2:0/3 3:0/3 1:0/3 2:0/3 3:0/3 | [Em]*3`}];

export const LEVELS = [
  { n: 'Første strenger', ids: ['open', 'trapp', 'lisa', 'jakob'] },
  { n: 'Små melodier', ids: ['blinke', 'ro', 'spider', 'ode'] },
  { n: 'Første akkorder', ids: ['akk1', 'akk2', 'bjelle', 'saints'] },
  { n: 'Rytme og riff', ids: ['rock', 'akk3', 'kraft', 'grace'] },
  { n: 'Folketoner og klassikere', ids: ['menuett', 'sailor', 'auld', 'gsleeves', 'morgen'] },
  { n: 'Rockeklubben', ids: ['rk1', 'rk2', 'rk3', 'rk4', 'rk5', 'boogie', 'motorvei'] },
  { n: 'Leirbålet', ids: ['kveld', 'ballade', 'rising', 'kanon'] },
  { n: 'Viderekommen', ids: ['akk4', 'jul', 'penta', 'shuffle'] },
  { n: 'Spansk gitar', ids: ['andalus', 'flamenco', 'romanse'] },
  { n: 'Mesternivået', ids: ['akk5', 'dovre', 'elise'] }
];

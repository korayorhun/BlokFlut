/*
 * Nota Akışı — pieces for the baritone in B♭, written in the treble clef a ninth above the sound; `bass` is what is said
 * otherwise to a player of the bass clef, for whom the app moves them down to where they sound.
 *
 * Only works whose composers and arrangers died in or before 1955, or old folk tunes; where the notes come from, who set
 * them and under which licence stands in each piece's "% Kaynak" lines and in songs/LICENSES.md. They are written as the
 * instrument's player reads them and are never moved to fit it. Format: see library.js.
 */
(function (root) {
  'use strict';
  const BF = root.BF;
  const add = (song) => BF.library.add(Object.assign({ instrument: 'baritone' }, song));

  add({
    id: 'bariton-mars-colonel-bogey',
    group: 'Dünya marşları',
    title: 'Alford · Colonel Bogey',
    tip: 'İkinci bölümün ezgisi bandoda bas çalgılarındır, yani seninki: geniş, dolu ve vurgulu çal. İlk bölümdeki Sol-Mi çağrısını ise hafif tut, aradaki esleri tam say.',
    bass: { tip: 'İkinci bölümün ezgisi bandoda bas çalgılarındır, yani seninki: geniş, dolu ve vurgulu çal. İlk bölümdeki Fa-Re çağrısını ise hafif tut, aradaki esleri tam say.' },
    abc: String.raw`X:1
T:Alford · Colonel Bogey
C:Kenneth J. Alford (1881–1945) · 1914
M:2/2
L:1/8
Q:1/2=112
K:C
% Kaynak: Colonel Bogey, March; piyano baskısı, Hawkes & Son, London 1916 (H. & S. 5399; kamu malı); archive.org/details/CSM_00034.
% Baskıdan Nota Akışı için yazıldı: ezgi si♭ çalgılar için aktarıldı, ana ezginin ikinci yarısı ile trionun sonu bir oktav aşağıda. "D.C. al Fine" (baştan "Fine" yazan yere) yazılmadı.
!ff!c2 z2 !>!B3 A | G2 E2 C2 E2 | G2 GA G2 GA | !>!G8 ||
!p!!>!G2 E z z4 | z2 E2 F2 G2 | e2 z2 e2 z2 | !>!c8 |
!>!G2 E z z4 | z2 E2 F2 E2 | G2 z2 G2 z2 | !>!F8 |
!>!F2 D z z4 | z2 D2 E2 F2 | !>!G2 E z z4 | z2 E2 ^F3 E |
D2 G2 z2 E2 | ^F2 D2 z2 A2 | G8- | G2 GG G2 G2 |
!>!G2 E z z4 | z2 E2 F2 G2 | e2 z2 e2 z2 | !>!c8 |
!>!G2 E z z4 | z2 E2 F2 E2 | G2 z2 G2 z2 | !>!F8 |
!>!F2 D z z4 | z2 A2 B2 A2 | !>!c2 G2 z4 | z2 G2 F2 E2 |
!f!D2 A z z2 C2 | B,2 G z z2 B,2 | C8- | C2 z !ff!E E3 E |:
!>!c6 B2 | (3A2 ^G2 A2 =G3 F | !>!E8- | E2 z2 F3 E |
!>!A4 ^G3 A | !>!c4 !>!A4 | !>!^d8- | d2 z2 !>!^d4 |
!>!e6 d2 | (3c2 B2 A2 ^G3 A | !>!D8- | D2 f2 e3 d |
!>!c4- (3c2 B2 A2 | !>!e4 B3 c | !>!A8- |1 A2 z E E3 E :|2 A2 z2 !>!G4 ||
!p!!>!G2 E z z4 | z2 E2 F2 G2 | e2 z2 e2 z2 | !>!c8 |
!>!G2 E z z4 | z2 E2 F2 E2 | G2 z2 G2 z2 | !>!F8 |
!>!F2 D z z4 | z2 D2 E2 F2 | !>!G2 E z z4 | z2 E2 ^F3 E |
!mf!D2 G2 z2 E2 | ^F2 D2 z2 A2 | G8- | G2 GG G2 G2 |
!mf!!>!G2 E z z4 | z2 E2 F2 G2 | e2 z2 e2 z2 | !>!c8 |
!>!G2 E z z4 | z2 E2 F2 E2 | G2 z2 G2 z2 | !>!F8 |
!>!F2 D z z4 | z2 A2 B2 A2 | !>!c2 G2 z4 | z2 G2 F2 E2 |
!f!D2 A z z2 C2 | B,2 G z z2 B,2 | C8- | C2 z2 !p!.c.c.c.c |:
[K:F] A2 z2 .c.c.c.c | A2 z2 .c2 z2 | !>!(d2 c2) c4- | c2 z2 .A.A.A.A |
^G2 z2 .A.A.A.A | c2 z2 F2 z2 | !>!(F2 E2) E4- | E2 z2 .G.^F.G.A |
B2 z2 A2 z2 | c2 z2 B2 z2 | !>!(^F2 G2) G4- | G2 z2 .c.c.c.c |
e2 z2 d2 z2 | c2 z2 B2 z2 | !>!(B2 A2) A4- | A2 z2 !mf!.c.c.c.c |
A2 z2 .c.c.c.c | A2 z2 .c2 z2 | !>!(d2 c2) c4- | c2 z2 .c.c.c.c |
A2 z2 .c.c.c.c | f2 z2 ^f2 z2 | !>!(g2 d2) d4- | d2 z2 !f!({C}B,A,B,C |
D2) z2 ({E}D^CDE | F2) z2 ({G}FEFG | A2 d2) !>!c4- | c2 z2 .c.=B._B.A |
G2 z2 (EF^FG) | !>!c2 z2 !>!E2 z2 | !>!F8- |1 F2 z2 !p!.c.c.c.c :|2 F2 z2 {CDE}F2 z2 |]
`
  });

  add({
    id: 'bariton-mars-sambre-et-meuse',
    group: 'Dünya marşları',
    title: 'Planquette · Sambre et Meuse Alayı',
    tip: 'Fransız ordusunun geçit marşı: 1870\'lerin bir şarkısı bandoya uyarlanmıştır. Son bölümdeki uzun La, Fa ve Re\'ler bandoda trombonla birlikte baritonun ezgisidir; onları sonuna kadar dolu tut.',
    bass: { tip: 'Fransız ordusunun geçit marşı: 1870\'lerin bir şarkısı bandoya uyarlanmıştır. Son bölümdeki uzun Sol, Mi♭ ve Do\'lar bandoda trombonla birlikte baritonun ezgisidir; onları sonuna kadar dolu tut.' },
    abc: String.raw`X:1
T:Planquette · Sambre et Meuse Alayı
C:Robert Planquette (1848–1903) · bando için Joseph Rauski (1837–1910)
M:2/4
L:1/8
Q:1/4=120
K:C
% Kaynak: Le régiment de Sambre et Meuse (French National Defile March); bando notası, 1. kornet partisi (düzenleme J. S. Seredy, 1946'da öldü, ve L. P. Laurendeau, 1916'da öldü).
% Nota dizgisi: Maurice van Ploeg (MuseScore 2357331), PDMX veri kümesi, CC0 1.0 (kamu malına bırakılmış): zenodo.org/records/15571083.
% Nota Akışı için: son bölümde ezgi trombon ve baritonda olduğundan, oradaki partiden yazıldı.
% 78. ölçünün ikinci vuruşundaki Sol, kaynağın kornet partisinde diyezsizdir; klarnet, pikolo ve flüt partilerindeki ve şarkının kendisindeki gibi diyezli yazıldı.
!ff!!>!c3 (d/e/) | c(d/e/) c(d/e/) | cc/c/ cd | !>!(e2 c) z |
!>!A3 (B/c/) | A(B/c/) A(B/c/) | AA/A/ AB | !>!(c2 A) z |
!>!f3 (g/a/) | fe df | !>!e3 (f/g/) | ed ce |
!>!d3 (e/f/) | dc Bd | c z {^F}G z | {^F}G z {F}G z ||
!f!c z d>e | c>c d>e | c4- | cc de |
f3 f | ec c>d | d4- | d2 z2 |
d z e>f | d>d e>f | d4- | dA BA |
Gc Ge | {de}d7/2 c/ | c4- | c z z2 ||
z4 | z4 | !mf!e z/ d/ c z/ d/ | e z/ f/ g z/ f/ |
e7/2 d/ | c z/ e/ d z/ c/ | B4- | B z/ d/ c z/ B/ |
A4 | !>!e4 | e z/ d/ c z/ d/ | e z/ f/ g z/ f/ |
e7/2 d/ | c z !f!!>!^f2 | g>e c>G | e7/2 d/ |
c4- | c2 z !mf!c | f3 f | fe df |
e4- | ec Bc | d2 d2 | ({f}e3 d) |
c4- | c2 z c | f3 f | fe df |
e4- | ee ee | !>!e2 !>!e2 | !>!e2 !>!a2 |
!>!e4- | e2 z2 || !f!A2 B>^c | A>A B>^c |
A4- | AA B^c | d3 d | ^cA A>B |
B4- | B2 z2 | B z ^c>d | B>B ^c>d |
B4- | B^f ^g>f | ea e^c | {B^c}B7/2 A/ |
A2 z2 | z2 !ff!!>!E2 || !>!A4- | A z B>^c |
A4- | A z !>!G2 | !>!F4- | F z G>A |
F4- | F z !>!E2 | !>!D4- | D z E>F |
D4- | DA B>A | Gc Ge | d7/2 c/ |
c2 z2 | !>!c z !>!c z | !>!c z z2 |]
`
  });

  add({
    id: 'bariton-mars-cift-basli-kartal',
    group: 'Dünya marşları',
    title: 'J. F. Wagner · Çift Başlı Kartal (op. 159)',
    tip: 'İkinci bölüm (Do-Sol-Mi) bas ezgisidir: her notaya aynı ağırlığı ver, sesi kısaltma. Trioda ise ezgi yumuşar; bağlı notaları tek solukta söyle.',
    bass: { tip: 'İkinci bölüm (Si♭-Fa-Re) bas ezgisidir: her notaya aynı ağırlığı ver, sesi kısaltma. Trioda ise ezgi yumuşar; bağlı notaları tek solukta söyle.' },
    abc: String.raw`X:1
T:J. F. Wagner · Çift Başlı Kartal (op. 159)
C:Josef Franz Wagner (1856–1908)
M:2/4
L:1/16
Q:1/4=112
K:C
% Kaynak: Under the Double Eagle (Unter dem Doppeladler), March, op. 159; piyano baskısı, Whaley, Royce & Co., Toronto 1904 (W. R. & Co. 1070; kamu malı); archive.org/details/CSM_002169.
% Baskıdan Nota Akışı için yazıldı: si♭ çalgıların rahat aralığına aktarıldı; ikinci bölüm sol eldeki bas ezgisidir. Baskıda trionun ardından marş baştan bir kez daha yazılıdır, burada yazılmadı.
!f!G2GG !>!G4 | G2GG !>!G4 | c2cc c2c2 | B2GG !>!G4 |
_e2ee !>!e4 | d2dd !>!d4 | .A,.B,.^C.D .E2.^F2 | D2 z2 !>!d2 z2 |
G2GG !>!G4 | G2GG !>!G4 | c2cc c2c2 | B2GG !>!G4 |
e2ee !>!e4 | d2e2 ^f2g2 | A2 z2 !>!d2 z2 | G2 z2 !mf!c2 z c |:
!p!(B3^A B3A | B3^A B2)=A2 | (G3^F) G4- | G2 z2 (3.G2.A2.E2 |
(3.F2.G2.B2 g4- | (3(g2G2f2) (3(e2G2d2) | (3(c2E2A2) G4- | G2 z2 !mf!c2 z c |
!p!(B3^A B3A | B3^A B2)=A2 | (G3^F) G4- | G2 z2 (3.G2.A2.E2 |
(3!f!D2G2B2 !>!d4 | (3D2^F2A2 !>!d4 | g2GG G2G2 |1 G2 z2 !mf!c2 z c :|2 G2!ff!!>!G,2 !>!A,2!>!B,2 |:
!ff!!>!C4 G,4 | !>!E4 B,2C2 | !>!A4 !>!G4 | !>!E6 E2 |
!>!G4 !>!F4 | D4 !>!G4 | !>!E8 | !>!C6 (G,2 |
C2) z (C G,2) z (G, | E2) z (E B,2)C2 | !>!A4 !>!G4 | !>!E6 (E2 |
G2) z (G F2) z (F | D2) z (D G2)G2 | !>!C2 z2 !>!C2 z2 |1 !>!C2!>!G,2 !>!A,2!>!B,2 :|2 !>!C2CC C2 z2 ||
[K:F] z8 | z4 !p!(c4 |: (d4) A2d2 | .c4) (.A2.F2) | C8- | C2 z2 !pp!(F2A2) | !>!D4 !>!C4 | (F4 d4 |
E8- | E2) z2 !p!(c4 | (d4) B2d2 | .c4) (.B2.E2) | C8- | C2 z2 !pp!(E2G2) | !>!D4 !>!C4 | (E4 c4 |
A8- | A2) z2 !p!(c4 | (d4) A2d2 | .c4) (.A2.F2) | C8- | C2 z2 !pp!(F2A2) | !>!D4 !>!C4 | (F4 f4) |
f8- | f2 (.f2 .f2.f2) | !ff!!>!f4 !>!f4 | !>!e4 !>!d4 | !>!d8- | d2 (c2 A2F2) | !>!C4 !>!B4 | !>!A4 !>!G4 |1
F8- | F2 z2 !p!c4 :|2 F2 z2 !>!c4 | f2ff f2 z2 |]
`
  });

  add({
    id: 'bariton-mars-washington-post',
    group: 'Dünya marşları',
    title: 'Sousa · The Washington Post',
    tip: 'Ölçüyü ikiye say, sekizlikleri üçer üçer hisset. Trio baritonun rahat aralığındadır; ezginin arasına giren Sol-Fa♯-Sol cevapları basların sesidir, onları biraz öne çıkar.',
    bass: { tip: 'Ölçüyü ikiye say, sekizlikleri üçer üçer hisset. Trio baritonun rahat aralığındadır; ezginin arasına giren Fa-Mi-Fa cevapları basların sesidir, onları biraz öne çıkar.' },
    abc: String.raw`X:1
T:Sousa · The Washington Post
C:John Philip Sousa (1854–1932) · 1889
M:6/8
L:1/8
Q:3/8=120
K:G
% Kaynak: The Washington Post, March; piyano baskısı, Bosworth & Co., Leipzig 1895 (B. & Co. 3037; kamu malı); archive.org/details/washingtonpostma00john.
% Baskıdan Nota Akışı için yazıldı: sağ elin üst sesi, oktavla çift yazılan yerlerin alt oktavı; trionun sonunda ve sonrasında sol elin cevapları da var (bir oktav yukarıda).
!ff!d2 ^d !>!e3- | e2 _e d2 ^c | d2 ^d !>!e3- | e2 _e d2 ^c |
d2 ^d e2 _e | d2 ^c =c2 B | A2 z !>!d2 z | z2 !mf!d (d^cd) |:
e z z (!>!e3 | f) z z (!>!f3 | a) z z g3- | g2 !p!g gfe |
d z ^d e z _e | d2 d ddd | d z ^d e z _e | d2 d (d^cd) |
e z z (!>!e3 | f) z z (!>!f3 | a) z z g3- | g2 g gfg |
!ff!f2 f fg^g | a2 A AB^c | d z ^c d z c |1 d2 !mf!d (d^cd) :|2 d2 !ff!d D2 D |:
!ff!D3 F2 A | e3 e3 | e6- | e2 d dBd |
e6- | e2 c cAc | e6- | e2 d B2 G |
D3 F2 A | e3 e3 | e6- | e2 d dBd |
g3 (G2 A) | B3 G3 | A6 |1 G2 G GFE :|2 G2 !p!(G ^F2 G) |:
[K:C]E z (G ^F2 G | =F3 B,3 | C3 D3 | E2) (G ^F2 G) |
.E.G.c .e.c.G | (F3 B,3 | G6- | G2) (G ^F2 G) |
A z (A ^G2 A) | A z (A ^G2 A) | (A3 f3 | e2 ^c d2 A |
G) z (G ^F2 G) | A z (A B) z (G | c2) (G ^F2 G |1 G,2) (G ^F2 G) :|2 G,2 !ff!(g ^f2 g |:
G2) (G ^F2 G | G,2) (g ^f2 g | G2) (G ^F2 G | G,2) (g ^f2 g |
G2) G ^G2 G | A2 A ^A2 A | B2 z !>!g2 z | z2 !ff!(G ^F2 G |
E) z (G ^F2 G | =F3) B,3 | C3 D3 | E2 (G ^F2 G) |
.E.G.c .e.c.G | F3 B,3 | G6- | G2 (G ^F2 G) |
A z (A ^G2 A) | A z (A ^G2 A) | A3 f3 | e z ^c d z A |
G z (G ^F2 G) | A z A B z G |1 c2 (G ^F2 G | G,2) (g ^f2 g :|2 c2) (G ^F2) !>!B | !>!c2 z !>!c2 z |]
`
  });

  add({
    id: 'bariton-mars-thunderer',
    group: 'Dünya marşları',
    title: 'Sousa · The Thunderer (bariton partisi)',
    tip: 'Sousa\'nın bando baskısındaki bariton partisi: ilk bölümde ezgiye karşı ses, trioda ezginin kendisi. Re-Fa♯-La, Re-Sol-Si diye açılan akorlarda son notaya yaslan.',
    bass: { tip: 'Sousa\'nın bando baskısındaki bariton partisi: ilk bölümde ezgiye karşı ses, trioda ezginin kendisi. Do-Mi-Sol, Do-Fa-La diye açılan akorlarda son notaya yaslan.' },
    abc: String.raw`X:1
T:Sousa · The Thunderer (bariton partisi)
C:John Philip Sousa (1854–1932) · 1889
M:2/2
L:1/4
Q:1/2=120
K:G
% Kaynak: The Thunderer, March; bando partileri, Baritone (sol anahtarı), Carl Fischer, New York 1889 (kamu malı); archive.org/details/imslp-thunderer-sousa-john-philip, s. 23.
% Baskıdan Nota Akışı için yazıldı; aynı baskının fa anahtarlı bariton partisiyle (s. 24) nota nota karşılaştırıldı.
!ff!d3 ^c | =c3 B | A G F E | D z z2 ||
!mf!G z D z | G z D z | G z D z | G !>!d !>!e !>!^e |
f4 | z !>!d !>!=e !>!f | g4- | g d B G |
G z D z | G z D z | G z D z | G d B G |
e z A z | e z A z | d z !ff!(d2 | D) z z2 ||
!ff!z D E F | G3/2 A/ B A | G A B c | d3 z |
!>!c3/2 B/ A G | F4 | !>!d3/2 c/ B A | G4 |
z D E F | G3/2 A/ B A | G A B c | d3 z |
^c3/2 B/ A ^G | =G F G E | D z !ff!(d2 | D) z z2 ||
G z G z | z (D F A | d4) | z (D G B |
d4) | z (D G B | d3/2) e/ f3/2 e/ | d c B A |
G z G z | z (D F A | d4) | z (D G B |
d4) | z (D F A) | G F E D | G !>!B !>!d !>!B |
!fff!D4- | D E F D | G4- | G F E _E |
D2 D3/2 D/ | E D G3/2 E/ | F4- | F2 D2 |
D4- | D E F D | G4- | G F E _E |
D2 B3/2 G/ | F2 F2 | G F E D | G2 G2 |:
[K:C]!mf!(e4 | f2 g2) | e4- | e3/2 (G/ c3/2 e/) |
A3/2 (A/ d3/2 f/) | B3/2 (B/ d3/2 g/) | e4- | e2 G2 |
(e4 | f2 g2) | e4- | e3/2 (G/ c3/2 e/) |
A3/2 (A/ d3/2 f/) | B3/2 (B/ d3/2 g/) |1 !>!c !>!B !>!A !>!G | !>!F !>!E !>!F !>!D :|2 !>!c !>!d !>!e !>!d | !>!c !>!B !>!A !>!_A |:
!ff!G z z2 | z (G/A/ B) (B/c/ | d) (B/c/ d) (e/^f/ | g) z z2 |
z4 | z (B,/^C/ ^D) (D/E/ | ^F) (^D/E/ F) (^G/^A/ | B) z z2 |
z4 | !>!G !>!G z2 | z4 | !>!^c !>!c z2 |
z4 | !>!d !>!A !>!B !>!A | !>!G !>!F !>!E !>!D | !fff!(e4 |
f2 g2) | e4- | e3/2 (G/ c3/2 e/) | A3/2 (A/ d3/2 f/) |
B3/2 (B/ d3/2 g/) | e4- | e2 G2 | (e4 |
f2 g2) | e4- | e3/2 (G/ c3/2 e/) | A3/2 (A/ d3/2 f/) |
B3/2 (B/ d3/2 g/) |1 !>!c !>!d !>!e !>!d | !>!c !>!B !>!A !>!_A :|2 !>!c !>!B !>!A !>!G | !>!c z !>!c z |]
`
  });

  add({
    id: 'bariton-mars-semper-fidelis',
    group: 'Dünya marşları',
    title: 'Sousa · Semper Fidelis (bariton partisi)',
    tip: 'Sousa\'nın bando baskısındaki bariton partisi. Girişten sonraki bölümde uzun notalarla kornetlerin altından ayrı bir ezgi söylersin; trionun başında ise yürüyen sekizlikleri eşit ve hafif çal.',
    abc: String.raw`X:1
T:Sousa · Semper Fidelis (bariton partisi)
C:John Philip Sousa (1854–1932) · 1888
M:6/8
L:1/8
Q:3/8=120
K:D
% Kaynak: Semper Fidelis March; bando partileri, Baritone (sol anahtarı), Carl Fischer, New York 1888 (kamu malı); archive.org/details/imslp-fidelis-sousa-john-philip, s. 19.
% Baskıdan Nota Akışı için yazıldı. Trio öncesindeki 8 ölçülük davul solosu yazılmadı.
!ff!!>!A z z !>!a2 (f/^d/ | e2) c A2 z | !>!A z z !>!a2 (f/^d/ | e2) c A2 B |
c2 d e2 f | g2 f e2 d | c2 d c2 B | A2 ^G A2 B |:
!f!!>!c2 z !>!c3- | c3 A3 | (F3 B3 | A3 F3) |
(G3 d3 | c3 B3) | (A3 f3 | e3 d3) |
c2 z !>!c3- | c3 A3 | (F3 B3 | A3 F3) |
E z z z3 | z6 | z2 !ff!!>!f edB |1 A2 ^G A2 B :|2 z AB cde |:
!ff!!>!f3 !>!a3 | !>!B3 !>!c3 | {f}e2 d d3- | ddf dfd |
e2 e e3- | ece cec | d2 d d3- | dAB cde |
!>!f3 !>!a3 | !>!B3 !>!c3 | {f}e2 d d3 | !f!(^G6 |
A6) | FAF DFD | A,2 z A2 A |1 dAB cde :|2 d2 z d2 z |:
[K:G]!mf!.G.B.c .d.e.f | g2 z d2 z | GBc def | g2 z d2 z |
GBc def | g2 z d2 z | DFG ABc | ded cBA |
GBc def | g2 z d2 z | GBc def | g2 z d2 z |
GBc def | g2 z d2 z | GBc def | ged cBA :|
!ff!!>!d3 !>!g3 | !>!B3 B2 B | !>!B3 !>!d3 | G3 G2 G |
B3 G2 B | d3 g3 | !>!f3- f2 e | d3 d2 d |
d3 g3 | B3 B2 B | B3 d3 | G3 DGB |
d3 B2 d | g2 z (f3 | (g6) | G2) !>!B !>!d2 !>!g |:
!ff!f6- | fed cBA | G6- | G2 D GAB |
c6- | cAc edc | B6- | BDG Bdg |
f6- | fed cBA | G6 | !>!G6 |
DGB dGB | ded c2 d | g2 G B2 d |1 G2 !>!B !>!d2 !>!g :|2 G2 z z3 |]
`
  });

  add({
    id: 'bariton-mars-alte-kameraden',
    group: 'Dünya marşları',
    title: 'Teike · Alte Kameraden (Eski Silah Arkadaşları)',
    tip: 'Trionun ezgisi (Fa-Sol-La-Si♭) bandoda eufonyum ve baritonundur: uzun notaları bağlı ve sıcak söyle. Pesteki La ve Re için dudağını gevşet, havayı yavaşlatma.',
    bass: { tip: 'Trionun ezgisi (Mi♭-Fa-Sol-La♭) bandoda eufonyum ve baritonundur: uzun notaları bağlı ve sıcak söyle. Pesteki Sol ve Do için dudağını gevşet, havayı yavaşlatma.' },
    abc: String.raw`X:1
T:Teike · Alte Kameraden (Eski Silah Arkadaşları)
C:Carl Teike (1864–1922) · 1889
M:2/2
L:1/8
Q:1/2=112
K:F
% Kaynak: Alte Kameraden, Marsch; piyano baskısı, Friedrich Mörike Nachf., Stettin (kamu malı); archive.org/details/imslp-kameraden-teike-carl.
% Baskıdan Nota Akışı için yazıldı: ezgi si♭ çalgılar için aktarıldı; ikinci bölümün ilk yarısı sol eldeki bas ezgisidir. "D.C. al Fine" (baştan "Fine" yazan yere) yazılmadı.
!f!F2 z2 C=B,CF | A2 z2 FEFA | c2 cc c2 c2 | c2 z2 z4 |:
!p!A2 z2 A2 z2 | A2 z2 A^GAB | c2 z2 c2 z2 | c2 z2 c=Bce |
f2 z2 e2 z2 | d2 z c =B2 z c | e8- | e2 z2 z4 |
G2 z2 G2 z2 | G2 z2 G^FGA | B2 z2 B2 z2 | B2 z2 BABc |
e2 z2 d2 z2 | c2 z G ^F2 z G | A8- | A2 z2 z4 |
!mf!A2 z2 A2 z2 | A2 z2 A^GAB | c2 z2 c2 z2 | c2 z2 c=Bce |
f2 z2 e2 z2 | d2 z c A2 z F | G8- | G2 z2 z4 |
{G=Bd}g2 z2 G^FG=B | d2 z2 =B2 z2 | {Gce}g2 z2 G^FGc | e2 z2 c2 z2 |
!f!G^FG^G AGA^A | =B2 z2 g2 z2 | c8- |1 c2 z2 z4 :|2 c2 z2 C3 C |:
C4 B4 | A4 G4 | ^F2 z G A2 G2 | C2 z2 C3 C |
C4 A4 | G4 F4 | E2 z F G2 F2 | C2 z2 C3 C |
G2 z2 C4- | C2 z2 C3 C | A2 z2 C4- | C2 z2 C3 C |
c2 z =B _B2 z A | G2 z F E2 z D | !>!C2 cd e2 d2 | c2 B2 A2 G2 |
!p!{G}FE F z {G}FE F z | {G}FE F z {G}FEFG | F2 EE E2 E2 | E4 z4 |
{E}D^C D z {E}DC D z | {E}D^C D z {E}DCDE | D2 CC C2 C2 | C2 =B,C ^CD^DE |
{G}FE F z {G}FE F z | {G}FE F z {G}FEF^F | G2 DD D2 D2 | D4 z4 |
!f!{E}D^C D z DEFG | ACFA c4 | {c}BA B z {F}ED E z |1 F2 z2 C3 C :|2 F2 z2 F^FGA ||
[K:Bb] !f!B2 z2 z4 | z4 !p!F3 F |: F4 G4 | A4 B4 |
d8- | d2 z2 c3 c | B2 (D2 ^C2 D2) | G4 F4 |
A,8- | A,2 z2 F3 F | F4 G4 | A4 B4 |
c8- | c2 z2 B3 B | A2 (C2 =B,2 C2) | G4 F4 |
D8- | D2 z2 F3 F | F4 G4 | A4 B4 |
d8- | d2 z2 d3 d | d2 (B2 A2 B2) | c4 B4 |
G8- | G2 z2 G3 _G | F8- | F2 (A2 c2 g2) |
f8- | f2 (d2 B2 G2) | ({G}F2 =E2 F2 A2) | d4 c4 |
B8- |1 B2 z2 F3 F :|2 B2 FF F2 F2 ||
!f!e2 z2 e2 z2 | e2 z2 e2 z2 | (e6 A2) | c4 F3 F |
d2 z2 d2 z2 | d2 z2 d2 z2 | (d6 F2) | B4 z4 |
F3 G A3 B | c3 d e3 b | a6 g2 | (e2 c2 A2 G2) |
F3 A B3 c | d3 A B3 g | f6 =e2 | (g2 f2 d2 B2) |
e2 z2 e2 z2 | e2 z2 e2 z2 | (e6 A2) | c4 F3 F |
d2 z2 d2 z2 | d2 z2 d2 z2 | (d6 F2) | B4 z4 |
G3 =B c3 d | e3 =B c3 g | f2 z d d2 d2 | d2 (3(BcB) A2 G2 |
F4 ^F4 | G4 A4 | B2 BB B2 B2 | B2 z2 z4 |]
`
  });

  add({
    id: 'bariton-mars-liberty-bell',
    group: 'Dünya marşları',
    title: 'Sousa · The Liberty Bell (Özgürlük Çanı)',
    tip: 'Monty Python dizisinin jenerik müziği olarak da bilinir. İkinci bölüm uzun soluklu bir ezgidir, iki ölçüyü tek nefese sığdır; ara bölümde pesteki cevapları basların gücüyle çal.',
    abc: String.raw`X:1
T:Sousa · The Liberty Bell (Özgürlük Çanı)
C:John Philip Sousa (1854–1932) · 1893
M:6/8
L:1/8
Q:3/8=120
K:G
% Kaynak: The Liberty Bell, March; piyano baskısı, The John Church Company, Cincinnati 1893 (kamu malı); archive.org/details/imslp-bell-sousa-john-philip.
% Baskıdan Nota Akışı için yazıldı: ezgi si♭ çalgılar için aktarıldı, "8va" işaretleri ve son bölümün oktavı aşağı alındı, ikinci bölümün tiz ölçüleri bir oktav kalına yazıldı. Triodan sonraki ara bölümde basların cevabı ile üstteki ezgi tek seste birleşir.
!ff!(g2 f e2 _e | d2 ^c =c2 B) | .A.B.c B2 A | D2 z z2 d |:
!p!B z B B^AB | g z d d z B | c2 c c2 d | e3- e2 c |
!p!A z A A^GA | f z e e z c | B z B B z c | d3- d2 d |
B z B B^AB | b z g g z d | ^c z a a z a | a3- a2 g |
!f!!>!(f z a a^ga) | !>!(e z a a^ga) | !>!d z ^c !>!d z c |1 d3 d3 :|2 d3 !>!c3 |:
!p!(B^AB e2 d | B3 G3) | (E3 A3 | G3-) G2 G |
(ABc f2 e) | d3 g3 | f3 e3 | d3- d2 d |
(E z E {F}E^DE) | F3 F3 | G2 G ({B}AGA) | B3- B2 B |
{B}A z G e z c | B3 G3 | A3 F3 |1 G3- G2 d :|2 G3- G2 G ||
[K:C] !p!(e3 f3 | ^f3 g3) | !>!e z e e z ^d | e3- e2 G |
(e3 f3 | ^f3 g3) | !>!f z f f z e | f3- f2 e |
(d3 ^c3 | d2) (G ^F2 G) | (e3 ^d3 | e2) (G ^F2 G) |
B3 d3 | (c2 d) (A2 c) | !f!(B2 c) (A2 B) | (G2 A) (F2 G) |
(e3 f3 | ^f3 g3) | e z e e z ^d | e3- e2 G |
(e3 f3 | ^f3 g3) | f z f f z e | f3- f2 e |
!>!(d3 ^c3 | d2) (G ^F2 G) | (e3 ^d3 | e2) (G ^F2 G) |
!f!(A3 f3) | (e2 c d2 B) | c6- | c2 !ff!.C .C.B,.A, |:
!>!^G,2 .f .f.e.d | c2 .C .C.B,.A, | !>!^G,2 .f .f.e.d | c2 .C .C.B,.A, |
!>!^G,2 .f .f.e.d | c2 c dcd | e2 z e2 z | e2 .E .E.D.C |
!>!B,2 .a .a.g.f | e2 .E .E.D.C | !>!B,2 .a .a.g.f | e2 .E .E.D.C |
!>!B,2 .a .a.g.f | e2 e ^fef | g2 z g2 z | g2 .G, .G,.G,.G, |
_A,2 _E C2 !>!^F | !>!G2 !>!d !>!g3 | _A,2 _E C2 !>!^F | !>!G2 !>!d !>!g3 |
!>!^f6 | !>!g6 | !>!_a6 | g3 !>!f3 ||
!ff!!>!e3 !>!f3 | !>!^f3 !>!g3 | !>!e z e e z ^d | e3- e2 G |
!>!e3 !>!f3 | !>!^f3 !>!g3 | f z f f z e | f3- f2 e |
!>!d3 !>!^c3 | d2 (G ^F2 G) | !>!e3 !>!^d3 | e2 (G ^F2 G) |
!>!B3 !>!d3 | (c2 d) (A2 c) | !>!(B2 c) !>!(A2 B) | (G2 A) (F2 G) |
!>!e3 !>!f3 | !>!^f3 !>!g3 | !fff!!>!e z e e z ^d | e3- e2 G |
!>!e3 !>!f3 | !>!^f3 !>!g3 | !f!!>!f z f f z e | f3- f2 e |
!>!d3 !>!^c3 | d2 (G ^F2 G) | !>!e3 !>!^d3 | e2 (G ^F2 G) |
!>!A3 !>!f3 | !>!(e2 c) !>!(d2 B) |1 c6- | c2 .C .C.B,.A, :|2 c6- | c2 z !>!c2 z |]
`
  });

  add({
    id: 'bariton-mars-gladyatorler',
    group: 'Dünya marşları',
    title: 'Fučík · Gladyatörlerin Girişi (op. 68)',
    tip: 'Sirk müziği olarak tanınır. İkinci bölüm basların ezgisidir, sağlam ve vurgulu çal; trioda uzun notalarla yavaş yavaş yükselen ezgi için solukları önceden işaretle.',
    abc: String.raw`X:1
T:Fučík · Gladyatörlerin Girişi (op. 68)
C:Julius Fučík (1872–1916) · 1897
M:2/2
L:1/8
Q:1/2=112
K:C
% Kaynak: Entry of the Gladiators, March of Triumph; piyano baskısı, Hawkes & Son, London 1903 (H. & S. 3742; kamu malı); archive.org/details/IMSLP139233PMLP86290FUCIKEntryOfTheGladiatorsMarch.
% Baskıdan Nota Akışı için yazıldı: marşın ilk bölümü bir oktav aşağıda; girişteki inişler, ikinci bölüm ve trionun ara bölümü sol eldeki ezgidir. Baskıdaki Fa majör triodan sonra başa dönülmez.
!f!!>!e6 ee | !>!e6 ee | (e_ed_d c=B_BA | _AG_GF E_ED^C) |
!>!^f6 ff | !>!^f6 ff | (^f=fe_e d_dc=B | _BA_AG ^F=F=E^D) |
!ff!!>!g6 gg | !>!g6 gg | !mf!(G,^G,A,^A, B,C^CD | ^DEF^F G^GAB) |:
!ff!.c2 .B2 ._B._c._B.=A | ._A2 .G2 !>!(^F2 G2) | .=A2 ._A2 .G._A.G.^F | .=F2 .E2 (^D2 E2) |
G z .F.F !>!(^C2 D2) | G z .F.F !>!(^C2 D2) | (B,C^CD ^DEF^F | G^GAB) (A2 =G2) |
.c2 .B2 ._B._c._B.=A | ._A2 .G2 !>!(^F2 G2) | .=A2 ._A2 .G._A.G.^F | .=F2 .E2 (^D2 E2) |1
^D2 .D.D (^F2 B,2) | .G.A.G.^F (E2 B,2) | B2 !>!B!>!B !>!B2 !>!B2 | .B._B.A._A .G.^F!>!=F!>!D :|2
D2 DD (A2 D2) | _E2 EE !>!_B4 | .=B.d.^c.=c B2 A2 | G2 !>!G!>!G !>!G!>!F!>!E!>!D |:
!ff!C6 G,2 | C2 =B,C ^CD^DE | F6 E2 | D6 z2 |
A6 G2 | FGFE DEFD | !>!C6 E2 | !>!G,6 z2 |
C6 G,2 | C2 B,C DEFG | ^F6 !>!A2 | !>!c4 (B2 c2) |
!>!e4 !>!c4 | !>!d4 !>!G4 | c z .B.A .G.F.E.D |1 C2 z2 !>!G,4 :|2 C z .c.c .c2 z2 ||
[K:F] !f!(F6 E2) | (D2 C2) (DCDE) | !mf!(F6 E2) | (D2 C2) (DCDE) |
!p!(A,8 | B,4 =B,4) | (C8 | D4 E4) | (F8 | _E4 _D4) | C8- | C4 !>!C4 |
(D8 | B4) B4 | (A8 | G4 F4) | (A8 | G4 ^F4) | (A4 G4 | E4 D2 _D2) |
!mf!(A8 | B4 =B4) | (c8 | d4 e4) | (f8 | g4 ^g4) | (a8 | f4) f4 |
(_a8 | g4 f4) | !>!d4 !>!c4 | !>!A4 !>!F4 | G4 D4 | E4 G4 | F8- | F2 AA A2 A2 ||
!mf!(A,2 A,=B, C^CD^D | E) z .E2 .^C2 .A,2 | F2 (ED) (^CD).E.C | .A,2 {C}.B,2 A,4 |
(C2 C^C DEF^F | G) z .G2 .E2 .C2 | _B2 (^FA) .G2 .C2 | B2 (^FA) .G2 .C2 |
C^CD^D EF^FG | !>!^G2 !>!A2 !>!_B2 !>!=B2 || !fff!A8 | B4 =B4 |
c8 | d4 e4 | (f8 | ._e4 ._d4) | c8- | c4 c4 |
d8 | b4 b4 | a8 | g4 f4 | a8 | g4 ^f4 |
!>!a4 !>!g4 | !>!e4 !>!d2 !>!_d2 | {Cc}A8 | B4 =B4 | c8 | d4 e4 |
f8 | g4 ^g4 | (a8 | f4) f4 | !>!f8 | !>!e4 !>!d4 |
!>!d4 !>!c4 | !>!f4 !>!A4 | c8- | c4 c4 | f2 !>!(eg) f2 !>!(eg) | f2 z2 !>!f2 z2 |]
`
  });

  add({
    id: 'bariton-vaccai-ders-1',
    group: 'Kolay parçalar',
    title: 'Vaccai · 1. Ders: Gam (Metodo pratico)',
    tip: 'Şan dersi: gamın her notası bir sonrakine boşluk bırakmadan bağlansın, yalnız suslarda nefes al. Dört ölçüyü aynı hava hızıyla çal; Fa♯ 2., Si♭ 1. pistondur.',
    bass: { tip: 'Şan dersi: gamın her notası bir sonrakine boşluk bırakmadan bağlansın, yalnız suslarda nefes al. Dört ölçüyü aynı hava hızıyla çal; Mi 2., La♭ 1. pistondur.' },
    abc: String.raw`X:1
T:Vaccai · 1. Ders: Gam (Metodo pratico)
C:Nicola Vaccai (1790–1848) · Metodo pratico di canto, 1832, Lezione I: "Manca sollecita"
M:4/4
L:1/4
Q:1/4=66
K:C
% Kaynak: Mutopia Project, "Lesson I, The Diatonic Scale" (Mutopia-2019/07/12-2245), dizen "Anonymous", CC0;
% dayandığı baskı: Practical Vocal Method for Alto, Baritone, G. Schirmer, New York 1894 (IMSLP 38823).
% Ses partisinin tamamı, piyano eşliği yok. Baskıda la majör; burada do majör okunur (küçük üçlü tiz), si bemol majör duyulur.
% Kaynağın MIDI dosyasıyla nota nota karşılaştırıldı.
C2 D E | F G A z | D2 E ^F | (G A) _B z |
d2 c _B | A G F z | A2 G F | (E D) C z |
C2 D E | (F G) A B | c2 d3/ d/ | e2 z2 |
e2 d c | (B A) G F | E2 D3/ D/ | C2 z2 |]
`
  });

  add({
    id: 'bariton-bishop-home-sweet-home',
    group: 'Kolay parçalar',
    title: 'Bishop · Home, Sweet Home',
    tip: 'Noktalı dörtlüğü tam say, ardındaki sekizlik kısa kalsın. Bağlı La ve Fa üç vuruş sürer: önce sonuna kadar tut, sonra nefes al.',
    bass: { tip: 'Noktalı dörtlüğü tam say, ardındaki sekizlik kısa kalsın. Bağlı Sol ve Mi♭ üç vuruş sürer: önce sonuna kadar tut, sonra nefes al.' },
    abc: String.raw`X:1
T:Bishop · Home, Sweet Home
C:Henry Rowley Bishop (1786–1855) · Clari operasından, 1823
M:4/4
L:1/8
Q:1/4=84
K:F
% Kaynak: OpenScore Lieder Corpus, "Home, Sweet Home" (lc6486038), CC0, dizen OpenScore gönüllüleri; dayandığı baskı:
% Goulding, D'Almaine & Co., Londra, "Fifth Edition". Birinci kıta ve nakarat; piyano ve öteki kıtalar yok.
% Baskıda 2/4 ve mi majördür. Kolay okunsun diye süreler iki katı, 4/4 yazıldı; burada fa majör okunur, mi bemol majör duyulur.
% Sondaki do-re'de uzatma işaretli sol'ün trili ve küçük notaları yazılmadı. Bağlar baskıdaki hece bağlarıdır.
% Notalar baskının taramasıyla (https://archive.org/details/imslp-sweet-home-bishop-henry-rowley) gözle, OpenScore dizgisiyle
% nota nota karşılaştırıldı: 71 notanın hepsi aynı. Mutopia'daki ayrı dizgi (Stan Sanderson, CC0) de aynı ezgiyi verir.
F2 | (A3B) B3c | c3A A4 | (B3A) B2 G2 | A4- A2 FF |
(A3B) B3c | c4 A2 c2 | (B3A) B2 G2 | F4- F2 c2 |
(f3e) {e}d3c | c4 A2 c2 | (B3A) B2 G2 | A4- A2 c2 |
(f3e) {e}d3c | c4 A2 c2 | c2 B4 G2 | F8 |
c8 | !>(!(B4 G4)!>)! | !wedge!F4 !wedge!G4 | A4- A2 c2 |
(f3e) {e}d3c | (c4 A2) c2 | (c2 d2) B2 !fermata!G2 | F4- F2 |]
`
  });

  add({
    id: 'bariton-swing-low',
    group: 'Kolay parçalar',
    title: 'Geleneksel · Swing Low, Sweet Chariot',
    tip: 'Uzatma işaretli uzun notalarda (1 ve 5. ölçü) biraz bekle, sonra yürü. 2. ölçüde Mi (1-2) kısa, bağlı Re (1-3) uzundur; Re için havanı yavaşlat ama kesme. Nefesini 4. ve 8. ölçüdeki uzun notalardan sonra al.',
    bass: { tip: 'Uzatma işaretli uzun notalarda (1 ve 5. ölçü) biraz bekle, sonra yürü. 2. ölçüde Re (1-2) kısa, bağlı Do (1-3) uzundur; Do için havanı yavaşlat ama kesme. Nefesini 4. ve 8. ölçüdeki uzun notalardan sonra al.' },
    abc: String.raw`X:1
T:Geleneksel · Swing Low, Sweet Chariot
C:Siyah Amerikalıların dinî halk ezgisi (spiritual) · ilk baskısı 1872
M:4/4
L:1/8
Q:1/4=72
K:G
% Kaynak: Jubilee Songs: Complete, Theodore F. Seward'ın (1835–1902) notaya aldığı biçim, Biglow & Main, New York 1872, s. 29
% (https://archive.org/details/jubileesongscomp00sewa; telif süresi dolmuş). Üst ses baskıdan Nota Akışı için yazıldı.
% Baskı 2/4'lüktür ve onaltılıklarla yazılıdır; burada bütün süreler iki katına çıkarıldı, ölçü 4/4 oldu. Asıl ton fa majör;
% burada sol majör okunur, fa majör duyulur. Kıtaya birinci sözlerin ritmi alındı. Baştan çalınan nakarat açık yazıldı.
% Kaynak 2 (karşılaştırma): MuseScore 4849885 ve 5614569 (PDMX arşivi); ayrıldıkları yerlerde 1872 baskısı izlendi.
|: B2 !fermata!G4 B2 | G3 G (E D3) | GG GG Bd d2 | d8 |
d2 !fermata!B4 d2 | G3 G (E D3) | GG GG BB A2 | G6 B2 |
d G2 E G2 GG | GG G2 (E D3) | GG GG Bd d2 | d6 d2 |
(ed) B2 B2 G2 | GG GG (E D3) | GG GG BB A2 | G8 :|
B2 !fermata!G4 B2 | G3 G (E D3) | GG GG Bd d2 | d8 |
d2 !fermata!B4 d2 | G3 G (E D3) | GG GG BB A2 | G6 z2 |]
`
  });

  add({
    id: 'bariton-giordani-caro-mio-ben',
    group: 'Kolay parçalar',
    title: 'Giordani · Caro mio ben',
    tip: 'Ağır ve bağlı bir aryadır: noktalı sekizlikleri tam say, ardından gelen onaltılık kısa ama yumuşak olsun. 4. ölçüde Do\'dan kalın Si\'ye (2. piston) inerken dudağını gevşet, havanı kesme. Uzatma işaretli uzun Sol\'ler için nefes sakla.',
    bass: { tip: 'Ağır ve bağlı bir aryadır: noktalı sekizlikleri tam say, ardından gelen onaltılık kısa ama yumuşak olsun. 4. ölçüde Si♭\'den kalın La\'ya (2. piston) inerken dudağını gevşet, havanı kesme. Uzatma işaretli uzun Fa\'lar için nefes sakla.' },
    abc: String.raw`X:1
T:Giordani · Caro mio ben
C:Giuseppe Giordani (1751–1798) adıyla bilinir · Arya, 1780'ler
M:4/4
L:1/8
Q:1/4=56
K:C
% Kaynak: Mutopia, "Caro Mio Ben", dizgi: Peter Chubb, lisans: CC0 1.0; kaynağı Boosey & Hawkes baskısı, 1903
% (https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=22). Ses partisinin tamamı; piyanonun girişi, kapanışı ve ortadaki bir ölçülük
% arası yok. Kaynakta re majör; burada do majör okunur, si bemol majör duyulur. Sona yakın uzatmalı notadaki süsleme kadansı
% alınmadı. Mutopia'nın MIDI dosyasıyla ve ayrı bir dizgiyle ("24 Arie antiche" sürümü, MuseScore 5906200) nota nota karşılaştırıldı.
!p!c2 B3/2A/ | G4 A2 G3/2F/ | E4 F2 ED | G4 (C2{DC} B,)C |
(E2 D2) z4 | z4 A2 G3/2F/ | E4 F2 ED | (Gc)(CF) (E2 D3/2)C/ |
C4 z4 | z4 G2 AB | !<(!A4 A2 Bc!<)! | B4 !f!!>!d2 cB |
(A^F)(Gc) B2 (A3/2G/) | G4 A2 G3/2F/ | E2 z2 G2 FE | (E2 D2) c2 ^FF |
(!fermata!G4 c2) B3/2A/ | G4 A2 G3/2F/ | E4 F2 ED | (Gc)(CF) (E2 D3/2)C/ |
C4 !p!{FG}A2 G3/2F/ | E2 z2 {FG}A2 G3/2F/ | E2 z2 c2 BA | (!fermata!G4 c2) z2 |
E4 D3 C | C4 |]
`
  });

  add({
    id: 'bariton-tosti-malia',
    group: 'Kolay parçalar',
    title: 'Tosti · Malìa',
    tip: 'Şarkı 3/4\'lüktür ve her cümle birinci vuruşta bir susla başlar: nefesi orada al, dört ölçüyü tek solukta bağla. 9-11. ölçülerde Sol\'den Sol♯\'e geçerken yalnız pistonlar (2-3) değişir, havan aynı kalır.',
    bass: { tip: 'Şarkı 3/4\'lüktür ve her cümle birinci vuruşta bir susla başlar: nefesi orada al, dört ölçüyü tek solukta bağla. 9-11. ölçülerde Fa\'dan Fa♯\'e geçerken yalnız pistonlar (2-3) değişir, havan aynı kalır.' },
    abc: String.raw`X:1
T:Tosti · Malìa
C:Francesco Paolo Tosti (1846–1916) · İtalyan salon şarkısı, 1887
M:3/4
L:1/4
Q:1/4=138
K:C
% Kaynak: F. Paolo Tosti, "Malìa, melodia", G. Ricordi & C., Milano 1887, No. 1, baskı no. 52291 (Toronto Üniversitesi taraması,
% https://archive.org/details/otufm-01-8-124); telif süresi dolmuş baskıdan Nota Akışı için yazıldı. Ses partisinin tamamı;
% iki kıtanın ezgisi aynı olduğu için tekrar işareti kondu. Piyanonun girişi, dört dizelik arası ve kapanışı yok.
% Baskıda fa majör; burada do majör okunur, si bemol majör duyulur. Kaynaktaki çift diyezli nota (11. ölçü) sol natürel yazıldı.
% Ayrı bir dizgiyle (MuseScore 4992991, kamu malı işareti, PDMX arşivi) nota nota karşılaştırıldı: birinci kıta aynı.
|: !p!z C C | D D D | D C D | E2 E |
z E E | F F F | F E F | G3 |
!<(!z G G | ^G G G!<)! | !>(!^G =G ^G!>)! | !p!B2 A |
!>(!z =G F | E G E!>)! | E D E | C2 z |
!p!z E E | E ^F G | A G ^F | G2 G |
!<(!z G G | G A B | c B A | B3!<)! |
!f!z B B | .c .B .A | .c .B .A | !>!c2 A |
!p!z A A | B A G | B A G | G3 |
z G G | A G F | A G F | E2 E |
z C C | E D C | E !tenuto!D- D/C/ | C2 z :|
`
  });

  add({
    id: 'bariton-holst-thaxted',
    group: 'Kolay parçalar',
    title: 'Holst · Jüpiter: Thaxted ilahisi (Gezegenler)',
    tip: 'Cümleler dört ölçüdür: nefesi uzun notadan sonra, iki sekizlikten önce al. Ortada ezgi kalın Do ve Re\'ye iner; orada dudağını gevşet, havanı azaltma.',
    bass: { tip: 'Cümleler dört ölçüdür: nefesi uzun notadan sonra, iki sekizlikten önce al. Ortada ezgi kalın Si♭ ve Do\'ya iner; orada dudağını gevşet, havanı azaltma.' },
    abc: String.raw`X:1
T:Holst · Jüpiter: Thaxted ilahisi (Gezegenler)
C:Gustav Holst (1874–1934) · "Jüpiter"in orta ezgisi (Op. 32), ilahi biçimi, 1921
M:3/4
L:1/8
Q:1/4=80
K:C
% Kaynak: Mutopia Project, "Thaxted" (Mutopia-2005/01/18-527), dizgi Peter Chubb, CC0; dayandığı baskı: Methodist
% Hymnbook 1933, No. 900. Holst bu ilahiyi 1921'de, Gezegenler'deki "Jüpiter"in orta ezgisinden kendi yazdı.
% Yalnız ezgi alındı, piyano eşliği yok. Notalar baritonun okuduğu gibi do majör; si bemol majör duyulur, kaynaktaki ton da odur.
% Kaynağın MIDI dosyasıyla nota nota karşılaştırıldı: 89 notanın hepsi (ses ve süre) aynı.
(EG) | A3c B>G | (cd) c2 B2 | AB A2 G2 | E4 (EG) |
A3c B>G | (cd) e2 e2 | ed c2 d2 | c4 (GE) |
D3D CE | D2 G2 (GE) | D3D EG | A4 (AB) |
c>c B2 A2 | G2 c2 E2 | DC D2 E2 | G4 (EG) |
A3c B>G | (cd) c2 B2 | AB A2 G2 | E4 (EG) |
A3c B>G | (cd) e2 e2 | ed c2 d2 | c4 |]
`
  });

  add({
    id: 'bariton-tosti-sogno',
    group: 'Kolay parçalar',
    title: 'Tosti · Sogno',
    tip: '6/8\'i ölçüde iki büyük vuruş gibi say, sekizlikleri konuşur gibi eşit ve bağlı çal. Baştaki Do♯ (1-2-3) biraz tiz çıkar: dudağını gevşetip sesi yerine indir. Nefesi uzun notalardan sonraki suslarda al.',
    bass: { tip: '6/8\'i ölçüde iki büyük vuruş gibi say, sekizlikleri konuşur gibi eşit ve bağlı çal. Baştaki Si (1-2-3) biraz tiz çıkar: dudağını gevşetip sesi yerine indir. Nefesi uzun notalardan sonraki suslarda al.' },
    abc: String.raw`X:1
T:Tosti · Sogno
C:Francesco Paolo Tosti (1846–1916) · Salon şarkısı, 1886
M:6/8
L:1/8
Q:3/8=53
K:F
% Kaynak: OpenScore Lieder Corpus, "Sogno" (lc29748842), CC0, dizen OpenScore gönüllüleri
% (https://github.com/OpenScore/Lieder/tree/main/scores/Tosti%2C_Francesco_Paolo/_/Sogno).
% Ses partisinin tamamı, iki kıtası da açık yazıldı; piyanonun girişi ve kapanışı yok, kıtaların arasından üç sus ölçüsü çıkarıldı.
% Asıl ton sol bemol majör; burada fa majör okunur, mi bemol majör duyulur.
% Ayrı bir dizgiyle (MuseScore 4990978, kamu malı işareti, PDMX arşivi) nota nota karşılaştırıldı: aynı.
F2 ^C | EDD GFG | A2 A z F^C | EDE FAG |
G3- G!<(!AA | A^GA!<)! c=Bc | d2 c z !>(!cc | cB!>)!A AG3/2F/ |
F2 z z !p!AA | AGF EFG | A2 A- AAA | AGF {FG}FEF |
G3- G z z | !p!c3 A2 F | !<(!E3 E2 c!<)! | d3 c2 A |
c3 B3- | B2 z z !pp!FG | A3 C z F | A3 {GA}G2 F |
F3- F z z | z2 z F2 ^C | EDD GFG | A2 A z F^C |
!<(!EDE FAG!<)! | G3- G!<(!AA | A^GA!<)! c=Bc | d2 c z cc |
cBA AG3/2F/ | F2 z z !p!AA | AGF EFG | A2 A- AAA |
AGF FEF | G3- G z z | !pp!c3 A2 F | !<(!E3 E2 c!<)! |
d3 c2 A | c3 B3- | B z z !pp!F2 G | A3 C z F/F/ |
A3 {GA}G2 F | F3- F z z |]
`
  });

  add({
    id: 'bariton-holst-ill-love-my-love',
    group: 'Kolay parçalar',
    title: 'Holst · 2. Süit: Sözsüz Şarkı (I\'ll Love My Love)',
    tip: 'Uzun yayları tek nefeste çal: nefesi yaydan hemen önce, uzun notanın sonunda al. Mi hep natüreldir, donanımdaki bemole kanma.',
    bass: { tip: 'Uzun yayları tek nefeste çal: nefesi yaydan hemen önce, uzun notanın sonunda al. Re hep natüreldir, donanımdaki bemole kanma.' },
    abc: String.raw`X:1
T:Holst · 2. Süit: Sözsüz Şarkı (I'll Love My Love)
C:Gustav Holst (1874–1934) · Askerî Bando için 2. Süit, Op. 28 No. 2, 2. bölüm; ezgi: Cornwall halk ezgisi "I'll Love My Love"
M:4/4
L:1/8
Q:1/4=66
K:Gm
% Kaynak: "Second Suite for Military Band in F major", ilk baskı partileri, Boosey & Co., Londra 1922, H. 10472
% (https://archive.org/details/imslp-suite-for-military-band-op28-no2-holst-gustav; telif süresi dolmuş).
% Ezginin iki söylenişi: ilki solo klarnetin (kornet partisinde küçük notalarla), ikincisi solo kornetin satırıdır;
% si bemol çalgıların notası baritonunkiyle aynı yazılır. Bandoda bariton burada eşlik eder; ezgiyi çalması bu listenin
% seçimidir. Bağlar ve işaretler baskıdaki gibi; baştaki iki ölçülük giriş ve son üç eşlik ölçüsü alınmadı.
% Ayrı basılmış klarnet ve obua partileriyle karşılaştırıldı, notalar aynı.
!pp!(D2 | G2 GA BA G2) | (d=e f4) (dc | B3 G A2 A2 | G6) (D2 |
G2 GA BA G2) | (d=e f4) (f2 | g2 =ed c2 c2 | d6) (d=e |
f2 =ed g2 g2 | f2 =e2 d2) (dc | B2 G2 G2 G2 | F6) (D2 |
G3 A B3 c | d=e f2 g2) (dc | B4 A4) | G4 z2 !mp!(D2 |
G2 GA BA G2) | (d=e f4) (dc | B3 G A2 A2 | G6) (D2 |
G2 GA BA G2) | (d=e f4) (f2 | g2 =ed c2 c2 | d6) (d=e |
f2 =ed g2 g2 | f2 =e2 d2) (dc | B2 G2 G2 G2 | F6) (D2 |
G3 A B3 c | d=e f2 !fermata!g2) (dc | B4 A4 | G6) |]
`
  });

  add({
    id: 'bariton-bach-bist-du-bei-mir',
    group: 'Kolay parçalar',
    title: 'Bach (Stölzel) · Bist du bei mir (BWV 508)',
    tip: '8. ve 17. ölçüdeki noktalı ritmi koşturma: uzun nota dolu, onaltılık hafif. Do\'dan Fa\'ya inerken (3. ölçü) dudağını gevşet ama havanı kesme.',
    bass: { tip: '8. ve 17. ölçüdeki noktalı ritmi koşturma: uzun nota dolu, onaltılık hafif. Si♭\'den Mi♭\'e inerken (3. ölçü) dudağını gevşet ama havanı kesme.' },
    abc: String.raw`X:1
T:Bach (Stölzel) · Bist du bei mir (BWV 508)
C:Gottfried Heinrich Stölzel (1690–1749) · Anna Magdalena Bach'ın nota defterinden, 1725
M:3/4
L:1/8
Q:1/4=72
K:C
% Kaynak: Mutopia Project, "Aria: Bist du bei mir" (Mutopia-2007/07/08-257), dizgi Shamim Mohamed, CC0. Ezgi uzun süre
% Bach'ın sanıldı; Stölzel'in bir aryasıdır.
% İkinci kaynak: "Bist du bei mir", ses ve piyano, düzenleyen Johannes Doebber (1866–1921), R. Lienau, Viyana, S. 9707 B
% (https://archive.org/details/bistdubeimirgeis00stlz; telif süresi dolmuş). Bağlar bu baskıdaki hece bağlarıdır.
% Ses partisinin tamamı; piyano girişi yok. Defterdeki ton mi bemol majördür; burada do majör okunur, si bemol majör duyulur.
% İki kaynak nota nota karşılaştırıldı, aynı. 13. ve 40. ölçülerdeki tril yazılmadı (Mutopia onu açılmış olarak yazar);
% 18. ve 36. ölçülerin sonunda nefes için Mutopia'daki dörtlük sus duruyor (Lienau'da nota ölçü boyunca uzar).
G2 c3d | B4 z2 | c2 F2 F2 | F4 E2 |
zG (BG)(^FG) | DG (BG)(^FG) | C2 (A3B/c/) | B>A G>A D>^F |
G4 z2 | c2 (ec)(_BA) | A6 | f2 d3c |
B4 c2 | zc (ec)(Bc) | Gc (ec)(Bc) | F2 (d3e/f/) |
e>d c>d G>B | c4 z2 | e2 c3B | A4 z2 |
d2 G3A | (^F2 EF) D2 | zA (cA)(^GA) | EA (cA)(^GA) |
(D^C) D2 (B3/c//d//) | c>B A>B E>^G | A6 | D2 c3d |
B4 z2 | c2 F2 F2 | F4 E2 | zG (BG)(^FG) |
DG (BG)(^FG) | (CB,) C2 (A3/B//c//) | B>A G>A D>^F | G4 z2 |
c2 (ec)(_BA) | A6 | f2 d3c | B4 c2 |
zc (ec)(Bc) | Gc (ec)(Bc) | F2 (d3e/f/) | e>d c>d G>B |
c6 |]
`
  });

  add({
    id: 'bariton-burleigh-go-down-moses',
    group: 'Kolay parçalar',
    title: 'Burleigh · Go Down, Moses',
    tip: '4. ölçüdeki Sol♯ (2-3) önce kısa, sonra uzun gelir; vuruşu ayağınla say. 13 ve 14. ölçülerde onaltılık Do (0) çok kısadır, ağırlığı ardından gelen La\'ya (1-2) ver. 18. ölçüden sonra aynı ezgiyi daha güçlü çal, son La\'yı sonuna kadar tut.',
    bass: { tip: '4. ölçüdeki Fa♯ (2-3) önce kısa, sonra uzun gelir; vuruşu ayağınla say. 13 ve 14. ölçülerde onaltılık Si♭ (0) çok kısadır, ağırlığı ardından gelen Sol\'e (1-2) ver. 18. ölçüden sonra aynı ezgiyi daha güçlü çal, son Sol\'ü sonuna kadar tut.' },
    abc: String.raw`X:1
T:Burleigh · Go Down, Moses
C:Siyah Amerikalıların dinî halk ezgisi · düzenleyen Harry T. Burleigh (1866–1949), 1917
M:4/4
L:1/8
Q:1/4=66
K:Am
% Kaynak: OpenScore Lieder Corpus, "Go down, Moses (Let my people go!)", CC0, dizen OpenScore gönüllüleri
% (https://github.com/OpenScore/Lieder/tree/main/scores/Burleigh%2C_Harry_Thacker). Notalar, bağlar ve nüanslar için eski baskıyla
% ölçü ölçü karşılaştırıldı: The Celebrated Negro Spirituals, pes ses, G. Ricordi & Co., New York 1917, plaka 122335, s. 21–24
% (https://archive.org/details/celebratednegros01unse; telif süresi dolmuş): perdeler aynı, 17. ölçünün süresi baskıdan.
% Ses partisinin tamamı; piyanonun üç ölçülük girişi yok, iki kıta arasındaki üç sus ölçüsü çıkarıldı. Pes ses baskısı gibi sol
% minör duyulur, burada la minör okunur.
!p!E2 | c2 c2 B2 B2 | c2 c2 A4 | E2 E2 ^G G3 | A6 E2 |
c2 c2 B2 B2 | c2 c2 A4 | E2 E2 ^G G3 | A6 z2 |
!mf!A2 A6 | d2 !<(!d6!<)! | e4 e3 d | e2 (e3/2d/) (c/A3/2-) A2 |
(c/A3/2) (A4 c2) | (AG) !fermata!E4 z E | !p!E2 E2 ^G G3 | A6 z2 |
z4 z2 !f!E2 | c2 c2 B2 B2 | c2 c2 A4 | E2 E2 ^G G3 | A6 E2 |
c2 c2 B2 B2 | c2 c2 A4 | E2 E2 ^G G3 | A6 z2 |
A2 A6 | d2 !<(!d6!<)! | !ff!e4 e3 d | e2 (e3/2d/) (c/A3/2-) A2 |
(c/A3/2) (A4 c2) | (AG) !fermata!E4 z !f!E | E2 E2 ^G G3 !breath!| !ff!!^!A8- |
A6 z2 |]
`
  });

  add({
    id: 'bariton-schubert-an-die-musik',
    group: 'Kolay parçalar',
    title: 'Schubert · An die Musik (D 547)',
    tip: 'Her cümle dörtlük susla başlar: nefesi orada al, sonra uzun Mi\'leri sonuna kadar tut. 11. ölçüde tiz Mi\'den Fa\'ya inen sekizlikleri ikişer ikişer bağla, hızlanma.',
    bass: { tip: 'Her cümle dörtlük susla başlar: nefesi orada al, sonra uzun Re\'leri sonuna kadar tut. 11. ölçüde tiz Re\'den Mi♭\'e inen sekizlikleri ikişer ikişer bağla, hızlanma.' },
    abc: String.raw`X:1
T:Schubert · An die Musik (D 547)
C:Franz Schubert (1797–1828) · Op. 88 No. 4, 1817
M:2/2
L:1/8
Q:1/2=60
K:C
% Kaynak: OpenScore Lieder Corpus, "An die Musik" (lc6180725), CC0, dizen OpenScore gönüllüleri. Ses partisinin bir kıtası;
% iki kıtanın ezgisi aynıdır. Piyanonun iki ölçülük girişi ve kapanışı yok; 8. ölçü seste de boştur.
% Asıl ton re majör; burada do majör okunur, si bemol majör duyulur. Bağlar kaynaktaki hece bağlarıdır.
% Notalar OpenScore dizgisiyle ve Mutopia Project'teki ayrı dizginin (Ph. Raynaud, C. F. Peters baskısından, CC0) MIDI
% dosyasıyla nota nota karşılaştırıldı, aynı. Küçük notalar söylenirken uzun tutulur: arkasındaki notanın yarısı kadar.
z2 G2 c2 c2 | E6 A2 | {A}C3 C (ED)(CD) | E2 C2 z4 |
z2 G2 A2 A2 | B,3 B, C3 C | (ED)(CD) E4 | z8 |
z2 c2 d3 F | (E2 G4) B2 | c3 e (dB)(GF) | {F}E2 E2 z2 G2 |
A3 A A2 (Bc) | c3 c e3 d | {d}c4 z ABc | (c2 E)E (G2 B,)B, |
C4 z4 |]
`
  });

  add({
    id: 'bariton-holst-swansea-town',
    group: 'Orta parçalar',
    title: 'Holst · 2. Süit, Marş: bariton solosu (Swansea Town)',
    tip: '2/2\'lik: ölçüde iki vuruş duy. Cümleler dört ölçüdür; nefesi uzun Sol\'den sonra, kısa notalardan önce al. Mi\'den tiz La\'ya çıkan dörtlü aralıkta havanı hızlandır, dudağını sıkma.',
    bass: { tip: '2/2\'lik: ölçüde iki vuruş duy. Cümleler dört ölçüdür; nefesi uzun Fa\'dan sonra, kısa notalardan önce al. Re\'den tiz Sol\'e çıkan dörtlü aralıkta havanı hızlandır, dudağını sıkma.' },
    abc: String.raw`X:1
T:Holst · 2. Süit, Marş: bariton solosu (Swansea Town)
C:Gustav Holst (1874–1934) · Askerî Bando için 2. Süit, Op. 28 No. 2, 1. bölüm; ezgi: İngiliz halk ezgisi "Swansea Town"
M:2/2
L:1/4
Q:1/2=112
K:G
% Kaynak: "Second Suite for Military Band in F major", ilk baskı partileri, Boosey & Co., Londra 1922, H. 10472, B♭ Euphonium
% (Baritone), sol anahtarı, E-G harfleri (https://archive.org/details/imslp-suite-for-military-band-op28-no2-holst-gustav;
% telif süresi dolmuş). Notadaki ton baritonun partisindeki gibidir: sol majör okunur, fa majör duyulur.
% Bölümün tamamı değil, "Solo" yazan 32 ölçüsü. Bağlar ve işaretler baskıdaki gibi.
% Aynı takımın ayrı basılmış fa anahtarlı eufonyum partisiyle nota nota karşılaştırıldı, aynı.
!mf!(G3/2B/ | d2 d2 | c2 A2 | G4- | G2) (d2 |
e2 a2 | g f e d | g4- | g2) (d2 |
g3 f | e3 d | e2 d2 | B2) (G3/2B/ |
e2 d2 | c2 B2 | A4- | A2) (G3/2A/ |
B2 d2 | A2 B A | !tenuto!G2 !tenuto!G2 | !tenuto!G2) (d3/2.d/ |
e2 a2 | g f e d | g4- | g2) d2 |
(g3 f | e3 d | e2 g2 | B2) (G B |
d3 e | d c A F) | G4- | G2 |]
`
  });

  add({
    id: 'bariton-sullivan-lost-chord',
    group: 'Orta parçalar',
    title: 'Sullivan · The Lost Chord (Kayıp Akor)',
    tip: 'Ezgi uzun süre aynı Fa\'da kalır: her notaya ayrı ama yumuşak bir "tu" de, notaları birbirine bitiştir. 9. ölçüde Re\'den Re♯\'e geçerken pistonlar 1-3\'ten 2-3\'e değişir. 65. ölçünün uzun Do\'sundan sonra derin nefes al: gücünü 67. ölçüdeki tiz Fa\'ya sakla.',
    bass: { tip: 'Ezgi uzun süre aynı Mi♭\'de kalır: her notaya ayrı ama yumuşak bir "tu" de, notaları birbirine bitiştir. 9. ölçüde Do\'dan Do♯\'e geçerken pistonlar 1-3\'ten 2-3\'e değişir. 65. ölçünün uzun Si♭\'sinden sonra derin nefes al: gücünü 67. ölçüdeki tiz Mi♭\'ye sakla.' },
    abc: String.raw`X:1
T:Sullivan · The Lost Chord (Kayıp Akor)
C:Arthur Sullivan (1842–1900) · İngiliz şarkısı, 1877
M:4/4
L:1/8
Q:1/4=76
K:F
% Kaynak: OpenScore Lieder Corpus, "The Lost Chord" (MuseScore 6205441), CC0. Ses partisinin tamamı; piyanonun dokuz ölçülük
% girişi, iki kıta arasındaki dört ölçüsü ve kapanışı yok. Şarkının özgün tonundaki notalar (fa majör) baritonda mi bemol majör duyulur.
% Eski şarkı baskısıyla (Anglo-Canadian Music Publishers' Association, Toronto 1885, https://archive.org/details/CSM_001987) ölçü ölçü
% karşılaştırıldı ve ona göre bir nota düzeltildi: 17. ölçünün son notası baskıda fa, OpenScore dizgisinde sol.
% William Spark'ın org baskısı da (Wm. A. Pond & Co., New York) bu ölçüde fa verir.
!p!F2 FF F2 FF | F2 F2 z2 FF | F2 FF G3 G | A4 z2 FF |
B3 B B2 B2 | A4 G4 | F2 GA G2 F2 | E4 z2 C2 |
D2 ^D2 E2 FF | A2 G2 z2 E2 | ^F2 ^GG A2 =B2 | c4 z2 CC |
A2 B2 c2 A2 | F2 G2 A2 B2 | A2 GF G2 E2 | F4 !f!G2 G2 |
B4 A2 F2 | (FEFD) G4 | F6 z2 | z4 z2 !p!C2 |
F2 FF F2 F2 | F2 F2 z2 FF | F2 FF G3 G | A4 z2 FF |
B2 BB B2 B2 | A4 G2 GG | F2 (GA) G3/2G/ F2 | E4 z2 C2 |
DD ^D2 E2 F2 | A2 G2 z2 E2 | ^F2 ^GG A2 =B2 | c6 C2 |
AA B2 c2 A2 | (F2 G2) A2 B2 | A2 (GF) G2 E2 | F4 z2 F2 |
F2 EE E2 F2 | E2 D2 z2 CC | B4 B3 B | A4 z2 F2 |
F2 EE E2 FF | E2 D2 z2 D2 | D2 ^CD E3 D | ^C4 z2 !f!AA |
B2 BB B3 B | B2 A2 z2 A2 | ^G2 G2 G3 G | =G4 z2 G2 |
^F2 AA d2 A=F | F2 E2 z2 E2 | D3 D D2 D2 | E6 z2 |
z4 z2 !f!C2 | F2 FF F2 F2 | F2 F4 F2 | F2 FF G3 G |
A4 z2 F2 | B2 BB B2 BB | A4 G2 G2 | F2 (GA) G2 F2 |
E4 z2 C2 | c2 cc A2 A2 | F4 D2 D2 | B2 BB G2 G2 |
C6 !ff!F2 | F2 GG A2 cc | f4 F2 B2 | A6 A2 |
F4 !fermata!G4 | F8- | F6 z2 |]
`
  });

  add({
    id: 'bariton-holst-1-suit-mars',
    group: 'Orta parçalar',
    title: 'Holst · 1. Süit, Marş (geniş ezgi ve final)',
    tip: 'Geniş ezgide ikilikleri sonuna kadar tut, nefesi cümle sonlarında al. 2. ölçüde Sol\'den Re\'ye (0, 1) sıçrarken havanı hızlandır, dudağını sıkma. 47. ölçüde uzatma işaretli Sol\'de bekle; 49. ölçüden sonra kısa ve vurgulu final gelir.',
    bass: { tip: 'Geniş ezgide ikilikleri sonuna kadar tut, nefesi cümle sonlarında al. 2. ölçüde Fa\'dan Do\'ya (0, 1) sıçrarken havanı hızlandır, dudağını sıkma. 47. ölçüde uzatma işaretli Fa\'da bekle; 49. ölçüden sonra kısa ve vurgulu final gelir.' },
    abc: String.raw`X:1
T:Holst · 1. Süit, Marş (geniş ezgi ve final)
C:Gustav Holst (1874–1934) · Askerî bando için 1. Süit, Op. 28 No. 1, 1909
M:2/2
L:1/8
Q:1/2=120
K:F
% Kaynak: PDMX derlemesi (MuseScore), "First Suite for Military Band Op.28 No.1", piyano yazımı (6103030), CC0 1.0; eser 1921'de basıldı.
% Marşın sonu (süitin 395–453. ölçüleri): geniş ezgi sol elden, 32–48. ölçülerde sağ elden iki oktav aşağıda alındı.
% Asıl ton mi bemol majör; bariton için dokuzlu yukarıda, fa majör yazıldı. Uygulama tek tempo çaldığı için sondaki yavaşlama yazılmadı.
% 9. ölçünün ilk notası o dosyada Do'dur; bando yazımında (euphonium ve 1. trompet) ve aynı ezginin trio'sunda olduğu gibi Mi yazıldı.
% C. Fannin'in bando dizgisiyle (PDMX 5882567, yalnız karşılaştırma) nota nota karşılaştırıldı: 1–31. ve 49–58. ölçüler euphonium partisiyle aynı.
!ff!F4 |
G4 d4 | c4 B2 A2 | G2 F2 D4 | C4 F4 |
G4 A4 | c4 A4 | d8- | d4 e4 |
f6 e2 | d4 c4 | A4 B4 | c4 c4 |
f4 e4 | d4 c4 | A8- | A4 G4 |
F4 D4 | D2 E2 F4 | G4 E2 D2 | C4 C4 |
A4 F4 | F2 G2 A2 B2 | c8- | c2 z2 F4 |
G4 d4 | c4 B2 A2 | G2 F2 D4 | C4 F4 |
G4 d4 | c2 A2 G4 | A2 z2 (A4- | A4 G4 |
F4 D4) | (D2 E2 F4) | (G4 E2 D2 | C4) (C4 |
A4 F4) | (F2 G2 A2 B2 | c8- | c4) !fff!F4 |
G4 d4 | c4 B2 A2 | G2 F2 D4 | C4 F4 |
G4 d4 | c2 A2 !fermata!G4 | F2 z2 z4 | z4 z2 !>!F2 |
!>!G2 !>!d6- | d8 | F2 z2 z4 | z4 !>!e4- |
e4 !>!d4 | !>!A4 !>!B4 | c8- | c8 | !>!F2 z2 z4 |]
`
  });

  add({
    id: 'bariton-schubert-ihlamur-agaci',
    group: 'Orta parçalar',
    title: 'Schubert · Ihlamur Ağacı (Der Lindenbaum, D 911 No. 5)',
    tip: 'Ezgi hep aynı cümleyle döner; ikinci kıta minörde başlar: La\'lar La♭ (2-3) olur, sonra yeniden La\'ya (1-2) döner. Üçlemeyi acele etmeden, eşit üç nota çal. Ortadaki fırtınalı bölümde Re♭\'den bir oktav aşağı inerken havanı kesme.',
    bass: { tip: 'Ezgi hep aynı cümleyle döner; ikinci kıta minörde başlar: Sol\'ler Sol♭ (2-3) olur, sonra yeniden Sol\'e (1-2) döner. Üçlemeyi acele etmeden, eşit üç nota çal. Ortadaki fırtınalı bölümde Do♭\'den bir oktav aşağı inerken havanı kesme.' },
    abc: String.raw`X:1
T:Schubert · Ihlamur Ağacı (Der Lindenbaum, D 911 No. 5)
C:Franz Schubert (1797–1828) · Kış Yolculuğu, 1827
M:3/4
L:1/8
Q:1/4=56
K:F
% Kaynak: OpenScore Lieder Corpus, Winterreise No. 5 "Der Lindenbaum", CC0, dizen OpenScore gönüllüleri
% (https://github.com/OpenScore/Lieder/tree/main/scores/Schubert%2C_Franz/Winterreise%2C_D.911/05_Der_Lindenbaum).
% Ses partisinin tamamı; piyanonun girişi, kapanışı ve kıta aralarındaki sus ölçüleri yok. Asıl ton mi majör; burada fa majör
% okunur, mi bemol majör duyulur. Ayrı bir dizgiyle (MuseScore 1019686, kamu malı işareti, PDMX arşivi) nota nota karşılaştırıldı.
!p!c | c3 A AA | A2 F2 z F | G3 A (3BAG |
F4 z c | c3 A AA | A2 F2 z F | G3 A (3BAG |
F4 z F | G3 G GG | A3/2B/ c3 c | d3 c AF |
G4 z G | G3 G GG | A3/2B/ c2 z c | (f2 c)A B3/2G/ |
F4 z2 | [K:Fm]z4 z c | c3 A A3/2A/ | A2 F2 z F |
G3 A (3BAG | F4 z c | c3 A AA | A2 F2 z F |
G3 A (3BAG | F4 z F | [K:F]G3 G GG | A3/2B/ c2 z c |
d3 c AF | G4 z G | G3 G GG | A3/2B/ c2 z c |
(f2 c)A B3/2G/ | F4 z2 | z4 z G | G3 G GB |
_A2 F2 z F | G3 G c3/2B/ | _A4 z c | _d3 c dc |
_d2 _D2 z D | _D3 D DD | C4 z2 | z4 !fermata!z c |
c3 A AA | A2 F2 z F | G3 A (3BAG | F4 z c |
c3 A AA | A2 F2 z F | G3 A (3BAG | F4 z F |
G3 G GG | A3/2B/ c z z c | d3 c AF | G4 z G |
G3 G GG | A3/2B/ c2 z c | (f2 c)A BG | c4 z c |
(f2 c)A (3cBG | F4 z |]
`
  });

  add({
    id: 'bariton-schubert-am-meer',
    group: 'Orta parçalar',
    title: 'Schubert · Am Meer (Deniz Kıyısında, D. 957 No. 12)',
    tip: 'Çok hafif ve bağlı çal, her ölçüde dört yavaş dörtlük say. 5 ve 25. ölçülerde Sol\'ü (0) ikinci vuruşun içine dek uzat; Si (2) ile La (1-2) o vuruşun en sonunda, çok kısa gelir. 13 ve 33. ölçülerdeki Do♯\'i (1-2) tam yerinde duymaya çalış. Son ölçüdeki süslemeyi önce iki kat yavaş çalış.',
    bass: { tip: 'Çok hafif ve bağlı çal, her ölçüde dört yavaş dörtlük say. 5 ve 25. ölçülerde Fa\'yı (0) ikinci vuruşun içine dek uzat; La (2) ile Sol (1-2) o vuruşun en sonunda, çok kısa gelir. 13 ve 33. ölçülerdeki Si\'yi (1-2) tam yerinde duymaya çalış. Son ölçüdeki süslemeyi önce iki kat yavaş çalış.' },
    abc: String.raw`X:1
T:Schubert · Am Meer (Deniz Kıyısında, D. 957 No. 12)
C:Franz Schubert (1797–1828) · Schwanengesang, 1828 · söz Heinrich Heine
M:2/2
L:1/8
Q:1/4=48
K:C
% Kaynak: OpenScore Lieder Corpus, "Am Meer", CC0, dizen OpenScore gönüllüleri
% (https://github.com/OpenScore/Lieder/tree/main/scores/Schubert%2C_Franz/Schwanengesang%2C_D.957). Ses partisi eski baskıyla ölçü ölçü
% karşılaştırıldı: Schubert-Album, cilt I (Max Friedlaender), C. F. Peters, Leipzig, 1890 dolayları, plaka 9023, s. 162–163
% (https://archive.org/details/schubertalbumsam00schu_0; telif süresi dolmuş): perdeler ve süreler aynı.
% Ses partisinin tamamı; piyanonun girişi ve son iki ölçüsü yok, dizeler arasındaki iki boş ölçü (baskının 11 ve 32. ölçüsü) çıkarıldı.
% Nüans işaretleri piyano partisindendir. Asıl ton do majör; burada do majör okunur, si bemol majör duyulur.
!pp!c | c3 c e2 (dc) | B3 d c3 c | f3 f e2 (dc) |
(G7/2 B/4A/4) G2 z c | c2 cc e2 dc | B3 d c3 c | f3 f e2 Bc |
d4 c2 z2 | z4 z2 z !pp!G | G3 G d4 | z2 z d !<(!d3 d |
^c4 z2 c2!<)! | !>(!f2 e3/2e/ d2 ^c2!>)! | !p!d4 D2 z2 | z4 z2 z _A |
!pp!G3 B (dB)(Gd) | d3 c c2 z2 | !>!e2 dA !>!e2 (dA) | c4 B2 z2 |
z4 z2 z !pp!c | c3 c e2 dc | B3 d c3 c | f3 f e2 (dc) |
(G7/2 B/4A/4) G2 z c | c3 c e2 (dc) | B3 d c3 c | f3 f e2 (Bc) |
d4 c2 z2 | z4 z2 z !pp!G | G3 G d2 d2 | z2 z d !<(!d2 de |
^c4 z2 c2!<)! | !>(!f2 e2 d2 ^c2!>)! | !p!d4 D2 z2 | z4 z2 z _A |
!pp!G3 G Gd e3/2f/ | (f2 e2) z2 z e | !>!e2 dA !>!e2 (dA) | (c2 B3/4c/8B/8A/B/) c2 z2 |]
`
  });

  add({
    id: 'bariton-beethoven-ehre-gottes',
    group: 'Orta parçalar',
    title: 'Beethoven · Die Ehre Gottes aus der Natur (Op. 48 No. 4)',
    tip: 'Geniş ve ağırbaşlı çal, ikilikleri sonuna kadar tut. 3. ölçüde kalın Si♭\'den (1) Re\'ye (1) aynı parmakla onlu sıçrarsın: önce ikisini tek başına çalış. 20 ve 21. ölçülerdeki Re♭ (1-2) sessiz çalınır. En tiz nota sondan ikinci ölçüdeki Fa\'dır (1).',
    bass: { tip: 'Geniş ve ağırbaşlı çal, ikilikleri sonuna kadar tut. 3. ölçüde kalın La♭\'den (1) Do\'ya (1) aynı parmakla onlu sıçrarsın: önce ikisini tek başına çalış. 20 ve 21. ölçülerdeki Do♭ (1-2) sessiz çalınır. En tiz nota sondan ikinci ölçüdeki Mi♭\'dür (1).' },
    abc: String.raw`X:1
T:Beethoven · Die Ehre Gottes aus der Natur (Op. 48 No. 4)
C:Ludwig van Beethoven (1770–1827) · Gellert'in sözleri üzerine altı şarkı, 1803
M:2/2
L:1/8
Q:1/2=44
K:Bb
% Kaynak: OpenScore Lieder Corpus, "Die Ehre Gottes aus der Natur", CC0, dizen OpenScore gönüllüleri
% (https://github.com/OpenScore/Lieder/tree/main/scores/Beethoven%2C_Ludwig_van). Ses partisi, kalın sesler için eski bir baskıyla
% ölçü ölçü karşılaştırıldı: "Nature's Adoration", Famous Songs, cilt IV (Baritone and Bass), The John Church Company, 1902, s. 10–11
% (https://archive.org/details/famoussongsstand0000hekr; telif süresi dolmuş): perdeler ve süreler aynı.
% Ses partisinin tamamı; piyanonun iki ölçülük girişi ve son iki ölçüsü yok, nüans işaretleri piyano partisindendir.
% Asıl ton do majör; burada si bemol majör okunur, eski bariton baskısındaki gibi la bemol majör duyulur.
!f!F2 | B4 F4 | D4 B,2 d2 | !sfz!d4 !>(!c2 B2!>)! |
!p!!fermata!B4 !fermata!A2 !f!F2 | e4 c4 | A4 F4 | !sfz!B4 (c3 A) |
!fermata!B6 !p!D2 | D6 D2 | D4 D2 D2 | E4 E2 E2 |
E4 E2 E2 | !f!=E4 !sfz!G4 | !sfz!_A6 F2 | !sfz!B4 !sfz!c4 |
!sfz!!fermata!F6 z2 | z8 | z4 z2 !pp!_A2 | _d6 d2 |
_d2 dd d2 cB | B2 A2 z4 | z4 z2 F2 | B6 B2 |
B3 B A3 B | !pp!c4 z4 | z4 z2 !f!F2 | B4 F4 |
D4 B,2 d2 | !sfz!d4 !>(!c2 B2!>)! | !p!!fermata!B4 !fermata!A2 !f!F2 | e4 c4 |
A6 F2 | !f!B4 c4 | d6 d2 | !ff!d6 d2 |
!sfz!e6 c2 | !sfz!f4 !sfz!F4 | B4 z4 |]
`
  });

  add({
    id: 'bariton-franck-panis-angelicus',
    group: 'Orta parçalar',
    title: 'Franck · Panis angelicus',
    tip: 'Uzun notaları yavaş havayla doldur, her cümleden sonra gelen susta rahatça nefes al. 11, 12 ve 19. ölçülerde Do♯ (1-2) gelir, öbür yerlerde Do (0). 34–36 ve 38–41. ölçülerde sus yoktur: 33 ve 37. ölçülerdeki suslarda derin nefes al.',
    bass: { tip: 'Uzun notaları yavaş havayla doldur, her cümleden sonra gelen susta rahatça nefes al. 11, 12 ve 19. ölçülerde Si (1-2) gelir, öbür yerlerde Si♭ (0). 34–36 ve 38–41. ölçülerde sus yoktur: 33 ve 37. ölçülerdeki suslarda derin nefes al.' },
    abc: String.raw`X:1
T:Franck · Panis angelicus
C:César Franck (1822–1890) · Üç sesli Missa'dan, 1872
M:4/4
L:1/8
Q:1/4=60
K:G
% Kaynak: "Panis angelicus", bariton ya da mezzosoprano için baskı, O. Bornemann, Paris, plaka O. B. 3962, s. 1–4
% (https://archive.org/details/panisangelicuspo112fran; telif süresi dolmuş). Ses partisi baskıdan Nota Akışı için yazıldı.
% Kaynak 2: MuseScore, "Franck - Panis Angelicus for Voice and Flute" (MuseScore 5035817), lisans: CC0; dosya PDMX arşivinden:
% https://zenodo.org/records/15571083. Ses partisiyle nota nota karşılaştırıldı: aynı.
% Ses partisinin tamamı; orgun ve viyolonselin 12 ölçülük girişi ile son dört ölçü yok, ortadaki dört sus ölçüsünden biri bırakıldı.
% Asıl ton la majör, baritonun baskısı sol majör; burada notalar bariton baskısındaki gibi sol majör okunur, fa majör duyulur.
!p!B4 B2 A2 | A3/2G/ G2 z4 | B4 B2 A2 | A3/2G/ G2 z4 |
e4 e2 d2 | c3 c c2 B2 | A3 A A2 G2 | d8 |
B4 B2 A2 | A3/2G/ G2 z4 | d4 d2 ^c2 | ^c3/2B/ B2 z4 |
B4 A2 z2 | !<(!d4 A2!<)! z2 | !f!e2 GA B3 G | F4 z4 |
!p!B4 F2 z2 | !<(!(c3 A) G2!<)! z2 | !f!^c2 de B3 c | d4 z4 |
z8 | !p!B4 B2 A2 | A3/2G/ G2 z4 | B4 B2 A2 |
A3/2G/ G2 z4 | !f!e4 e2 d2 | c3 c c2 B2 | A3 A A2 G2 |
d4 z4 | d4 c2 B2 | !<(!B3/2A/ A2 z4 | d4 e2 c2 |
B3/2A/ A2!<)! z4 | !f!(d4- dB) AG | (c3 A) B2 B2- | B2 AG A3 B |
G4 z4 | !ff!(e4- ec) BA | (d3 B) c2 c2- | !>(!c2 Ac B2 AG |
A4- A3 G!>)! | G4 z4 |]
`
  });

  add({
    id: 'bariton-handel-whereer-you-walk',
    group: 'Orta parçalar',
    title: 'Handel · Where\'er You Walk (Semele)',
    tip: 'Ağır ve sakin çal, sekizlikler eşit aksın. 5. ölçüde üçüncü vuruştaki Fa♯\'ten sonra kısa bir nefes al ki 6. ölçünün sonuna rahat varasın. 10, 21 ve 32. ölçülerde Fa natürel (1), öbür yerlerde Fa♯ (2) gelir. 17. ölçüde Mi\'den Re♯\'e (2) çıkan sıçrayışı ayrıca çalış.',
    bass: { tip: 'Ağır ve sakin çal, sekizlikler eşit aksın. 5. ölçüde üçüncü vuruştaki Mi\'den sonra kısa bir nefes al ki 6. ölçünün sonuna rahat varasın. 10, 21 ve 32. ölçülerde Mi♭ (1), öbür yerlerde Mi (2) gelir. 17. ölçüde Re\'den Do♯\'e (2) çıkan sıçrayışı ayrıca çalış.' },
    abc: String.raw`X:1
T:Handel · Where'er You Walk (Semele)
C:George Frideric Handel (1685–1759) · Semele, 1744
M:4/4
L:1/8
Q:1/4=56
K:G
% Kaynak: Carl Fischer, New York 1914, plaka 16647, pes ses için baskı (yay. Max Heinrich, 1853–1916), s. 3–5; ses partisi.
% (https://archive.org/details/whereeryouwalkar00hand; telif süresi dolmuş).
% Baskının notaları olduğu gibi yazıldı; bariton bunları bir dokuzlu aşağıda, fa majör duyurur (aryanın asıl tonu si bemol majör).
% Piyanonun girişi ile sonundaki üç ölçü alınmadı; aradaki tek ölçü es olarak kaldı. D.C. açık yazıldı.
% Söz için bölünen notalar baskının 1. sayfasındaki asıl okunuşa göre bağlandı; gürlük işaretleri baskıdan (cresc. yazıları çizgiyle), p'ler eklendi.
% PDMX 5616169 ile (si bemol majör, CC0, yalnız karşılaştırma) nota nota karşılaştırıldı: 22. ölçü dışında aynı; o dosyada
% bu ölçünün ikinci notası noktalıdır ve son notadan önce onaltılık bir La daha vardır.
!p!G2 !<(!A3/2(B/4!<)!c/4) B2 z d | cBAG F2 z2 | !<(!A2 !<)!B!>(!(A/G/) !>)!A2 z d | BAGF E2 z2 |
G2 G(F/E/) FBAd | !>(!(F2 E3/2)D/ !>)!D4 | z8 | d2 c3/2B/ c2 z A |
FDc(B/A/) B2 z2 | d2 G3/2=F/ E2 z !f!c | cBB(A/G/) (F/E/D) z/(G/F/G/) | (A/G/F) z/(B/A/B/) (c/B/A) z2 |
!mf!d2 (c/B/)(A/G/) F2 z2 | z3 !f!e (dGE)c | (B2 A3/2G/) G4 | !p!B2 c3/2(B/4A/4) B2 z B |
!<(!AGFE !accent!!<)!^d2 z F | B3F (G/F/)E z B | !<(!e3B (c/B/)!<)!A z d | cBA^G A2 z d |
cBA^G A=FED | !p!c2 B2 A2 z2 | !p!G2 !<(!A3/2(B/4!<)!c/4) B2 z d | cBAG F2 z2 |
!<(!A2 !<)!B!>(!(A/G/) !>)!A2 z d | BAGF E2 z2 | G2 G(F/E/) FBAd | !>(!(F2 E3/2)D/ !>)!D4 |
z8 | d2 c3/2B/ c2 z A | FDc(B/A/) B2 z2 | d2 G3/2=F/ E2 z !f!c |
cBB(A/G/) (F/E/D) z/(G/F/G/) | (A/G/F) z/(B/A/B/) (c/B/A) z2 | !mf!d2 (c/B/)(A/G/) F2 z2 | z3 !f!e (dGE)c |
(B2 A3/2G/) G4 |]
`
  });

  add({
    id: 'bariton-dvorak-annemin-ogrettigi',
    group: 'Orta parçalar',
    title: 'Dvořák · Annemin Öğrettiği Şarkılar (Op. 55 No. 4)',
    tip: '3. ölçüde Do\'dan tiz Fa\'ya çıkıp bir oktav aşağı inersin: havanı kesme, yalnız dudağın değişsin. İkinci kıtada aynı yer üç hızlı notayla (üçleme) başlar; onları hafif ve çabuk geç.',
    bass: { tip: '3. ölçüde Si♭\'den tiz Mi♭\'e çıkıp bir oktav aşağı inersin: havanı kesme, yalnız dudağın değişsin. İkinci kıtada aynı yer üç hızlı notayla (üçleme) başlar; onları hafif ve çabuk geç.' },
    abc: String.raw`X:1
T:Dvořák · Annemin Öğrettiği Şarkılar (Op. 55 No. 4)
C:Antonín Dvořák (1841–1904) · Çingene Ezgileri, 1880
M:2/4
L:1/8
Q:1/4=50
K:C
% Kaynak: Mutopia Project, "Als die alte Mutter" (Mutopia-2006/12/18-584), dizgi Daniel Johnson, CC0; dayandığı baskı:
% The University Society, 1904. Ses partisinin iki kıtası; piyanonun girişi, dört ölçülük arası ve kapanışı yok.
% Asıl ton re majör; burada do majör okunur, si bemol majör duyulur. Kaynakta piyano 6/8, ses 2/4 yazılıdır.
% Notalar kaynağın MIDI dosyasıyla nota nota (süreler 2/3 oranında), ezgi ayrıca Maud Powell'ın keman düzenlemesiyle
% (Breitkopf & Härtel, New York 1917; https://archive.org/details/imslp-songs-op55-dvok-antonn) gözle karşılaştırıldı.
!p!c2 (BA) | c2 (BA) | (cf2F) | F2 z2 |
B2 (AG) | B2 (AG) | (Be2E) | E2 z2 |
!<(!A2 A2 | (Bc) (de)!<)! | !f!!>(!(f3B)!>)! | B3 z |
!>(!c3 c | B2 A2!>)! | !p!G4 | G2 z2 |
!p!c2 (BA) | c2 (BA) | ((3c/d/e/ f2F) | F2 z2 |
B2 (AG) | B2 (AG) | ((3B/c/d/ e2E) | E2 z2 |
!<(!A2 A2 | (Bc) (de)!<)! | (f4 | e2) d2 |
!f!^c3 c | (e2 d=c) | B2 B2 | (dB) (AF) |
!pp!{EF}G4 | G2 z2 |]
`
  });

  add({
    id: 'bariton-mozart-heilgen-hallen',
    group: 'Orta parçalar',
    title: 'Mozart · In diesen heil\'gen Hallen (Sihirli Flüt)',
    tip: 'Çok ağır bir bas aryasıdır: ölçüyü dört sekizlik olarak say, onaltılıkları eşit ve bağlı tut. 8. ölçüdeki otuzikilikleri önce yavaş ve ayrı çalış. Sona doğru ezgi kalın Sol\'e (1-3) iner: orada dudağını gevşet, havayı bol ver.',
    bass: { tip: 'Çok ağır bir bas aryasıdır: ölçüyü dört sekizlik olarak say, onaltılıkları eşit ve bağlı tut. 8. ölçüdeki otuzikilikleri önce yavaş ve ayrı çalış. Sona doğru ezgi kalın Fa\'ya (1-3) iner: orada dudağını gevşet, havayı bol ver.' },
    abc: String.raw`X:1
T:Mozart · In diesen heil'gen Hallen (Sihirli Flüt)
C:Wolfgang Amadeus Mozart (1756–1791) · Sihirli Flüt, K. 620, 1791
M:2/4
L:1/8
Q:1/4=42
K:F
% Kaynak: MuseScore, "In diesen heil'gen Hallen" (MuseScore 3477351), kamu malı işareti; dosya PDMX arşivinden:
% https://zenodo.org/records/15571083. Sarastro'nun aryasının bas sesi, iki kıtası tekrar işaretiyle; orkestranın girişi, kıta
% arasındaki iki ölçüsü ve kapanışı yok. Asıl ton mi majör; burada fa majör okunur, mi bemol majör duyulur.
% İki ayrı dizgiyle (MuseScore 5713954, CC0, ve 5011537) nota nota, 1893 tarihli Peters baskısıyla (baskı no. 7794, s. 100-101,
% https://archive.org/details/diezauberflteilf00moza) ölçü ölçü karşılaştırıldı; dizgilerin ayrıldığı yerlerde çoğunun yazdığı,
% 15. ölçünün ritminde baskınınki alındı. Kaynaktaki gibi: iç çekiş notaları (La-Sol, Do-Si♭) normal nota olarak yazılıdır.
!p!c |: c3/2c/ (c/d/)(B/G/) | (F3/2G/) EC | F3/2(G/4F/4) (E/F/)(G/A/) |
(AG) z c | c3/2c/ (^c/d/)(B/G/) | (F3/2G/) EG | (A/c)(A/4F/4) (E/G)(F/4D/4) |
C2 z2 | z2 z/ C/D/E/ | (F/G/)(A/B/) (c/d/4c/4B/4A/4)(G/4F/4) | (AG) z/ C/D/E/ |
(F/G/)(A/B/) (c/d/4c/4B/4A/4)(G/4F/4) | (AG) z/ G/A/B/ | c3/2A/ F3/2(G/4A/4) | (cB) z/ G/G/G/ |
A(G/4A/4B/4G/4) FG | (GA) z/ F/C/B,/ | A,3/2A,/ D3/2D/ | G,2 z/ C/C/C/ |
FB, CC | F2 A,2 | (G,2 B,)D | (DC2)(D/E/) |1 F2 z c :|2 F2 z2 |]
`
  });

  add({
    id: 'bariton-mozart-non-piu-andrai',
    group: 'Orta parçalar',
    title: 'Mozart · Non più andrai (Figaro\'nun Düğünü)',
    tip: 'Noktalı sekizliği dolu tut, ardındaki onaltılık kısa ve hafif kalsın; ikisini eşitleme. En tiz nota 7. ölçüdeki Fa♯\'tir (2): Re\'den ona aynı havayla çık. 65–68. ölçülerde aynı notada kalan sekizlikleri konuşur gibi, hızlanmadan çal.',
    bass: { tip: 'Noktalı sekizliği dolu tut, ardındaki onaltılık kısa ve hafif kalsın; ikisini eşitleme. En tiz nota 7. ölçüdeki Mi\'dir (2): Do\'dan ona aynı havayla çık. 65–68. ölçülerde aynı notada kalan sekizlikleri konuşur gibi, hızlanmadan çal.' },
    abc: String.raw`X:1
T:Mozart · Non più andrai (Figaro'nun Düğünü)
C:Wolfgang Amadeus Mozart (1756–1791) · Figaro'nun Düğünü, K. 492, 1786
M:4/4
L:1/8
Q:1/4=126
K:D
% Kaynak: Peters şan-piyano partisyonu, "Die Hochzeit des Figaro", C. F. Peters, Leipzig, 1910, No. 8087, s. 54–59; Figaro'nun ses partisi
% (https://archive.org/details/diehochzeitdesfi1910moza; telif süresi dolmuş). Kapanıştaki on dört ölçülük orkestra bölümü alınmadı.
% Asıl ton do majör; burada re majör okunur, çalgıdan asıl tonda duyulur.
% 1882 baskısıyla (John Church & Co., Cincinnati, ölçü ölçü) ve PDMX dizgisiyle (2070441, kamu malı, nota nota) karşılaştırıldı. 84. ölçünün son notası (Sol)
% bu iki kaynağa göredir; Peters baskısında o nota La'dır.
!mf!A>A |
F2 A>A F2 A>A | G2 E2 z2 G>G | E2 G>G E2 G>G | F2 D2 z2 D>F |
A2 F>A d2 A>d | f2 d4 A>d | A2 F>A G2 E>A | F2 z2 z2 D>F |
A2 F>A d2 A>d | f2 d4 A>d | A2 F>A G2 E>A | D2 z2 z4 |
z8 | z4 c2 d2 | e2 dd c2 BB | A2 A2 z4 |
z4 c2 d2 | e2 dd c2 BB | A2 A2 z2 AA | ^G2 GG A2 AF |
E2 E2 z2 AA | ^G2 GG A2 AF | E2 z2 B3 d | c2 BA e2 EE |
A2 z2 z2 dB | A2 z2 zB dB | AA z2 z2 dB | AA z2 z2 dB |
AA zA B2 dB | A2 !fermata!A4 A>A | F2 A>A F2 A>A | G2 E2 z2 G>G |
E2 G>G E2 G>G | F2 D2 z2 D>F | A2 F>A d2 A>d | f2 d4 A>d |
A2 F>A G2 E>A | F2 z2 z2 D>F | A2 F>A d2 A>d | f2 d4 A>d |
A2 F>A G2 E>A | D2 z2 z4 | z2 dA dA dA | dd z2 z4 |
z2 dA dA dA | dd z2 z2 dd | d2 B2 z2 dd | d2 A2 z2 dd |
d2 B2 z2 ee | c2 A2 z2 Ac | B2 B2 z2 BB | ^G2 G2 z2 GG |
c2 z2 zc cc | A2 F2 c2 cc | A2 F2 c2 cc | A2 !fermata!F4 F^G |
A3 A A3 B | c2 c2 z2 cc | c3 c c3 c | d2 d2 z4 |
z2 dd dd fd | AA z2 z4 | z2 AA AA AA | dd dd dd dd |
GG GG GG GG | dd dd dd dd | AA AA AA AA | d2 z2 z2 dB |
A2 z2 zB dB | AA z2 z2 dB | A2 z2 z2 dB | AA z2 z2 dB |
A2 z2 z2 dB | AA z2 z2 dB | A2 zA B2 dB | A2 !fermata!A4 A>A |
F2 A>A F2 A>A | G2 E2 z2 G>G | E2 G>G E2 G>G | F2 D2 z2 D>F |
A2 F>A d2 A>d | f2 d4 A>d | A2 F>A G2 E>G | F2 z2 z2 D>F |
A2 F>A d2 A>d | f2 d4 A>d | A2 F>A G2 E>A | D2 z2 z4 |
z2 dd dd fd | A2 A2 z4 | z2 AA AA AA | d2 z2 z2 d>d |
d3 d d3 d | f2 d2 z2 d>d | A3 A A3 A | d2 z2 z2 d>d |
A3 A A3 A | d2 z2 z2 d>d | A3 A A3 A | D2 z2 z4 |]
`
  });

  add({
    id: 'bariton-brahms-sapphische-ode',
    group: 'Orta parçalar',
    title: 'Brahms · Sapphische Ode (Op. 94 No. 4)',
    tip: '3/2\'lik ölçülerde altı dörtlük say. Ezgi hep kalın Do\'ya iner: orada havanı azaltma, sesi de zorlama. Yarım susların hepsinde bol nefes al.',
    bass: { tip: '3/2\'lik ölçülerde altı dörtlük say. Ezgi hep kalın Si♭\'e iner: orada havanı azaltma, sesi de zorlama. Yarım susların hepsinde bol nefes al.' },
    abc: String.raw`X:1
T:Brahms · Sapphische Ode (Op. 94 No. 4)
C:Johannes Brahms (1833–1897) · Beş Şarkı, 1884
M:2/2
L:1/8
Q:1/2=36
K:F
% Kaynak: Mutopia Project, "Sapphische Ode" (Mutopia-2006/12/18-580), dizgi Daniel Johnson, CC0; dayandığı baskı:
% The University Society, 1904 (fa majöre aktarılmış). Ses partisinin iki kıtası; piyanonun girişi, üç ölçülük arası ve kapanışı yok.
% Asıl ton re majör (kalın ses için); burada fa majör okunur, mi bemol majör duyulur. Kaynakta söyleyiş işareti "yarım sesle"dir.
% Notalar kaynağın MIDI dosyasıyla nota nota, ayrıca ilk baskının (N. Simrock, Berlin 1884, 8488;
% https://archive.org/details/imslp-lieder-op94-brahms-johannes) taramasıyla ölçü ölçü gözle karşılaştırıldı.
A2 F2 C2 A2 | c2 FG A2 F2 | (C2 G2) F3 z | B2 A2 G2 F2 |
E2 FC (E2 F)C | B4 A2 z2 | z4 f2 _e2 | [M:3/2] _d2 c2 =B2 c_A (B2 c)A |
[M:2/2] G4 G2 z2 | [M:3/2] A8- A2 GD | [M:2/2] (F4 E2 {FE}DE) | F2 z2 z4 |
A2 F2 C2 A2 | c2 FG A2 F2 | (C2 G2) F2 z2 | B2 A2 G2 F2 |
E2 FC (^G2 A)F | d4 c2 z2 | z4 f2 _e2 | [M:3/2] _d2 c2 =B2 c_A (G2 A)F |
[M:2/2] D4 C2 z2 | [M:3/2] (F4 ^F4 A2) GD | [M:2/2] (=F4 E2 {FE}DE) | F2 z2 z4 |]
`
  });

  add({
    id: 'bariton-wagner-aksam-yildizi',
    group: 'Orta parçalar',
    title: 'Wagner · O du mein holder Abendstern (Tannhäuser, Akşam Yıldızı)',
    tip: 'İlk üç ölçüde ezgi yarım ton yarım ton iner: Do♯ (1-2), Do (0), Si (2), Si♭ (1), La (1-2). Bunları önce yavaş ve bağsız çal, sonra tek nefeste bağla. 29–31. ölçülerde aynı adımlarla çıkarsın. 8. ölçüdeki kalın Si\'yi (2) sonuna kadar tut, nefesini hemen ardından gelen susta al.',
    bass: { tip: 'İlk üç ölçüde ezgi yarım ton yarım ton iner: Si (1-2), Si♭ (0), La (2), La♭ (1), Sol (1-2). Bunları önce yavaş ve bağsız çal, sonra tek nefeste bağla. 29–31. ölçülerde aynı adımlarla çıkarsın. 8. ölçüdeki kalın La\'yı (2) sonuna kadar tut, nefesini hemen ardından gelen susta al.' },
    abc: String.raw`X:1
T:Wagner · O du mein holder Abendstern (Tannhäuser, Akşam Yıldızı)
C:Richard Wagner (1813–1883) · Tannhäuser, 3. perde, 1845
M:6/8
L:1/8
Q:3/8=46
K:G
% Kaynak: Tannhäuser, şan-piyano partisyonu, A. Fürstner, Berlin 1909, plaka A. 5645 F., s. 310–311
% (https://archive.org/details/tannhuserundders00wagn_1; telif süresi dolmuş). Wolfram'ın partisi baskıdan Nota Akışı için yazıldı.
% Kaynak 2: O Thou Sublime Sweet Evening Star, Theodore Presser Co., Philadelphia, No. 15825, s. 5–7
% (https://archive.org/details/othousublimeswee00wagn; telif süresi dolmuş): ses partisi ölçü ölçü karşılaştırıldı, aynı.
% Şarkının ses partisinin tamamı (1–33. ölçüler), ardından viyolonsellerin sürdürdüğü ezgi (34–49. ölçüler). Bu ek, operada
% sonraki sahneye açılır; burada Presser baskısının konser bitişi alındı. Baştaki serbest söyleyiş (resitatif) ve arpın girişi yok.
% Viyolonsel cümlelerinin dörder ölçülük bağları yazılmadı: hepsi bağlı çalınır. Asıl ton sol majör; burada da sol majör
% okunur, fa majör duyulur.
!p!G3 d2 ^c | !>(!=c3- c2 B!>)! | !pp!_B3- B2 A | G6 |
G3 F2 G | =B3- B2 G | D3- D2 C | B,6 |
z2 z G3 | !>!!>(!c2 c c2 B!>)! | !p!!>!_B3- B2 A | G6 |
G3 F2 E | D3 ^C2 D | B3- B2 A | G3 z2 z |
!<(!E3 G2 B!<)! | e3 d3 | c3- c2 B | B3 A2 A |
!p!G3 A3 | (!turn!B3 d2) c | B3- B2 A | A3 G2 z |
!p!G3 F2 E | ^D3 D3 | !p!^G3- G2 F | F3 E2 E |
!<(!F3 =G3 | ^G3 (A2 _B)!<)! | !>!!>(!=B3- B2 G!>)! | !pp!B3- (!fermata!B2 A) |
G2 z z2 z | !p!G3 d2 ^c | =c3- c2 B | !>(!_B3- B2 A!>)! | G6 |
!p!G3 F2 G | =B3- B2 G | D3- D2 C | B,6 |
!p!G3 d2 ^c | =c3- c2 B | !>(!_B3- B2 A!>)! | G6 |
!pp!G3 F2 E | D3 ^C2 D | B3- B2 A | G6 |]
`
  });

  add({
    id: 'bariton-elgar-nimrod',
    group: 'Orta parçalar',
    title: 'Elgar · Nimrod (Enigma Çeşitlemeleri, Op. 36)',
    tip: 'Birçok ölçüde ince bir notadan kalın bir notaya büyük bir atlama vardır (3. ölçü: Sol\'den kalın La\'ya): havanı kesme, yalnız dudağını gevşet. Çok hafif başla; gücünü 34. ölçüdeki tiz Mi\'ye sakla.',
    bass: { tip: 'Birçok ölçüde ince bir notadan kalın bir notaya büyük bir atlama vardır (3. ölçü: Fa\'dan kalın Sol\'e): havanı kesme, yalnız dudağını gevşet. Çok hafif başla; gücünü 34. ölçüdeki tiz Re\'ye sakla.' },
    abc: String.raw`X:1
T:Elgar · Nimrod (Enigma Çeşitlemeleri, Op. 36)
C:Edward Elgar (1857–1934) · 9. çeşitleme, 1899
M:3/4
L:1/8
Q:1/4=52
K:G
% Kaynak: eski cep partisyonu, "Variations on an original theme for orchestra, Op. 36" (Novello, Londra; H. W. Gray, New York), s. 52-56,
% https://archive.org/details/variationsonorig0000unse; baskıdan Nota Akışı için yazıldı, kamu malı (Elgar 1934'te öldü).
% Bariton uyarlaması bizim: yalnız ezgi. Ezgi birinci kemanlardadır; 20-24. ölçülerde obua ve klarnette, 32-33. ölçülerde ikinci
% kemanlardadır. Asıl ton mi bemol majör; burada sol majör okunur, fa majör duyulur. 27-31 ve 41-43. ölçüler, partisyonda da ezgiyi
% birlikte çalan alt oktavdan alındı; 24. ölçünün ilk vuruşunda obuanın uzayan sesi tutuldu (kemanlar orada bir oktav aşağıdan başlar).
% İki ayrı piyano dizgisiyle (MuseScore, PDMX, CC0) nota nota karşılaştırıldı: ezgi aynı.
!ppp!(B,G,) (C2 A,2 | D2 A,2) (A,C | B,D G2 A,2) | (F2 G,2) !<(!(A,C) |
(B,D) (B2!<)! ^C2) | (A2 B,2) !>(!(^CE) | (GE ^C3 D)!>)! | !pp!(DB, A,3 C) |
(B,G,) (C2 A,2 | D2 A,2) (A,C) | (B,D) (G2 A,2) | (F2 G,2) !<(!(A,C) |
(B,D) B2 C2 | A2 B,2 (CE)!<)! | !mf!(FA) e2 F2 | d2 E2 (FA) |
(cE) D2 (EG) | !>(!(BD) C2 (DF) | (AC) (B,3 A,)!>)! | !pp!(D4- DE |
E4 F2) | (D4- DE | A4 D2-) | !p!!<(!D2 D2 E2 |
(G3 F E2) | D2 (E3 F) | (E3 D C2)!<)! | !f!(B,G, C2 A,2) |
(D2 A,2) (A,C) | (B,D) G2 A,2 | F2 G,2 (A,C) | (B,D) B2 C2 |
A2 B,2 (CE) | !ff!(FA) e2 F2 | d2 E2 (FA) | !>!(cE D2) (FA) |
!>!(cE D2) (FA) | (3!>!cG>_E !tenuto!D3 !tenuto!D | !<(!D6!<)! | !ff!BG !^!c2 A2 |
!pp!D2 (A,3 C) | !fermata!B,6- | B,2 z2 !fermata!z2 |]
`
  });

  add({
    id: 'bariton-verdi-di-provenza',
    group: 'Orta parçalar',
    title: 'Verdi · Di Provenza il mar, il suol (La traviata)',
    tip: 'İkişer bağlı notaların ilkine hafifçe yaslan, ikincisini yumuşak bırak. 10. ölçüde La♭ (2-3) ve Si♭ (1) gelir, 12. ölçüde yeniden La (1-2) ve Si (2) çal. 36. ölçünün sonundaki tiz Fa\'da (1) bekle; 37. ölçüdeki iniş serbesttir, acele etme.',
    bass: { tip: 'İkişer bağlı notaların ilkine hafifçe yaslan, ikincisini yumuşak bırak. 10. ölçüde Sol♭ (2-3) ve La♭ (1) gelir, 12. ölçüde yeniden Sol (1-2) ve La (2) çal. 36. ölçünün sonundaki tiz Mi♭\'de (1) bekle; 37. ölçüdeki iniş serbesttir, acele etme.' },
    abc: String.raw`X:1
T:Verdi · Di Provenza il mar, il suol (La traviata)
C:Giuseppe Verdi (1813–1901) · La traviata, 1853
M:4/4
L:1/8
Q:1/4=60
K:C
% Kaynak: Ricordi şan-piyano partisyonu, "La traviata", Milano 1868, plaka 25100, s. 130–133; Germont'un ses partisi
% (https://archive.org/details/latraviata1868verd; telif süresi dolmuş).
% Asıl ton re bemol majör; perde rahat olsun diye duyulan ton bir küçük üçlü aşağı alındı, burada do majör okunur.
% Piyanonun girişi ile iki kıta arasındaki üç ölçülük bölümü alınmadı; bağ altındaki noktalar yazılmadı, pp'lerden sonraki p'ler eklendi.
% Sondaki serbest ölçü (kadans) 11/8 ve 4/4 olarak ikiye bölündü.
% Mutopia'nın N. Toledo piyano düzenlemesiyle (Traviata_09, CC0) nota nota karşılaştırıldı: ezginin perdeleri aynı.
!p!(Gc) |
({d}cBBA) A2 (AB) | ({c}BAAG) G2 (EA) | ({B}AGGF) F2 !pp!(DF) | (FEEE) Cz !p!(Gc) |
({d}cBBA) A2 (AB) | ({c}BAAG) G2 (EA) | ({B}AGGF) F2 !pp!DF | (FEEE) Cz CC |
!<(!(C_AA!<)!A) !>(!(c2_B!>)!A) | !pp!(GEGE) G2 CC | !<(!(CAA!<)!A) !>(!(c2B!>)!A) | (GEGE) G2 !f!(Ge) |
(ed)dd d2 (de) | (dc)cc A4 | z!<(!(Gcd e4-) | e!<)!efe c/z/!ppp!(GA!fermata!B) |
c4 z2 !p!(Gc) | ({d}cBBA) A2 AB | ({c}BAAG) G2 (EA) | ({B}AGGF) F2 !pp!(DF) |
(FEEE) Cz !p!(Gc) | ({d}cBBA) A2 (AB) | ({c}BAAG) G2 (EA) | ({B}AGGF) F2 !pp!(DF) |
(FEEE) Cz CC | !<(!(C_AA!<)!A) !>(!(c2_B!>)!A) | !pp!(GEGE) Gz CC | !<(!(CAA!<)!A) !>(!(c2B!>)!A) |
!pp!(GEGE) G2 !f!(Ge) | (ed)dd d2 (de) | (dc)cc A4 | z!<(!(Gcd e4-) |
e!<)!efe c/z/!ppp!(GA!fermata!B) | c4 z(GdG) | c4 z2 !fermata!f2 | [M:11/8]!f!f2-f/e/d/e/ c/d/B/d/ A/d/G2 z/(G/^F/G/ |
[M:4/4]e3d A3B) | c4 z4 |]
`
  });

  add({
    id: 'bariton-massenet-elegie',
    group: 'Orta parçalar',
    title: 'Massenet · Élégie (Op. 10 No. 5)',
    tip: 'İlk iki nota arasında bir oktav vardır: kalın Mi\'yi yumuşak başlat, havanı hızlandırıp tiz Mi\'ye kaydır. Noktalı ritimdeki onaltılıkları uzun notaya yapıştırma, kısa ama dolu çal.',
    bass: { tip: 'İlk iki nota arasında bir oktav vardır: kalın Re\'yi yumuşak başlat, havanı hızlandırıp tiz Re\'ye kaydır. Noktalı ritimdeki onaltılıkları uzun notaya yapıştırma, kısa ama dolu çal.' },
    abc: String.raw`X:1
T:Massenet · Élégie (Op. 10 No. 5)
C:Jules Massenet (1842–1912) · Les Érinnyes'in viyolonsel ezgisi, şarkı biçimi, 1875
M:4/4
L:1/8
Q:1/4=44
K:Em
% Kaynak: OpenScore Lieder Corpus, "Élégie" (lc29026391), CC0, dizen OpenScore gönüllüleri. Ses partisinin tamamı;
% piyanonun iki ölçülük girişi yok. Notadaki ton mi minördür; baritonda re minör duyulur.
% Üst üste gelen hece bağlarından yalnız uzun cümle bağları alındı.
% Notalar OpenScore dizgisiyle nota nota; 1-20. ölçüler ayrıca Gabriel Verdalle'in arp düzenlemesinin eski baskısıyla
% (E. Girod, Paris 1891; https://archive.org/details/mlodielgie00mass) gözle karşılaştırıldı: ezgi aynı, süreler orada yarım.
!p!(E2 e2 d2 ^c2 | c2 B>E G4) | !mf!(B2 A>E F4) | !p!(B2 A>B, F2 G>B, |
E3/2) z/ !f!(e2 d2 ^c2 | !>(!c2 B>E G4)!>)! | !mf!(B2 A>E F4) | !p!(B2 A>B, F2 G>B, |
E2) z2 !<(!B2 ^c>c!<)! | d2 G>A B4- | B z (D4 A>c | !<(!B2 A>c B2 A>c!<)! |
B) z !f!(B4 A>B | G2 G>B F2 !p!!>(!!fermata!F>B!>)! | E) z !mf!(e2 d2 ^c2 | !>(!c2 B>E G4)!>)! |
!mf!(B2 A>E F4) | !p!(B2 A>B, F2 G>B, | E) z !ff!(e4 =f>B | e2) (=f>B e2 c>B |
A3/2) z/ !mf!A4 !p!!>(!!fermata!G>F!>)! | !pp!E4- E2 z2 | !p!!<(!(G4 B3)!<)! e | !fermata!e8- |
e2 z6 |]
`
  });

  add({
    id: 'bariton-kopprasch-etut-17',
    group: 'Orta parçalar',
    title: 'Kopprasch · Etüt (Op. 6 No. 17)',
    tip: 'Baştan sona kırık akordur: önce her ölçünün ilk üç notasını, sonra son üçünü ağır çal, birleştirmeyi en sona bırak. İlk 12 ölçüde sekizlikler kısadır; nefesi dörtlük notalardan sonraki suslarda al.',
    abc: String.raw`X:1
T:Kopprasch · Etüt (Op. 6 No. 17)
C:Georg Kopprasch (yaklaşık 1800–1833) · 60 etüt, 1832/33
M:6/8
L:1/8
Q:3/8=66
K:C
% Kaynak: Mutopia, "60 Studies for Low Horn", dizgi: Jay Anderson, lisans: CC BY-SA 3.0
% (https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=1186). Kalın korno için yazılmış etüt; burada bariton
% (si bemol, sol anahtarı) için yazıldığı gibi okunur, dokuz ses aşağıdan (si bemol majör) duyulur. İlk baskıyla (Breitkopf & Härtel,
% Leipzig, 1. defter, s. 10) ölçü ölçü karşılaştırıldı ve ona göre bir ölçü düzeltildi: 8. ölçü baskıda aşağı iner (sol-re-si-sol),
% dizgide si ile re yer değiştirmiştir. Baskıda yalnız "Allegro molto" yazar, metronom sayısı yoktur; buradaki hız bizim.
|: !f!.c.e.g .G.c.e | .E.G.c .C.E.G | .G,.C.E .G.E.C | .G,.B,.D G2z |
.D.B,.G, .G.D.B, | .B.G.D .d.B.G | .e.c.A .c.A.^F | .G.D.B, G,2z |
!p!.c.e.g .G.c.e | .E.G.c .C.E.G | .G,.C.E .G.E.C | .F.D.B, G,2z |
!f!G,CE CEG | EGc Gce | ceg fdB | cGE C2z :|
|: !f!fdB dBG | !p!FDB, DB,G, | !f!gec ecG | !p!cGE GEC |
!f!G,2z !p!B,DG | DGB GBd | !f!G,2z !p!CEG | EGc Gce |
!f!dBG ecA | dBG cA^F | !p!GBd DGB | B,DG G,2z |
!f!ceg Gce | EGc CEG | G,CE GEC | FDB, G,2z |
G,CE CEG | EGc Gce | ceg fdB | cGE C2z :|
`
  });

  add({
    id: 'bariton-saint-saens-kugu',
    group: 'Orta parçalar',
    title: 'Saint-Saëns · Kuğu (Hayvanlar Karnavalı)',
    tip: 'Ölçüde altı dörtlük vardır ve ezgi su gibi akar: nefesi suslarda al, bağlı notalarda havayı hiç kesme. 7. ölçüde kalın Si\'den tiz Re♯\'e çıkan gamı önce yavaş, diyezlerin pistonlarını ezberleyerek çalış. Sondaki uzun Do için nefes sakla.',
    bass: { tip: 'Ölçüde altı dörtlük vardır ve ezgi su gibi akar: nefesi suslarda al, bağlı notalarda havayı hiç kesme. 7. ölçüde kalın La\'dan tiz Do♯\'e çıkan gamı önce yavaş, diyezlerin pistonlarını ezberleyerek çalış. Sondaki uzun Si♭ için nefes sakla.' },
    abc: String.raw`X:1
T:Saint-Saëns · Kuğu (Hayvanlar Karnavalı)
C:Camille Saint-Saëns (1835–1921) · Hayvanlar Karnavalı, 1886
M:6/4
L:1/8
Q:1/4=60
K:C
% Kaynak: MuseScore, "The Swan" (MuseScore 1752116), lisans: CC0; dosya PDMX arşivinden: https://zenodo.org/records/15571083.
% Viyolonsel ezgisinin bütünü; piyanonun bir ölçülük girişi ve son ölçüsü yok. Asıl ton sol majör; burada do majör okunur, si bemol
% majör duyulur. Bağlar ve nüanslar için eski Durand baskısının ezgi satırına bakıldı: Durand & Cie, Paris, D. & F. 3891
% (https://archive.org/details/lecygneextraitdu1980sain; telif süresi dolmuş). Notalar bu baskıyla ölçü ölçü, kaynak dizgiyle
% nota nota karşılaştırıldı: aynı.
!p!(c2 B2 E2) (A2 G2 C2) | (D4- DE) F4 z2 | A,4 B,C DEFG AB | (e6- e) z z4 |
(c2 B2 E2) (A2 G2 C2) | (^D4- DE) ^F6 | (B,3 ^C)^DE ^FGAB ^c^d | (g6- g) z z4 |
(g2 e2 c2) (A2 B2 c2) | (G4- GA) B4 z2 | (f2 d2 _B2) (G2 A2 B2) | (F4- FG) A4 z2 |
!<(!(A2 D2 E2) F4 GA!<)! | !>(!(B6 A4) z2!>)! | !<(!(A2 D2 E2) ^F4 GA!<)! | !>(!(_B6 =B6)!>)! |
!p!(c2 B2 E2) (A2 G2 C2) | (D4- DE) F4 z2 | A,4 B,C DEFG AB | !<(!e12!<)! |
!mf!(e2 d2 A2) (c2 B2 F2) | !<(!(A2 G2 C2) (D2 E2 C2)!<)! | !^!E6 (F2 G2 E2) | A6 (A2 B2 G2) |
!pp!c12- | c6- c z z4 |]
`
  });

  add({
    id: 'bariton-schumann-ich-grolle-nicht',
    group: 'Orta parçalar',
    title: 'Schumann · Ich grolle nicht (Op. 48 No. 7)',
    tip: 'Ezgi konuşur gibi aynı notada tekrarlar: her sekizliğe ayrı "tu" de, notaları kısaltma. 27. ölçüdeki tiz La\'dan önce derin nefes al; zor gelirse orada Re çal, Schumann ona da izin verir.',
    bass: { tip: 'Ezgi konuşur gibi aynı notada tekrarlar: her sekizliğe ayrı "tu" de, notaları kısaltma. 27. ölçüdeki tiz Sol\'den önce derin nefes al; zor gelirse orada Do çal, Schumann ona da izin verir.' },
    abc: String.raw`X:1
T:Schumann · Ich grolle nicht (Op. 48 No. 7)
C:Robert Schumann (1810–1856) · Dichterliebe (Şair Aşkı), 1840
M:4/4
L:1/8
Q:1/4=84
K:C
% Kaynak: OpenScore Lieder Corpus, "Ich grolle nicht" (lc4978382), CC0, dizen OpenScore gönüllüleri. Ses partisinin tamamı;
% piyanonun üç ölçülük kapanışı yok. Notadaki ton do majördür; baritonda si bemol majör duyulur.
% 27-29. ölçülerde Schumann iki yol yazar: burada küçük notalarla verilen ince yol var. Kalın yol aynı ritimle re, re-do diyez,
% do-si üzerinde kalır.
% Notalar OpenScore dizgisiyle ve Mutopia Project'teki ayrı dizginin (Alexandre Benéteau, Breitkopf & Härtel 1882 baskısından,
% CC0) MIDI dosyasıyla nota nota karşılaştırıldı, aynı.
z4 z !mf!E D>C | F4 z F FF | _A6- AG | E4 z4 |
E2 EE B3 A | A4 z4 | A2 AA e3 d | d4- d3 d |
d4- d3 c | B4 z2 z G | G4- G3 F | E4 z E EE |
!>!A4 z E E>E | A>E E2 z ^F FF | B4 z ^F FF | B>^F F2 z !f!G GG |
G8- | G4 z4 | z4 z !f!E D>C | F4 z F FF |
_A6- AG | E4 z2 z !p!E | E3 E B3 B | A2 A2 z A AA |
!<(!AA AA e3 e!<)! | d2 d2 z d dd | dd dd a3 a | (g4 f)f ff |
ff ff e3 d | c2 z2 z !f!B BB | A4 z G GG | C8- |
C4 z4 |]
`
  });

  add({
    id: 'bariton-leoncavallo-mattinata',
    group: 'Orta parçalar',
    title: 'Leoncavallo · Mattinata',
    tip: '6/8\'i ölçüde iki büyük vuruş gibi say. Onaltılık üçlemeler (2. ölçü) dilsiz, tek hareketle döner. Nakarat ikinci kez bir oktav yukarıda biter: son Fa\'lara nefes sakla.',
    bass: { tip: '6/8\'i ölçüde iki büyük vuruş gibi say. Onaltılık üçlemeler (2. ölçü) dilsiz, tek hareketle döner. Nakarat ikinci kez bir oktav yukarıda biter: son Mi♭\'lere nefes sakla.' },
    abc: String.raw`X:1
T:Leoncavallo · Mattinata
C:Ruggero Leoncavallo (1857–1919) · 1904
M:6/8
L:1/8
Q:3/8=56
K:C
% Kaynak: OpenScore Lieder Corpus, "Mattinata" (lc29421746), CC0, dizen OpenScore gönüllüleri; son iki ölçüdeki ikinci bitiş
% ilk baskıdan: G. Ricordi & Co., New York 1904, 114160 (https://archive.org/details/mattinatatisday00leon; telif süresi dolmuş).
% Ses partisinin tamamı; nakarat baskıdaki gibi iki kez, ikincisinde ezgi yukarıda biter. Piyanonun beş ölçülük girişi yok.
% Asıl ton mi majör; burada do majör okunur, si bemol majör duyulur.
% Notalar OpenScore dizgisiyle nota nota, Ricordi baskısının taramasıyla ölçü ölçü gözle karşılaştırıldı, aynı.
(G | cde (3c/d/c/BA | c D2- D) z (E | FAc (3B/c/B/A>B, | G3- G) z (E |
EFG E^C>A, | E D2- D) z (C | B,EG ^F^DB, | !<(!B6- |
B3- B2)!<)! (G | cde (3c/d/c/BA | c D2- D) z (E | FAc (3B/c/B/A>B, |
G3- G) z (G | _BAB GG) (^F/G/ | e3 d2) (B | GDB, EC^F |
G6) | z2 z !p!(GEG | A3) G{AG}EG | A A2 !<(!A^FA |
B2 B ABc!<)! | d3 !f!!>!f!>!e>B | B2 c dc>^F | A2 G c_Ac |
(GE)C F!fermata!F>B, | C2 z !p!(GEG | A3) G{AG}EG | A A2 !<(!A^FA |
B2 B ABc!<)! | d3 !f!!>!f!>!e>B | B2 c dc>^F | A2 G c_Ac |
(GE)c ff>B | c3- c z2 |]
`
  });

  add({
    id: 'bariton-tosti-ideale',
    group: 'Orta parçalar',
    title: 'Tosti · Ideale',
    tip: 'Aynı notada yinelenen sekizlikleri dille hafifçe ayır, aralarında havayı kesme. 3, 5, 6 ve 16. ölçülerde üçlemeler düz sekizliklerle yan yanadır: bir vuruşa üç eşit nota say. 27. ölçüdeki uzun Mi (0) doruktur; nefesini 26. ölçüdeki virgülde al.',
    bass: { tip: 'Aynı notada yinelenen sekizlikleri dille hafifçe ayır, aralarında havayı kesme. 3, 5, 6 ve 16. ölçülerde üçlemeler düz sekizliklerle yan yanadır: bir vuruşa üç eşit nota say. 27. ölçüdeki uzun Re (0) doruktur; nefesini 26. ölçüdeki virgülde al.' },
    abc: String.raw`X:1
T:Tosti · Ideale
C:Francesco Paolo Tosti (1846–1916) · Salon şarkısı, 1882 · söz Carmelo Errico
M:4/4
L:1/8
Q:1/4=58
K:G
% Kaynak: OpenScore Lieder Corpus, "Ideale", CC0, dizen OpenScore gönüllüleri
% (https://github.com/OpenScore/Lieder/tree/main/scores/Tosti%2C_Francesco_Paolo/_/Ideale). Notalar, bağlar ve nüanslar için eski
% baskıyla ölçü ölçü karşılaştırıldı: G. Ricordi & C., Milano, plaka 48404, s. 3–7 (https://archive.org/details/otufm-01-9-4_202406;
% telif süresi dolmuş): aynı. Virgül biçimindeki nefes işaretleri de bu baskıdandır.
% Ses partisinin tamamı; piyanonun girişi ve son ölçüsü yok, iki kıtanın arasındaki üç sus ölçüsü çıkarıldı.
% Asıl ton la majör; burada sol majör okunur, fa majör duyulur.
z4 !p!z !tenuto!B !tenuto!B!tenuto!A | G2- G!tenuto!G !tenuto!G!tenuto!G !tenuto!F!tenuto!G | !tenuto!c2 c z (3FFF E3/2D/ | G2 G2 z !tenuto!B !tenuto!B!tenuto!A |
G4 (3GGG !tenuto!F!tenuto!G | !tenuto!B2 A2 (3zEF (3GFE | D2 D2 z !<(!!tenuto!D !tenuto!D!tenuto!E | F2- FF/G/ A2 G!<)! z/ F/ |
B2 B!breath!A/B/ c2 !tenuto!B!tenuto!A | d2 d2 z2 d3/2^d/ | e2 !tenuto!G!tenuto!G !tenuto!G!tenuto!G !tenuto!F!tenuto!G | d2 d!breath!B GE E3/2D/ |
G2 G2 z4 | z4 !p!z !tenuto!B !tenuto!B!tenuto!A | G2 G!breath!!tenuto!G !tenuto!G!tenuto!G !tenuto!F!tenuto!G | c2 c2 !pp!(3zFF (3FED |
G2- G z z !<(!!tenuto!B !tenuto!B!tenuto!A | G2 G!<)!G/G/ !tenuto!G!tenuto!G!breath! !pp!!tenuto!F!tenuto!G | B2 A2 (3zEF (3GFE | D2- D z z4 |
!pp!c4 A z (3A^GA | B4- B2 z2 | !p!c2 cc (3cAA (3A^GA | B4 B z BB |
.B.A .A.A .A!breath!!>!A !>!B!>!c | !<(!d2 d2!breath! (3GGG !>!G!>!G!<)! | !f!e4 e!breath!!tenuto!G !tenuto!F!tenuto!G | B2 d!breath!B ({B}A3 G) |
G2 z2 z4 | z8 | !p!G4 GG GG | D2 z2 z4 |
!pp!D4 D2 z2 | !ppp!D6 D2 |]
`
  });

  add({
    id: 'bariton-faure-apres-un-reve',
    group: 'Orta parçalar',
    title: 'Fauré · Après un rêve (Op. 7 No. 1)',
    tip: 'Üçlemeler acele etmeden, eşit üç nota olsun; arkasındaki düz sekizliklerle karıştırma (4. ölçü). Bağlı cümleleri tek nefeste çalabilmek için önce iki ölçülük parçalarla çalış.',
    abc: String.raw`X:1
T:Fauré · Après un rêve (Op. 7 No. 1)
C:Gabriel Fauré (1845–1924) · Üç Şarkı, 1878
M:3/4
L:1/8
Q:1/4=60
K:Dm
% Kaynak: OpenScore Lieder Corpus, "Après un rêve" (lc6810863), CC0, dizen OpenScore gönüllüleri. Fransızca sözlere göre
% yazılmış ses partisinin tamamı; piyanonun ilk ve son ölçüsü yok. Asıl ton do minördür: baritonda re minör okunur, do minör duyulur.
% Notalar OpenScore dizgisiyle ve Mutopia Project'teki ayrı dizginin (Tak-Shing Chan, Choudens 1880 baskısından, CC0) MIDI
% dosyasıyla nota nota karşılaştırıldı, aynı. 31. ölçüdeki sol'ler Fransızca sözlerde iki hecedir, bağlanmaz (Mutopia'daki gibi).
!p!A2 !<(!d2 e2!<)! | f2- (3fed (3fed | !>(!d4!>)! c2 | _eG e2 d^c |
!<(!d3 d c>B!<)! | A2- !>(!((3ABc (3Bcd)!>)! | A6 | A2 (3:2:2F2G (3:2:2A2B |
c2- (3cGG (3G^FG | B4 A2 | !<(!d2 d3 _d!<)! | c2 F2 F2 |
G2- !>(!((3G_AB) ((3AB)c!>)! | c4 F2 | z6 | !<(!A2 d2 e2!<)! |
f2- (3fed (3fed | !>(!d4!>)! c2 | _eG e2 d^c | d3 d cB |
A2- ((3ABc (3Bcd) | A6 | A2 ((3:2:2F2G) ((3:2:2A2B) | c2- cG (3G^FG |
B2 A2 D2 | _E2- ((3EFG) (3FGA | A2 D2 ^F2 | (3:2:2G2G (3GAB (3cBc |
d2 D2 d2 | !f!g4 G2 | G2 (3GA=B (3cd_e | _e2- !>(!((3edf (3edc)!>)! |
_e4 !<(!c>c!<)! | f4 _e2 | _e2- (3edc (3BAG | A2- !>(!((3ABA (3GAB)!>)! |
A4 A2 | d4 d2 | d4 d>e | !f!f6 |
!>(!e4 e2!>)! | !p!e4 d2 | c3 A FG | !pp!A2- ((3AGF (3GAB |
A6) | D6 |]
`
  });

  add({
    id: 'bariton-musorgski-bydlo',
    group: 'Zor parçalar',
    title: 'Musorgski · Bydło (Bir Sergiden Tablolar)',
    tip: 'Orkestra uyarlamasında çoğu kez eufonyumla çalınan ünlü solo. Bütün notalar ağır ve doludur: sesi yalnız suslarda kes. Re\'den tiz La\'ya (1-2) sıçrarken havanı önceden hızlandır, dudağını sıkma. Tema orta bölümden sonra yeniden gelir; gücünü oraya sakla.',
    bass: { tip: 'Orkestra uyarlamasında çoğu kez eufonyumla çalınan ünlü solo. Bütün notalar ağır ve doludur: sesi yalnız suslarda kes. Do\'dan tiz Sol\'e (1-2) sıçrarken havanı önceden hızlandır, dudağını sıkma. Tema orta bölümden sonra yeniden gelir; gücünü oraya sakla.' },
    abc: String.raw`X:1
T:Musorgski · Bydło (Bir Sergiden Tablolar)
C:Modest Musorgski (1839–1881) · Bir Sergiden Tablolar, 1874
M:2/4
L:1/8
Q:1/4=46
K:Am
% Kaynak: Mutopia, "Pictures at an Exhibition: Bydlo", dizgi: Knute Snortum, lisans: CC BY-SA 4.0; kaynağı Pavel Lamm'ın baskısı
% (https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=475). Piyano için yazılmış parçanın ezgisi; eşlik alınmadı. Ravel'in
% orkestrası kullanılmadı. Orta bölümün akorlarında en üstteki ses alındı; 21-47. ölçülerin ezgisi ilk temanın yerine, iki oktav
% aşağıya yazıldı. Ezginin bittiği yerden sonraki dokuz ölçü (yalnız eşlik ve bir yankı) yok.
% Asıl ton sol diyez minör; burada la minör okunur, sol minör duyulur (aslından yarım ses pes). Notalar 1886 tarihli Bessel
% baskısıyla ölçü ölçü karşılaştırıldı: aynı; temanın son dönüşündeki "p" (47. ölçü) o baskıdan.
z2 !ff!(E2- | EG/F/) !tenuto!E!tenuto!F | !tenuto!E!tenuto!A!tenuto!B!tenuto!c | !tenuto!B2 !tenuto!A z |
(!tenuto!d2 a) z | (!tenuto!d2 a).a | !tenuto!e2 !tenuto!d2 | (ceB) z |
!tenuto!A2 (GF | E) z (E2- | EG/F/) !tenuto!E!tenuto!F | !tenuto!E!tenuto!A!tenuto!B!tenuto!c |
!tenuto!B2 !tenuto!A z | (!tenuto!d2 f) z | !tenuto!f2 !tenuto!f2 | (_e4- |
_e2 ^c) z | (!tenuto!d2 a).a | !tenuto!e!tenuto!c (!tenuto!B2 | A3) z |
fdec | d_B G2 | fdec | dz G2 |
fdec | d_B G2 | d2 G2 | d2 (AG) |
d2 G2 | d2 e2 | (fa) _e2 | (^c2 dA) |
(_B2 A2 | G2 d) z | !<(!B4 | c z a z |
f z e c!<)! | !ff!A z (E2- | EG/F/) !tenuto!E!tenuto!F | !tenuto!E!tenuto!A!tenuto!B!tenuto!c |
(!tenuto!B2 A) z | (!tenuto!d2 a) z | (d2 .a).a | !tenuto!e2 !tenuto!d2 |
(ce.B) z | !tenuto!A2 (GF | E) z !p!(E2- | EG/F/) !tenuto!E!tenuto!F |
!tenuto!E!tenuto!A!tenuto!B!tenuto!c | (!tenuto!B2 A) z | (!tenuto!d2 f) z | !tenuto!f2 !tenuto!f2 |
z2 (!tenuto!a2 | ec B2 | !pp!A) z z2 |]
`
  });

  add({
    id: 'bariton-kopprasch-etut-22',
    group: 'Zor parçalar',
    title: 'Kopprasch · Etüt (Op. 6 No. 22)',
    tip: 'Ölçüyü sekiz sekizlik olarak say. Önce küçük yazılmış süs notalarını ve trilleri atla, yalnız ana notaları çal; ritim oturunca süsleri birer birer ekle. 6. ölçüde Mi\'den tiz Sol\'e sıçrarken havanı hızlandır.',
    bass: { tip: 'Ölçüyü sekiz sekizlik olarak say. Önce küçük yazılmış süs notalarını ve trilleri atla, yalnız ana notaları çal; ritim oturunca süsleri birer birer ekle. 6. ölçüde Re\'den tiz Fa\'ya sıçrarken havanı hızlandır.' },
    abc: String.raw`X:1
T:Kopprasch · Etüt (Op. 6 No. 22)
C:Georg Kopprasch (yaklaşık 1800–1833) · 60 etüt, 1832/33
M:C
L:1/16
Q:1/4=50
K:G
% Kaynak: Mutopia, "60 Studies for Low Horn", dizgi: Jay Anderson, lisans: CC BY-SA 3.0
% (https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=1186). Kalın korno için yazılmış etüt; burada bariton
% (si bemol, sol anahtarı) için yazıldığı gibi okunur, dokuz ses aşağıdan (fa majör) duyulur. İlk baskıyla (Breitkopf & Härtel, Leipzig,
% 1. defter, s. 13) ölçü ölçü karşılaştırıldı: notalar aynı; dizginin ikinci bölümün 9. ölçüsüne koyduğu açılan ses işareti baskıda yok, alınmadı.
% Baskı ilk ölçüde "dolce", ikinci bölümün başında "rinf." yazar. Hız "Adagio espressivo" diye verilir, metronom sayısı yoktur; buradaki sayı dizgiden.
|: !p!G4 (G3{AGFG}A) (B3c/B/) A2G2 | d4 {ed}(^cded) A4 !trill!B4{AB} | c4 {dc}(Bcdc) E4 !trill!F4{EF} | (G3(3A/G/F/) G2AB !<(!(A4 ^A4)!<)! |
!>(!B6 ({d}c!>)!B) f(e^d)(c B)(AG)F | G4 (GABG) E2g2f2e2 | (d^cBA) (eB)cg (fc)d^A (BFG/B/G/E/) | F2A2 d2^A2 (B2F2) (GFGE) |
!turn!A3B !<(!!turn!^c3d efg!<)!e dcBc | !>(!d3!>)!A f3e d4 z4 :|
|: d4- (d3{ed^cd}e) =f2d2B2A2 | ^GEFG ABcd e4 !trill!d4{cd} |
c4 {dc}(Bcdc) B(Ac)(B d)c (3(ecA) | (G6AG) F4 z4 | {G,}!p!G4- (G3{AGFG}A) (B3c/B/) A2G2 | d4 {ed}(^cded) A4 !trill!B4{AB} |
c2E2B2A2 (GA/G/FG) !<(!ABcd!<)! | !f!c2B2g2^d2 e2B2 (cEBA) | !turn!G3A !turn!B3c (^cd!>(!ed) =cAEF!>)! | !p!G3D B3A G4 z4 :|
`
  });

  add({
    id: 'bariton-rahmaninov-vocalise',
    group: 'Zor parçalar',
    title: 'Rahmaninov · Vocalise (Op. 34 No. 14)',
    tip: 'Tek bir uzun şarkı gibi, dilini az kullanarak çal; 7, 18, 22 ve 31. ölçülerdeki suslarda derin nefes al. 2, 17, 30, 32 ve 38. ölçüler 2/4\'lüktür: orada iki vuruş say. En kalın nota 31. ölçüdeki La (1-2), en tiz nota 35. ölçüdeki La\'dır (1-2).',
    bass: { tip: 'Tek bir uzun şarkı gibi, dilini az kullanarak çal; 7, 18, 22 ve 31. ölçülerdeki suslarda derin nefes al. 2, 17, 30, 32 ve 38. ölçüler 2/4\'lüktür: orada iki vuruş say. En kalın nota 31. ölçüdeki Sol (1-2), en tiz nota 35. ölçüdeki Sol\'dür (1-2).' },
    abc: String.raw`X:1
T:Rahmaninov · Vocalise (Op. 34 No. 14)
C:Sergey Rahmaninov (1873–1943) · Sözsüz şarkı, 1915
M:4/4
L:1/8
Q:1/4=52
K:Am
% Kaynak: Vocalise, soprano ya da tenor ve piyano için asıl biçim, Boosey & Hawkes (Edition A. Gutheil), Londra, H. 15654, s. 2–5
% (https://archive.org/details/vocaliseop34no1400rach). Ses partisi bu baskıya göre yazıldı; yayına hazırlayan adı yok, notalar
% bestecinindir. Kaynak 2: MuseScore, "Rachmaninoff Vocalise Op. 34 n. 14" (MuseScore 6212249), lisans: CC0; dosya PDMX arşivinden:
% https://zenodo.org/records/15571083. Nota nota karşılaştırıldı. İki bölümün tekrarı yazılmadı, her bölüm bir kez çalınır.
% Asıl ton do diyez minör; burada la minör okunur, sol minör duyulur. Piyanonun son ölçüsü yok.
z2 z !p!(c/B/ c3) (A/!<(!B/ | [M:2/4]c!<)!B/A/ !>(!B!>)!G/A/ | [M:4/4]B4-) B(!<(!A/G/ A!<)!!>(!F/G/)!>)! | A4- A(G/F/ !<(!E3/2D/!<)! |
!>(!E3/2F/!>)! E2-) E/(!<(!F/A/c/!<)! !>(!d3/2e/!>)! | c3) (_B A2 ^G2 | A4) z !mf!!<(!(A2 G!<)! | ^F4-) F!<(!(F GA!<)! |
A!>(!G/A/!>)! B2-) B(!<(!E/^F/ GA/B/!<)! | ^c4-) c!<(!(^A Bc!<)! | !f!^cB/c/ d2-) !>(!d(c BA!>)! | !mf!B3) (A/^G/ A3) !p!(E/^F/ |
!<(!^GA/B/!<)! !f!c2-) c!>(!(B A=G!>)! | G^F/G/ !mf!A2-) A(G/F/ GD/E/ | !<(!^FG/A/!<)! !f!_B2-) B!>(!(A G=F!>)! | E4 ^D3) (A |
[M:2/4]!p!B3/2A/ G/A/^F | [M:4/4]E4) z !mf!(B2 A | ^G2 B2-) B !<(!(B2 A!<)! | ^G2 B2-) B!f!(c B!>(!A |
GA BG!>)! E2-) E/!<(!(^F/^G/d/!<)! | !p!c4) z !mf!(c2 B | A2 c2-) c!<(!(c BA/G/!<)! | A2 !<(!c2-) c!<)!!f!(d cB |
AB !>(!cA!>)! F2-) F/!<(!(G/A/c/!<)! | d4 !>(!E3)!>)! !<(!(d!<)! | !ff!e6 d2 | ^cB/c/ d2-) !>(!d(=c BA!>)! |
^G=G/^G/ A2-) A(=G2 F | [M:2/4]!p!E3/2D/ C/D/B, | [M:4/4]A,4) z2 !p!(CD | [M:2/4]ED/E/ FE/F/ |
[M:4/4]G3) (F/G/ A2 B2 | c3) (d !<(!e4-) | e(f ga!<)! !>(!fe dc/d/!>)! | e3) (d c2 B2 |
A8-) | [M:2/4]!fermata!A4 |]
`
  });

  add({
    id: 'bariton-flegier-le-cor',
    group: 'Zor parçalar',
    title: 'Flégier · Le Cor (Av Borusu)',
    tip: '6/16\'lık av bölümlerinde ölçüde iki vuruş vardır, her vuruşa üç onaltılık say. 60. ölçüdeki tiz Fa\'yı (1) tut, sonra Si (2), Sol♯ (2-3), Fa (1), Re (1-3), Si (2) ile kalın Sol♯\'e (2-3) in; bu inişi önce ağır çalış. 23, 57 ve 71. ölçülerdeki kalın La (1-2) için bol hava ver.',
    bass: { tip: '6/16\'lık av bölümlerinde ölçüde iki vuruş vardır, her vuruşa üç onaltılık say. 60. ölçüdeki tiz Mi♭\'ü (1) tut, sonra La (2), Fa♯ (2-3), Mi♭ (1), Do (1-3), La (2) ile kalın Fa♯\'e (2-3) in; bu inişi önce ağır çalış. 23, 57 ve 71. ölçülerdeki kalın Sol (1-2) için bol hava ver.' },
    abc: String.raw`X:1
T:Flégier · Le Cor (Av Borusu)
C:Ange Flégier (1846–1927) · söz Alfred de Vigny
M:4/4
L:1/8
Q:1/4=60
K:F
% Kaynak: Le Cor (The Horn), orta ses için baskı, G. Schirmer, New York 1898, plaka 13872, s. 2–7
% (https://archive.org/details/lecorhornmedvoic00flgi; telif süresi dolmuş). Ses partisi baskıdan Nota Akışı için yazıldı.
% Kaynak 2: OpenScore Lieder Corpus, "Le cor", CC0, dizen OpenScore gönüllüleri
% (https://github.com/OpenScore/Lieder/tree/main/scores/Fl%C3%A9gier%2C_Ange); pes ses, re majör. Nota nota karşılaştırıldı.
% Baskıda iki seçenekli yerlerde bestecinin pes sesi alındı. Hızlı av bölümleri baskıda 6/8'liktir; uygulama tek hızla çaldığı için
% yarı değerlerle, 6/16 yazıldı. Piyanonun girişi, ara ölçüleri ve son ölçüsü yok. Fa majör okunur, mi bemol majör duyulur.
!mf!c4 GG E3/2G/ | C4- C2 z3/2 G/ | c4- cc d3/2e/ | c4- c2 z2 |
[M:6/16]z z/ z/ !f!C/C/ | F3/2 AA/ | c3/2- cc/ | BA/ GF/ |
G3/2 GG/ | G3/2 cB/ | AG/ FG/ | A3/2 G3/2 |
F3/2 F/ z | z z/ z !f!c/ | cc/ cc/ | c3- |
c3/2- c/ z | z z/ !p!C3/2 | CC/ CC/ | !fermata!F3/2 F/ z |
[M:4/4]!f!f4 cc A3/2c/ | F4- F2 z3/2 C/ | F4 C2 A,3/2C/ | [M:6/16]yF3- |
F3- | F3- | F3- | !fermata!F3 |
[M:4/4]z4 z2 !p!A3/2A/ | A4 A2- A z/ A/ | B6!breath! BA | G6 FG |
A6 A3/2A/ | !<(!(c2 d2)!breath! e2 f2!<)! | (B4 B)!breath!G AG | !>(!c6 C2!>)! |
F4 z4 | !mf!!<(!A4 AE A3/2c/!<)! | e6 !>(!=B3/2^G/ | E4 E3!>)! E |
=G4 G4 | !<(!G4 GD G3/2B/!<)! | d4- !>(!dA FG!>)! | !p!A6 A2 |
A4 A2 !pp!A3/2A/ | A4 A2- A z/ A/ | B6!breath! BA | G6 FG |
A6 A3/2A/ | !<(!(c2 d2)!breath! e2 f2!<)! | (B4 B)!breath!G AG | !>(!c6 C2!>)! |
F4 z4 | !p!(3:2:2A2A (3GAB A2 (3:2:3F!<(!A3/2d/!<)! | !f!f3 e d2 !p!A3/2A/ | B2 A3/2G/ d!tenuto!.A !tenuto!.F!tenuto!.G |
A3 A A,4 | z4 (3:2:3zD3/2F/ A2 | z4 (3:2:3zF3/2A/ d2 | z !f!!fermata!!>!f2 =B (^GF) D=B, |
^G,4 G,2 z2 | !ff!(3zA,D (3:2:3FA3/2d/ f4- | (3fed (3AFG !>(!A4!>)! | [M:6/16]D3/2- D/ z |
[M:4/4]!f!c4 GG E3/2G/ | C4- C2 z3/2 G/ | c4- cc d3/2e/ | c4- c2 z2 |
!f!f4 cc A3/2c/ | F4- F2 z3/2 C/ | F4 C2 A,3/2C/ | [M:6/16]yF3- |
F3- | F3- | F3- | F3- | F3 |]
`
  });

  // The melodies of library.js that suit it as well, in this order.
  BF.library.share('baritone', [
    'izmir-marsi', 'osman-pasa-marsi', 'genclik-marsi', 'ceddin-deden', 'ey-sanli-ordu', 'estergon-kalasi',
    'sivastopol-marsi', 'mecidiye-marsi', 'mahmudiye-marsi', 'aziziye-marsi', 'alay-marsi', 'hos-gelisler-ola',
    'genc-osman', 'sancak-marsi', 'istiklal-marsi-ilk-beste', 'ordunun-duasi', 'neside-i-zafer', 'kacanik-marsi',
    'gafil-ne-bilir', 'amalimiz-efkarimiz', 'cihadi-ekber-marsi', 'sehzade-suleyman-marsi', 'nese-ye-ovgu',
    'frere-jacques', 'brahms-ninni', 'dvorak-largo', 'elgar-pomp', 'marseillaise', 'handel-largo', 'handel-lascia',
    'schubert-ave-maria', 'martini-plaisir-damour', 'londonderry-air', 'verdi-va-pensiero', 'schubert-serenat',
    'offenbach-barcarolle', 'bach-air', 'gluck-kutsal-ruhlar', 'katibim', 'puccini-nessun-dorma', 'grieg-solveig',
    'dede-efendi-gulnihal', 'verdi-la-donna-e-mobile', 'caykovski-kugu-golu', 'strauss-mavi-tuna', 'smetana-moldau',
    'borodin-polovec-dansi', 'greensleeves', 'auld-lang-syne', 'gruber-sessiz-gece', 'amazing-grace',
    'when-the-saints', 'cottrau-santa-lucia', 'larionov-kalinka', 'charpentier-te-deum', 'bach-arioso',
    'bach-wachet-auf', 'bach-jesu-joy', 'bizet-toreador', 'bizet-habanera', 'mozart-papageno',
    'mozart-voi-che-sapete', 'schumann-traumerei', 'mascagni-intermezzo', 'verdi-brindisi', 'vivaldi-kis-largo',
    'caykovski-italyan-sarkisi', 'grieg-sabah', 'mendelssohn-dugun-marsi', 'radetzky-marsi', 'sousa-yildizlar',
    'verdi-aida-zafer-marsi', 'grieg-asenin-olumu', 'de-curtis-torna-a-surriento', 'denza-funiculi-funicula',
    'kara-gozler', 'iradier-la-paloma', 'rosas-sobre-las-olas', 'clarke-danimarka-prensi', 'gounod-askerler-korosu',
    'musorgski-promenad', 'ravel-pavane', 'mozart-ave-verum', 'mozart-lacrimosa', 'liszt-ask-dusu',
    'bach-gounod-ave-maria', 'donizetti-una-furtiva-lagrima', 'joplin-entertainer', 'grieg-dag-krali',
    'caykovski-findikkiran-mars', 'brahms-macar-dansi-5'
  ]);
})(typeof window !== 'undefined' ? window : globalThis);

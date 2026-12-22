/*
 * BlokFlüt — pieces for the trumpet in B♭, written a tone above the sound.
 *
 * Only works whose composers and arrangers died in or before 1955, or old folk tunes; where the notes come from, who set
 * them and under which licence stands in each piece's "% Kaynak" lines and in songs/LICENSES.md. They are written as the
 * instrument's player reads them and are never moved to fit it. Format: see library.js.
 */
(function (root) {
  'use strict';
  const BF = root.BF;
  const add = (song) => BF.library.add(Object.assign({ instrument: 'trumpet' }, song));

  add({
    id: 'trompet-mars-colonel-bogey',
    group: 'Dünya marşları',
    title: 'Alford · Colonel Bogey',
    tip: 'Baştaki iki nota (Sol-Mi) marşın çağrısıdır: ilkini vurgulu, ikincisini kısa çal, aradaki esleri tam say. İkinci bölüm bas çalgıların ezgisidir; orada daha geniş ve dolu üfle.',
    abc: String.raw`X:1
T:Alford · Colonel Bogey
C:Kenneth J. Alford (1881–1945) · 1914
M:2/2
L:1/8
Q:1/2=112
K:C
% Kaynak: Colonel Bogey, March; piyano baskısı, Hawkes & Son, London 1916 (H. & S. 5399; kamu malı); archive.org/details/CSM_00034.
% Baskıdan BlokFlüt için yazıldı: ezgi si♭ çalgılar için aktarıldı, ana ezginin ikinci yarısı ile trionun sonu bir oktav aşağıda. "D.C. al Fine" (baştan "Fine" yazan yere) yazılmadı.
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
    id: 'trompet-mars-sambre-et-meuse',
    group: 'Dünya marşları',
    title: 'Planquette · Sambre et Meuse Alayı',
    tip: 'Fransız ordusunun geçit marşı: 1870\'lerin bir şarkısı bandoya uyarlanmıştır. Noktalı ritimleri keskin tut; La-Si-Do♯ ile başlayan nakaratı şarkı gibi söyle, sondaki kalın ezgide sesi büyüt.',
    abc: String.raw`X:1
T:Planquette · Sambre et Meuse Alayı
C:Robert Planquette (1848–1903) · bando için Joseph Rauski (1837–1910)
M:2/4
L:1/8
Q:1/4=120
K:C
% Kaynak: Le régiment de Sambre et Meuse (French National Defile March); bando notası, 1. kornet partisi (düzenleme J. S. Seredy, 1946'da öldü, ve L. P. Laurendeau, 1916'da öldü).
% Nota dizgisi: Maurice van Ploeg (MuseScore 2357331), PDMX veri kümesi, CC0 1.0 (kamu malına bırakılmış): zenodo.org/records/15571083.
% BlokFlüt için: son bölümde ezgi trombon ve baritonda olduğundan, oradaki partiden yazıldı.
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
B4- | B^f g>f | ea e^c | {B^c}B7/2 A/ |
A2 z2 | z2 !ff!!>!E2 || !>!A4- | A z B>^c |
A4- | A z !>!G2 | !>!F4- | F z G>A |
F4- | F z !>!E2 | !>!D4- | D z E>F |
D4- | DA B>A | Gc Ge | d7/2 c/ |
c2 z2 | !>!c z !>!c z | !>!c z z2 |]
`
  });

  add({
    id: 'trompet-mars-cift-basli-kartal',
    group: 'Dünya marşları',
    title: 'J. F. Wagner · Çift Başlı Kartal (op. 159)',
    tip: 'Baştaki sekizlik, iki onaltılık ve dörtlük bir davul ritmidir: dilini hafif tut, onaltılıkları sıkıştırma. Üçlemelerde her dönüşte gelen Sol hep aynı güçte kalsın.',
    abc: String.raw`X:1
T:J. F. Wagner · Çift Başlı Kartal (op. 159)
C:Josef Franz Wagner (1856–1908)
M:2/4
L:1/16
Q:1/4=112
K:C
% Kaynak: Under the Double Eagle (Unter dem Doppeladler), March, op. 159; piyano baskısı, Whaley, Royce & Co., Toronto 1904 (W. R. & Co. 1070; kamu malı); archive.org/details/CSM_002169.
% Baskıdan BlokFlüt için yazıldı: si♭ çalgıların rahat aralığına aktarıldı; ikinci bölüm sol eldeki bas ezgisidir. Baskıda trionun ardından marş baştan bir kez daha yazılıdır, burada yazılmadı.
!f!G2GG !>!G4 | G2GG !>!G4 | c2cc c2c2 | B2GG !>!G4 |
_e2ee !>!e4 | d2dd !>!d4 | .A,.B,.^C.D .E2.^F2 | D2 z2 !>!d2 z2 |
G2GG !>!G4 | G2GG !>!G4 | c2cc c2c2 | B2GG !>!G4 |
e2ee !>!e4 | d2e2 ^f2g2 | A2 z2 !>!d2 z2 | G2 z2 !mf!c2 z c |:
!p!(B3^A B3A | B3^A B2)=A2 | (G3^F) G4- | G2 z2 (3.G2.A2.E2 |
(3.F2.G2.B2 (g4 | (3g2)G2f2 (3e2G2d2 | (3c2E2A2 G4- | G2) z2 !mf!c2 z c |
!p!(B3^A B3A | B3^A B2)=A2 | (G3^F) G4- | G2 z2 (3.G2.A2.E2 |
(3!f!D2G2B2 !>!d4 | (3D2^F2A2 !>!d4 | g2GG G2G2 |1 G2 z2 !mf!c2 z c :|2 G2!ff!!>!G,2 !>!A,2!>!B,2 |:
!ff!!>!C4 G,4 | !>!E4 B,2C2 | !>!A4 !>!G4 | !>!E6 E2 |
!>!G4 !>!F4 | D4 !>!G4 | !>!E8 | !>!C6 (G,2 |
C2) z (C G,2) z (G, | E2) z (E B,2)C2 | !>!A4 !>!G4 | !>!E6 (E2 |
G2) z (G F2) z (F | D2) z (D G2)G2 | !>!C2 z2 !>!C2 z2 |1 !>!C2!>!G,2 !>!A,2!>!B,2 :|2 !>!C2CC C2 z2 ||
[K:F] z8 | z4 !p!(c4 |: (d4) A2d2 | .c4) (.A2.F2) | (C8 | C2) z2 !pp!(F2A2) | !>!D4 !>!C4 | (F4 d4 |
E8- | E2) z2 !p!(c4 | (d4) B2d2 | .c4) (.B2.E2) | (C8 | C2) z2 !pp!(E2G2) | !>!D4 !>!C4 | (E4 c4 |
A8- | A2) z2 !p!(c4 | (d4) A2d2 | .c4) (.A2.F2) | (C8 | C2) z2 !pp!(F2A2) | !>!D4 !>!C4 | (F4 f4) |
(f8 | f2)(.f2 .f2.f2) | !ff!!>!f4 !>!f4 | !>!e4 !>!d4 | !>!(d8 | d2)(c2 A2F2) | !>!C4 !>!B4 | !>!A4 !>!G4 |1
(F8 | F2) z2 !p!c4 :|2 F2 z2 !>!c4 | f2ff f2 z2 |]
`
  });

  add({
    id: 'trompet-mars-washington-post',
    group: 'Dünya marşları',
    title: 'Sousa · The Washington Post',
    tip: 'Ölçüyü ikiye say, sekizlikleri üçer üçer hisset. Baştaki yarım seslerde (Re-Re♯-Mi, sonra Mi-Mi♭-Re-Do♯) pistonları notayla aynı anda, dibe kadar indir.',
    abc: String.raw`X:1
T:Sousa · The Washington Post
C:John Philip Sousa (1854–1932) · 1889
M:6/8
L:1/8
Q:3/8=120
K:G
% Kaynak: The Washington Post, March; piyano baskısı, Bosworth & Co., Leipzig 1895 (B. & Co. 3037; kamu malı); archive.org/details/washingtonpostma00john.
% Baskıdan BlokFlüt için yazıldı: sağ elin üst sesi, oktavla çift yazılan yerlerin alt oktavı. Sol elin cevapları trioda ve sonrasında es olarak bırakıldı.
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
G) z (G ^F2 G) | A z (A B) z (G | c2) z z2 z |1 z2 (G ^F2 G) :|2 z2 !ff!(g ^f2 g |:
G2) z z2 z | z2 (g ^f2 g | G2) z z2 z | z2 (g ^f2 g |
G2) G ^G2 G | A2 A ^A2 A | B2 z !>!g2 z | z2 !ff!(G ^F2 G |
E) z (G ^F2 G | =F3) B,3 | C3 D3 | E2 (G ^F2 G) |
.E.G.c .e.c.G | F3 B,3 | (G6 | G2) (G ^F2 G) |
A z (A ^G2 A) | A z (A ^G2 A) | A3 f3 | e z ^c d z A |
G z (G ^F2 G) | A z A B z G |1 c z z z2 z | z2 (g ^f2 g :|2 c2) z z2 !>!B | !>!c2 z !>!c2 z |]
`
  });

  add({
    id: 'trompet-mars-thunderer',
    group: 'Dünya marşları',
    title: 'Sousa · The Thunderer (solo kornet partisi)',
    tip: 'Sousa\'nın bando baskısındaki solo kornet partisi. Uzun notaları sonuna kadar taşı; triodaki yükselen üç notalık adımlarda (Sol-Do-Mi, La-Re-Fa, Si-Re-Sol) her grubu bir öncekinden biraz daha güçlü çal.',
    abc: String.raw`X:1
T:Sousa · The Thunderer (solo kornet partisi)
C:John Philip Sousa (1854–1932) · 1889
M:2/2
L:1/4
Q:1/2=120
K:G
% Kaynak: The Thunderer, March; bando partileri, Solo B♭ Cornet, Carl Fischer, New York 1889 (kamu malı); archive.org/details/imslp-thunderer-sousa-john-philip, s. 15.
% Baskıdan BlokFlüt için yazıldı; ikinci kaynakla nota nota karşılaştırıldı (MuseScore 1955181, PDMX arşivi). Baskıda öbür çalgıların küçük yazılmış girişleri de çalınır; trillerin bitiş notaları yazılmadı.
!ff!D3 E | F3 G | A B c ^c | d z z2 |:
!trill!d4 | B z A z | G z E z | D4 |
!trill!c4 | a z a z | !trill!B4 | g z g z |
!trill!d4 | B z A z | G z E z | D4 |
!trill!^c4 | B z A z | d z d2 | D2 !>!d2 ::
!ff!B4 | d2 D2 | B4- | B2 B/B/B/B/ |
B2 G/G/G/G/ | G2 B2 | D4- | D z D2 |
B4 | d2 D2 | B4- | B2 B/B/B/B/ |
B2 d/d/d/d/ | d2 D2 |1 G4- | G z D2 :|2 G4- | G z G2 |:
[K:C]!mf!(e4 | f2 g2) | e4- | e3/2 (G/ c3/2 e/) |
A3/2 (A/ d3/2 f/) | B3/2 (B/ d3/2 g/) | e4- | e2 G2 |
(e4 | f2 g2) | e4- | e3/2 (G/ c3/2 e/) |
A3/2 (A/ d3/2 f/) | B3/2 (B/ d3/2 g/) | c2 z2 |1 z2 G2 :|2 C B, A, _A, |:
!ff!G G/G/ G G | G (G/A/ B) (B/c/ | d) (B/c/ d) (e/^f/ | g) z z2 |
B B/B/ B B | B (B,/^C/ ^D) (D/E/ | ^F) (^D/E/ F) (^G/^A/ | B) z z2 |
G G/G/ G G | G G z2 | G G/G/ G G | G G z2 |
G G/G/ G G | G G G G | G G G G | !fff!(e4 |
f2 g2) | e4- | e3/2 (G/ c3/2 e/) | A3/2 (A/ d3/2 f/) |
B3/2 (B/ d3/2 g/) | e4- | e2 G2 | (e4 |
f2 g2) | e4- | e3/2 (G/ c3/2 e/) | A3/2 (A/ d3/2 f/) |
B3/2 (B/ d3/2 g/) |1 c2 z2 | C B, A, _A, :|2 c4- | c z !>!c z |]
`
  });

  add({
    id: 'trompet-mars-semper-fidelis',
    group: 'Dünya marşları',
    title: 'Sousa · Semper Fidelis (solo kornet partisi)',
    tip: 'Sousa\'nın bando baskısındaki solo kornet partisi. İkinci bölümde notaları kısa ve ayrı çal; triodaki uzun notalarda ise havayı kesme, ezgi boru çağrısı gibi düz ve sakin aksın.',
    abc: String.raw`X:1
T:Sousa · Semper Fidelis (solo kornet partisi)
C:John Philip Sousa (1854–1932) · 1888
M:6/8
L:1/8
Q:3/8=120
K:D
% Kaynak: Semper Fidelis March; bando partileri, Solo B♭ Cornet, Carl Fischer, New York 1888 (kamu malı); archive.org/details/imslp-fidelis-sousa-john-philip, s. 10-11.
% Baskıdan BlokFlüt için yazıldı. Trio öncesindeki 8 ölçülük davul solosunun yalnız son ölçüsü yazıldı; triodaki ezgi baskıda üç kez, burada iki kez çalınır.
!ff!!>!A z z !>!a2 (f/^d/ | e2) .c .A2 z | !>!A z z !>!a2 (f/^d/ | e2) .c .A2 B |
c2 d e2 f | g2 f e2 d | c2 d c2 B | A2 ^G A2 B |:
!f!!>!c2 z !>!c3- | cBA GAB | F z F B z B | A z A F z F |
G z G d z d | c z c B z B | A z A f z f | e z e d z d |
!>!c2 z !>!c3- | cBA GAB | F z F B z B | A z A F z F |
.E.C.E .A.E.A | cAB cd^d | !>!e2 F EDB, |1 A,2 ^G A2 B :|2 z AB cde |:
!fff!!>!f3 !>!a3 | !>!B3 !>!c3 | {f}e2 d d3- | ddf dfd |
c2 g !>!g3- | gce cec | d2 f !>!f3- | fAB cde |
!>!f3 !>!a3 | !>!B3 !>!c3 | {f}e2 d d3- | ddc de=f |
.^f.a.f .d.f.d | A6- | A2 B c2 A |1 dAB cde :|2 d2 z d2 z ||
z3 !mf!D2 D |:
[K:G]B6- | BGB d2 B | d6 | B6 |
G6- | GDG B2 G | D6- | D3 D2 D |
B6- | BGB d2 B | d6 | B6 |
D6- | DGB d2 D | G6- |1 G3 D2 D :|2 G2 !>!B !>!d2 !>!g |:
!ff!!>!f3 !>!e3 | !>!E3 !>!F3 | B2 A G3- | G2 B d2 g |
f z e c3- | c2 A c2 f | e z d B3- | B2 B d2 g |
!>!f3 !>!e3 | !>!E3 !>!F3 | B2 A G3- | G3 G2 A |
B2 g B3- | B2 c A2 B |1 G6- | G2 !>!B !>!d2 !>!g :|2 G6- | G2 z z3 |]
`
  });

  add({
    id: 'trompet-mars-alte-kameraden',
    group: 'Dünya marşları',
    title: 'Teike · Alte Kameraden (Eski Silah Arkadaşları)',
    tip: 'Ana ezginin kısa dörtlüklerini hafif ve eşit çal, uzun notalarda acele etme. Trionun son bölümündeki tiz La ve Si♭ için havayı önceden hızlandır, dudağını sıkma.',
    abc: String.raw`X:1
T:Teike · Alte Kameraden (Eski Silah Arkadaşları)
C:Carl Teike (1864–1922) · 1889
M:2/2
L:1/8
Q:1/2=112
K:F
% Kaynak: Alte Kameraden, Marsch; piyano baskısı, Friedrich Mörike Nachf., Stettin (kamu malı); archive.org/details/imslp-kameraden-teike-carl.
% Baskıdan BlokFlüt için yazıldı: ezgi si♭ çalgılar için aktarıldı; ikinci bölümün ilk yarısı sol eldeki bas ezgisidir. "D.C. al Fine" (baştan "Fine" yazan yere) yazılmadı.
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
    id: 'trompet-mars-liberty-bell',
    group: 'Dünya marşları',
    title: 'Sousa · The Liberty Bell (Özgürlük Çanı)',
    tip: 'Monty Python dizisinin jenerik müziği olarak da bilinir. Triodan sonraki ara bölümde kalın notalar basların, tiz notalar kornetlerin cevabıdır; ikisini iki ayrı çalgı gibi duyur.',
    abc: String.raw`X:1
T:Sousa · The Liberty Bell (Özgürlük Çanı)
C:John Philip Sousa (1854–1932) · 1893
M:6/8
L:1/8
Q:3/8=120
K:G
% Kaynak: The Liberty Bell, March; piyano baskısı, The John Church Company, Cincinnati 1893 (kamu malı); archive.org/details/imslp-bell-sousa-john-philip.
% Baskıdan BlokFlüt için yazıldı: ezgi si♭ çalgılar için aktarıldı, "8va" işaretleri ve son bölümün oktavı aşağı alındı. Triodan sonraki ara bölümde basların cevabı ile üstteki ezgi tek seste birleşir.
!ff!(g2 f e2 _e | d2 ^c =c2 B) | .A.B.c B2 A | D2 z z2 d |:
!p!B z B B^AB | g z d d z B | c2 c c2 d | e3- e2 c |
!p!A z A A^GA | f z e e z c | B z B B z c | d3- d2 d |
B z B B^AB | b z g g z d | ^c z a a z a | a3- a2 g |
!f!!>!(f z a a^ga) | !>!(e z a a^ga) | !>!d z ^c !>!d z c |1 d3 d3 :|2 d3 !>!c3 |:
!p!(B^AB e2 d | B3 G3) | (E3 A3 | G3-) G2 G |
(ABc f2 e) | d3 g3 | f3 e3 | d3- d2 d |
(e z e {f}e^de) | f3 f3 | g2 g ({b}aga) | b3- b2 b |
{b}a z g e z c | B3 G3 | A3 F3 |1 G3- G2 d :|2 G3- G2 G ||
[K:C] !p!(e3 f3 | ^f3 g3) | !>!e z e e z ^d | e3- e2 G |
(e3 f3 | ^f3 g3) | !>!f z f f z e | f3- f2 e |
(d3 ^c3 | d2) (G ^F2 G) | (e3 ^d3 | e2) (G ^F2 G) |
B3 d3 | (c2 d) (A2 c) | !f!(B2 c) (A2 B) | (G2 A) (F2 G) |
(e3 f3 | ^f3 g3) | e z e e z ^d | e3- e2 G |
(e3 f3 | ^f3 g3) | f z f f z e | f3- f2 e |
!>!(d3 ^c3 | d2) (G ^F2 G) | (e3 ^d3 | e2) (G ^F2 G) |
!f!(A3 f3) | (e2 c d2 B) | (c6 | c2) !ff!.C .C.B,.A, |:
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
!>!A3 !>!f3 | !>!(e2 c) !>!(d2 B) |1 (c6 | c2) .C .C.B,.A, :|2 (c6 | c2) z !>!c2 z |]
`
  });

  add({
    id: 'trompet-mars-gladyatorler',
    group: 'Dünya marşları',
    title: 'Fučík · Gladyatörlerin Girişi (op. 68)',
    tip: 'Sirk müziği olarak tanınır. Kromatik koşuları önce çok yavaş çalış: her yarım seste piston dibe kadar insin ve parmakla dil aynı anda vursun; hız bundan sonra gelir.',
    abc: String.raw`X:1
T:Fučík · Gladyatörlerin Girişi (op. 68)
C:Julius Fučík (1872–1916) · 1897
M:2/2
L:1/8
Q:1/2=112
K:C
% Kaynak: Entry of the Gladiators, March of Triumph; piyano baskısı, Hawkes & Son, London 1903 (H. & S. 3742; kamu malı); archive.org/details/IMSLP139233PMLP86290FUCIKEntryOfTheGladiatorsMarch.
% Baskıdan BlokFlüt için yazıldı: marşın ilk bölümü bir oktav aşağıda; girişteki inişler, ikinci bölüm ve trionun ara bölümü sol eldeki ezgidir. Baskıdaki Fa majör triodan sonra başa dönülmez.
!f!!>!e6 ee | !>!e6 ee | (e_ed_d c=B_BA | _AG_GF E_ED^C) |
!>!^f6 ff | !>!f6 ff | (^f=fe_e d_dc=B | _BA_AG ^F=F=E^D) |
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
!p!(A,8 | B,4 =B,4) | (C8 | D4 E4) | (F8 | _E4 _D4) | (C8 | C4) !>!C4 |
(D8 | B4) B4 | (A8 | G4 F4) | (A8 | G4 ^F4) | (A4 G4 | E4 D2 _D2) |
!mf!(A8 | B4 =B4) | (c8 | d4 e4) | (f8 | g4 ^g4) | (a8 | f4) f4 |
(_a8 | g4 f4) | !>!d4 !>!c4 | !>!A4 !>!F4 | G4 D4 | E4 G4 | (F8 | F2) AA A2 A2 ||
!mf!(A,2 A,=B, C^CD^D | E) z .E2 .^C2 .A,2 | F2 (ED) (^CD).E.C | .A,2 {C}.B,2 A,4 |
(C2 C^C DEF^F | G) z .G2 .E2 .C2 | _B2 (^FA) .G2 .C2 | B2 (^FA) .G2 .C2 |
C^CD^D EF^FG | !>!^G2 !>!A2 !>!_B2 !>!=B2 || !fff!A8 | B4 =B4 |
c8 | d4 e4 | (f8 | ._e4 ._d4) | (c8 | c4) c4 |
d8 | b4 b4 | a8 | g4 f4 | a8 | g4 ^f4 |
!>!a4 !>!g4 | !>!e4 !>!d2 !>!_d2 | {Cc}A8 | B4 =B4 | c8 | d4 e4 |
f8 | g4 ^g4 | (a8 | f4) f4 | !>!f8 | !>!e4 !>!d4 |
!>!d4 !>!c4 | !>!f4 !>!A4 | (c8 | c4) c4 | f2 !>!(eg) f2 !>!(eg) | f2 z2 !>!f2 z2 |]
`
  });

  add({
    id: 'trompet-when-the-saints',
    group: 'Kolay parçalar',
    title: 'Geleneksel · When the Saints Go Marching In',
    tip: 'Fa-La-Si♭ ile Do\'ya çıkarken havanı her notada biraz artır. Uzun notaları tam say; nefesi onların sonunda al.',
    abc: String.raw`X:1
T:Geleneksel · When the Saints Go Marching In
C:Geleneksel · Amerikan ilahisi
M:4/4
L:1/4
Q:1/4=160
K:F
% Kaynak: MuseScore, "Oh When the Saints" (MuseScore 93548), lisans: kamu malı; dosya PDMX arşivinden: https://zenodo.org/records/15571083.
% Ezgi anonimdir. Kaynakta sol majör; burada bir tam ton pes, fa majörde yazıldı (mi bemol majör duyulur).
% İki ayrı dizgiyle (MuseScore 137774 ve 5914201) karşılaştırıldı: notalar aynı, yalnız uzun notaların süresi değişiyor.
|: !f!z F A B | c4- | c F A B | c4- |
c F A B | c2 A2 | F2 A2 | G4- |
G A A G | F3 F | A2 c2 | c B3- |
B B A B | c2 A2 | F2 G2 | F4 :|
`
  });

  add({
    id: 'trompet-charpentier-te-deum',
    group: 'Kolay parçalar',
    title: 'Charpentier · Te Deum: Prelüdün nakaratı (H. 146)',
    tip: 'Eurovision yayınlarının açılışından tanıdığın fanfar. Her dörtlüğe ayrı ve net "tu" de; tiz Do\'lar parlak olsun ama bağırmasın.',
    abc: String.raw`X:1
T:Charpentier · Te Deum: Prelüdün nakaratı (H. 146)
C:Marc-Antoine Charpentier (1643–1704) · yaklaşık 1690
M:2/2
L:1/8
Q:1/2=66
K:F
% Kaynak: MuseScore, "Te Deum, Preludium" (MuseScore 44378), lisans: CC0; dosya PDMX arşivinden: https://zenodo.org/records/15571083.
% Prelüdün trompetlerle çalınan nakaratı, tekrarıyla; aradaki bölümler (couplet) yok. Trompet partisi kaynakta do majör yazılı;
% burada tam beşli pes, fa majörde yazıldı (mi bemol majör duyulur), en ince ses Do olsun diye.
% İki ayrı dizgiyle (MuseScore 158397 ve 4874258) nota nota karşılaştırıldı: aynı.
|: !f!C2 | F2 FG A2 F2 | c4 A3 A | B2 cB AB c2 | GFGA G2 C2 |
F2 FG A2 F2 | c4 A3 A | BcAB !trill!G3 F | F6 :|
`
  });

  add({
    id: 'trompet-silcher-iyi-arkadas',
    group: 'Kolay parçalar',
    title: 'Silcher · İyi Arkadaş (Ich hatt\' einen Kameraden)',
    tip: 'Almanya\'da askerî anma törenlerinde tek trompetle çalınan ağıttır. Ağır ve bağlı çal; cümleler iki ölçüdür, nefesi uzun notadan sonra al.',
    abc: String.raw`X:1
T:Silcher · İyi Arkadaş (Ich hatt' einen Kameraden)
C:Friedrich Silcher (1789–1860) · bir halk ezgisinden, 1825
M:4/4
L:1/8
Q:1/4=66
K:G
% Kaynak: MuseScore, "Der gute Kamerad" (MuseScore 6329227, si bemol trompet için), lisans: CC0; dosya PDMX arşivinden: https://zenodo.org/records/15571083.
% Kaynakta si bemol majör yazılı; burada küçük üçlü pes, sol majörde yazıldı (fa majör duyulur). Bağlar kaynaktaki gibi, heceye göre.
% İki ayrı dizgiyle (MuseScore 4942717 ve 5008814) nota nota karşılaştırıldı: aynı.
!p!D2 | G2 BB B2 A2 | G4 D2 (GA) | B2 d2 d2 c2 | B6 (GA) |
B2 B2 B2 A2 | (B3 c) d2 (cB) | A2 A2 A2 G2 | (A3 B) c2 d2 |
B2 B2 A2 (AB) | G4 A4 | B2 d2 A2 (AB) | G6 |]
`
  });

  add({
    id: 'trompet-amazing-grace',
    group: 'Kolay parçalar',
    title: 'Geleneksel · Amazing Grace',
    tip: 'Sekizlikleri eşit ve bağlı çal, üçüncü vuruşta acele etme. Ortadaki uzun Do beş vuruş sürer: ondan önce derin nefes al.',
    abc: String.raw`X:1
T:Geleneksel · Amazing Grace
C:Geleneksel · Amerikan ilahi ezgisi "New Britain", 1829'dan beri basılı
M:3/4
L:1/8
Q:1/4=72
K:F
% Kaynak: MuseScore, "Amazing Grace" (MuseScore 28992), lisans: kamu malı; dosya PDMX arşivinden: https://zenodo.org/records/15571083.
% Ezgi anonimdir. Kaynakta sol majör; trompetin rahat sesleri için bir tam ton pes, fa majörde yazıldı (mi bemol majör duyulur).
% Bağlar şarkının hecelerine göre. İki ayrı dizgiyle (MuseScore 1288711 ve 5046708) karşılaştırıldı: ezgi aynı; onlarda bazı
% ölçülerde iki sekizlik yerine üçleme var.
!mf!C2 | F4 (AF) | A4 G2 | F4 D2 | C4 C2 |
F4 (AF) | A4 G2 | c6- | c4 A2 |
(c3 A) (cA) | F4 C2 | (D3 F) (FD) | C4 C2 |
F4 (AF) | A4 G2 | F6- | F4 |]
`
  });

  add({
    id: 'trompet-handel-conquering-hero',
    group: 'Kolay parçalar',
    title: 'Händel · Zafer Korosu (See, the Conqu\'ring Hero Comes)',
    tip: 'Yarım notaları sonuna kadar dolu tut, sekizlikleri dörder dörder bağla. Orta bölümdeki Sol♯ 2-3, Fa♯ 2. pistondur.',
    abc: String.raw`X:1
T:Händel · Zafer Korosu (See, the Conqu'ring Hero Comes)
C:Georg Friedrich Händel (1685–1759) · Judas Maccabaeus oratoryosu, HWV 63
M:2/2
L:1/8
Q:1/2=66
K:C
% Kaynak: MuseScore, "See the Conquering Hero comes, JMP.058" (MuseScore 4684672), eski bir elyazması defterden, lisans: kamu malı;
% dosya PDMX arşivinden: https://zenodo.org/records/15571083.
% Kaynakta sol majör; burada tam beşli pes, do majörde yazıldı (si bemol majör duyulur). Baştaki bölüm sonda yeniden çalınır.
% Üç ayrı dizgiyle (MuseScore 5071601, 4932885 ve 609521) karşılaştırıldı; bu dizgi Händel'in ezgisine en yakın olanıdır.
|: !f!G4 E3 F | G4 C4 | (DEFG) F2 E2 | {E}D8 |
(EFGA) G2 G2 | c4 G4 | F2 (ED) !trill!D3 C | C8 :|
!mf!(EDEF) E2 E2 | D2 (ED) C2 C2 | F2 E2 D2 C2 | {C}B,8 |
(A^GAB) A2 B2 | c4 A4 | B2 (AG) !trill!^F3 G | G8 |
!f!G4 E3 F | G4 C4 | (DEFG) F2 E2 | {E}D8 |
(EFGA) G2 G2 | c4 G4 | F2 (ED) !trill!D3 C | C8 |]
`
  });

  add({
    id: 'trompet-concone-ders-1',
    group: 'Kolay parçalar',
    title: 'Concone · Ders 1 (50 Ders, Op. 9)',
    tip: 'Bağlı cümleyi tek nefeste, yalnız ilk notasına "tu" diyerek çal; nefesi suslarda al. Tiz Mi\'ye çıkarken dudağını sıkma, havanı hızlandır.',
    abc: String.raw`X:1
T:Concone · Ders 1 (50 Ders, Op. 9)
C:Giuseppe Concone (1801–1861) · 50 Leçons de chant, Op. 9 No. 1
M:4/4
L:1/4
Q:1/4=88
K:C
% Kaynak: MuseScore, "Concone 50, Op. 9 No. 1, Medium Voice" (MuseScore 6024301), lisans: CC0; dosya PDMX arşivinden: https://zenodo.org/records/15571083.
% Ses partisinin tamamı, kaynaktaki tonda yazılı (si bemol majör duyulur); piyano eşliği yok. Trompetçiler bu şan derslerini uzun
% ve bağlı cümle çalışması olarak çalar. Bağlar ve nüanslar kaynaktaki gibi.
% Ayrı bir dizgiyle (MuseScore 5916761, bir tam ton tizden) nota nota karşılaştırıldı: aynı.
!p!(C2 D2 | E3/2 F/2 G) z | (A2 B2 | c3/2 d/2 e) z |
!mp!(e3 d | c3 B | A3 F | E2 D) z |
!p!(G2 B2 | c2 G) z | (d2 G2 | e2 c) z |
(G2 B2 | c2 G) z | (F G E G | D3) z |
(C2 D2 | E3/2 F/2 G) z | (A2 B2 | c3/2 d/2 e) z |
!mp!(e3 d | c3 !p!A | !>(!G4 | C)!>)! z z2 |]
`
  });

  add({
    id: 'trompet-taps',
    group: 'Kolay parçalar',
    title: 'Butterfield · Taps (Amerikan yat borusu)',
    tip: 'Bütün notalar pistonsuzdur (0): yalnız dudağın ve havan değişir. Uzatma işaretli notaları istediğin kadar tut; tiz Sol zor gelirse önce Mi\'ye kadar çalış.',
    abc: String.raw`X:1
T:Butterfield · Taps (Amerikan yat borusu)
C:Daniel Butterfield'ın (1831–1901) düzenlemesi · 1862
M:4/4
L:1/8
Q:1/4=50
K:C
% Kaynak: MuseScore, "Taps (Bugle Call)" (MuseScore 863776, fa anahtarında trombon için), lisans: kamu malı;
% dosya PDMX arşivinden: https://zenodo.org/records/15571083.
% Boru çağrısının bütünü, borunun okuduğu gibi do majör yazıldı (si bemol majör duyulur). Uzatma işaretleri kaynaktaki gibi.
% Ayrı bir dizgiyle (MuseScore 4528096, sol boru için) nota nota karşılaştırıldı: aynı.
!mf!G3/2G/ | !fermata!c6 G3/2c/ | e6 Gc | e2 Gc e2 Gc | !fermata!e6 c3/2e/ |
!f!g4 e2 c2 | !mf!G6 G3/2G/ | !p!!fermata!c6 |]
`
  });

  add({
    id: 'trompet-clarke-danimarka-prensi',
    group: 'Orta parçalar',
    title: 'Clarke · Danimarka Prensi\'nin Marşı (Trumpet Voluntary)',
    tip: 'Trilleri hafif çal, zor gelirse ilk çalışmada atla: La-Si trili 1-2 ile 2 arasındadır. Kalın Re (1-3) biraz tiz çıkar; 3. sürgüyü hafifçe uzat.',
    abc: String.raw`X:1
T:Clarke · Danimarka Prensi'nin Marşı (Trumpet Voluntary)
C:Jeremiah Clarke (yaklaşık 1674–1707) · The Prince of Denmark's March, 1700
M:2/2
L:1/8
Q:1/2=60
K:G
% Kaynak: MuseScore, "Jeremiah Clarke - Trumpet Voluntary" (MuseScore 5089309), lisans: kamu malı; dosya PDMX arşivinden: https://zenodo.org/records/15571083.
% Eserin bütünü: A B A C A. Kaynakta re majör; burada tam beşli pes, sol majörde yazıldı (fa majör duyulur).
% İki ayrı dizgiyle (MuseScore 4954807 ve 4870409) karşılaştırıldı: notalar aynı; C bölümünün iki ölçüsünde sıra değişiyor.
|: !f!G4 !trill!A3 G/A/ | B3 c B2 A2 | G2 A2 B2 AG | A2 D2 D2 D2 |
G4 !trill!A3 G/A/ | B3 c B2 A2 | GAGA !trill!A3 G | G8 :|
!mf!B4 !trill!^c3 B/c/ | d3 e d2 =c2 | B2 G2 G2 D2 | G2 D2 B,2 G,2 |
B4 !trill!^c3 B/c/ | d3 e d2 =c2 | B2 AG GABc | A8 |
!f!G4 !trill!A3 G/A/ | B3 c B2 A2 | G2 A2 B2 AG | A2 D2 D2 D2 |
G4 !trill!A3 G/A/ | B3 c B2 A2 | GAGA !trill!A3 G | G8 |
!p!D2 B,C D2 G2 | D2 B,C D2 G2 | D2 GA B2 G2 | F3 E D4 |
A2 FG A2 B2 | A2 FG A2 B2 | A2 GF E3 D | D8 |
!f!G4 !trill!A3 G/A/ | B3 c B2 A2 | G2 A2 B2 AG | A2 D2 D2 D2 |
G4 !trill!A3 G/A/ | B3 c B2 A2 | GAGA !trill!A3 G | G8 |]
`
  });

  add({
    id: 'trompet-last-post',
    group: 'Orta parçalar',
    title: 'İngiliz borusu · Last Post (gün sonu çağrısı)',
    tip: 'İngiltere\'de anma törenlerinde çalınan boru çağrısı; bütün notaları pistonsuzdur. Kalın Do\'dan Sol\'e her geçişte havanı hızlandır, uzun Sol\'leri sesi kısarak bitir.',
    abc: String.raw`X:1
T:İngiliz borusu · Last Post (gün sonu çağrısı)
C:Geleneksel · İngiliz ordusunun boru çağrısı, 18. yüzyıl sonu
M:2/2
L:1/8
Q:1/2=58
K:C
% Kaynak: MuseScore, "Last Post" (MuseScore 5935333, si bemol trompet için), lisans: CC0; dosya PDMX arşivinden: https://zenodo.org/records/15571083.
% Boru çağrısının bütünü, borunun okuduğu gibi do majör (si bemol majör duyulur).
% Ayrı bir dizgiyle (MuseScore 2619351, 2/4'lük yazılmış) nota nota karşılaştırıldı: aynı; uzatma işaretleri ondan alındı.
!mf!C2 | !fermata!G6 z C | !fermata!G6 z C | G2 G3/2G/ c2 e2 | G2 G3/2G/ G2 z2 |
e2 g2 e2 c2 | g2 ec g2 ec | G2 G3/2G/ G2 z2 | g2 e2 c2 Ge |
c2 Ge c2 Ge | cc Ge c2 GG | cc ee c2 z G | e2 g2 e2 c2 |
G2 G3/2G/ G2 G3/2G/ | cc/c/ ce c2 GG | cc/c/ ce c2 GG | ce ce c2 z G |
e2 g2 e2 c2 | G2 G3/2G/ G2 z2 | g2 ec g2 ec | G2 G3/2G/ G2 z C |
!p!!fermata!G6 z C | !fermata!G6 z C | G2 G3/2G/ !fermata!c4 | !fermata!e6 |]
`
  });

  add({
    id: 'trompet-handel-hornpipe',
    group: 'Orta parçalar',
    title: 'Händel · Hornpipe (Su Müziği, HWV 349)',
    tip: 'Ölçüde üç yarımlık vuruş say, sekizlikleri hafif ve eşit çal. 7. ölçüde Do\'dan La\'ya sıçrarsın ve La vuruşun arasına düşer: ona yaslan.',
    abc: String.raw`X:1
T:Händel · Hornpipe (Su Müziği, HWV 349)
C:Georg Friedrich Händel (1685–1759) · Su Müziği, 2. süit, "Alla Hornpipe", 1717
M:3/2
L:1/8
Q:1/2=92
K:C
% Kaynak: MuseScore, "Wassermusik Hornpipe" (MuseScore 5913209), lisans: CC0; dosya PDMX arşivinden: https://zenodo.org/records/15571083.
% Bölümün ana kesiti, üst ses. Kaynakta fa majör; burada tam dörtlü pes, do majörde yazıldı (si bemol majör duyulur).
% Ayrı bir dizgiyle (MuseScore 4679063) nota nota karşılaştırıldı: iki nota dışında aynı. 5. ölçünün ilk notası 1. ölçüdeki gibi
% Mi alındı (öbür dizgide Fa); 12. ölçünün son notası bas Re'ye uysun diye öbür dizgideki La'dır (burada kaynak Si verir).
|: !f!e4 d2 cB c2 A2 | G2 FE F2 ED EF G2 | c4 B2 AG A2 c2 | f4 e2 dc d2 G2 |
e4 d2 cB c2 A2 | G2 FE F2 ED EF G2 | C2 A4 Bc ^F2 D2 | G2 B,2 A,2 ^F2 G4 :|
|: !mf!d4 B2 AG c2 d2 | e2 E4 A2 ^G2 E2 | fe d2 ed c2 dc B2 | c2 A2 E2 D2 C2 A,2 |
G4 ^CD E2 A,2 A2 | FG A2 D2 d2 B2 G2 | !f!d4 F4 E2 DC | D2 c2 G2 B2 c4 :|
`
  });

  add({
    id: 'trompet-mouret-rondeau',
    group: 'Orta parçalar',
    title: 'Mouret · Rondeau (Fanfar Süiti)',
    tip: 'Fanfar gibi, her dörtlüğü ayrı ve parlak çal. Ara bölümde kısık yazılan ölçüler bir cevaptır: yankı gibi hafif çal, sonra yeniden açıl.',
    abc: String.raw`X:1
T:Mouret · Rondeau (Fanfar Süiti)
C:Jean-Joseph Mouret (1682–1738) · Suites de Symphonies, 1. süit "Fanfares", 1729
M:2/2
L:1/8
Q:1/2=72
K:G
% Kaynak: MuseScore, "Rondeau from Sinfonies de Fanfares" (MuseScore 6295076, si bemol kornet için), lisans: CC0;
% dosya PDMX arşivinden: https://zenodo.org/records/15571083.
% Nakarat, 1. ara bölüm ve yeniden nakarat; 2. ara bölüm (trompetsiz, yaylılarla çalınan yer) alınmadı. Kaynakta si bemol majör
% yazılı; burada küçük üçlü pes, sol majörde yazıldı (fa majör duyulur). Ara bölümün ilk ölçüleri öbür dizgideki gibi üst oktavda.
% Üç sesli ayrı bir dizgiyle (MuseScore 4702737) ölçü ölçü karşılaştırıldı: ezgi aynı, yalnız küçük süslemeler değişiyor.
!f!BA | G2 D2 G2 A2 | BcBA GABc | d2 dd d2 (ed/e/ | d3) c B2 Bc |
d2 g2 d2 dc | B2 AB cdBc | A2 D2 A2 AA | A6 BA |
G2 D2 G2 A2 | BcBA GABc | d2 dd d2 (ed/e/ | d3) c B2 Bc |
d2 g2 d2 dc | B2 AB cdBc | AdcB !trill!A3 G | G6 !mf!Bc |
d2 dd d2 d2 | B2 G2 !p!GFGA | B2 AB cBAG | AGFE D2 !mf!Bc |
d2 dd d2 d2 | B2 G2 !p!GFGA | B2 AB cBAG | !f!d3 d/d/ d2 BA |
G2 D2 G2 A2 | BcBA GABc | d2 dd d2 (ed/e/ | d3) c B2 Bc |
d2 g2 d2 dc | B2 AB cdBc | A2 D2 A2 AA | A6 BA |
G2 D2 G2 A2 | BcBA GABc | d2 dd d2 (ed/e/ | d3) c B2 Bc |
d2 g2 d2 dc | B2 AB cdBc | AdcB !trill!A3 G | G6 |]
`
  });

  add({
    id: 'trompet-handel-deidamia-marsi',
    group: 'Orta parçalar',
    title: 'Händel · Marş (Deidamia, HWV 42)',
    tip: 'On altılıkları tek dilde, eşit çal; hızlanma. 5-8. ve 13-16. ölçülerde trompetler susar, sen kemanların cevabını çalarsın: oraları biraz hafif al.',
    abc: String.raw`X:1
T:Händel · Marş (Deidamia, HWV 42)
C:Georg Friedrich Händel (1685–1759) · Deidamia operası, 1740
M:4/4
L:1/16
Q:1/4=88
K:G
% Kaynak: Mutopia Project, "Marche from Deidamia", HWV 42 (Mutopia-2008/02/19-1315), dizgi Björn Sothmann, CC BY-SA 4.0;
% dayandığı baskı: Händel-Gesellschaft (Friedrich Chrysander), cilt 94, 1885.
% Parçanın tamamı: 1. trompet partisi. Trompetlerin sustuğu 5-8. ve 13-16. ölçülerde cevap veren 1. keman yazıldı.
% Asıl ton re majör (duyulan). Si bemol trompet için sol majörde, yani duyulan fa majörde yazıldı; en ince ses do yerine sol olur.
% Mutopia'nın MIDI dosyasıyla nota nota karşılaştırıldı.
d4 B2AG c4 A2d2 | G2A2 BAcB A8 | B4 G2D2 c4 A2d2 | d2cB A3G G8 |
d4 cBAG c4 BAGF | G2A2 BAcB TA8 | B4 AGFE c4 BAGF | d2cB A3G G8 ||
d4 e2d2 c6 B2 | c2Bc d2c2 B6 A2 | B2AB c2BA B2AB c2BA | B3/2^c/ B3/2c/ Tc3 B/c/ d8 |
d4 e2d2 c6 B2 | A2Bc d2c2 B6 A2 | B2AB c2BA B2AB c2BA | B3/2^c/ B3/2c/ Tc3 B/c/ d4- ddef |
d4 g2d2 e4 c2BA | d2cB A2G2 A6 B2 | G2AB c2B2 A2Bc d2e2 | d2cB A3G G8 |]
`
  });

  add({
    id: 'trompet-handel-rejouissance',
    group: 'Zor parçalar',
    title: 'Händel · La Réjouissance (Havai Fişek Müziği, HWV 351)',
    tip: 'Tekrarlanan sekizlikleri kısa ve eşit bir "tu" ile çal; dilin yorulursa hızı düşür. İkinci bölümde noktalı notayı dolu tut, ardındaki on altılıklar hafif aksın.',
    abc: String.raw`X:1
T:Händel · La Réjouissance (Havai Fişek Müziği, HWV 351)
C:Georg Friedrich Händel (1685–1759) · Kraliyet Havai Fişekleri için Müzik, 4. bölüm, 1749
M:4/4
L:1/16
Q:1/4=108
K:G
% Kaynak: Mutopia Project, "La Réjouissance des Feux d'Artifice Royaux", Händelgesellschaft baskısından (Leipzig 1886, H.W. 47),
% dizen Cyprien Lecourt, lisans: CC0 (https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=1864).
% 1. trompet partisinin bütünü. Asıl ton re majör; burada si bemol trompet için sol majörde yazıldı (fa majör duyulur).
% Mutopia'nın MIDI dosyasıyla ve iki ayrı dizgiyle (MuseScore 3765711 ve 4909022) nota nota karşılaştırıldı.
|: !f!D2 | G2G2G2G2 GABA G2GA | B2B2B2B2 Bcdc B2Bc | d2d2d2d2 d6 g2 | d2B2 z2g2 d2B2 z2d2 |
d2ed c2B2 A6 d2 | d2ed c2B2 A3BA3B | ABAB ABAB A6 A2 | B^cde c3d d6 :|
|: A2 | A2Bc d2B2 A6 GB | A6 GB A4 A2d2 | d2ef g2e2 d6 ce | d6 ce d6 d2 |
e2e3dce d2d3cBd | c2c3BAc B2B3AGB | A2A3BcA B2G2 G2AB | c2A2 A2Bc d2B2 B2cd |
e3cd3B c2BA d2c2 | B3AA3G G6 :|
`
  });

  add({
    id: 'trompet-arban-venedik-karnavali',
    group: 'Zor parçalar',
    title: 'Arban · Venedik Karnavalı: tema',
    tip: 'Temayı şarkı söyler gibi, çarpmaları çok hafif çal. Süslü bölümü önce yavaş çalış: Do-Si-Do\'larda 2. piston her seferinde dibe kadar insin.',
    abc: String.raw`X:1
T:Arban · Venedik Karnavalı: tema
C:Jean-Baptiste Arban (1825–1889) · Fantaisie et variations sur le Carnaval de Venise; ezgi: "O mamma, mamma cara", Napoli
M:6/8
L:1/16
Q:3/8=60
K:F
% Kaynak: MuseScore, "Arban, Carnaval de Venise" (MuseScore 5069713), lisans: kamu malı;
% dosya PDMX arşivinden: https://zenodo.org/records/15571083.
% Kornet için yazılmış çeşitlemelerin teması ve ona bağlı süslü ara bölüm; giriş, çeşitlemeler ve final yok. Kaynaktaki ton.
% Ayrı bir dizgiyle (MuseScore 4405) nota nota karşılaştırıldı; ikisinin ayrıldığı tek nota (13. ölçünün ilk Fa'sı) ve bütünü,
% Arban'ın Paris'te basılan ilk baskısının (Léon Escudier, yaklaşık 1864, s. 239) taramasından doğrulandı.
!p!c2 | d2z2{c}c2 (B4A2) | {A}B2G2z2 z2G2A2 | (B4=B2 {B}d4c2) | {c}A4z2 z4c2 |
(!>!f4c2) {cd}c2B2A2 | {Ac}B2G2z2 z2G2A2 | (B4=B2 {B}d4c2) | {c}A4z2 z4c2 |
(c2B2).A2 (A2G2).F2 | (F2E2)z2 z2G2A2 | (B4=B2 {B}d4c2) | F4z2 z4c2 |
(c2B2).A2 (A2G2).F2 | (F2E2)z2 z2G2A2 | (B4=B2 {B}d4c2) | F4z2 z2z(c=Bc |
dc=Bc)(Ac) (FA)(CF).A.d | (c=BcA_B^F) G2z(c=Bc | _dc=Bcdc =dcBc_Bc) | (BAdc^GA) A2z(c=Bc |
dc=Bc)(Ac) (FA)(CF).A.d | (c=BcA_B^F) G2z(c=Bc | _dc=Bcdc =dcBc_Bc) | (BAdc^GA) A2z2c2 |
(cf)(fA)(Ac) (cF)(FA).G.F | .E(EG)(GB)(B d2)z(c=Bc) | (_dc).c(eg)(c e)(B=d)(GB).E | (GFEF).A.c f4c2 |
(cf)(fA)(Ac) (cF)(FA).G.F | .E(EG)(GB)(B d2)z(c=Bc) | (_dc).c(eg)(c e)(B=d)(GB).E | (GFEF).A.c f2z2 |]
`
  });

  // The melodies of library.js that suit it as well, in this order.
  BF.library.share('trumpet', [
    'izmir-marsi', 'osman-pasa-marsi', 'genclik-marsi', 'ceddin-deden', 'ey-sanli-ordu', 'estergon-kalasi',
    'sivastopol-marsi', 'mecidiye-marsi', 'mahmudiye-marsi', 'aziziye-marsi', 'alay-marsi', 'hos-gelisler-ola',
    'genc-osman', 'sancak-marsi', 'istiklal-marsi-ilk-beste', 'ordunun-duasi', 'neside-i-zafer', 'kacanik-marsi',
    'gafil-ne-bilir', 'amalimiz-efkarimiz', 'cihadi-ekber-marsi', 'sehzade-suleyman-marsi', 'nese-ye-ovgu',
    'frere-jacques', 'brahms-ninni', 'dvorak-largo', 'elgar-pomp', 'marseillaise', 'schubert-ave-maria',
    'handel-largo', 'handel-lascia', 'verdi-la-donna-e-mobile', 'mozart-nachtmusik', 'beethoven-7-senfoni',
    'caykovski-kugu-golu', 'caykovski-uyuyan-guzel-valsi', 'strauss-mavi-tuna', 'greensleeves',
    'offenbach-barcarolle', 'schubert-serenat', 'verdi-aida-zafer-marsi', 'caykovski-napoli-dansi',
    'rossini-william-tell', 'bizet-toreador', 'offenbach-cancan', 'mendelssohn-dugun-marsi', 'radetzky-marsi',
    'sousa-yildizlar', 'bach-jesu-joy', 'bach-wachet-auf', 'beethoven-turk-marsi', 'vivaldi-ilkbahar',
    'caykovski-findikkiran-mars', 'brahms-macar-dansi-5', 'joplin-entertainer', 'grieg-dag-krali'
  ]);
})(typeof window !== 'undefined' ? window : globalThis);

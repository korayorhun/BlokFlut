/*
 * BlokFlüt — built-in songs in ABC notation (https://abcnotation.com/wiki/abc:standard:v2.1).
 *
 * Songs live in a script rather than separate .abc files fetched at run time, so the app also works when
 * index.html is opened straight from disk (file://), where browsers block fetch() of local files.
 * Write melodies at sounding pitch for the alto recorder (F4–G6, i.e. ABC "F" to "g'"); the app moves a
 * tune by octaves when it does not fit. Add a song: append an add({...}) call; ids are used in links.
 */
(function (root) {
  'use strict';
  const BF = root.BF = root.BF || {};
  const songs = [];
  const add = (song) => songs.push(song);

  add({
    id: 'izmir-marsi',
    group: 'Marşlar',
    title: 'İzmir Marşı',
    abc: String.raw`X:1
T:İzmir Marşı
C:Mehmet Ali Bey (1825–1895)
M:2/4
L:1/16
Q:1/4=114
K:Gm
% Kaynak: Mehmet Ali Bey'in el yazması 1. si bemol klarnet partisi, Millî Savunma Bakanlığı Müzik Arşivi (MSBMA 40);
% yayımlandığı yer: E. Demirtaş ve S. Okçu, "Türk Askerî Marşlarında Makamsal Öğeler", Yegah Musicology Journal
% IX/1 (2026), s. 85-108, Nota 2. Sözsüz bir bando marşıdır.
% Klarnet partisi la minörde yazılıdır; burada bir tam ton pes, marşın gerçek tonu sol minörde yazıldı.
% Partinin ¢ ölçüleri burada 2/4 ölçüleridir (süreler yarıya indi); hız kayıttaki gibi dakikada 114 vuruş.
% Sıra, YouTube e8mmkJxWZ4s kaydındaki gibi: giriş · 1. bölüm 2 kez · 2. bölüm 2 kez · trioya geçiş · trio 2 kez ·
% D bölümü (bando arası) · trio · giriş · 1. bölüm 2 kez · 2. bölüm 2 kez. Partideki E bölümü kayıtta çalınmıyor.
% Trionun son dört ölçüsünü klarnet bir oktav tizden çalar; bando ezgiyi iki oktavda çaldığı için burada alt oktav yazıldı.
% Notalar kayıtla ölçü ölçü karşılaştırıldı.
% Giriş
!f!{de^f}g4 ^f3e | d6 de | (ed)(dc) (cB)(BA) | G2 z2 !>!^f4 | !>!g2 z2 z4 | z8 |:
% 1. bölüm
G4- G(AB^c | d8) | (ed^cB) (=cBAG) | G6 (3GAG | ^F6 G2 | (A6 c2) | (c3B) (B3A) | A4- A(d^FA) |
G6 (3BcB | A6 d2 | (d3^c) (=cBAG) | A4 A4 | (A3c B3A) | (G^F)GA (BA)BG | A2 d2 !>!^F3A | G2 G2 G2 z2 :|
% 2. bölüm
|: (B3A) (B3A) | G6 (3GAG | (^F3G) (A3c) | (B3A) G2 z2 | (d3c) (cdcB) | A6 AB | c2 d2 !>!^F3A | G2 G2 G2 z2 :|
z8 | z8 |:
% Trio
!p!{^f}g8 | {^f}g4 {^f}g4 | (gaga g3)d | (gaga g3)d | ^f4 ^f4 | ^f4 ^f4 | (^fa)(ag) (g^f)(^fe) | (eg)(g^f) (^fe)(ed) |
!>!e4 !>!e4 | !>!e4 !>!e4 | (de^fg ag^fe) | (^fed^c d4) | (de)(ed) (d3c) | (cd)(dc) (c3B) | (AB)ce (dc)BA | G2 G2 G2 z2 :|
% D bölümü (bando arası)
!f!b4 b4 | !p!(c'b)(ba) (ag)(g^f) | !f!b4 b4 | !p!(c'b)(ba) (ag)(g^f) | (^fe)(ed) (dcBc) | (d6 ^f2) | (^fe)(ed) (dcBc) | d6 z2 |
!f!b4 b4 | !p!(c'b)(ba) (ag)(g^f) | !f!b4 b4 | !p!(c'b)(ba) (ag)(g^f) | a6 g2 | (^fag^f) (eg^fe) | (d^fed) (cedc) | (BdcB) (AcBA) |
% Trio
!p!{^f}g8 | {^f}g4 {^f}g4 | (gaga g3)d | (gaga g3)d | ^f4 ^f4 | ^f4 ^f4 | (^fa)(ag) (g^f)(^fe) | (eg)(g^f) (^fe)(ed) |
!>!e4 !>!e4 | !>!e4 !>!e4 | (de^fg ag^fe) | (^fed^c d4) | (de)(ed) (d3c) | (cd)(dc) (c3B) | (AB)ce (dc)BA | G2 G2 G2 z2 |
% Giriş (geçiş)
!f!{de^f}g4 ^f3e | d6 de | (ed)(dc) (cB)(BA) | G2 z2 !>!^f4 | !>!g2 z2 z4 | z8 |:
% 1. bölüm
G4- G(AB^c | d8) | (ed^cB) (=cBAG) | G6 (3GAG | ^F6 G2 | (A6 c2) | (c3B) (B3A) | A4- A(d^FA) |
G6 (3BcB | A6 d2 | (d3^c) (=cBAG) | A4 A4 | (A3c B3A) | (G^F)GA (BA)BG | A2 d2 !>!^F3A | G2 G2 G2 z2 :|
% 2. bölüm
|: (B3A) (B3A) | G6 (3GAG | (^F3G) (A3c) | (B3A) G2 z2 | (d3c) (cdcB) | A6 AB | c2 d2 !>!^F3A | G2 G2 G2 z2 :|
`
  });

  add({
    id: 'alistirma-1',
    group: 'Alıştırmalar',
    title: '1. Mi – Re – Do (sol el)',
    abc: String.raw`X:1
T:1. Mi – Re – Do
C:Alıştırma · yalnız sol el
M:4/4
L:1/4
Q:1/4=76
K:C
e4 | d4 | c4 | z4 |
e2 d2 | c2 z2 | e2 d2 | c2 z2 |
e d c z | e d c z | c d e z | e d c2 |]
`
  });

  add({
    id: 'alistirma-2',
    group: 'Alıştırmalar',
    title: '2. Do – Re – Mi – Fa – Sol',
    abc: String.raw`X:1
T:2. Do – Re – Mi – Fa – Sol
C:Alıştırma · sol el ve başparmak
M:4/4
L:1/4
Q:1/4=76
K:C
c d e f | g4 | g f e d | c4 |
c2 e2 | g2 e2 | f2 d2 | c4 |
e f g2 | f e d2 | c d e f | g e c2 |]
`
  });

  add({
    id: 'alistirma-3',
    group: 'Alıştırmalar',
    title: '3. Sağ el: Do – Si – La – Sol',
    abc: String.raw`X:1
T:3. Sağ el: Do – Si – La – Sol
C:Alıştırma · sağ el
M:4/4
L:1/4
Q:1/4=72
K:C
c4 | B4 | A4 | G4 |
A2 G2 | A2 G2 | B2 A2 | G4 |
c B A G | A B c2 | c B A G | A4 |]
`
  });

  add({
    id: 'alistirma-4',
    group: 'Alıştırmalar',
    title: '4. La minör: Sol♯ ve ince La',
    abc: String.raw`X:1
T:4. La minör: Sol♯ ve ince La
C:Alıştırma · İzmir Marşı'nın bütün notaları
M:4/4
L:1/4
Q:1/4=69
K:Am
A B c d | e f g a | a g f e | d c B A |
^G A B c | B A ^G A | e2 a2 | e2 A2 |]
`
  });

  add({
    id: 'alistirma-5',
    group: 'Alıştırmalar',
    title: '5. İzmir Marşı hazırlık',
    abc: String.raw`X:1
T:5. İzmir Marşı hazırlık
C:Alıştırma · Mi – ince La sıçraması ve kapanış
M:4/4
L:1/8
Q:1/4=80
K:Am
e4 a4 | e4 a4 | e2 a2 e2 a2 | e2 a2 a4 |
e2 a2 gfed | e8 | c2 B2 A2 ^G2 | A8 |
cBA^G A4 | cBA^G A4 | fedf e4 | A2 ee e4 |]
`
  });

  add({
    id: 'nese-ye-ovgu',
    group: 'Melodiler',
    title: 'Neşeye Övgü',
    abc: String.raw`X:1
T:Neşeye Övgü
C:L. van Beethoven · 9. Senfoni
M:4/4
L:1/4
Q:1/4=96
K:C
e e f g | g f e d | c c d e | e3/2 d/2 d2 |
e e f g | g f e d | c c d e | d3/2 c/2 c2 |
d d e c | d e/f/ e c | d e/f/ e d | c d G2 |
e e f g | g f e d | c c d e | d3/2 c/2 c2 |]
`
  });

  add({
    id: 'frere-jacques',
    group: 'Melodiler',
    title: 'Frère Jacques',
    abc: String.raw`X:1
T:Frère Jacques
C:Geleneksel · Fransız çocuk şarkısı
M:4/4
L:1/4
Q:1/4=100
K:C
c d e c | c d e c | e f g2 | e f g2 |
g/a/g/f/ e c | g/a/g/f/ e c | c G c2 | c G c2 |]
`
  });

  BF.library = { songs, add, groups: ['Marşlar', 'Alıştırmalar', 'Melodiler'] };
})(typeof window !== 'undefined' ? window : globalThis);

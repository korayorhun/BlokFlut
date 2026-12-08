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
C:Geleneksel · bando düzenlemesi
M:2/4
L:1/8
Q:1/4=114
K:Gm
% Videodaki bando kaydından çıkarıldı: "İzmir Marşı", Türk Askeri Yürüyüşleri (YouTube e8mmkJxWZ4s). Sözsüz bir bando marşıdır.
% Bando çok sesli çalar; her yerde ezgiyi taşıyan ses yazıldı. Bölümlerin kayıttaki tekrarları karşılaştırıldı;
% süslemeler tekrardan tekrara biraz değişir, en sık çalınanı yazıldı.
% Ton ve hız kayıttaki gibi: Sol minör, dakikada 114 vuruş. Sıra da kayıttaki gibi:
% giriş · 1. bölüm 2 kez · 2. bölüm · trio 2 kez · bando arası · trio · geçiş · 1. bölüm 2 kez · 2. bölüm.
% 1. bölümün ilk notası kayıtta pes Re (Re4); alto flütte en pes nota Fa4 olduğu için bir oktav tizden (Re5) yazıldı.
% Giriş
g3/^f3/e/d/ | d3 e | d c3/B/ A | z2 ^f2 | g2 z2 | z3 d |:
% 1. bölüm
G4 | d4 | d2 B2 | G4 | ^F3 G | A4 | c2 B2 | A4 |
G4 | A4 | d2 ^c B | A4 | A2 B A | G3/A/ B A- | A d ^F2 |1 G3 d :|2 G4 |
% 2. bölüm
B2 B2 | G4 | ^F2 A2 | B A G2 | d2 c2 | A4 | c d ^F2 | G4 |
B2 B2 | G4 | ^F2 A2 | B A G2 | d2 c/d/c/B/ | A4 | c d ^F2 | G4 | z4 | z4 |:
% Trio
d/g3/- g2- | g3 g- | g a3/ g3/ | d/g/ a3/ g3/ | d/^f3/- ^f2- | ^f4 | ^f a g ^f | e g ^f e |
d/e3/- e2- | e4- | e d/e/ ^f/g3/ | ^f/e/^f/e/ d2 | d e d2 | c d c2 | B/A/B/c/ d c | A/G3/- G2 :|
% Bando arası
z b3- | b3 a | g/^f/ b3- | b3 a | g ^f/e3/ d- | d4- | d/^f e3/ d- | d4- |
d b3- | b3 a | g/^f/ b3- | b3 a | g/^f/ a3 | g ^f g2 | g/e d/e d | d2 c/B/ A |
% Trio
d/g3/- g2- | g3 g- | g a3/ g3/ | d/g/ a3/ g3/ | d/^f3/- ^f2- | ^f4 | ^f a g ^f | e g ^f e |
d/e3/- e2- | e4- | e d/e/ ^f/g3/ | ^f/e/^f/e/ d2 | d e d2 | c d c2 | B/A/B/c/ d c | A/G3/- G2 |
% Geçiş (girişin aynısı)
g3/^f3/e/d/ | d3 e | d c3/B/ A | z2 ^f2 | g2 z2 | z3 d |:
% 1. bölüm
G4 | d4 | d2 B2 | G4 | ^F3 G | A4 | c2 B2 | A4 |
G4 | A4 | d2 ^c B | A4 | A2 B A | G3/A/ B A- | A d ^F2 |1 G3 d :|2 G4 |
% 2. bölüm
B2 B2 | G4 | ^F2 A2 | B A G2 | d2 c2 | A4 | c d ^F2 | G4 |
B2 B2 | G4 | ^F2 A2 | B A G2 | d2 c/d/c/B/ | A4 | c d ^F2 | G4 |]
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

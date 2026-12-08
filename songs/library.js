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
C:Geleneksel
M:4/4
L:1/8
Q:1/4=112
K:Am
% Alto (Fa) blok flüt için La minör; ses aralığı Sol♯4 – La5.
% Kaynaklarla karşılaştırıldı: kolaynota.com (La minör), kemancilar.net (keman, 2/4), flutnotalari.com (Re minör).
% Biçim: 1. kıta A A B B', 2. kıta A A B B' (16 ölçü, tekrar işareti kullanmadan yazıldı).
A2 ee eeee | fedf e4 | A2 ee eeee | fedf e4 |
w: İz-mi-rin dağ-la-rın-da çi-çek-ler a-çar İz-mi-rin dağ-la-rın-da çi-çek-ler a-çar
e2 a2 gfed | edcB c4 | c2 e2 dcBA | cBA^G A4 |
w: Al-tın gü-neş or-da sır-ma-lar sa-çar Al-tın gü-neş or-da sır-ma-lar sa-çar
A2 ee eeee | fedf e4 | A2 ee eeee | fedf e4 |
w: Bo-zul-muş düş-man-lar hep yel gi-bi ka-çar Bo-zul-muş düş-man-lar hep yel gi-bi ka-çar
e2 a2 gfed | edcB c4 | c2 e2 dcBA | cBA^G A4 |]
w: Ya-şa Mus-ta-fa Ke-mal Pa-şa ya-şa A-dın ya-zı-la-cak mü-cev-her ta-şa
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

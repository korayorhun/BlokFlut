/*
 * BlokFlüt — built-in songs in ABC notation (https://abcnotation.com/wiki/abc:standard:v2.1).
 *
 * Songs live in a script rather than separate .abc files fetched at run time, so the app also works when
 * index.html is opened straight from disk (file://), where browsers block fetch() of local files.
 * Write melodies at sounding pitch for the alto recorder (F4–G6, i.e. ABC "F" to "g'"); the app moves a
 * tune by octaves when it does not fit. Add a song: append an add({...}) call; ids are used in links.
 * Optional tip: one or two sentences of practice advice, shown under the title (the beginner steps use it).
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

  // A path for beginners: each step adds one or two notes or one skill, in the order the fingers learn
  // them on the alto: left hand first (Mi, Re, Do, Fa, Sol), then the right hand (La, Sol, Fa), the forked
  // Si♭, the F major scale, slurs, dotted march rhythm, the pinched thumb and the notes of İzmir Marşı.
  add({
    id: 'adim-01',
    group: 'Adım adım',
    title: 'Adım 1 · İlk ses: Mi',
    tip: 'Flütü sol el üstte tut. Başparmakla arkadaki deliği, sol işaret parmağıyla 1. deliği kapat. Her notaya dilinle "tu" diyerek başla ve yumuşak üfle; ses cızlıyorsa daha az üfle.',
    abc: String.raw`X:1
T:Adım 1 · İlk ses: Mi
C:Alıştırma · başparmak ve sol işaret parmağı · uzun sesler
M:4/4
L:1/4
Q:1/4=60
K:C
e4 | z4 | e4 | z4 |
e2 e2 | e2 z2 | e2 e2 | e2 z2 |
e e e z | e e e z | e e e e | e4 |]
`
  });

  add({
    id: 'adim-02',
    group: 'Adım adım',
    title: 'Adım 2 · Mi ve Re',
    tip: 'Re için sol orta parmağı da 2. deliğe koy. Parmaklarını deliklerin hemen üstünde tut; Mi ile Re arasında yalnız bir parmak oynar.',
    abc: String.raw`X:1
T:Adım 2 · Mi ve Re
C:Alıştırma · sol elin iki parmağı
M:4/4
L:1/4
Q:1/4=66
K:C
d4 | z4 | d2 d2 | d2 z2 |
e2 d2 | e2 d2 | d2 e2 | d4 |
e d e d | e2 z2 | d e d e | d2 z2 |
e e d d | e e d2 | d d e e | d4 |]
`
  });

  add({
    id: 'adim-03',
    group: 'Adım adım',
    title: 'Adım 3 · Mi, Re ve Do',
    tip: 'Do için sol yüzük parmağını 3. deliğe koy: sol elin bütün delikleri kapalı. Ses cızlarsa bir delik tam kapanmıyordur; parmak ucuyla değil, parmağın yumuşak iç yüzüyle kapat.',
    abc: String.raw`X:1
T:Adım 3 · Mi, Re ve Do
C:Alıştırma · bütün sol el
M:4/4
L:1/4
Q:1/4=72
K:C
e4 | d4 | c4 | z4 |
e2 d2 | c2 z2 | e2 d2 | c2 z2 |
e d c z | e d c z | c d e z | e d c2 |]
`
  });

  add({
    id: 'adim-04',
    group: 'Adım adım',
    title: 'Adım 4 · İlk ezgi: Sıcak Çörekler',
    tip: 'Sekizlik notalar dörtlüklerin yarısı kadar sürer; her birine ayrı "tu" de. Önce hızı düşür, rahat çalınca artır.',
    abc: String.raw`X:1
T:Adım 4 · İlk ezgi: Sıcak Çörekler
C:İngiliz halk ezgisi (Hot Cross Buns) · üç nota ve sekizlikler
M:4/4
L:1/8
Q:1/4=80
K:C
e2 d2 c4 | e2 d2 c4 | cccc dddd | e2 d2 c4 |
e2 d2 c4 | e2 d2 c4 | cccc dddd | e2 d2 c4 |]
`
  });

  add({
    id: 'adim-05',
    group: 'Adım adım',
    title: 'Adım 5 · Fa ve Sol',
    tip: 'Fa: başparmak ve sol orta parmak kapalı, işaret parmağı açık. Sol: başparmağı da kaldır, yalnız sol orta parmak kalsın; flütü sağ elinle ve dudaklarınla dengede tut.',
    abc: String.raw`X:1
T:Adım 5 · Fa ve Sol
C:Alıştırma · Do'dan Sol'e beş nota
M:4/4
L:1/4
Q:1/4=72
K:C
e2 f2 | e2 f2 | f2 g2 | f2 g2 |
c d e f | g4 | g f e d | c4 |
c2 e2 | g2 e2 | f2 d2 | c4 |
e f g2 | f e d2 | c d e f | g e c2 |]
`
  });

  add({
    id: 'adim-06',
    group: 'Adım adım',
    title: 'Adım 6 · Daha Dün Annemizin',
    tip: 'Beş notayla bir şarkı. Yarımlık notaları sonuna kadar tut; nefesi satır sonlarında al.',
    abc: String.raw`X:1
T:Adım 6 · Daha Dün Annemizin
C:Alman halk ezgisi (Hänschen klein) · beş nota
M:4/4
L:1/4
Q:1/4=100
K:C
g e e2 | f d d2 | c d e f | g g g2 |
g e e2 | f d d2 | c e g g | c4 |
d d d d | d e f2 | e e e e | e f g2 |
g e e2 | f d d2 | c e g g | c4 |]
`
  });

  add({
    id: 'adim-07',
    group: 'Adım adım',
    title: 'Adım 7 · Sağ el: La, Sol, Fa',
    tip: 'Sol el bütün deliklerde kalsın. La: sağ işaret ve orta parmak da kapatır; Sol: sağ yüzük parmağı da; Fa: serçe parmak da. Kalın notalarda çok az üfle.',
    abc: String.raw`X:1
T:Adım 7 · Sağ el: La, Sol, Fa
C:Alıştırma · sağ el, kalın notalar
M:4/4
L:1/4
Q:1/4=66
K:C
c4 | A4 | c2 A2 | c4 |
A2 G2 | A2 G2 | A G A c | A4 |
G2 F2 | G2 F2 | F G A c | A G F2 |
c A G F | G A c2 | c A G A | F4 |]
`
  });

  add({
    id: 'adim-08',
    group: 'Adım adım',
    title: 'Adım 8 · İki el: Mary\'nin Kuzusu',
    tip: 'Do\'dan La\'ya inerken sağ işaret ve orta parmağı aynı anda indir; sol el yerinde kalır.',
    abc: String.raw`X:1
T:Adım 8 · İki el: Mary'nin Kuzusu
C:Amerikan çocuk şarkısı (Mary Had a Little Lamb) · Fa majör
M:4/4
L:1/4
Q:1/4=100
K:F
A G F G | A A A2 | G G G2 | A c c2 |
A G F G | A A A A | G G A G | F4 |]
`
  });

  add({
    id: 'adim-09',
    group: 'Adım adım',
    title: 'Adım 9 · Çatal parmak: Si♭',
    tip: 'Si♭ çatal parmaklıdır: La\'nın parmaklarından sağ orta parmağı kaldır, sağ yüzük ve serçe parmağı indir. La – Si♭ – La geçişlerini önce yavaş çal.',
    abc: String.raw`X:1
T:Adım 9 · Çatal parmak: Si♭
C:Alıştırma · Fa majörün Si♭'i
M:4/4
L:1/4
Q:1/4=66
K:F
A4 | B4 | A4 | B4 |
A2 B2 | A2 B2 | c2 B2 | A4 |
A B c B | A G F2 | F G A B | c4 |
c B A G | A B c2 | c B A G | F4 |]
`
  });

  add({
    id: 'adim-10',
    group: 'Adım adım',
    title: 'Adım 10 · Parla Parla Küçük Yıldız',
    tip: 'Fa\'dan Do\'ya sıçrarken sağ elin dört parmağını aynı anda kaldır; biri geç kalırsa arada başka bir ses duyulur.',
    abc: String.raw`X:1
T:Adım 10 · Parla Parla Küçük Yıldız
C:Fransız halk ezgisi (Ah! vous dirai-je, maman) · Fa majör
M:4/4
L:1/4
Q:1/4=92
K:F
F F c c | d d c2 | B B A A | G G F2 |
c c B B | A A G2 | c c B B | A A G2 |
F F c c | d d c2 | B B A A | G G F2 |]
`
  });

  add({
    id: 'adim-11',
    group: 'Adım adım',
    title: 'Adım 11 · Fa majör gamı',
    tip: 'Alto flütün kendi gamı. Yukarı ve aşağı yavaşça çal; her notada ses aynı güçte ve aynı temizlikte kalsın.',
    abc: String.raw`X:1
T:Adım 11 · Fa majör gamı
C:Alıştırma · Fa4'ten Fa5'e gam ve arpej
M:4/4
L:1/4
Q:1/4=72
K:F
F G A B | c d e f | f e d c | B A G F |
F A c f | f c A F | F G A B | c4 |
c d e f | e d c B | A G A B | c4 |
c B A G | F A c A | G B A G | F4 |]
`
  });

  add({
    id: 'adim-12',
    group: 'Adım adım',
    title: 'Adım 12 · Bağlı çalma',
    tip: 'Yay işaretinin altındaki notalarda yalnız ilkine "tu" de, ötekilerde dili kullanma: nefes akarken yalnız parmaklar değişir.',
    abc: String.raw`X:1
T:Adım 12 · Bağlı çalma
C:Alıştırma · yay işareti (legato)
M:4/4
L:1/4
Q:1/4=72
K:C
(c d) (e f) | g4 | (g f) (e d) | c4 |
(c e) (g e) | (f d) c2 | (e f g) z | (f e d) z |
(c d e f) | (g f e d) | (e d c d) | c4 |]
`
  });

  add({
    id: 'adim-13',
    group: 'Adım adım',
    title: 'Adım 13 · Noktalı ritim: marş adımı',
    tip: 'Noktalı sekizlik uzun, ardındaki on altılık kısa: "tuuu-tu". Metronomu aç, vuruşu ayağınla say.',
    abc: String.raw`X:1
T:Adım 13 · Noktalı ritim: marş adımı
C:Alıştırma · noktalı sekizlik ve on altılık
M:2/4
L:1/16
Q:1/4=88
K:F
F3G A3B | c4 c4 | d3c B3A | G8 |
G3A B3c | d4 d4 | c3B A3G | F8 |
c3c c3c | d4 c4 | B3B A3A | G8 |
F3G A3B | c4 A4 | G3A B3G | F8 |]
`
  });

  add({
    id: 'adim-14',
    group: 'Adım adım',
    title: 'Adım 14 · İnce sesler: başparmak yarım',
    tip: 'La, Do ve Re\'nin parmaklarını koru; yalnız başparmağı tırnağınla deliğe dayayıp üstte küçük bir aralık bırak, ses bir oktav incelir. Biraz daha hızlı üfle ama zorlama.',
    abc: String.raw`X:1
T:Adım 14 · İnce sesler: başparmak yarım
C:Alıştırma · La5, Do6 ve Re6
M:4/4
L:1/4
Q:1/4=66
K:C
A2 a2 | A2 a2 | A a A a | a4 |
c2 c'2 | c2 c'2 | c c' c c' | c'4 |
d2 d'2 | d2 d'2 | d d' d d' | d'4 |
a c' d' c' | a4 | c' a g f | e2 d2 | c4 |]
`
  });

  add({
    id: 'adim-15',
    group: 'Adım adım',
    title: 'Adım 15 · Sol minör: Fa♯, Mi♭ ve Do♯',
    tip: 'İzmir Marşı\'nın notaları. Kalın Fa♯\'ta 7. ikiz delikte yalnız büyük deliği kapat; ince Fa♯\'ta başparmak açık. Mi♭ ve Do♯ çatal parmaklıdır, soldaki resme bak.',
    abc: String.raw`X:1
T:Adım 15 · Sol minör: Fa♯, Mi♭ ve Do♯
C:Alıştırma · İzmir Marşı'nın notaları
M:4/4
L:1/4
Q:1/4=66
K:Gm
G A B c | d e ^f g | g ^f e d | c B A G |
^F G A B | A G ^F G | d2 ^c2 | d4 |
d e ^f g | ^f e d c | B A ^F A | G4 |]
`
  });

  add({
    id: 'adim-16',
    group: 'Adım adım',
    title: 'Adım 16 · İzmir Marşı: 1. bölüm, yavaş',
    tip: 'İzmir Marşı\'nın 1. bölümü yavaş hızda. Rahat çalınca hızı artır, sonra Marşlar\'daki tam marşa geç.',
    abc: String.raw`X:1
T:Adım 16 · İzmir Marşı: 1. bölüm, yavaş
C:Alıştırma · Mehmet Ali Bey'in İzmir Marşı'ndan
M:2/4
L:1/16
Q:1/4=72
K:Gm
G4- G(AB^c | d8) | (ed^cB) (=cBAG) | G6 (3GAG | ^F6 G2 | (A6 c2) | (c3B) (B3A) | A4- A(d^FA) |
G6 (3BcB | A6 d2 | (d3^c) (=cBAG) | A4 A4 | (A3c B3A) | (G^F)GA (BA)BG | A2 d2 !>!^F3A | G2 G2 G2 z2 |]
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

  BF.library = { songs, add, groups: ['Marşlar', 'Adım adım', 'Melodiler'] };
})(typeof window !== 'undefined' ? window : globalThis);

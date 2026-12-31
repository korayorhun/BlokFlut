/*
 * Nota Akışı — pieces for the mandolin.
 *
 * Only works whose composers and arrangers died in or before 1955, or old folk tunes; where the notes come from, who set
 * them and under which licence stands in each piece's "% Kaynak" lines and in songs/LICENSES.md. They are written as the
 * instrument's player reads them and are never moved to fit it. Format: see library.js.
 */
(function (root) {
  'use strict';
  const BF = root.BF;
  const add = (song) => BF.library.add(Object.assign({ instrument: 'mandolin' }, song));

  add({
    id: 'mandolin-santa-lucia',
    group: 'Kolay parçalar',
    title: 'Cottrau · Santa Lucia (Napoli barkarolü)',
    tip: 'Uzun notaları tremoloyla tut. Kıtada noktalı sekizlikten sonraki onaltılık kısa ve hafif olsun. 6. ölçüde Sol♯\'den Sol\'e inilir: ikisi de Re telinde, 6. ve 5. perdede; parmağını bir perde geri kaydır.',
    abc: String.raw`X:1
T:Cottrau · Santa Lucia (Napoli barkarolü)
C:Napoli halk ezgisi, yay. Teodoro Cottrau (1827–1879)
M:3/4
L:1/8
Q:1/4=104
K:D
% Kaynak: "Funiculi Funicula and Santa Lucia, Mandoline or Violin", düz. Domenico Tipaldi, A. Cortada & Co., New York 1886;
% Library of Congress taraması (archive.org), telif süresi dolmuş baskı. Giriş kadansı alınmadı, yalnız şarkının ezgisi yazıldı.
% Baskı 3/8'liktir; burada bütün süreler iki katına çıkarılıp 3/4 yazıldı. Baskıda iki kez yazılı kıta burada tekrar işaretiyle.
% Baskı nakaratın yalnız ikinci dolabını verir; birinci dolap ve son ölçü PDMX derlemesinden (4677710, kamu malı) alındı.
% Baskı, PDMX'teki üç ayrı dizgi ve J. B. Chatterton'ın eski arp baskısıyla nota nota karşılaştırıldı.
|: !mf!A2 A3 d | d>c c4 | G2 G3 B | B>A A4 |
F2 B3 A | A>^G =G4 | G2 F2 E2 | B2 A4 ::
!f!f2 e2 d2 | c>B e4 | !p!e2 d2 B2 | ^G>A d4 |
(fd) (dA) (AF) | (Ge) !>!e4 |1 e2 B3 c | e2 d4 :|2 e2 !fermata!f3 e | e2 d4 |]
`
  });

  add({
    id: 'mandolin-mozart-komm-liebe-zither-ezgi',
    group: 'Kolay parçalar',
    title: 'Mozart · Komm, liebe Zither, komm (K. 351), şarkının ezgisi',
    tip: 'Uzun tutulan Do ve Mi\'leri tremoloyla doldur, ama tremoloyu sayıyı bozmadan bitir. Ortada iki ölçüden biraz uzun bir boşluk var: orada saymayı sürdür. Bu şarkının mandolin eşliği de listede ayrı bir parçadır; iki kişi birlikte çalabilirsiniz: eşlik önce başlar, sen onun 3. ölçüsünün son sekizliğinde girersin.',
    abc: String.raw`X:1
T:Mozart · Komm, liebe Zither, komm (K. 351), şarkının ezgisi
C:Wolfgang Amadeus Mozart (1756–1791)
M:6/8
L:1/8
Q:3/8=54
K:C
% Kaynak: Mutopia Project, "Komm, liebe Zither, komm" (K. 351); dizgi Erik Sandberg, CC0 1.0 (Mutopia-2013/03/22-312),
% dayandığı baskı: Neue Mozart-Ausgabe. Şarkı partisi; baştaki iki ölçülük ve sondaki üç ölçülük mandolin müziği yok.
% Kaynağın MIDI dosyasıyla nota nota karşılaştırıldı.
G | c2 c cBc | A2 z z2 A | dfd BAB | (B2 c) G2 z |
c3- cBA | dgB dcA | G3 z2 z | z6 |
z2 z z2 G | d2 d dcd | e3 c2 B | (AB)c (de)f |
(c2 d) BzG | e3- (ed)c | A2 d c2 B | e3- edc |
d2 e/f/ c2 B | c2 z z2 |]
`
  });

  add({
    id: 'mandolin-rosas-sobre-las-olas',
    group: 'Kolay parçalar',
    title: 'Rosas · Sobre las Olas (Dalgaların Üstünde), 1. vals',
    tip: 'Ezgi Sol telinde başlar: Si 4., La♯ 3. perdede. Uzun notaları tremoloyla tut; ölçü çizgisini aşan bağda penayı durdurma. Noktalı dörtlüğün ardından gelen sekizlik kısa ve hafif olsun.',
    abc: String.raw`X:1
T:Rosas · Sobre las Olas (Dalgaların Üstünde), 1. vals
C:Juventino Rosas (1868–1894)
M:3/4
L:1/4
Q:1/4=144
K:G
% Kaynak: "Over the Waves Waltz", A. Cox & Co., Toronto (1897 ile 1921 arası, piyano); Toronto Üniversitesi taraması (archive.org),
% telif süresi dolmuş baskı. Vals dizisinin yalnız ilk valsi, yalnız ezgisi; ilk bölümün oktavla yazılı son sekiz ölçüsünde alt ses alındı.
% Piyano bağları, ikinci bölümün tekrarı ve "D.C." (ilk bölüme dönüş) yazılmadı.
% PDMX derlemesindeki dizgiyle (4674593, kamu malı) nota nota karşılaştırıldı; 22. ölçünün son notasında ve 42. ölçünün ritminde baskıya uyuldu.
% İkinci bir baskı (banjo için, "Turner's Banjo Budget" No. 681, John Alvey Turner, Londra, 1900 dolayı; archive.org) bu iki yeri doğrular.
% 41. ölçüdeki p o baskıdandır; Toronto baskısında orada "Sentimental" yazar.
|: !pp!B,3 | ^A, B, D | G3- | G F G |
A G F | G B, D | F3- | F z z |
C3 | B, C D | F3- | F ^E F |
G F ^E | F C F | B,3- | B, z z |
B,3 | ^A, B, D | G3- | G F G |
A G F | G B, E | E3- | E z z |
!ff!E3 | A c e | d3- | d c B |
A G F | E F A | G3- | G z z :|
!ff!{Bc}B ^A B | g f>e | !>!g3- | g f e |
{Bc}B ^A B | e d>c | !>!F3- | F z z |
!p!{FG}F ^E F | e d ^c | !>!e3- | e d c |
{FG}F ^E F | c B A | !>!G3- | G z z |
!ff!{Bc}B ^A B | g f>e | !>!g3- | g f e |
{Bc}B ^A B | e d>c | !>!E3- | E z z |
!p!{EF}E ^D E | c B A | G3- | G F ^E |
F A c | e2 d | G3- | G z z |]
`
  });

  add({
    id: 'mandolin-de-curtis-torna-a-surriento',
    group: 'Kolay parçalar',
    title: 'De Curtis · Torna a Surriento (Sorrento\'ya Dön)',
    tip: 'İki vuruşluk notaları tremoloyla tut. Baştaki yedi ölçü re minördür, sonra Fa ile Do diyez, Si natürel olur. 21, 23 ve 30. ölçülerdeki Fa ile 29. ölçüdeki Si♭ yeniden minörün sesleridir: onları karıştırma.',
    abc: String.raw`X:1
T:De Curtis · Torna a Surriento (Sorrento'ya Dön)
C:Ernesto De Curtis (1875–1937)
M:3/4
L:1/8
Q:1/4=80
K:Dm
% Kaynak: "Torna a Surriento (Come Back to Sorrento)", yay. haz. Mario Favilli, Oliver Ditson Company, 1909; Brigham Young University
% taraması (archive.org), telif süresi dolmuş baskı. Yalnız ses partisindeki ezgi alındı. Baskı mi minör/mi majördür; burada bir tam ton
% pes, re minör/re majör yazıldı.
% Bir kıta ve bitiş; piyano girişi ve ikinci kıtanın tekrarı yok. Baskıdaki alternatif küçük notalar alınmadı.
% PDMX derlemesindeki re minör dizgiyle (4587112, kamu malı) nota nota karşılaştırıldı.
!p!DEFGAF | A2 A4 | GABGBG | d2 d4 |
defede | A2 A4 | GAGFEF |[K:D] D4- D z |
dcABcA | B2 B4 | cBABcA | B2 B4 |
FGAFED | G2 G4 | ABcBAc | F4- F z |
dcABcA | B2 B4 | edcdec | d2 d4 |
!f!de=fede | A2 A4 | GAG=F!fermata!EF | D4 z2 |
(de) !fermata!c3 B | d6 | z cdecB | A2 A4 |
!f!!>!G2 !>!_B2 !>!d2 | !>!(=f3 e) d2- | de !fermata!c3 c | d4 !fermata!z2 |]
`
  });

  add({
    id: 'mandolin-venedik-karnavali',
    group: 'Kolay parçalar',
    title: 'Venedik halk ezgisi · Venedik Karnavalı',
    tip: 'İlk 17 ölçü yalın ezgidir. 18. ölçüden sonra aynı ezgi iki tele birden vurularak gelir; çoğu yerde alttaki ses boş La telidir, sen yalnız Mi telindeki ezgiyi basarsın. En tiz nota Si\'ye serçe parmakla uzan (Mi teli, 7. perde). 27. ölçüde Do♯ La telinin 4., Mi ise Re telinin 2. perdesindedir.',
    abc: String.raw`X:1
T:Venedik halk ezgisi · Venedik Karnavalı
C:Venedik halk ezgisi (Il carnevale di Venezia)
M:6/8
L:1/8
Q:3/8=58
K:D
% Kaynak: "Smith's Two Hundred Old Favorites for Mandolin", New York 1926, s. 30, "Carnival of Venice" (archive.org: smiths200oldfavorites);
% telif süresi dolmuş baskı. Baskı do majördür; burada bir ses tiz, re majörde yazıldı.
% İlk 16 ölçü ezginin kendisidir. Aynı ezginin çift sesli ikinci çalınışı Nota Akışı için yazılmış kendi düzenlememizdir: üst ses hep ezgidir,
% altına boş La teli, boş Re teli ya da ilk konumda basılan tek bir ses eklenir.
% Ezgi PDMX arşivindeki üç dizgiyle (4990612, 1027611, 4606324) nota nota karşılaştırıldı.
!mf!a | b2a g2f | ge2- eef | g2a b2a | f3- f2a |
b2a g2f | ge2- eef | g2a b2a | d3- d2a |
agf fed | dc2- cef | g2a b2a | f3- f2a |
agf fef | ge2- eef | g2a b2a | d3- d2a |
[Ab]2a [Ag]2f | g[Ae]2- [Ae]ef | [Ag]2a [Ab]2a | [Af]3- [Af]2a |
[Ab]2a [Ag]2f | g[Ae]2- [Ae]ef | [Ag]2a [Ab]2a | [Dd]3- [Dd]2a |
[Aa]gf [Af]ed | d[Ec]2- [Ec]ef | [cg]2a [Ab]2a | [df]3- [df]2a |
[Aa]gf [Af]ef | g[ce]2- [ce]ef | [cg]2a [Ab]2a | [Fd]3- [Fd]2 |]
`
  });

  add({
    id: 'mandolin-katibim',
    group: 'Kolay parçalar',
    title: 'Türk halk ezgisi · Kâtibim (Üsküdar\'a Gider İken)',
    tip: 'Ara nağme eşit sekizliklerden kurulu: penayı aşağı, yukarı sırayla vur. Kıta boş La telinden boş Mi teline atlar. Dört vuruşluk notaları tremoloyla tut. Sol♯, Re telinin 6. perdesindedir.',
    abc: String.raw`X:1
T:Türk halk ezgisi · Kâtibim (Üsküdar'a Gider İken)
C:Türk halk ezgisi
M:4/4
L:1/8
Q:1/4=138
K:Am
% Kaynak: PDMX derlemesi (MuseScore), "Katibim" (5885169), CC0 1.0; kullanıcı dizgisi. Üstteki ezgi alındı, bas eşliği alınmadı.
% Sıra: ara nağme, kıta (iki kez), nakarat.
% TRT repertuvarındaki nihavent biçimle (SymbTr derlemesi, yalnız karşılaştırma için) nota nota karşılaştırıldı.
efed cBcd | efed cBA2 | efed cBcd | e8 |
efed cBcd | efed cBA2 | BdcB BAA^G | A8 |:
A3 e e2 e2 | fefg e2 e2 | d2 dd c2 d2 | e8 :|
A3 B c2 d2 | efed cBA2 | BdcB BA^GA | B8 |
A3 B c2 d2 | efed cBA2 | BdcB BAA^G | A8 |]
`
  });

  add({
    id: 'mandolin-gervasio-larghetto-re-minor',
    group: 'Kolay parçalar',
    title: 'Gervasio · Larghetto, Re minör (iki mandolin için sinfonia, 2. bölüm)',
    tip: 'Çoğu ölçü eşit sekizliklerden kurulu: her vuruşta üç nota say, ilkini biraz belirgin çal. Do♯–La–Do♯–Mi gibi kırık akorlarda pena La teliyle Mi teli arasında gidip gelir; parmaklarını tellerin üstünde hazır tut.',
    abc: String.raw`X:1
T:Gervasio · Larghetto, Re minör (iki mandolin için sinfonia, 2. bölüm)
C:Giovanni Battista Gervasio (yaklaşık 1725–1785)
M:6/8
L:1/8
Q:3/8=63
K:Dm
% Kaynak: Mutopia Project, "Sinfonia a due mandolini, è Basso" (Gimo 149), 2. bölüm "Larghetto Andantino", 1. mandolin;
% dizgi Erik Sandberg, CC0 1.0 (Mutopia-2013/04/10-331). Dayandığı el yazması: Gimo koleksiyonu, Uppsala, 18. yüzyıl.
% 1. mandolinin tamamı; 2. mandolin ve bas yok. Kaynağın MIDI dosyasıyla nota nota karşılaştırıldı.
A | dfe egf | fag gba | a3 g3 |
fag fed | egf ed^c | d3 zzA, | DFE EGF |
FAG GBA | A3 G3 | FAG FED | EGF ED^C |
D3 zza | (a3 a2) g | bag fed | ^cAc ece |
^cAc ece | dAd fdf | dAd fdf | eAe gAg |
eAe gAg | fag fed | egf ed^c | dDE FED |
^Cga bag | Ffg agf | Eef gfe | Fag fed |
Dgf ed^c | Dd=c BAG | FAG FED | DGF ED^C |
D2 z a2 d | ^c2 A g2 e | f2 z a2 d | ^c2 A gec |
d2 z A2 D | ^C2 A, G2 E | F2 z A2 D | ^C2 A, GEC |
D3 _BBB | AAA ^ccc | d3 _BBB | AAA ^CDE |
D3 z2 !fermata!z |]
`
  });

  add({
    id: 'mandolin-swallowtail-jig',
    group: 'Kolay parçalar',
    title: 'Geleneksel · Swallowtail Jig',
    tip: 'Altı sekizliği üçer üçer, iki vuruş olarak say. 2. ölçüde Sol ile Mi Re telinin 5. ve 2., Si La telinin 2. perdesindedir. 20. ölçüde Si, Do♯, Re♯ ile tırmanırsın (La teli 2, 4 ve 6. perde), sonra boş Mi teli gelir. Notalar 1903 baskısındaki gibidir; bugün birkaç yeri başka çalınır.',
    abc: String.raw`X:1
T:Geleneksel · Swallowtail Jig
C:İrlanda halk dansı
M:6/8
L:1/8
Q:3/8=96
K:Em
% Kaynak: "O'Neill's Music of Ireland", Chicago 1903 (Internet Archive'daki tarama: oneills-1850), 960 numara; ezgi orada "The Dancingmaster"
% adıyla basılmıştır, telif süresi dolmuş baskı.
% Baskı la minördür; burada bir dörtlü pes, bugün çalınan ton olan mi minörde yazıldı.
% PDMX arşivindeki üç dizgiyle (5074211, 5040530, 90647) nota nota karşılaştırıldı; bugünkü çalınışla ayrılan yerlerde baskıya uyuldu.
|: (E/F/) | GEE BEE | GFE BEE | FDD ADD | dcB AGF |
GEE BEE | GFE B2^c | d=cB AGF | GEE E2 ::
A | B^c^d e2f | e2f edB | B^c^d e2f | edB d2A |
B^c^d e2f | e2f edB | dcB AGF | GEE E2 :|
`
  });

  add({
    id: 'mandolin-iradier-la-paloma',
    group: 'Orta parçalar',
    title: 'Iradier · La Paloma (Güvercin)',
    tip: 'Bir vuruşta bazen üç, bazen iki nota var: önce tek telde yalnız ritmi çalış. Uzun notaları tremoloyla tut. Son bölüm Sol telindedir: Do 5., Si 4. perdede, Sol boş tel.',
    abc: String.raw`X:1
T:Iradier · La Paloma (Güvercin)
C:Sebastián de Iradier (1809–1865)
M:2/4
L:1/8
Q:1/4=60
K:C
% Kaynak: "La Paloma. Original edition. English version by H. Millard" (ses ve piyano), IMSLP PMLP100689'un archive.org'daki taraması,
% telif süresi dolmuş 19. yüzyıl baskısı. Ses partisinin tamamı kendi tonunda; piyanonun giriş müziği yok.
% Son bölüm (açık Sol telindeki kısım) baskıda yazılı olan pes oktavdadır.
% PDMX derlemesindeki yaylı dörtlü (4816894, CC0) ve koro düzenlemesinin (5940912, CC0) ezgisiyle nota nota karşılaştırıldı; ikinci bir
% baskının (Century Music Publishing Co., New York 1906; Brigham Young University taraması, archive.org) ses partisi, son bölüm de içinde,
% ritmiyle birlikte aynıdır.
G | G4- | (3GEF GA | (3BcA BG | F4 |
z2 z d | d4- | (3dec dB | (3(c{dc}BA) GF | E4- |
E2 z G | G4- | (3GEF GA | (3BcA BG | F4- |
F2 z d | d4- | (3dec dB | (3(c{dc}BA) GF | E4 |
(3ccc cB | (3ddc BA | A G3- | G4 |
(3BBB BA | (3AGG GA | G/F/ E3- | E4 |
(3ccc cB | (3ddc BA | A G3- | G4 |
(3BBB BA | (3AGG GA | G/F/ E3- | (3EGG (3GA^F |
G4 | (3zGG (3GGA | B2 d2- | (3dec (3dBc |
(3ABc ed | (3DEF AG | E4 | (3zGG (3GA^F |
G4 | (3zGG (3GGA | B2 d2- | (3(d!>!f7/4e/4) (3(de)c |
(3(dB3/2c/) ed | (3DEF AG | C>G, CG, | C>G, CG, |
B,>G, B,G, | B,/B,/B,/G,/ B,G, | C>G, CG, | (3(CCG,) CG, |
B,>G, B,G, | (3(B,B,G,) B,G, | C>G, CG, | C/C/C/G,/ CG, |
B,>G, B,G, | (3B,B,B, B,G, | C>G, CG, | (3CCG, CG, |
B,>G, B,G, | B,/B,/B,/G,/ B,G, | C2 !fermata!z2 |]
`
  });

  add({
    id: 'mandolin-kara-gozler',
    group: 'Orta parçalar',
    title: 'Hermann · Kara Gözler (Oçi Çornıye)',
    tip: 'İlk 17 ölçü yalın ezgidir; 18. ölçüden başlayarak aynı ezgi hiç durmayan sekizliklerle gelir. Sol♯, Re telinin 6. perdesidir ve ardından hep boş La çalınır: parmağını erkenden hazırla. 31. ölçüde uzatma işaretli Fa\'da (Mi teli, 1. perde) bekle, sonra bitir.',
    abc: String.raw`X:1
T:Hermann · Kara Gözler (Oçi Çornıye)
C:Florian Hermann (19. yüzyıl) · Rus romansı, 1884
M:3/4
L:1/8
Q:1/4=126
K:Dm
% Kaynak: PDMX derlemesi (MuseScore). İlk 16 ölçü: "Russian Folk Song / Ochi chorniya" (1724406), kamu malı, dizgi Jake Russell;
% yalnız ezgi alındı, la minörden re minöre aktarıldı, uzayan notaların bağları 1926 baskısındandır. Sekizlik çeşitleme: "Schwarze Augen"
% (4839377), kamu malı; dizgide unutulan bekar işaretleri aynı kalıbın öbür ölçülerine göre tamamlandı (22, 23, 26 ve 27. ölçüler).
% Ezgi, Black Eyes adlı 1926 baskısıyla (Horlick ve Stone, Carl Fischer, New York; yalnız karşılaştırma için) ölçü ölçü karşılaştırıldı.
^G2A2 |
B3A A2- | A2 ^G2A2 | B3A A2- | A2 A2d2 |
d3^c c2- | c2 e2f2 | e3d d2- | d2 f2g2 |
f3e e2- | e2 e2f2 | e3d d2- | d2 ^G2A2 |
B3A A2- | A2 E2F2 | E3D D2- | D2 ^G2A2 ||
BA^GA BA | ^GABA GA | BA^GA BA | ^GABA de |
d^c=c^c dc | =c^cdc ef | ed^cd ed | ^cded fg |
fe^de fe | ^defe gf | ed^cd ed | ed^cd ^GA |
BA^GA BA | ^GA !fermata!f2e2 | d6- | d2 |]
`
  });

  add({
    id: 'mandolin-pestalozza-ciribiribin',
    group: 'Orta parçalar',
    title: 'Pestalozza · Ciribiribin (vals)',
    tip: 'Uzun notaları tremoloyla tut, bağlı olanları ölçü çizgisinin üstünden sürdür. Nakarata götüren Re–Re♭–Do–Si, La telinin 5, 4, 3 ve 2. perdeleridir: önce yavaş çal, dört nota da temiz duyulsun.',
    abc: String.raw`X:1
T:Pestalozza · Ciribiribin (vals)
C:Alberto Pestalozza (1851–1934)
M:3/4
L:1/8
Q:1/4=150
K:G
% Kaynak: "Ciribiribin, Waltz", piyano için düz. M. Greenwald, Century Music Publishing Co., New York 1909 (üstte şarkının ezgisi ve
% sözleri); Brigham Young University taraması (archive.org), telif süresi dolmuş baskı. Yalnız Pestalozza'nın ezgisi alındı; giriş, piyano
% dolguları ve nakaratın bir oktav tiz tekrarı yok.
% Baskı fa majördür; burada bir tam ton tiz, sol majör yazıldı. Orta bölüm baskıda bir oktav tizdedir, burada alt oktavda.
% PDMX derlemesindeki sol majör dizgiyle (5126492, kamu malı) nota nota karşılaştırıldı; ayrıldıkları yerlerde baskıya uyuldu.
!p!d2 B2 | A4 G2 | F4 G2 | EF D4- | D2 G2 A2 |
B4 d2 | e4 g2 | f6- | f z f2 a2 |
e4 g2 | f4 e2 | fe A4- | A z A2 B2 |
c4 d2 | e4 f2 | d6- | d z d2 B2 |
A4 G2 | F4 G2 | EF D4- | D2 d2 e2 |
=f4 f2 | =f4 f2 | e6- | e z A2 B2 |
c4 B2 | A4 e2 | dB G4- | G z G2 A2 |
B2 d2 B2 | !fermata!A4 d2 | G4 z2 | !mf!B2 !>!B3 B |
e6 | B2 !>!B3 B | !>!f6 | B2 !>!B3 B |
B6 | F2 !>!G3 A | !>!B6- | B2 z2 !f!!>!B2 |
!>!B6 | !>!B4 !>!d2 | !>!d6- | d2 (d_dcB) |
d z (d_dcB) | d z (d_dcB) | d6- | d z !p!(d_dcB) |
d4 B2 | A4 G2 | D4 G2 | A4 G2 |
d4 B2 | A4 G2 | !f!c6- | c z (e_edc) |
f4 e2 | c4 B2 | A4 A2 | B4 A2 |
e4 g2 | f4 e2 | !f!e6- | e z !p!(d_dcB) |
d4 B2 | A4 G2 | D4 G2 | A4 G2 |
d4 B2 | A4 G2 | !f!e6- | e z (fe^de) |
!>!g6- | g z (fe^de) | !>!g6- | g z !p!(BA^GA) |
c4 F2 | !fermata!B4 A2 | G6- | G2 z2 z2 |]
`
  });

  add({
    id: 'mandolin-denza-funiculi-funicula',
    group: 'Orta parçalar',
    title: 'Denza · Funiculì, Funiculà',
    tip: 'Girişte ve nakaratta La–Si çift sesi var: La, Re telinin 7. perdesinde; Si, La telinin 2. perdesinde. Sol–Si\'ye geçerken Si yerinde kalır, alttaki ses 5. perdeye iner. Kıtadaki uzun notaları tremoloyla tut.',
    abc: String.raw`X:1
T:Denza · Funiculì, Funiculà
C:Luigi Denza (1846–1922)
M:6/8
L:1/8
Q:3/8=112
K:G
% Kaynak: "Funiculi Funicula and Santa Lucia, Mandoline or Violin", düz. Domenico Tipaldi, A. Cortada & Co., New York 1886, mandolin
% partisi; Library of Congress taraması (archive.org), telif süresi dolmuş baskı. Çift sesler o partidendir,
% Denza'nın piyano partisinde de vardır.
% Kıtadan önceki üç ölçülük piyano geçişi alınmadı. Mandolin partisinde kıtanın sonundaki bir ölçü eksiktir (şarkıda aynı ölçü iki kez
% gelir) ve bir nota farklıdır; o iki yer şarkının baskısına göre yazıldı (G. Schirmer, New York 1886, Brigham Young University taraması).
% Mandolin partisinin 5. ve 6. ölçülerinde ikinci akorun yalnız üst sesi (Mi) var; alt sesi (Do) nakarattan ve piyano partisinden
% tamamlandı. Kıtanın son ölçüsünün sonundaki sekizlik La, şarkıda orada sus olduğu için alınmadı.
% İki baskı ve PDMX derlemesindeki la majör dizgi (4969413, kamu malı) nota nota karşılaştırıldı.
!f!([df]3 [ce]) z z | ([df]3 [ce]) z z | g2 f e2 g | f3- f z z |
([df]3 [ce]) z z | ([df]3 [ce]) z z | g2 f e2 g | !pp!d z B B2 B |
[AB]2 [AB] [AB]2 [AB] | [GB]2 [GB] [GB]2 [GB] | [AB]2 [AB] [AB]2 [AB] | !f![Bg]6 |
a2 g e2 g | d z B B2 c | d2 c B2 A | G z z z2 !f!d |
g6- | g2 g f2 f | d2 d e2 e | B3 B3- |
B2 B A2 G | !p!G6- | G2 B A2 G | G6- |
G4 z !f!d | g6- | g2 g f2 f | d2 d e2 e |
B3 !>!B3- | B2 B A2 G | !p!G6- | G2 B A2 G |
G6- | G4 z !p!B | B6- | B2 B ^c2 c |
B2 B ^c2 c | B3 !>!B3- | B2 F F2 F | F6- |
F z F F z F | F6- | F4 z d | d6- |
d2 d e2 e | d2 d e2 e | d3 d3- | d2 A A2 A |
A6- | A z A A z A | A6- | A4 z z ||
|: !p!([df]3 [ce]) z z | ([df]3 [ce]) z z | g2 f e2 g | f3- f z z |
([df]3 [ce]) z z | ([df]3 [ce]) z z | g2 f e2 g | d z !pp!B B2 B |
[AB]2 [AB] [AB]2 [AB] | [GB]2 [GB] [GB]2 [GB] | [AB]2 [AB] [AB]2 [AB] | !f![Bg]6 |
a2 g e2 g | d2 B B2 c | d2 c B2 A |1 G3- G2 z :|2 G2 z [G,DBg]2 z |]
`
  });

  add({
    id: 'mandolin-irish-washerwoman',
    group: 'Orta parçalar',
    title: 'İrlanda halk ezgisi · The Irish Washerwoman',
    tip: 'Ölçüde iki büyük vuruş say, her birine üç sekizlik sığdır; pena kalıbı aşağı, yukarı, aşağı. 24. ve 25. ölçülerde Mi, Re, Do, Si diye inen notaları belirgin, aralarındaki Sol\'leri hafif çal. Baştaki iki küçük nota vuruştan önce gelir.',
    abc: String.raw`X:1
T:İrlanda halk ezgisi · The Irish Washerwoman
C:İrlanda halk dansı (jig)
M:6/8
L:1/8
Q:3/8=112
K:G
% Kaynak: "Irish Jigs", Irish Washerwoman, düz. R. Pabst, Philadelphia 1882 (ABD Kongre Kütüphanesi taraması,
% https://archive.org/details/loc-american-sheet-mus-2023845227-over-the-water-to-charlie-and-irish-wash); telif süresi dolmuş baskı.
% Yalnız sağ elin geleneksel ezgisi alındı; ton ve ölçü baskıdaki gibi.
% PDMX derlemesindeki bir dizgiyle (2844436) nota nota; Elias Howe'un "Musician's Omnibus" (Boston 1863, s. 44) ve
% "Smith's Two Hundred Old Favorites for Mandolin" (New York 1926, s. 13) baskılarıyla ölçü ölçü karşılaştırıldı.
|: d/c/ | BGG DGG | BGB dcB | cAA DAA | cAc edc |
BGG DGG | BGB dcB | cBc Adc | BGG G2 ::
g/a/ | bgg dgg | bgb bag | aff dff | afa agf |
egg dgg | cgg Bgg | cBc Adc | BGG G2 :|
`
  });

  add({
    id: 'mandolin-ricci-tarantella',
    group: 'Orta parçalar',
    title: 'Ricci · Tarantella napoletana',
    tip: 'Ölçüde iki büyük vuruş say. İlk bölümde boş Mi teli ile onun 5. perdesindeki La arasında gidersin: La\'ya basan parmağını tele yakın tut. 22. ve 23. ölçülerin başındaki iki onaltılık birlikte bir sekizlik eder: onları ardından gelen sekizliğe eşit adımla bağla.',
    abc: String.raw`X:1
T:Ricci · Tarantella napoletana
C:Luigi Ricci (1805–1859) · "La festa di Piedigrotta" (1852); halk ezgisi olarak yayıldı
M:6/8
L:1/8
Q:3/8=144
K:Am
% Kaynak: Elizabeth Burchenal, "Folk-Dances and Singing Games", G. Schirmer, New York 1909, s. 86-87, Tarantella (Italian)
% (https://archive.org/details/folkdancessingin00burc); telif süresi dolmuş baskı. Yalnız ezgi alındı, Emma Howells Burchenal'ın
% piyano eşliği alınmadı. Ton ve ölçü baskıdaki gibi. Üçüncü bölümün başındaki çarpma notası yok, son akorun iki sesi yazıldı.
% İlk bölüm Luigi Ricci'nin operasının sonundaki tarantelladır; "La ricreazione per tutti"deki 1859 baskısının ilk sayfasıyla
% (Wikimedia Commons, Tarantella di Piedigrotta.jpg) karşılaştırıldı. Öbür iki bölüm geleneksel tarantella ezgileridir.
% PDMX derlemesindeki bir dizgiyle (4937085) ölçü ölçü karşılaştırıldı.
a2 a |: !>!e2 e !>!a2 a | !>!e2 z !>!e2 e | !>!f2 f fgf | !>!e2 z !>!f2 e |
!>!d2 d !>!ded | !>!c2 c !>!cdc | B2 B BcB |1 A2 z a2 a :|2 A3 zef ||
g^fg a2 g | f2 z zde | fef g2 f | e2 z e2 e |
f/e/d z d2 d | e/d/c z c2 d | e2 d c2 B | A3 zGF |
cBc e^de | a2 g g^fg | bab =fed | (e3 c)GG |
cBc e^de | a2 g g^fg | bag =fed | c3 [ce]GG |
cBc e^de | a2 g g^fg | bag =fed | (e3 c)GG |
cBc e^de | a2 g g^fg | bag =fed | c3 [ce]2 z |]
`
  });

  add({
    id: 'mandolin-korobeyniki',
    group: 'Orta parçalar',
    title: 'Rus halk ezgisi · Korobeyniki',
    tip: 'Dörtlükleri sıkı say, noktalı notayı tam tut. 25. ölçüden başlayarak iki tele birden vurulur: Re telinin 6. perdesindeki Sol♯ yerinde kalır, La telinde Si, Do ve Re değişir. 27. ölçüde Mi (Re teli, 2. perde) ile Do (La teli, 3. perde) birlikte çalınır. Önce iki sesi ayrı ayrı çalış.',
    abc: String.raw`X:1
T:Rus halk ezgisi · Korobeyniki
C:Rus halk ezgisi, 19. yüzyıl (sözler: N. A. Nekrasov, 1861)
M:2/4
L:1/8
Q:1/4=126
K:Am
% Kaynak: PDMX derlemesi (MuseScore). İlk 16 ölçü: "Korobeiniki, Russian Folk Song, 19th Century" (585906), kamu malı; 4/4 yazımı 2/4'e
% bölündü. Çift sesli bölüm: prima balalayka partisi "Коробейники" (4378076), CC0 1.0. Bu bölümün 4. ölçüsünde balalaykanın üç notalık
% çift sesleri mandolinde yan yana iki tele düşmediği için yalnız ezgi yazıldı; öbür ölçüler aynen.
% Bilgisayar oyunundaki düzenlemeden hiçbir şey alınmadı; yalnız halk ezgisi.
E3^G | B2 ^GE | A3c | e2 dc |
B3c | d2 e2 | c2 A2 | A4 |:
f3g | a2 gf | e3f | e2 dc |
B3c | d2 e2 | c2 A2 | A4 :|
[^GB]3[Gc] | [^Gd]2 [!s3!G!s2!e]2 | [Ec]2 [EA]2 | e2 dc |
[^GB]3[Gc] | [^Gd]2 [!s3!G!s2!e]2 | [Ec]2 [EA]2 | A[GA] [FA][EA] |:
[df]3[dg] | [da]2 [dg][df] | [ce]3[df] | [ce]2 [Bd][Ac] |
[^GB]3[Gc] | [^Gd]2 [!s3!G!s2!e]2 | [Ec]2 [EA]2 |1 A[GA] [FA][EA] :|2 [EA]4 |]
`
  });

  add({
    id: 'mandolin-monti-csardas-largo',
    group: 'Orta parçalar',
    title: 'Monti · Csárdás: Largo',
    tip: 'Ezgi Sol telinde başlar: La 2., Si♭ 3. perdede. Uzun La ve Si♭\'leri tremoloyla tut. Küçük yazılı notalar çarpmadır: kısa çal, vurgu büyük notada olsun.',
    abc: String.raw`X:1
T:Monti · Csárdás: Largo
C:Vittorio Monti (1868–1922)
M:4/4
L:1/8
Q:1/4=54
K:Dm
% Kaynak: PDMX derlemesi (MuseScore), "Csardas" keman partisi (1787756; ilk yarı) ve "Czardas for a Clarinet Duo" (5973346; ikinci yarı),
% ikisi de CC0 1.0, kullanıcı dizgileri. Eser 1904'te keman, mandolin ya da piyano için yazıldı (Wikipedia). Burada baştaki ağır bölümün
% solo partisi var; eşliğin dört ölçülük girişi yok. İki dizgiyle daha (4792995 ve G. dos Santos'un keman partisi) nota nota
% karşılaştırıldı; dizgilerin ayrıldığı yerlerde birbirini tutan iki ve daha çok dizginin notası yazıldı.
% İki CC0 dizgiyle daha (5951904 ve 1783226) ve basılı bir yayınla (S. Galas, akordeon için, PWM, Kraków 1960; yalnız karşılaştırma için)
% denetlendi: ezgi aynıdır. Kapanıştaki re–do diyez üç dizgide noktalıdır; burada o yayındaki ve kaynak dizgilerindeki gibi eşit.
!p!(A,{C}B,A,) | (A4- AF)(FG) | {FG}(FE) (B4- BB,) | (B,A,^CE G)(GFC) | (ED) {DE}(D/^C/D/E/) F(A,{=C}B,A,) |
(A4- AF)(FG) | {FG}(FE) (B4- BB,) | (B,A,) (D^C) (G3 E) | !f!(ED) {DE}(D^C) D2 z2 |:
!mf!(C2- (3C/E/G/(3B/c/e/ g/>f/e/>d/) (cB) | (BA) {AB}(A>^G) A4 | (A,2- (3A,/^C/E/(3G/A/^c/ e)(caA) | (ed) {de}(d/^c/d/e/ f2) f2 |
(f2 B2- !fermata!B/)(7:6:7e/4f/4e/4^d/4e/4f/4e/4 (3(gfe) | (eA) A2- (A^G/A/) (B/A/!fermata!c/>B/) | ({Bc}B/A/{AB}A/G/ {GA}G/F/{FG}F/E/) (A3 E) | !f!(ED) {DE}(D^C) D2 z2 :|
`
  });

  add({
    id: 'mandolin-beethoven-sonatin-do-minor',
    group: 'Orta parçalar',
    title: 'Beethoven · Sonatin, Do minör (WoO 43a), mandolin partisi',
    tip: 'Küçük yazılı notalar çarpmadır: kısa çal, vurgu ardından gelen notada olsun. Orta bölümde üç bemol kalkar; en tiz nota Mi telinin 8. perdesindeki Do\'dur. Sona yakın Fa–Do–La♭ akorunda pena yan yana üç telden tek harekette geçer.',
    abc: String.raw`X:1
T:Beethoven · Sonatin, Do minör (WoO 43a), mandolin partisi
C:Ludwig van Beethoven (1770–1827)
M:6/8
L:1/8
Q:3/8=48
K:Cm
% Kaynak: G. Grove (yay.), "A Dictionary of Music and Musicians", 2. cilt, Londra 1880, "Mandoline" maddesi (A. J. Hipkins), Beethoven'ın
% elyazmasından, muhtemelen ilk baskısı; Wikisource LilyPond dizgisi, CC BY-SA 4.0 (Wikisource gönüllüleri).
% Mandolin partisinin tamamı; çembalo yok. "D.C." yazıyla açıldı: orta bölümden sonra baştaki iki bölüm bir kez daha, tekrarsız.
% Wikisource'un MIDI dosyasıyla ve 1880 baskısının sayfa görüntüsüyle nota nota karşılaştırıldı. Bitiş bölümündeki çarpma notası baskıda
% sol'dür; benzer yerlerdeki gibi ve Wikisource'ta olduğu gibi la bemol yazıldı.
|: G | c2 c e2 e | {e}d d/c/=B/d/ c2 d | e2 f g2 a | d2 e d2 d |
e2 e f2 f | {e}d d/e/f/g/ a2 a | g2 f e2 d | f3 e2 ::
g | g2 f =e2 g | c2 c c2 c | a2 g f2 _e | d2 e d2 G |
c2 c e2 e | {e}d d/c/=B/d/ c2 d | e2 =e f2 ^f | g2 =B c2 ::
[K:C] G | e3 dfB | ceg g2 g | g^f=f edc | e3 d z d |
c'/b/a/g/^f/e/ d2 c | Bc^c d2 e | dBG cA^F | A3 G z ::
G | f/e/d/c/B/c/ d2 z | z2 z z z G | f/e/d/c/B/c/ d2 d | e2 {g}f d2 G |
e3 d!f!fB | ceg fc'a | gec fdB | d3 c2 :|
[K:Cm] G | c2 c e2 e | {e}d d/c/=B/d/ c2 d | e2 f g2 a | d2 e d2 d |
e2 e f2 f | {e}d d/e/f/g/ a2 a | g2 f e2 d | f3 e2 g |
g2 f =e2 g | c2 c c2 c | a2 g f2 _e | d2 e d2 G |
c2 c e2 e | {e}d d/c/=B/d/ c2 d | e2 =e f2 ^f | g2 =B c2 d |
e2 =e f2 a | g2 b !fermata![Fca]2 c | f2 f a2 a | {a}g g/f/=e/g/ f2 a |
c2 c d2 =B | c2 z g2 f | e2 z df=B | c2 z g2 f |
e3 df=B | c2 z [=B,G]2 z | [CG]2 z !fermata!z3 |]
`
  });

  add({
    id: 'mandolin-barbella-largo-sol-major',
    group: 'Orta parçalar',
    title: 'Barbella · Largo, Sol majör (iki mandolin ve bas için sonat, 2. bölüm)',
    tip: 'İlk akor dört teli birden çınlatır: Sol ve Re telleri boş, La telinde 2., Mi telinde 3. perde. Ondan sonra çoğunlukla üçlemeler gelir: her vuruşa üç eşit nota say, uzun notalara geçerken hızlanma.',
    abc: String.raw`X:1
T:Barbella · Largo, Sol majör (iki mandolin ve bas için sonat, 2. bölüm)
C:Emanuele Barbella (1718–1777)
M:3/4
L:1/8
Q:1/4=66
K:G
% Kaynak: Mutopia Project, "Sonata a Due Mandolini e Basso" (Gimo 18), 2. bölüm "Largo", 1. mandolin; dizgi Erik Sandberg,
% CC0 1.0 (Mutopia-2013/04/10-321). Dayandığı el yazması: Gimo koleksiyonu, Uppsala, yaklaşık 1760.
% 1. mandolinin tamamı; 2. mandolin ve bas yok. Kaynağın MIDI dosyasıyla nota nota karşılaştırıldı.
|: [G,DBg]2- (3[G,DBg]dc (3(BAG) | e2 d2 z2 | (3(cBc) (3(agf) (3(edc) | (3BAG G2 z2 |
{ga}b2 ag fe | {fg}a2 gf ed | (3(bge) (3(afd) (3(ge^c) | d2 D2 z2 ::
(3(dcB) (3(Bcd) (3(de=f) | (3edc (3dcB c2 | (3(ed^c) (3(cde) (3(efg) | (3fed (3ed^c d2 |
(3(_BAB) (3(dcB) (3(BAG) | (3(FED) D2 z2 | (3(cBc) (3(agf) (3(edc) | (3(BAB) (3(gfe) (3(dcB) |
(3ABc (3Bcd (3FGA | G2 G,2 !fermata!z2 :|
`
  });

  add({
    id: 'mandolin-barbella-menuet-do-major',
    group: 'Orta parçalar',
    title: 'Barbella · Menuet, Do majör (iki mandolin için sonat, 2. bölüm)',
    tip: 'Alttaki Sol, Re telinin 5. perdesindedir ve ezginin altında hep geri gelir: önce yalnız üst sesleri çal, ezgiyi öğren, sonra Sol\'ü ekle. 21. ve 25. ölçülerdeki çift seste Fa\'yı La telinin 8., La\'yı Mi telinin 5. perdesinde bas.',
    abc: String.raw`X:1
T:Barbella · Menuet, Do majör (iki mandolin için sonat, 2. bölüm)
C:Emanuele Barbella (1718–1777)
M:3/4
L:1/8
Q:1/4=120
K:C
% Kaynak: Mutopia Project, "Sonata a Due Mandolini" (Gimo 12), 2. bölüm "Tempo di Menuetto", 1. mandolin; dizgi Erik Sandberg,
% CC0 1.0 (Mutopia-2013/04/10-317). Dayandığı el yazması: Gimo koleksiyonu, Uppsala, yaklaşık 1760.
% Kaynakta altta üç vuruş boyunca tutulan Sol, burada yalnız ilk vuruşun akoruna yazıldı (tel kendiliğinden çınlamaya devam eder).
% 1. mandolinin tamamı; 2. mandolinin eşliği yok. Kaynağın MIDI dosyasıyla nota nota karşılaştırıldı.
|: [Gg]2 f2 e2 | [Gd]4 e2 | [Gf]4 e2 | [Ge]2 d4 |
[Gg]2 f2 e2 | [Gd]4 e2 | g/f/e/d/ d4 | c6 ::
[G,Gd]2 d2 d2 | [Gg]f ed e2 | [G,Gd]2 d2 d2 | [Gg]f ed e2 |
[fa]2 [fa]3/2[fa]/ [fa]3/2[fa]/ | [dg]2 [df]2 [ce]2 | b/a/g/f/ e2 d2 | c6 |
[fa]2 [fa]3/2[fa]/ [fa]3/2[fa]/ | [Ec]2 [DB]2 [Ec]2 | (g/f/e/d/) c2 B2 | c6 |
[Gg]2 f2 e2 | [Gd]4 e2 | [Gf]4 e2 | [Gd]6 |
[Gg]2 f2 e2 | {/e}[Gd]4 e2 | (g/f/e/d/) d4 | c6 :|
`
  });

  add({
    id: 'mandolin-gimo-allegro-do-major',
    group: 'Orta parçalar',
    title: 'Anonim · Allegro, Do majör (iki mandolin için trio, 3. bölüm)',
    tip: '11–17. ölçülerde ezgi La teliyle Mi teli arasında gidip gelir ve Sol–Fa♯–Sol, La–Sol♯–La diye bir perde kayar: önce çok yavaş çal, her nota temiz duyulsun. Pena hep aşağı, yukarı diye sırayla vursun.',
    abc: String.raw`X:1
T:Anonim · Allegro, Do majör (iki mandolin için trio, 3. bölüm)
C:Bestecisi bilinmiyor (yaklaşık 1760)
M:3/8
L:1/16
Q:1/8=132
K:C
% Kaynak: Mutopia Project, "Trio a due mandolini e Basso" (Gimo 359), 3. bölüm, 1. mandolin; dizgi Erik Sandberg,
% CC0 1.0 (Mutopia-2013/04/10-334). Dayandığı el yazması: Gimo koleksiyonu, Uppsala, yaklaşık 1760; bestecisi yazılı değil.
% 1. mandolinin tamamı; 2. mandolin ve bas yok. Kaynağın MIDI dosyasıyla nota nota karşılaştırıldı.
c6 | d6 | efgage | d2e2f2 |
efgage | d2e2f2 | edc2z2 | ecBce2 |
dBABd2 | eca^fdc | Bg^fgBg | cg^fgcg |
Bg^fgBg | cg^fgcg | ^ca^gaca | da^gada |
^ca^gaca | ^fedefg | a^fd=cAc | B2c2d2 |
e2^f2g2 | (3edcB2A2 | G6 | c6 |
d6 | efgage | d2e2f2 | efgage |
d2e2f2 | ecBcEc | FcBc^Fc | GABcde |
f2e2d2 | egfedc | d2c2B2 | [G,Ec]4 !fermata!z2 |]
`
  });

  add({
    id: 'mandolin-cocchi-largo-sol-minor',
    group: 'Orta parçalar',
    title: 'Cocchi · Largo, Sol minör (iki mandolin için sinfonia, 2. bölüm)',
    tip: 'Uzun çift sesleri tremoloyla tut, arkasından gelen üçlemeye acele etmeden gir. Mi♭, La telinin; Si♭, Mi telinin 6. perdesindedir ve ikisi de sık gelir: parmağını oraya önceden hazırla.',
    abc: String.raw`X:1
T:Cocchi · Largo, Sol minör (iki mandolin için sinfonia, 2. bölüm)
C:Gioacchino Cocchi (1712–1796)
M:2/4
L:1/16
Q:1/4=52
K:Gm
% Kaynak: Mutopia Project, "Sinfonia a due mandolini e Basso" (Gimo 76), 2. bölüm "Largo"; dizgi Erik Sandberg,
% CC0 1.0 (Mutopia-2013/04/10-324). Dayandığı el yazması: Gimo koleksiyonu, Uppsala, yaklaşık 1760.
% Bu bölümde iki mandolin aynı notaları çalar; burada o partinin tamamı var, bas yok.
% Kaynağın MIDI dosyasıyla nota nota karşılaştırıldı.
g2 [Bg]4 (3bag | d2 [^Fd]4 (3(edc) | B2 [GB]4 (3cBA | G2D2 G,4 |
g2 [Bg]4 (3bag | d2 [^Fd]4 (3edc | B2 [GB]4 (3cBA | G2D2 G,2(3bag |
f2 [Af]4 (3gfe | d2 [Fd]4 (3fed | c2(3edc (3gfe(3dcB | (3AGF F4 (3agf |
(3bag {f}e4 (3gfe | (3agf d4 (3fed | (3gfe(3dec B2A2 | B6 (3dcB |
f2 [=Bf]4 (3_agf | (3edc c4 (3edc | g2 [^cg]4 (3bag | (3^f=ed d4 (3_edc |
[DB]2(3dcB [DA]2(3edc | {c}B3A/B/ A2(3edc | [DB]2(3dcB [DA]2(3edc | [DBg]3(^f/g/) (3agf(3edc |
[G,DB]3(c/d/) (3edc(3BAG | D3(G/A/) A4 | [DBg]3^f/g/ (3agf(3edc | [G,DB]3c/d/ (3edc(3BAG |
D3G/A/ A4 | G2D2 G,4 |]
`
  });

  add({
    id: 'mandolin-vivaldi-largo',
    group: 'Orta parçalar',
    title: 'Vivaldi · Largo (Re majör konçerto, RV 93, 2. bölüm)',
    tip: 'Çok ağır çal ve dörtlük vuruşu içinden sekizliklere böl: noktalı onaltılıklar ancak öyle yerine oturur. Her bölüm iki kez çalınır; ikincisini daha hafif dene. En tiz nota 23. ölçüdeki Do♯\'tir (Mi teli, 9. perde): elini oraya erkenden kaydır.',
    abc: String.raw`X:1
T:Vivaldi · Largo (Re majör konçerto, RV 93, 2. bölüm)
C:Antonio Vivaldi (1678–1741)
M:4/4
L:1/16
Q:1/4=40
K:D
% Kaynak: Lavta konçertosu, re majör, RV 93; dizgi Shane S. Ellis (2010), lisans: CC BY 3.0; dosya Internet Archive'dan:
% https://archive.org/details/imslp-concerto-in-d-major-rv-93-vivaldi-antonio. Solo partinin üst sesi alındı; dizgicinin gitar için eklediği
% bas ve akor notaları alınmadı. Lavta bu notayı bir oktav kalın duyurur, mandolinde yazıldığı yerde çalınır.
% Fabio Rizza'nın el yazmasından hazırladığı partisyonla (yalnız karşılaştırma için) ölçü ölçü karşılaştırıldı ve ona göre düzeltildi:
% 5. ölçünün ikinci vuruşu La (dizgide Sol), 8. ölçünün dördüncü notası Mi (dizgide Do diyez), 13. ölçünün ilk vuruşu eşit onaltılık
% (dizgide noktalı), 14. ölçünün ikinci vuruşunun son notası Do bekar (dizgide Do diyez); son ölçüdeki tril ve uzatma işareti de oradandır.
|:!mf!d>fg>a d>fa>f e>cd>e A>ba>g | f>ad>f a>fe>d e2A2 z2a2 | a>fe>d a>fe>d babb babb | befe befe agaa agaa |
aded aded ^gaba gfed | ccBA ecBA acBA ecBA | abab abab a2^gf edcB | ceae B2^g2 a8 :|
|:g>eB>e g>bg>e ^A>cF>c e>gf>e | dcB2 z2f2 f/B/c/B/c/B/c/B/ f/B/c/B/c/B/c/B/ | b/f/g/f/g/f/g/f/ b/f/g/f/g/f/g/f/ bfed c3B | B4 z2d2 d>fg>a d>fa>f |
ecde Agbg fed2 z2a2 | abag fed=c BAG2 z2b2 | b^c'ba gfed cBA2 zceg | f/A/B/A/B/A/B/A/ f/A/B/A/B/A/B/A/ e/A/B/A/B/A/B/A/ g/A/B/A/B/A/B/A/ |
f>ga>d !trill!e3d !fermata!d8 :|
`
  });

  add({
    id: 'mandolin-soldiers-joy',
    group: 'Orta parçalar',
    title: 'Geleneksel · Soldier\'s Joy',
    tip: 'İlk bölümün kalıbı La–Fa♯–Re–Fa♯: La boş La teli, Fa♯ Re telinin 4. perdesi, Re ise boş Re telidir. Parmağını her Re\'de az kaldır, tele yakın tut. Sekizliklerde pena hep aşağı, yukarı vursun.',
    abc: String.raw`X:1
T:Geleneksel · Soldier's Joy
C:İskoç–Amerikan halk dansı
M:4/4
L:1/8
Q:1/4=168
K:D
% Kaynak: "The Violin Made Easy", Oliver Ditson, Boston 1851, s. 25; Toronto Üniversitesi taraması (archive.org), telif süresi dolmuş baskı.
% Baskı sol majördür; burada bir dörtlü pes, halk çalgıcılarının tonu olan re majörde yazıldı.
% PDMX derlemesindeki iki dizgiyle (5033251 ve 4581746) ve "Smith's Two Hundred Old Favorites for Mandolin" (New York 1926) baskısıyla
% nota nota karşılaştırıldı.
|: FG | AFDF AFDF | A2 d2 d2 cB | AFDF AFDF | G2 E2 E2 FG |
AFDF AFDF | A2 d2 d2 de | fafd egec | d2 d2 d2 ::
de | f2 f2 fagf | e2 e2 egfe | f2 f2 fagf | edcB A2 de |
f2 f2 fagf | e2 e2 egfe | fafd egec | d2 d2 d2 :|
`
  });

  add({
    id: 'mandolin-arkansas-traveler',
    group: 'Orta parçalar',
    title: 'Geleneksel · Arkansas Traveler',
    tip: 'Sekizlikleri aşağı, onaltılıkları sırayla aşağı, yukarı vur. En hızlı yer 8. ölçüdür: pena Mi ile La telleri arasında gidip gelir. Önce yalnız o ölçüyü yavaş çal. Re telindeki Sol 5. perdede, ardından gelen La boş teldir.',
    abc: String.raw`X:1
T:Geleneksel · Arkansas Traveler
C:Amerikan keman havası, 19. yüzyıl
M:2/4
L:1/16
Q:1/4=96
K:G
% Kaynak: "Smith's Two Hundred Old Favorites for Mandolin or Violin", 1. mandolin, Wm. J. Smith Music Co., New York 1926, s. 17
% (https://archive.org/details/smiths200oldfavorites); telif süresi dolmuş baskı. Ton ve ölçü baskıdaki gibi; yalnız geleneksel ezgi alındı.
% İki eski baskıyla ölçü ölçü karşılaştırıldı: William Iucho, New York 1851 (re majör) ve "Winner's Excelsior Collection for the
% Violin", 1864, s. 28 (sol majör). PDMX derlemesindeki iki serbest dizgiyle de (5056798, 4952224) karşılaştırıldı.
|: !mf!D2 | GABG E2E2 | D2D2 E2G2 | A2A2 B2B2 | ABAG E2D2 |
GABG E2E2 | D2D2 E2G2 | gfgd egdc | BGAF G2 ::
!f!Bc | dcBd cBAc | BAGB AFD2 | G2G2 A2A2 | BAGB A2Bc |
dcBd cBAc | BAGB AFD2 | gfgd egdc | BGAF G2 :|
`
  });

  add({
    id: 'mandolin-fishers-hornpipe',
    group: 'Orta parçalar',
    title: 'Geleneksel · Fisher\'s Hornpipe',
    tip: 'Sekizlikler hemen hiç durmaz: pena hep aşağı, yukarı gitsin, bileğin gevşek kalsın. İkinci bölüm kırık akorlarla Mi teline çıkar; 21. ölçüdeki tiz La, Mi telinin 5. perdesindedir. Önce ölçü ölçü, yarı hızda çalış.',
    abc: String.raw`X:1
T:Geleneksel · Fisher's Hornpipe
C:İngiliz halk dansı, 18. yüzyıl
M:4/4
L:1/8
Q:1/4=160
K:D
% Kaynak: Elias Howe, "Musician's Omnibus, No. 1", Boston 1863, s. 43 (https://archive.org/details/musiciansomnibus00howe); telif
% süresi dolmuş baskı. Baskı fa majördür; burada bir küçük üçlü pes, halk çalgıcılarının tonu olan re majörde yazıldı.
% İkinci bölümün 2. ölçüsünde yedinci nota Howe'un baskısında bir ses kalındır; 1851 (Ditson, Boston) ve 1853 (Hamilton,
% Glasgow) baskılarına ve serbest dizgiye uyularak La yazıldı.
% PDMX derlemesindeki iki dizgiyle (4988221 ve 5139194) nota nota karşılaştırıldı.
|: A2 | dAFA GBAG | FAFA GBAG | FDFD GEGE | FDFD E2 A2 |
dAFA GBAG | FAFA GBAG | FGAB cdec | d2 d2 d2 ::
cd | ecAc ecge | fdAd fdaf | ecAc ecgf | edcB A2 GA |
BGDG BGdB | AFDF AFdA | BdcB AGFE | D2 D2 D2 :|
`
  });

  add({
    id: 'mandolin-red-haired-boy',
    group: 'Orta parçalar',
    title: 'Geleneksel · The Red-Haired Boy',
    tip: 'Sol bu parçada iki türlüdür. 5. ölçüde önce Sol♯ (Re teli, 6. perde), hemen ardından Sol (5. perde) gelir; ikinci bölümün başında, 20. ve 21. ölçülerde tiz Sol bekardır (Mi teli, 3. perde). 8. ölçüde La ile Si için Mi telinde 5. ve 7. perdeye çıkarsın: serçe parmağını önceden hazırla.',
    abc: String.raw`X:1
T:Geleneksel · The Red-Haired Boy
C:İrlanda halk dansı
M:2/4
L:1/16
Q:1/4=92
K:A
% Kaynak: "O'Neill's Music of Ireland", Chicago 1903 (Internet Archive'daki tarama: oneills-1850), 1748 numara, "The Redhaired Boy"; telif süresi
% dolmuş baskı.
% Kaynak 2: "Popular Selections from O'Neill's Dance Music of Ireland", Chicago 1910, 39 numara (archive.org: popularselection00onei). İlk baskıda
% unutulan Sol bekar işaretleri (5, 14, 20, 21 ve 23. ölçüler) buradan alındı; bu baskının yay bağları ve piyano eşliği alınmadı.
% PDMX arşivindeki iki dizgiyle (4976215 ve 4972408) nota nota karşılaştırıldı.
|: (AG) | EAAG ABcd | efec d2(cd) | edcB ABcA | BGEF =G2(ED) |
EAAG ABcd | efec d2(cd) | eaab aged | c2A2 A2 ::
(ef) | =gfga g2(ef) | =gfec d2(cd) | edcB ABcA | BGEF =G2(ED) |
EAAG ABcd | efec d2(cd) | eaab aged | c2A2 A2 :|
`
  });

  add({
    id: 'mandolin-sailors-hornpipe',
    group: 'Orta parçalar',
    title: 'Geleneksel · Sailor\'s Hornpipe (College Hornpipe)',
    tip: 'Parça ilk konumda kalır ama dört teli de kullanır. 2. ölçüde Sol\'den (Re teli, 5. perde) boş Sol teline, 4. ölçüde boş La\'dan Sol telinin 2. perdesine atlarsın: pena önce ağır ağır atlasın. 22. ölçüdeki pes Do♯ Sol telinin 6. perdesidir, onu serçe parmakla bas.',
    abc: String.raw`X:1
T:Geleneksel · Sailor's Hornpipe (College Hornpipe)
C:İngiliz halk dansı
M:2/4
L:1/16
Q:1/4=88
K:G
% Kaynak: "The Violin Made Easy", Oliver Ditson, Boston 1851, s. 42, "College Hornpipe"; Toronto Üniversitesi taraması (archive.org:
% violinmadeeasybe00bost), telif süresi dolmuş baskı.
% Baskı do majördür; burada bir dörtlü pes, sol majörde yazıldı: parça böylece ilk konumda kalır ve dört teli de kullanır. Kemana özgü yay bağları
% alınmadı. 8. ölçünün beşinci notası baskıda bir ses tizdir (aktarılmış haliyle La); ikinci bölümün aynı ölçüsüne ve öbür kaynaklara göre Sol yazıldı.
% PDMX arşivindeki 67952, 4802677 ve 4666704 ile ve "O'Neill's Music of Ireland" (Chicago 1903), 1737 numara ile karşılaştırıldı.
|: {/A}GF | G2G,2 G,2DC | B,DG2 G2{/B}AG | A2A,2 A,2AG | FAd2 d2ef |
gfed edcB | cBAG GFED | EGFA GBAc | B2G2 G2 ::
DC | B,DGD B,DGD | E2C2 C2ED | ^CEAE CEAE | F2D2 D2GF |
G2e2 edcB | cBAG GFED | EGFA GBAc | B2G2 G2 :|
`
  });

  add({
    id: 'mandolin-gervasio-allegro-sol-major',
    group: 'Orta parçalar',
    title: 'Gervasio · Allegro con molto spirito, Sol majör (mandolin sonatı, 3. bölüm)',
    tip: 'Ölçüyü iki vuruş say, her vuruşa üç sekizlik düşer. 19. ölçüde iki tele birden vurulur: Sol Mi telinin 3., Mi ise La telinin 7. perdesindedir; 20. ölçüde el Fa♯ ile Re\'ye geçer (2. ve 5. perde). Önce bu iki basışı ağır ağır değiştir, sonra f ile p farkını ekle.',
    abc: String.raw`X:1
T:Gervasio · Allegro con molto spirito, Sol majör (mandolin sonatı, 3. bölüm)
C:Giovanni Battista Gervasio (yaklaşık 1725–1785)
M:6/8
L:1/8
Q:3/8=88
K:G
% Kaynak: Mutopia Project, "Sonata per Mandolino e Basso" (Gimo 145), 3. bölüm "Allegro con molto Spirito", mandolin partisi;
% dizgi Erik Sandberg, CC0 1.0 (Mutopia-2013/04/10-329). Dayandığı el yazması: Gimo koleksiyonu, Uppsala, yaklaşık 1760.
% Mandolin partisinin tamamı; bas yok. Alt sesin üstü çizgili (tekrarlanan) noktalı dörtlükleri sekizlik olarak açık yazıldı.
% Kaynağın MIDI dosyasıyla nota nota karşılaştırıldı.
|: g3 d3 | BAG ABc | Bcd cBA | g3 d3 |
BAG ABc | Bcd cBA | G2z Bcd | dBG dBG |
AFD AFD | ABc cBA | dBG dBG | AFD AFD |
ABc cBA | cAF cAF | G3 ddd | ^ccc ggg |
fff aaa | ggg fff | e3 !f![eg][eg][eg] | !p![df][df][df] !f![eg][eg][eg] |
!p![df][df][df] !f![eg][eg][eg] | !p![df][df][df] !f![^ce][ce][ce] | !f![Fd]3 [B,G][B,G][B,G] | [A,F][A,F][A,F] [B,G][B,G][B,G] |
[A,F][A,F][A,F] [B,G][B,G][B,G] | [A,F][A,F][A,F] [^CE][CE][CE] | DFA dfa | DFA dfa |
D3- D3 :: d3 A3 | FED EFG | FGA GFE |
d3 A3 | FED EFG | FGA GFE | D>ED CB,A, |
g3 d3 | BAG ABc | Bcd cBA | g3 d3 |
_BAG A=Bc | Bcd cBA | G3 GBd | dBG dB=F |
{=F}E3 A^ce | e^cA ecG | F3 z2A | DFA cBA |
Bcd ddd | DFA cBA | Bcd efg | BcA GAF |
Bcd efg | BcA GAF | G3 [GB][GB][GB] | [FA][FA][FA] [Ac][Ac][Ac] |
[GB][GB][GB] [Ac][Ac][Ac] | [GB][GB][GB] [FA][FA][FA] | [B,G]3 [GB][GB][GB] | [FA][FA][FA] [Ac][Ac][Ac] |
[GB][GB][GB] [Ac][Ac][Ac] | [GB][GB][GB] [FA][FA][FA] | G,B,D GBd | G,B,D GBd |
G3- G3 :|
`
  });

  add({
    id: 'mandolin-rossini-la-danza',
    group: 'Orta parçalar',
    title: 'Rossini · La Danza (Tarantella napoletana), 1. kıta',
    tip: 'Tarantella hızı ister, ama önce ağır çal: ölçüyü iki vuruş say, her vuruş pena aşağı ile başlasın. 53. ve 59. ölçülerdeki uzun Mi\'yi tremolo ile tut. 62. ölçüde boş La\'dan önce tiz La gelir (Mi teli, 5. perde) ve araya kısa suslar girer: sayı durmasın.',
    abc: String.raw`X:1
T:Rossini · La Danza (Tarantella napoletana), 1. kıta
C:Gioachino Rossini (1792–1868)
M:6/8
L:1/8
Q:3/8=138
K:Am
% Kaynak: "Soirées musicales", 8 numara "La Danza", B. Schott, plaka 4267.8, yaklaşık 1835, s. 24-27 (archive.org:
% imslp-musicales-rossini-gioacchino); telif süresi dolmuş baskı. Şarkıcının partisi, birinci kıtanın tamamı, özgün tonunda (la minör).
% Şarkıcının sustuğu 17-19. ölçülerde piyanonun üst sesi yazıldı (La Mi Fa diyez … Mi Re diyez Mi). Piyanonun girişi, eşliği ve ikinci kıta alınmadı.
% PDMX arşivindeki 182364 (S. Rahbari, CC0 1.0) ile nota nota karşılaştırıldı.
!f!!>!e2d | (cd).c (Bc).B | (AB).A (GA).G | F2f F2F | E3 e2d |
(cd).c (Bc).B | (AB).A (Bc).B | E2e (E^F)^G | A2z !f!!>!e2d |
(cd).c (Bc).B | (AB).A (GA).G | F2f F2F | E3 e2d |
(cd).c (Bc).B | (AB).A (Bc).B | E2e (E^F)^G | A2z ae^f |
gde =fcd | e^de (Bc).=d | (cB).A (^GA).B | A6 |
G3 F3 | E2z (Bc)d | (cB)A (^GA)B | A2z !f!c2c |
c2c c2c | c2c c2c | e2e edc | g3 d2d |
d2d d2d | f2f f2f | G2G (GA)B | c2z !f!c2c |
c2c c2c | c2c c2c | e2e edc | g3 d2d |
d2d d2d | f2f f2f | G2G (GA)B | c2z _B2B |
f3 _B2B | f3 (A_B).A | (^G=B)d (fe)d | (cB)A _B2B |
f3 _B2B | f3 (A_B)A | (^Gf)e (dc)B | A2z A2A |
A2A A2A | A2A A2A | A2A A2A | e6- |
edc BcB | A2z A2A | A2A A2A | A2A A2A |
A2A A2A | e6- | edc BcB |
[K:A] A6 | !f!.azA .Az.A | e6- | e.d.c (df)e |
e3 czz | {/e}azA Az.A | e6- | e.f.e (^d^B).G |
!>!c3 !>!e3 | !f!.az.A .Az.A | e6- | edc (df).e |
e3 czz | {/e}.az.A .Az.A | e6- | e.d.c .B.d.c |
[K:Am] A2z z3 |]
`
  });

  add({
    id: 'mandolin-mozart-komm-liebe-zither',
    group: 'Orta parçalar',
    title: 'Mozart · Komm, liebe Zither, komm (K. 351), mandolin partisi',
    tip: 'Onaltılıkların çoğu kırık akordur: her grupta parmaklarını akor olarak bir kez yerleştir, sonra notaları tek tek çal. 3, 5, 8 ve 23. ölçülerdeki üç sesli akorlarda pena yan yana üç telden tek harekette geçer. En tiz nota Mi telinin 8. perdesindeki Do\'dur.',
    abc: String.raw`X:1
T:Mozart · Komm, liebe Zither, komm (K. 351), mandolin partisi
C:Wolfgang Amadeus Mozart (1756–1791)
M:6/8
L:1/16
Q:3/8=54
K:C
% Kaynak: Mutopia Project, "Komm, liebe Zither, komm" (K. 351); dizgi Erik Sandberg, CC0 1.0 (Mutopia-2013/03/22-312),
% dayandığı baskı: Neue Mozart-Ausgabe. Mandolin partisinin tamamı; şarkı partisi yok.
% Kaynakta ikinci kıta için 3. ölçünün son sekizliğinden sonrası bir kez daha çalınır; burada bir kez yazıldı, son ölçü sus ile dolduruldu.
% Kaynağın MIDI dosyasıyla nota nota karşılaştırıldı.
c2e2g2 c'agfed | ceAcGc FAdfGB | c2[CEc]2[CEc]2 [CEc]4 z2 | EcgcEc EcgcEc |
F2[Fca]2[Fca]2 [Fca]4 z2 | FdadFd GdbdGd | GBcdef efedcB | [DA^f]2[DAf]2[DAf]2 [DAf]4 z2 |
GBdBGB D^FAFDF | Ggbg^fg egdgcg | Bgggeg caaad^f | gedcBA G4 z2 |
GBdgdB Gggggg | cegecG EGcGEG | FAcAFA FAdAFA | Gggggg GAGFED |
CEGceg c'4 z2 | FAcfaf egceGB | CEGceg c'c'c'c'c'c' | FdfdFd GcecGG |
ccecBc AcGcFc | EGcegc' afdBGB | c2[CEc]2[CEc]2 [CEc]4 z2 |]
`
  });

  add({
    id: 'mandolin-mozart-canzonetta',
    group: 'Zor parçalar',
    title: 'Mozart · Deh, vieni alla finestra (Don Giovanni, K. 527), mandolin partisi',
    tip: '2. ölçüde ezgi Mi telinde 10. perdeye, Re\'ye çıkar: Sol–La–Si–Do♯–Re dizisinde elini nerede kaydıracağına baştan karar ver ve hep orada kaydır. Kırık akorlarda parmaklarını akor olarak yerleştir, pena sırasını (aşağı, yukarı) tel değişince de bozma.',
    abc: String.raw`X:1
T:Mozart · Deh, vieni alla finestra (Don Giovanni, K. 527), mandolin partisi
C:Wolfgang Amadeus Mozart (1756–1791)
M:6/8
L:1/16
Q:3/8=50
K:D
% Kaynak: Mutopia Project, "Deh vieni alla finestra", Don Giovanni K. 527, no. 16; dizgi Erik Sandberg, CC0 1.0 (Mutopia-2013/01/06-189),
% dayandığı baskı: Neue Mozart-Ausgabe. Mandolin partisinin tamamı (iki kıta); şarkı ve yaylılar yok.
% Kaynağın MIDI dosyasıyla nota nota karşılaştırıldı.
defgaf d2f2a2 | gabc'd'b g2b2d'2 | ABcdef gfgece | dfdAFA D4 z2 |
defgaf d2f2a2 | gabc'd'b g2b2d'2 | ABcdec A2c2e2 | EFGABc dcdAFD |
defgaf d2f2A2 | ^GBeBGB AcecAc | FAdAfd ceacB^g | Aceaec AcecAc |
AdfdAd ^GBeBGB | AecAEC [A,EA]4 z2 | FcacFc FB^dBFB | GBeBGB =ceaece |
Ddgagd Ddfafd | gab=c'd'b g2b2d'2 | defgad g2b2d'2 | Fdadad Fd^adad |
Gdbdbd Adfdgc | dAFDfd cdefge | defgaf efgabc' | d'afdAF D2z2z2 |
defgaf d2f2a2 | gabc'd'b g2b2d'2 | ABcdec A2c2e2 | EFGABc dcdAFD |
defgaf d2f2A2 | ^GBeBGB AcecAc | FAdAfd ceacB^g | Aceaec AcecAc |
AdfdAd ^GBeBGB | AecAEC [A,EA]4 z2 | FcacFc FB^dBFB | GBeBGB =ceaece |
Ddgagd Ddfafd | gab=c'd'b g2b2d'2 | defgad g2b2d'2 | Fdadad Fd^adad |
Gdbdbd Adfdgc | dAFDfd cdefge | defgaf efgabc' | d'2z2z2 z4 z2 |]
`
  });

  add({
    id: 'mandolin-villoldo-choclo',
    group: 'Zor parçalar',
    title: 'Villoldo · El Choclo (tango)',
    tip: 'Ağır bir tangodur: ölçüde iki vuruş say, onaltılıklarda pena sırayla aşağı, yukarı gitsin. Vuruş başındaki hızlı üçlemeleri önce yavaş çalış. 18. ölçüde iki tele birden vurulur: Mi♭ La telinin 6., La ise Re telinin 7. perdesindedir.',
    abc: String.raw`X:1
T:Villoldo · El Choclo (tango)
C:Ángel Villoldo (1861–1919) · tango, 1905
M:2/4
L:1/16
Q:1/4=66
K:Gm
% Kaynak: "El Choclo, le vrai tango argentin", piyano için, E. Wende & Co., Varşova 1910, plaka E 978 W
% (https://archive.org/details/jbc.bj.uj.edu.pl.NDIGMUZ035222; telif süresi dolmuş). Sağ elin ezgisi alındı, sol el alınmadı.
% Asıl ton re minör / re majör; mandolinde ilk konuma gelsin diye bir beşli aşağı, sol minöre / sol majöre aktarıldı.
% Piyano bağları yazılmadı; baştan alınan ilk bölüm (D.C.) açık yazıldı.
% PDMX 5985408 (CC0) ile üç bölümün 300 notası karşılaştırıldı: perde ve süreler aynı.
!f!DDE |
EDDG GBBe | (3efed2 zddg | gddB BccB | (3BcBA2 zDDE |
EDD^F FAAe | (3efed2 zd^cd | a^ffd dccB | (3ABAG2 zDDE |
EDDG GBBe | (3efed2 zddg | gdd=B Bddf | (3fgfe2 zEEe |
eddc cBBA | (3ABAGG GBAG | (3GAG^FA AcBA | [B,G]2z2 zF=EF |:
!ff!!>![Ae][Ae]2[Ae] [Af]ed^c | !>![Be]d2A cBAG | !>!BA2E AGF=E | !>!G2!>!F2 z!p!D^CD |
[^Fc][Fc]2[Fc] [Fd]cBA | [Gc]2B4(3BcB | AG^FG ABc^c |1 !f!d2z2 zF=EF :|2 d2z2 zDd=B ||
[K:G]GDzB GDGB | (3cdcA2 zDcA | FDzF DFAc | (3BcBG2 zDBA |
^GE^DE FGAB | (3dedc2 zA^GA | (3B^cBA2 zGAG | (3GAGF2 zDdB |
GDzd GDGB | (3cdcA2 zDcA | FDzF DFAc | (3BcBG2 zDBA |
^GE^DE FGAB | (3dedc2 zEcB | {Bc}BA^GA E=GFA | G2z2 zDD_E ||
[K:Gm]EDDG GBBe | (3efed2 zddg | gddB BccB | (3BcBA2 zDDE |
EDD^F FAAe | (3efed2 zd^cd | a^ffd dccB | (3ABAG2 zDDE |
EDDG GBBe | (3efed2 zddg | gdd=B Bddf | (3fgfe2 zEEe |
eddc cBBA | (3ABAGG GBAG | (3GAG^FA AcBA | [B,G]4 z4 |]
`
  });

  add({
    id: 'mandolin-devils-dream',
    group: 'Zor parçalar',
    title: 'Geleneksel · Devil\'s Dream',
    tip: 'Önce yarı hızda çalış. La–Sol♯–La–Mi\'de La 5., Sol♯ 4. perdede, Mi boş teldir: iki parmağın da Mi telinin üstünde hazır dursun. İkinci bölümün başında pena her notada La teliyle Mi teli arasında gidip gelir.',
    abc: String.raw`X:1
T:Geleneksel · Devil's Dream
C:Geleneksel halk dansı (reel)
M:2/4
L:1/16
Q:1/4=104
K:A
% Kaynak: PDMX derlemesi (MuseScore), "Devil's Dream, reel" (4572193), kamu malı işaretli; kullanıcı dizgisi.
% Aynı derlemedeki ikinci bir dizgiyle (687696, kamu malı) ve "Smith's Two Hundred Old Favorites for Mandolin" (New York 1926) baskısının
% sol majör biçimiyle nota nota karşılaştırıldı: üçü de aynı.
|: e2 | agae agae | agae fedc | dfBf dfBf | dfBf agfe |
agae agae | agae fedc | dfed cABA | E2A2 A2 ::
e2 | ceAe ceAe | ceAe fedc | dfBf dfBf | dfBf agfe |
ceAe ceAe | ceAe fedc | dfed cABA | E2A2 A2 :|
`
  });

  add({
    id: 'mandolin-gervasio-allegro-re-major',
    group: 'Zor parçalar',
    title: 'Gervasio · Allegro, Re majör (mandolin sonatı, 3. bölüm)',
    tip: 'Onaltılıklar neredeyse hiç durmaz: penayı hep aşağı, yukarı diye sırayla vur, tel değişince de sıra bozulmasın. 53–60. ölçülerdeki üç sesli akorlarda pena tek harekette üç telden geçer, hemen ardından tek tele döner; bunu ayrı çalış.',
    abc: String.raw`X:1
T:Gervasio · Allegro, Re majör (mandolin sonatı, 3. bölüm)
C:Giovanni Battista Gervasio (yaklaşık 1725–1785)
M:2/4
L:1/16
Q:1/4=104
K:D
% Kaynak: Mutopia Project, "Sonata Per Camera di Mandolino e Basso" (Gimo 142), 3. bölüm "Allegro", mandolin partisi;
% dizgi Erik Sandberg, CC0 1.0 (Mutopia-2013/04/10-327). Dayandığı el yazması: Gimo koleksiyonu, Uppsala, 1762.
% Mandolin partisinin tamamı; bas yok. Kaynağın MIDI dosyasıyla nota nota karşılaştırıldı.
A2 | d2fd e2ge | f2af d2fd | e3b agfe |
d2fd e2ge | f2af d2fd | e3g fedc | dAFD dAFD |
d2cB AGFE | DEFG ABcd | d2cB AGFE | DEFG ABcd |
D3a gAfA | e3g fAeA | d3a gAfA | e3g fAeA |
dAFD dAFD | dBGD dBGD | efgf gedc | fgag afed |
efgf gedc | dcBA GFED | [DBg]4 [Ace]4 | [DAf]2D2 z2f2 |
e2c2 d2B2 | cABc def^g | a^gfe dcBA | b2 d4 cB |
a2 c4 BA | b2 d4 cB | cABc dBcd | ecde fdef |
^gefg abag | a^gfe dcBA | fdcd fdcd | ecBc ecBc |
dBAB dBAB | cAcA dBdB | ecec fdfd | ^gBgB aecA |
fdcB ecBA | dBA^G dBAG | A3B A=GFE | d2fd e2ge |
f2af d2fd | e3b agfe | d2fd e2ge | f2af d2fd |
e3g fedc | dcBA GFED | BGFE AFED | GEDC GEDC |
D4 [DAf]DDD | [DBg]DDD [Ace]AAA | [DAf]DDD [DAf]DDD | [DBg]DDD [Ace]AAA |
D4 [DAf]DDD | [DBg]DDD [Ace]AAA | [DAf]DDD [DAf]DDD | [DBg]DDD [Ace]AAA |
defg fedc | defg fedc | defg afed | bgfe fdec |
defg fedc | defg fedc | defg afed | bgfe fdec |
d2[DAf]2 [DBg]2[Ace]2 | [DAf]2[Ddf]2 [GBe]2[Ace]2 | [DAf]2[DAf]2 [DBg]2[Ace]2 | [DAf]2[Ddf]2 [GBe]2[Ace]2 |
DFAd DFAd | DdcB AGFE | [DAf]4 !fermata!z4 |]
`
  });

  add({
    id: 'mandolin-giuliano-largo-do-minor',
    group: 'Zor parçalar',
    title: 'Giuliano · Largo, Do minör (mandolin sonatı, 2. bölüm)',
    tip: 'Önce süs notalarını atlayarak çal ve her vuruşu dörde bölerek say. 11. ölçüde notaların arasına onaltılık suslar girer: sayı durmasın, tel sus yerinde sussun. En tiz nota 21. ölçüdeki Do\'dur (Mi teli, 8. perde): elini o ölçüden önce yukarı kaydır.',
    abc: String.raw`X:1
T:Giuliano · Largo, Do minör (mandolin sonatı, 2. bölüm)
C:Giuseppe Giuliano (18. yüzyıl)
M:4/4
L:1/16
Q:1/4=48
K:Cm
% Kaynak: Mutopia Project, "Sonata Per Mandolino, e Basso" (mi bemol majör), 2. bölüm "Largo", mandolin partisi; dizgi Erik Sandberg,
% CC0 1.0 (Mutopia-2014/03/24-363). Dayandığı el yazması: İsveç Müzik Kütüphanesi'nin tıpkıbasımı, 18. yüzyıl.
% Mandolin partisinin tamamı; bas yok. Kaynağın MIDI dosyasıyla nota nota karşılaştırıldı.
|: g2 | c3/2d/c2 z2g2 d3/2e/d2 z2g2 | d3/2e/d2 z3/2a/g3/2f/ edc2 z2G2 | {d}c2=Bc d2d2 {e}d2c2 g4- |
g2fe d2c2 .=B(^fg)d .e(de).c | .=B(^fg).d .e(de).c [G,DB]4 z2B2 | {d}e2E2 (6:4:6BGABcd e2E2 z2bg | e2e2 zefg =e2f2 z2af |
ddze fgaf b3/2g/e2 z2B/A/G/F/ | E2E2 zEFG E2F2 z2A/G/F/E/ | DFzA zFzD B3G E2a/g/f/e/ | dfza zfzd {d}e2E2 z2bg |
egzb zbzg {b}ag/f/f2- f2_dB | {B}A2GF =E/F/G/F/{A}GF/E/ F2C2 A,2af | dfza zgzf {a}gf/e/e2- e2cA | {A}G2FE D/E/F/E/{G}FE/D/ E2B,2 G,2ge |
d2d2- ddec =B2G2- GABc | defg {fg}a2gf {f}ed/c/cc c2ge | d2d2- ddec =B2G2- GABc | defg {fg}a2g=B c2C2 z2g2 |
c'c'zg c'bag aazf bagf | ggze agfe ffza gfed | eezg fedc ddzf edc=B | c2zc {d}c=B/c/{d}cB/c/ a2g2 a2gB |
{d}c=B/c/Cc {d}cB/c/{d}cB/c/ a2g2 a2gB | !fermata!c4 z2 :|
`
  });

  add({
    id: 'mandolin-monti-csardas-allegro',
    group: 'Zor parçalar',
    title: 'Monti · Csárdás: Allegro vivace',
    tip: 'Onaltılıkları kısa ve eşit çal, pena hep aşağı, yukarı vursun. İlk ölçüde Mi telinin 10. perdesindeki Re\'ye atlanır: elini oraya önceden hazırla. Önce yarı hızda çalış, sonra hızı yavaş yavaş artır.',
    abc: String.raw`X:1
T:Monti · Csárdás: Allegro vivace
C:Vittorio Monti (1868–1922)
M:2/4
L:1/16
Q:1/4=144
K:Dm
% Kaynak: PDMX derlemesi (MuseScore), "Csardas" keman partisi (1787756) ve "Czardas for a Clarinet Duo" (5973346), ikisi de CC0 1.0,
% kullanıcı dizgileri. Eser 1904'te keman, mandolin ya da piyano için yazıldı (Wikipedia). Burada yalnız hızlı bölümün re minör kısmı var:
% kendi içinde başlar ve biter, iki yarısı da tekrarlanır. İki dizgiyle daha (4792995 ve G. dos Santos'un keman partisi) nota nota
% karşılaştırıldı: ikisiyle bütün notalar aynı; öteki ikisi birkaç ölçüde sadeleştirilmiş ya da ayrı yazılmıştır, oralarda bu ikisine uyuldu.
% Bir CC0 dizgiyle daha (5951904) ve basılı bir yayınla (S. Galas, akordeon için, PWM, Kraków 1960; yalnız karşılaştırma için) denetlendi:
% bütün notalar aynıdır.
|: !p!.d2.d'2 z2.b2 | z2.a2 z2.f2 | (e2!>!d4^c2) | d4- d2z2 |
.d.e.f.e .d.e.f.e | .d.e.f.e .d.e.f.d | !f!f2!>!e4^d2 | e4- e2z2 |
!p!.g.a.b.a .g.a.b.a | .g.a.b.a .g.b.a.g | .f.g.a.g .f.g.a.g | .f.g.a.g .f.a.g.f |
.A.=B.^c.d .e.f.g.a | ._b.a.g.f .e.d.^c.e | .e2!>!d4.^c2 | d4 z4 ::
!mf!{cd}.c.=B.c.e .g._b.g.e | {cd}.c.=B.c.e .g._b.g.e | ._B.A.B.c .d.e.f.g | a4- a2z2 |
!p!{B}.A.^G.A.^c .e.=g.e.c | {B}.A.^G.A.^c .e.=g.e.c | {B}.A.^G.A.=B .^c.d.e.d | f4- f2z2 |
!pp!.b.a.g.a .b.a.g.a | .b.a.g.a .b.a.g.b | .a.g.f.g .a.g.f.g | .a.g.f.g .a.g.f.a |
.A.=B.^c.d .e.f.g.a | ._b.a.g.f .e.d.^c.e | .e2!>!d4.^c2 | !f!d4 z4 :|
`
  });

  add({
    id: 'mandolin-bach-gavot-bwv-1006',
    group: 'Zor parçalar',
    title: 'Bach · Gavotte en rondeau (Mi majör partita, BWV 1006)',
    tip: 'Önce yalnız ana ezgiyi öğren: 1. ölçüde başlar, 27, 51, 75 ve 103. ölçülerde geri gelir, böylece parçanın yarısına yakını bitmiş olur. 93. ölçüde Mi La telinin 7., üstündeki Sol♯ ise Mi telinin 4. perdesindedir. En tiz nota 70. ölçüdeki Re\'dir (Mi teli, 10. perde).',
    abc: String.raw`X:1
T:Bach · Gavotte en rondeau (Mi majör partita, BWV 1006)
C:Johann Sebastian Bach (1685–1750)
M:2/2
L:1/8
Q:1/2=66
K:E
% Kaynak: Keman için 3. partita, BWV 1006, 3. bölüm; PDMX arşivi, MuseScore 5654326 ("Solo Violin Partita No. 3 in E Major"), CC0 1.0.
% Kaynak 2: Bach'ın el yazması, 1720 (Berlin Devlet Kütüphanesi, Mus. ms. Bach P 967; archive.org:
% imslp-violin-sonatas-and-partitas-bwv-1001-1006-bach-johann-sebastian).
% Bölümün tamamı, özgün tonunda. İki sesli yerler tek satırda çift ses olarak yazıldı: altta ya da üstte uzayan nota, öbür ses yürürken kısa yazıldı.
% Kemana özgü yay bağları alınmadı.
% Mutopia dizgisinin MIDI dosyası ve PDMX 1566711 ile nota nota karşılaştırıldı; ayrıldıkları her yere el yazmasında bakıldı.
|: [EB]2g2 | !trill![Ag]2fe f2a2 | [Ba]4 bgaf | Bf/g/af gefd | eBGE GBeg |
Agfe fgaf | [Ba]4 [EB]2g2 | [Ac]2f2 [B,F]2d2 | [Ee]4 :|
[EB]2g2 | [Ac]2c^B [Gc]edB | [F^B]2c2 [Ec]deg | [Fc]dea dfec |
^BdGF EGce | gabc ^Ecgb | bgaf A^Bdf | fdec G2^B2 |
C4 [EB]2g2 | !trill![Ag]2fe f2a2 | [Ba]4 bgaf | Bf/g/af gefd |
eBGE GBeg | Agfe fgaf | [Ba]4 [EB]2g2 | [Ac]2f2 [B,F]2d2 |
[Ee]4 EFGA | B2[EB]F [GB]F[Ge]F | [GB]FGE cAde | BGde AFde |
GFEF GBeg | f2[Bf]c [df]c[db]c | [df]cdB ge^ab | fd^ab ecab |
edcB [ce]ded | [ce]B^AB [ce]dec | [Fe]4 ^aec'e | Fe^ae aec'e |
[Fe]4 [B,F]2d2 | !trill![Ed]2cB c2e2 | [Fe]2dc defd | BGEe [Fc]3B |
[B,FB]4 [EB]2g2 | !trill![Ag]2fe f2a2 | [Ba]4 bgaf | Bf/g/af gefd |
eBGE GBeg | Agfe fgaf | [Ba]4 [EB]2g2 | [Ac]2f2 [B,F]2d2 |
[Ee]4 EGBe | Fe=dc dFGd | cBAG Fcfa | Bagf g^ef^B |
cf^ef gabg | acFG ABce | =dFB,C =DEFA | GBEF GAB=d |
cBAc f^efc | ^Ace=g fe=dc | =dcBf b^abd | ^Ecb=d' c'bag |
agfa B=dag | Acgf GBfe | FAe=d ^EdcB | Acfg [cg]3f |
[Fcf]4 [GBe]2g2 | !trill![Ag]2fe f2a2 | [Ba]4 bgaf | Bf/g/af gefd |
eBGE GBeg | Agfe fgaf | [Ba]4 [EB]2g2 | [Ac]2f2 [B,F]2d2 |
[Ee]4 [eg][df][eg]2 | [Ac][G^B][Ac]2 [df][ce][df]2 | [G^B]4 EGce | FAdf GB^eg |
[Ag]2f2 [^Ae]dec | dB[Ge]2 [Ed]c[Fcf]2 | [B,FBe]dcB [B,Fd]cd2 | [Edg]^^fg2 [Ec]^Bc2 |
[Dc^a]4 [Bg]^^fgb | [cg]^^fgb [dg]fgb | [eg]cec Gc[eg]c | [dg]BdB GB[dg]B |
[eg]cec Gc[eg]c | [dg]BdB GB[dg]B | [de]BdB cBcB | ^AcAc ^^FAFA |
D^E^^FG ^ABcd | ed^^cd edcd | ^^F^Ace d^^f^ac' | b^a/g/^^fg (3Bcd (3cB^A |
G4 [EB]2g2 | !trill![Ag]2fe f2a2 | [Ba]4 bgaf | Bf/g/af gefd |
eBGE GBeg | Agfe fgaf | [Ba]4 [EB]2g2 | [Ac]2f2 [B,F]2d2 |
!fermata![Ee]4 |]
`
  });

  // The melodies of library.js that suit it as well, in this order.
  BF.library.share('mandolin', [
    'izmir-marsi', 'osman-pasa-marsi', 'genclik-marsi', 'ceddin-deden', 'ey-sanli-ordu', 'estergon-kalasi',
    'sivastopol-marsi', 'mecidiye-marsi', 'mahmudiye-marsi', 'aziziye-marsi', 'alay-marsi', 'hos-gelisler-ola',
    'genc-osman', 'sancak-marsi', 'istiklal-marsi-ilk-beste', 'ordunun-duasi', 'neside-i-zafer', 'kacanik-marsi',
    'gafil-ne-bilir', 'amalimiz-efkarimiz', 'cihadi-ekber-marsi', 'sehzade-suleyman-marsi', 'frere-jacques',
    'nese-ye-ovgu', 'brahms-ninni', 'greensleeves', 'verdi-la-donna-e-mobile', 'offenbach-barcarolle',
    'caykovski-italyan-sarkisi', 'boccherini-menuet', 'mozart-nachtmusik', 'dede-efendi-gulnihal',
    'londonderry-air', 'verdi-va-pensiero', 'grieg-solveig', 'strauss-mavi-tuna', 'smetana-moldau',
    'borodin-polovec-dansi', 'martini-plaisir-damour', 'schubert-serenat', 'verdi-brindisi', 'beethoven-marmotte',
    'amazing-grace', 'when-the-saints', 'auld-lang-syne', 'gruber-sessiz-gece', 'schubert-yaban-gulu',
    'larionov-kalinka', 'bishop-home-sweet-home', 'giordani-caro-mio-ben', 'charpentier-te-deum', 'petzold-menuet',
    'bach-bourree', 'bach-jesu-joy', 'caykovski-napoli-dansi', 'delibes-cicek-dueti', 'dvorak-humoresk',
    'caykovski-eski-fransiz-sarkisi', 'caykovski-kucuk-kugular', 'bizet-habanera', 'offenbach-cancan',
    'rossini-william-tell', 'vivaldi-ilkbahar', 'vivaldi-kis-largo', 'beethoven-turk-marsi', 'mozart-papageno',
    'gossec-gavot', 'radetzky-marsi', 'bach-gounod-ave-maria', 'satie-gnossienne-1', 'leoncavallo-mattinata',
    'donizetti-una-furtiva-lagrima', 'tanburi-cemil-cecen-kizi', 'hoffstetter-serenat', 'mozart-alla-turca',
    'brahms-macar-dansi-5', 'bach-badinerie', 'joplin-entertainer', 'grieg-dag-krali', 'mozart-40-senfoni',
    'pachelbel-kanon', 'caykovski-ciceklerin-valsi'
  ]);
})(typeof window !== 'undefined' ? window : globalThis);

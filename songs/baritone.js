/*
 * BlokFlüt — pieces for the baritone in B♭, written in the treble clef a ninth above the sound.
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
    id: 'bariton-vaccai-ders-1',
    group: 'Kolay parçalar',
    title: 'Vaccai · 1. Ders: Gam (Metodo pratico)',
    tip: 'Şan dersi: gamın her notası bir sonrakine boşluk bırakmadan bağlansın, yalnız suslarda nefes al. Dört ölçüyü aynı hava hızıyla çal; Fa♯ 2., Si♭ 1. pistondur.',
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
    id: 'bariton-holst-thaxted',
    group: 'Kolay parçalar',
    title: 'Holst · Jüpiter: Thaxted ilahisi (Gezegenler)',
    tip: 'Cümleler dört ölçüdür: nefesi uzun notadan sonra, iki sekizlikten önce al. Ortada ezgi kalın Do ve Re\'ye iner; orada dudağını gevşet, havanı azaltma.',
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
    id: 'bariton-holst-ill-love-my-love',
    group: 'Kolay parçalar',
    title: 'Holst · 2. Süit: Sözsüz Şarkı (I\'ll Love My Love)',
    tip: 'Uzun yayları tek nefeste çal: nefesi yaydan hemen önce, uzun notanın sonunda al. Mi hep natüreldir, donanımdaki bemole kanma.',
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
    tip: '8. ve 17. ölçüdeki noktalı ritmi koşturma: uzun nota dolu, on altılık hafif. Do\'dan Fa\'ya inerken (3. ölçü) dudağını gevşet ama havanı kesme.',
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
    id: 'bariton-schubert-an-die-musik',
    group: 'Kolay parçalar',
    title: 'Schubert · An die Musik (D 547)',
    tip: 'Her cümle dörtlük susla başlar: nefesi orada al, sonra uzun Mi\'leri sonuna kadar tut. 11. ölçüde tiz Mi\'den Fa\'ya inen sekizlikleri ikişer ikişer bağla, hızlanma.',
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
    id: 'bariton-dvorak-annemin-ogrettigi',
    group: 'Orta parçalar',
    title: 'Dvořák · Annemin Öğrettiği Şarkılar (Op. 55 No. 4)',
    tip: '3. ölçüde Do\'dan tiz Fa\'ya çıkıp bir oktav aşağı inersin: havanı kesme, yalnız dudağın değişsin. İkinci kıtada aynı yer üç küçük notayla başlar; onları hafif ve çabuk geç.',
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
    id: 'bariton-holst-swansea-town',
    group: 'Orta parçalar',
    title: 'Holst · 2. Süit, Marş: bariton solosu (Swansea Town)',
    tip: '2/2\'lik: ölçüde iki vuruş duy. Cümleler dört ölçüdür; nefesi uzun Sol\'den sonra, kısa notalardan önce al. Mi\'den tiz La\'ya çıkan dörtlü aralıkta havanı hızlandır, dudağını sıkma.',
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
    id: 'bariton-brahms-sapphische-ode',
    group: 'Orta parçalar',
    title: 'Brahms · Sapphische Ode (Op. 94 No. 4)',
    tip: '3/2\'lik ölçülerde altı dörtlük say. Ezgi hep kalın Do\'ya iner: orada havanı azaltma, sesi de zorlama. Yarım susların hepsinde bol nefes al.',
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
    id: 'bariton-massenet-elegie',
    group: 'Orta parçalar',
    title: 'Massenet · Élégie (Op. 10 No. 5)',
    tip: 'İlk iki nota bir oktav aralıktır: kalın Mi\'yi yumuşak başlat, havanı hızlandırıp tiz Mi\'ye kaydır. Noktalı ritimdeki on altılıkları uzun notaya yapıştırma, kısa ama dolu çal.',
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
    id: 'bariton-schumann-ich-grolle-nicht',
    group: 'Orta parçalar',
    title: 'Schumann · Ich grolle nicht (Op. 48 No. 7)',
    tip: 'Ezgi konuşur gibi aynı notada tekrarlar: her sekizliğe ayrı "tu" de, notaları kısaltma. 27. ölçüdeki tiz La\'dan önce derin nefes al; zor gelirse orada Re çal, Schumann ona da izin verir.',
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
    tip: '6/8\'i ölçüde iki büyük vuruş gibi say. On altılık üçlemeler (2. ölçü) dilsiz, tek hareketle döner. Nakarat ikinci kez bir oktav yukarıda biter: son Fa\'lara nefes sakla.',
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

  // The melodies of library.js that suit it as well, in this order.
  BF.library.share('baritone', [
    'izmir-marsi', 'osman-pasa-marsi', 'genclik-marsi', 'ceddin-deden', 'ey-sanli-ordu', 'estergon-kalasi',
    'sivastopol-marsi', 'mecidiye-marsi', 'mahmudiye-marsi', 'aziziye-marsi', 'alay-marsi', 'hos-gelisler-ola',
    'genc-osman', 'sancak-marsi', 'istiklal-marsi-ilk-beste', 'ordunun-duasi', 'neside-i-zafer', 'kacanik-marsi',
    'gafil-ne-bilir', 'amalimiz-efkarimiz', 'cihadi-ekber-marsi', 'sehzade-suleyman-marsi', 'nese-ye-ovgu',
    'frere-jacques', 'brahms-ninni', 'dvorak-largo', 'elgar-pomp', 'marseillaise', 'handel-largo', 'handel-lascia',
    'schubert-ave-maria', 'schubert-serenat', 'offenbach-barcarolle', 'bach-air', 'gluck-kutsal-ruhlar',
    'dede-efendi-gulnihal', 'verdi-la-donna-e-mobile', 'caykovski-kugu-golu', 'strauss-mavi-tuna', 'greensleeves',
    'bach-arioso', 'bach-wachet-auf', 'bach-jesu-joy', 'bizet-toreador', 'bizet-habanera', 'mozart-papageno',
    'mozart-voi-che-sapete', 'schumann-traumerei', 'vivaldi-kis-largo', 'caykovski-italyan-sarkisi', 'grieg-sabah',
    'mendelssohn-dugun-marsi', 'radetzky-marsi', 'sousa-yildizlar', 'verdi-aida-zafer-marsi', 'joplin-entertainer',
    'grieg-dag-krali', 'caykovski-findikkiran-mars', 'brahms-macar-dansi-5'
  ]);
})(typeof window !== 'undefined' ? window : globalThis);

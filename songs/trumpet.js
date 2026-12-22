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

/*
 * Nota Akışı — built-in songs in ABC notation (https://abcnotation.com/wiki/abc:standard:v2.1).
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
    tip: 'Önce Adım 15 ve 16\'yı çal: marşın notaları ve 1. bölümü orada, yavaş hızda. Marşı bölüm bölüm çalış; noktalı ikililerde kısa notayı sonrakine yakın çal.',
    tipOther: 'Marşı bölüm bölüm çalış: giriş, 1. bölüm, 2. bölüm ve trio; her birini ayrı döngüye al. Noktalı ikililerde uzun notayı kısaltma, kısa notayı sonrakine yakın çal.',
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
    id: 'alay-marsi',
    group: 'Marşlar',
    title: 'Alay Marşı',
    tip: 'Noktalı ritmi canlı çal: kısa notayı uzun tutma, bir sonraki vuruşa yasla. İkinci bölüm tiz Do ve Re\'ye çıkar; başparmak deliğini yarım aç ve bu geçişleri önce yavaş çalış.',
    abc: String.raw`X:1
T:Alay Marşı
C:Rıfat Bey (1820–1888)
M:2/4
L:1/16
Q:1/4=116
K:F
% Kaynak: Rıfat Bey'in 1. si bemol trompet (kornet) partisi, Millî Savunma Bakanlığı Müzik Arşivi (MSBMA 149);
% yayımlandığı yer: E. Demirtaş ve S. Okçu, "Türk Askerî Marşlarında Makamsal Öğeler", Yegah Musicology Journal
% IX/1 (2026), s. 85-108, Nota 5. "Annem beni yetiştirdi" sözleriyle başlayan marşın sözsüz ezgisi.
% Partide besteci "Miralay Rafet Bey" diye yazılı; makaleye göre bu yanlıştır, marş Rıfat Bey'indir.
% Trompet partisi sol majörde yazılıdır; burada bir tam ton pes, bandonun çaldığı gerçek tonda, fa majörde yazıldı.
% Sıra, YouTube 7JzEjn4E3Gs kaydındaki (Kara Kuvvetleri Bando ve Armoni Mızıkası) gibi: giriş · A · B 2 kez ·
% C 2 kez · B 2 kez · D · B; sonra baştan aynı sıra bir kez daha. Hız kayıttaki gibi dakikada yaklaşık 116 vuruş.
% Bando ezgiyi iki oktavda çalar; burada alt oktav yazıldı. Yalnız B bölümü ile D bölümünün son dört ölçüsü üst
% oktavda: alt oktavda bu ölçüler flütün en pes sesi Fa'nın altına, Do'ya iner.
% Kayıtta C bölümünün 7. ölçüsündeki onaltılık koşu bandonun akorları altında pek duyulmuyor; partideki notalar korundu.
% Notalar kayıtla ölçü ölçü karşılaştırıldı.
% Giriş
F4 A3d | c2A2 FGAB | c2z2 !>!e4 | f2z2 z4 ||
% A bölümü
F4 F4 | ABAG A4 | c3d B4 | A3G F4 | c4 c4 | d3c e3d | c3A B3G | A4 z4 |
F4 F4 | ABAG A4 | c3d B4 | A3G F4 | c4 c4 | d3c e3d | c3A B3G | c8 |:
% B bölümü
c'4 d'4 | b3a g4 | c'4 b4 | a3g f4 | a3g g3f | e3d c4 | f3g a3g | f4 z4 :|
% C bölümü
|: e4 e4 | e4 e4 | g3f e3d | c3B A4 | d4 d4 | c3d e3d | cdcB AGAB | c8 :|
% B bölümü
|: c'4 d'4 | b3a g4 | c'4 b4 | a3g f4 | a3g g3f | e3d c4 | f3g a3g | f4 z4 :|
% D bölümü
e4 g4 | fgfe d4 | e4 f4 | efed c4 | c4 B4 | A4 c4 | F3G A3G | F4 z4 |
d3c B3A | G8 | c3B A3G | F4 z4 | a3g g3f | e3d c4 | f3g a3g | f4 z4 ||
% B bölümü (son)
c'4 d'4 | b3a g4 | c'4 b4 | a3g f4 | a3g g3f | e3d c4 | f3g a3g | f2f2 f2z2 ||
% Giriş (baştan)
F4 A3d | c2A2 FGAB | c2z2 !>!e4 | f2z2 z4 ||
% A bölümü
F4 F4 | ABAG A4 | c3d B4 | A3G F4 | c4 c4 | d3c e3d | c3A B3G | A4 z4 |
F4 F4 | ABAG A4 | c3d B4 | A3G F4 | c4 c4 | d3c e3d | c3A B3G | c8 |:
% B bölümü
c'4 d'4 | b3a g4 | c'4 b4 | a3g f4 | a3g g3f | e3d c4 | f3g a3g | f4 z4 :|
% C bölümü
|: e4 e4 | e4 e4 | g3f e3d | c3B A4 | d4 d4 | c3d e3d | cdcB AGAB | c8 :|
% B bölümü
|: c'4 d'4 | b3a g4 | c'4 b4 | a3g f4 | a3g g3f | e3d c4 | f3g a3g | f4 z4 :|
% D bölümü
e4 g4 | fgfe d4 | e4 f4 | efed c4 | c4 B4 | A4 c4 | F3G A3G | F4 z4 |
d3c B3A | G8 | c3B A3G | F4 z4 | a3g g3f | e3d c4 | f3g a3g | f4 z4 ||
% B bölümü (son)
c'4 d'4 | b3a g4 | c'4 b4 | a3g f4 | a3g g3f | e3d c4 | f3g a3g | f2f2 f2z2 |]
`
  });

  add({
    id: 'amalimiz-efkarimiz',
    group: 'Marşlar',
    title: 'Âmâlimiz Efkârımız',
    tip: 'Hicaz makamında bir marş: Mi♭ ile Fa♯ arasındaki geniş aralığı temiz çal. Hızlı son bölümü önce yavaş çalış.',
    tipOther: 'Hicaz makamında bir marş: yarım sesin yanındaki geniş aralık ezginin rengidir, onu temiz çal. Hızlı son bölümü önce yavaş çalış.',
    abc: String.raw`X:1
T:Âmâlimiz Efkârımız
C:Rıfat Bey (1820–1888)
M:4/4
L:1/16
Q:1/4=70
K:D phr
% Kaynak: Rıfat Bey'in 1. si bemol trompet (kornet) partisi, Millî Savunma Bakanlığı Müzik Arşivi (MSBMA 55);
% yayımlandığı yer: E. Demirtaş ve S. Okçu, "Türk Askerî Marşlarında Makamsal Öğeler", Yegah Musicology Journal
% IX/1 (2026), s. 85-108, Nota 4. Namık Kemal'in Vatan Şarkısı'nın ("Âmâlimiz efkârımız ikbâl-i vatandır") bando
% marşıdır; burada sözsüz ezgisi var.
% Trompet partisi mi kararlı yazılıdır (Hicaz ailesinden Sûzidil); burada bir tam ton pes, gerçek sesle Re kararlı
% yazıldı: Re frigyen anahtarı, Fa♯ ve Do♯ ile.
% Partinin son bölümü ¢ ve hızlıdır; burada süreleri yarıya indi, her 4/4 ölçüde partinin iki ¢ ölçüsü var.
% Kayıtta ağır bölümler dakikada yaklaşık 70, hızlı bölüm 163 vuruş; burada tek hız: ♩=70 (hızlı bölüm ♩=140 gibi).
% Sıra, YouTube 6JEWcP-zC3U kaydındaki (Kara Kuvvetleri Bando ve Armoni Mızıkası) gibi: giriş · 1. bölüm ·
% 2. bölüm 2 kez · 3. bölüm · 2. bölüm 2 kez · 4. bölüm (hızlı) 2 kez; sonra baştan aynı sıra bir kez daha.
% Kornet ezgiyi bu oktavda çalar; bando onu üst oktavda da çaldığı için burada alt oktav yazıldı.
% Kayıtta 2. bölümün 3. ölçüsündeki uzun Re'yi üst sesler Si♭ olarak çalıyor; burada partideki Re korundu.
% Notalar kayıtla ölçü ölçü karşılaştırıldı.
% Giriş
D3^F AGFE D3F AGFE | D2{^c}d2 D2{^c}d2 D2z2 ^c4 |
% 1. bölüm
d7^c d4 A4 | B7A G4 ^F4 | G4 A4 B4 ^c4 | d4 ^c3e d2z2 D4 |:
% 2. bölüm
d4 c3A B4 G4 | A7^F D4 D4 | d7A G3^F E3F | D4 D3D D4 D4 :|
% 3. bölüm
A4 =B3c A4 c4 | =B3A G3^F =E4 _E4 | D4 D3D =E3G ^F3A | G4 G3G G4 G4 |
A4 B3A G4 A4 | B3c d3A B4 A4 | B4 ^c4 d4 ^c3e | d4 D3D D4 D4 |:
% 2. bölüm
d4 c3A B4 G4 | A7^F D4 D4 | d7A G3^F E3F | D4 D3D D4 D4 :|
% 4. bölüm (hızlı)
d3/2c/2B3/2A/2 G3/2A/2B2 c3/2B/2A3/2G/2 ^F3/2G/2A2 | B2A3/2G/2 ^F3/2d/2^c3/2e/2 d2d3/2d/2 d2z2 |
d3/2c/2B3/2A/2 G3/2A/2B2 c3/2B/2A3/2G/2 ^F3/2G/2A2 | B2A3/2G/2 ^F3/2A/2E3/2A/2 D2D3/2D/2 D2D2 |
d3/2c/2B3/2A/2 G3/2A/2B2 c3/2B/2A3/2G/2 ^F3/2G/2A2 | B2A3/2G/2 ^F3/2d/2^c3/2e/2 d2d3/2d/2 d2z2 |
d3/2c/2B3/2A/2 G3/2A/2B2 c3/2B/2A3/2G/2 ^F3/2G/2A2 | B2A3/2G/2 ^F3/2A/2E3/2A/2 D2D3/2D/2 D2z2 |
% Giriş (baştan)
D3^F AGFE D3F AGFE | D2{^c}d2 D2{^c}d2 D2z2 ^c4 |
% 1. bölüm
d7^c d4 A4 | B7A G4 ^F4 | G4 A4 B4 ^c4 | d4 ^c3e d2z2 D4 |:
% 2. bölüm
d4 c3A B4 G4 | A7^F D4 D4 | d7A G3^F E3F | D4 D3D D4 D4 :|
% 3. bölüm
A4 =B3c A4 c4 | =B3A G3^F =E4 _E4 | D4 D3D =E3G ^F3A | G4 G3G G4 G4 |
A4 B3A G4 A4 | B3c d3A B4 A4 | B4 ^c4 d4 ^c3e | d4 D3D D4 D4 |:
% 2. bölüm
d4 c3A B4 G4 | A7^F D4 D4 | d7A G3^F E3F | D4 D3D D4 D4 :|
% 4. bölüm (hızlı)
d3/2c/2B3/2A/2 G3/2A/2B2 c3/2B/2A3/2G/2 ^F3/2G/2A2 | B2A3/2G/2 ^F3/2d/2^c3/2e/2 d2d3/2d/2 d2z2 |
d3/2c/2B3/2A/2 G3/2A/2B2 c3/2B/2A3/2G/2 ^F3/2G/2A2 | B2A3/2G/2 ^F3/2A/2E3/2A/2 D2D3/2D/2 D2D2 |
d3/2c/2B3/2A/2 G3/2A/2B2 c3/2B/2A3/2G/2 ^F3/2G/2A2 | B2A3/2G/2 ^F3/2d/2^c3/2e/2 d2d3/2d/2 d2z2 |
d3/2c/2B3/2A/2 G3/2A/2B2 c3/2B/2A3/2G/2 ^F3/2G/2A2 | B2A3/2G/2 ^F3/2A/2E3/2A/2 D2D3/2D/2 D2z2 |]
`
  });

  add({
    id: 'aziziye-marsi',
    group: 'Marşlar',
    title: 'Aziziye Marşı',
    tip: 'Temadaki Do–Mi♭–Fa♯–Sol–La♭ çıkışını parmak parmak yavaş çalış: Mi♭\'de 2 açık, La♭\'de başparmak ve 1 açıktır. Girişteki yarım yarım inişi de ayrı çalış; tiz Si, Do ve Re\'yi hafif üfle.',
    tipOther: '7. ölçüdeki yarım ses yarım ses inen geçidi önce tek başına, yavaş ve eşit çalış. Uzun notaların süresini tam ver; marş ölçüde iki vuruşla yürür.',
    abc: String.raw`X:1
T:Aziziye Marşı
C:Callisto Guatelli Paşa (1819–1899) · Sultan Abdülaziz'in marşı
M:C|
L:1/16
Q:1/4=160
K:Cm
% Kaynak: S. Okçu ve M. Yanar, "Callisto Guatelli'nin Sultan Abdülaziz'in Müzikal Kimliği Üzerindeki Etkileri",
% Yegah Musicology Journal 7/3 (2024), s. 409-411, Nota 4 (eski el yazısı notanın yeni yazımı),
% https://dergipark.org.tr/tr/download/article-file/4095397 (DOI 10.51576/ymd.1521862). Üç dizekli yazıdan yalnız üst
% dizeğin üst sesi (ezgi) alındı; eşlik ve 25-26, 29-30. ölçülerdeki alt üçlüler yazılmadı.
% Telif: Guatelli 1899'da öldü (A. Taşpınar Gatenyo, Balkan Music and Art Journal 7/2, 2025,
% https://dergipark.org.tr/tr/download/article-file/5168378); beste serbest. Söz yok.
% Ton: aktarım yok, kaynaktaki gibi do minör.
% Alınan yer: 1-40. ölçüler (giriş, 1. ve 2. bölüm), yani kaynaktaki "Fine" işaretine kadar. Sonraki köprü ve do majör
% orta bölüm (41-84. ölçüler) alınmadı: alto flütün en kalın sesi olan Fa'nın altına, Re ve Sol'e iner.
% Okuma: her ölçü büyütülmüş görüntüden iki ayrı kez okundu; ilk 7 ölçü aynı makaledeki eski el yazısıyla da (s. 408, Nota 3)
% karşılaştırıldı, aynı. Bütün parça için ikinci bir bağımsız nota bulunamadı.
% Belirsiz: hız sayı olarak yazmıyor ("Tempo di marcia"), dörtlük 160 (yarımlık 80) varsayımdır.
% Giriş
c4 (c2e2) a4 g4 | (^f4 g4) z8 | e4 (c2d2) e4 (d2c2) | (=B2d2) G8 z4 |
c4 (c2e2) (a4 g4) | (=f4 a4) z8 | z2 g2^f2=f2 =e2_e2d2_d2 | c4 z4 z8 |
% 1. bölüm
|: G2c2 (d8 e4) | c2e2 (^f8 g4) | a2=b2 (d'8 c'4) | (c'2g)z g8 g4 |
(f2d'2) (g8 f4) | (e2c'2) (f8 e4) | (d2=b2) (e8 d4) | (c2=B2c2d2) G4 z4 |
G2c2 (d8 e4) | c2e2 (^f8 g4) | a2=b2c'2b2 (d'2c'2)f2a2 | (a2g)z g8 g4 |
(g2b2) a4- a2f2e2d2 | (^f2a2) g4- g2e2d2c2 | (g2^f2)g2a2 (g2^f2)e2d2 | (c2e2)g2c'2 c4 z4 :|
% 2. bölüm
|: (b6d'2) c'4 a4 | g4 c'4 b8 | (B2g2)f2=e2 f6A2 | (G2c2)B2=A2 B8 |
(b6d'2) c'4 a4 | g4 c'4 b8 | (A2c2)=B2A2 (_B6G2) | (G2e2)d2^c2 (d6G2) |
(G2e2)d2^c2 (d6G2) | (G2f2)e2d2 (e6A2) | (G2g2)f2=e2 (f6G2) | (G2a2)g2^f2 g2g2g2g2 |
(g2b2) a4- a2f2e2d2 | ^f2a2 g4- g2e2d2c2 | g2e2f2d2 e2c2d2=B2 | c4 e2g2 c'4 z4 :|
`
  });

  add({
    id: 'ceddin-deden',
    group: 'Marşlar',
    title: 'Ceddin Deden (Eski Ordu Marşı)',
    tip: 'Ağır ve görkemli yürü: noktalı sekizliği tam tut, on altılığı kısa çal. Si çatal parmaklıdır (4 açık, 5 ve 6 kapalı); bölüm sonlarındaki Do–Si–La inişini önce yavaş çalış.',
    abc: String.raw`X:1
T:Ceddin Deden (Eski Ordu Marşı)
C:Ali Rıza Şengel (1879–1953) · 1914'te yeniden kurulan mehter için
M:4/4
L:1/16
Q:1/4=100
K:Am
% Kaynak: "Eski Ordu Marşı, Beste: Ali Rıza Şengel, Güfte: Anonim"; MEB, Müzik Dersi 9. Sınıf Öğretmen Kılavuz Kitabı,
% s. 24 (kitabın verdiği kaynak: R. Süer, Millî Marşlarımızdan Bir Demet, MEB Basımevi 1975, s. 20), resmî ve açık PDF:
% https://tymm.meb.gov.tr/assets/pdf/muzik-dersi-9sinif-ogretmen-kilavuz-kitabi_20260930_183933_988.pdf
% Telif: Ali Rıza Şengel 28 Eylül 1953'te öldü, koruma 2023 sonunda bitti. Besteyi ya da sözleri Muallim İsmail Hakkı
% Bey'e (1865-1927) veren kaynaklar da var; o durumda da serbest. Kitabın kendisi telifli: yalnız ezgi ve eski
% sözlerin ilk kıtası okundu, kitapta eşlik ya da düzenleme yok.
% Ton: aktarım yok. Donanımda fa diyez basılı ama parçadaki bütün fa'lar natürel işaretli; bu yüzden diyezsiz yazıldı.
% Sondaki işaret (segno) başa döndürür: her kıtadan sonra saz bölümü yeniden çalınır; burada parça bir kez yazıldı.
% Okuma: sayfa 300 dpi büyütüldü, her ölçü iki kez okundu, nota başları ayrıca betikle bulundu; üçü de aynı.
% Belirsiz: hız kaynakta yazmıyor, 100 varsayımdır.
% Saz
e4 e4 e4 z4 | e4 e4 e4 z4 | e2-ee e2f2 e2d2c2e2 | d4 d4 dece d4 | A4 f3e d8 |
|: d3c e3d c3B A3B | c3d B3G A8 :|
% Söz
|: A4 e3e e8 | (d3e) f3g e8 :|
w: Ced-din de-den nes-_lin ba-ban
(f3e) d4 (e3d) c4 | f4 e3d d8 |
w: Hep * kah-ra-_man Türk mil-le-ti
|: f4 e3d d8 | (e3d) c3B A4 d4 | d4 c3d B6 G2 | (A3B) c3B A8 :|
w: Or-du-la-rın pek * çok za-man * ver-miş-ti-ler * dün-_ya-ya şan
`
  });

  add({
    id: 'cihadi-ekber-marsi',
    group: 'Marşlar',
    title: 'Cihad-ı Ekber Marşı (Mehter Marşı)',
    tip: 'Üçlemeleri eşit ve hafif dille çal, acele etme. Girişteki Fa–Do atlayışında 1 ve 3 birlikte kapanır; tiz La ve Si♭\'de başparmak deliği yarım açıktır.',
    tipOther: 'Üçlemede üç nota bir vuruşa eşit dağılır; onu noktalı ritimle karıştırma. Girişte ikisi art arda gelir: önce yavaş çal ve vuruşu say.',
    abc: String.raw`X:1
T:Cihad-ı Ekber Marşı (Mehter Marşı)
C:Muallim İsmail Hakkı Bey (1865–1927) · Acemaşiran, "Artar cihatla şanımız"
M:4/4
L:1/8
Q:1/4=96
K:F
% Kaynak: "Acemaşiran Cihadı Ekber Marşı", elle yazılmış tek sesli nota; B. Usta, "Mehter Musikisi, Bestekar Mehterler ve
% Türk Müziğine Katkıları" (yüksek lisans tezi, Hacettepe Üniversitesi, 2020), Ek 1, s. 146, açık erişim:
% https://openaccess.hacettepe.edu.tr/bitstreams/fcde70a1-a5f9-4e61-8518-0d151c36e446/download
% Telif: aynı tez (s. 120) "Artar cihadla şanımız"ı İsmail Hakkı Bey'in besteleri arasında sayıyor; besteci 1927'de öldü, ezgi serbest.
% Söz yazarı saptanamadığı için söz yazılmadı.
% Ton: kaynaktaki gibi, fa majör; aktarım yok. Kaynakta dolaplar ölçünün üçüncü vuruşunda başlar; burada ölçünün tamamı iki kez yazıldı.
% Kontrol: her ölçü büyütülerek iki kez okundu. İkinci bir yazılı nota bulunamadı.
% Belirsiz: kaynakta hız yazmıyor, dörtlük = 96 varsayımdır.
f>c f>c f>g a2 | (3bag (3fed (3ded c2 | f>c f>c f>g a2 | (3bag (3fed (3cde f2 |:
(3cBc (3dcB (3BAB (3cBA |1 (3AGA (3BAG F>d c2 :|2 (3AGA (3BAG F>F F2 |:
c2 d>e f4 | c2 d>e f4 | f2 e>f d4 | c>d e>d d4 |
f2 e>d c4 | d>c B>A G2 c2 | c2 B>c A3 F | G2 A>G F4 ::
c2 d>e f4 | g2 ^fa g4 | f2 e>f d4 | c>d e>d d4 |
f2 e>d c4 | d>c B>A G2 c2 | c2 B>c A3 F | G2 A>G F4 :|
`
  });

  add({
    id: 'estergon-kalasi',
    group: 'Marşlar',
    title: 'Estergon Kal\'ası',
    tip: 'Aksağı 2+2+2+3 say (metronom da böyle vurur), sondaki uzun vuruşu rahat bırak. Önce Mi–Re♯–Do–Si inişini çok yavaş çalış: Re♯\'te 2 açık, 3 ve 4 kapalı; Si\'de 4 açık, 5 ve 6 kapalıdır. Tiz La ve Si\'de başparmak deliği yarım açıktır.',
    abc: String.raw`X:1
T:Estergon Kal'ası
C:Anonim · Rumeli serhat türküsü, mehter takımlarının da çaldığı ezgi
M:2+2+2+3/8
L:1/16
Q:1/4=76
K:Em
% Kaynak: "Estergon Kal'ası, hicaz serhat türküsü, aksak", el yazısı tek sesli nota (yazan: "Everes");
% B. Usta, "Mehter Musikisi, Bestekar Mehterler ve Türk Müziğine Katkıları" (yüksek lisans tezi, Hacettepe Üniversitesi, 2020),
% Ek 1, s. 153, açık erişim: https://openaccess.hacettepe.edu.tr/bitstreams/fcde70a1-a5f9-4e61-8518-0d151c36e446/download
% Telif: söz ve ezgi anonim. M. Güneş (Türkbilig 21, 2011, s. 184) bunu anonim türküler arasında sayıyor:
% https://dergipark.org.tr/tr/download/article-file/143221
% F. Bayram (Avrasya Etüdleri 56, 2019, s. 205) da "aslen anonim olan Estergon Türküsü" diyor:
% https://dergipark.org.tr/tr/download/article-file/879131
% Ton: kaynakta karar sesi La (donanım Si bemol, Do diyez); burada büyük ikili tiz, karar sesi Si.
% Usul: aksak, 2+2+2+3 sekizlik. "Davul" yazılı yerler (4., 18. ve 29. ölçü) burada sustur.
% Bölüm başlarında kaynak sese sus, saza bir dörtlük nota yazıyor; burada sazın notası çalınır. Puandorglu seslere çıkan
% kaydırma işareti yazılmadı.
% 26. ölçü: "Tuna"nın ritmi kaynakta çelişkili (nokta da kısa kiriş de ilk notada); kısa–uzun alındı.
% Bitiş: kaynakta son ölçünün sazı yeni kıtaya bağlar; burada ikinci geçişte yalnız ilk ses yazıldı, gerisi sustur.
% Kontrol: her ölçü iki kez okundu, nota başları bir betikle ayrıca arandı. SymbTr derlemesindeki bağımsız yazımla ezgi aynı;
% süslemeler ve saz bağlantıları ayrı. Orada "mü bre", "ma bre" ve "gezer" hecelerinde Fa diyezdir (burada Sol diyez olurdu).
% Belirsiz: kaynakta hız yazmıyor, dörtlük = 76 varsayımdır.
% Aranağme (saz)
|: B4 ^G2A2 B2B2 !fermata!b6 | ba2b agga gfef e^dcB c2 |
e4 e>^dcd c3B B6 | c4 z4 z4 z4 z2 |
z4 ^G2A2 B4 b6 | ba2b agga gfef e^dcB cB |
e2e2 e^dcd c3B B6 |1 B6 Bc BA^GA Bc^dB cA :|2 B6 fg fee^d e3B cd ||
% "Estergon Kal'ası"
e4 a2gf fee^d e6 | B4 c>^dcB BAA^G A4 z2 |
w: * Es- ter _ gon _ _ _ Kal'- a- sı _ bre _ dil _ ber a- man
^def^g a2=gf gfed edcBA2 | e8 e^dcd c4 BA |
w: su _ _ _ ba- _ _ şı _ _ _ du- _ _ _ _ rak _ _ _ _ _ a- _
A6 Bc BA^GA Bc^dB cA ||
w: man
% "Kemirir gönlümü"
|: B4 ^G2A2 B4 b6 | ba2b agga gfef e>^dcB c2 |
w: * Ke- mi- rir gön- lü- _ _ mü _ bre _ dil _ ber a- man _ _ _ _
[1 e4 e>^dcd c3B B6 | c4 z4 z4 z4 z2 :|
w: bir sin- _ _ _ si _ fi- râk
[2 e4 e^dcd c3B B6 | B6 fg fee^d e3B cd ||
w: bir sin- _ _ _ si _ fi- râk
% "Gönül yâr peşinde"
e4 a2gf fee^d e6 | B4 c2cB BAA^G A4 z2 |
w: * Gö- nül _ yâr _ _ _ pe- şin- de bre _ dil _ ber a- man
^def^g a2=gf gfed edcBA2 | e8 e>^dcd c4 BA |
w: yâr _ _ _ on- _ _ dan _ _ _ ı- _ _ _ _ rak _ _ _ _ _ a- _
A6 Bc BA^GA Bc^dB cA ||
w: man
% "Akma Tuna"
|: B4 ^G2A2 BB3 !fermata!b6 | ba2b agga gfef e^dcB c2 |
w: * Ak- ma Tu- na _ ak- _ _ ma _ bre _ şa- _ hin a- man _ _ _ _
e4 e>^dcd c3B B6 | c4 z4 z4 z4 z2 |
w: ben bir _ _ _ dert- _ li- yim
z4 ^G2A2 B4 b6 | ba2b agga gfef e^dcB cB |
w: yâr pe- şin- de a- man da ge- _ zer _ ko- _ _ _ şar _ _ _ _ _
e2e2 e^dcd c3B B6 |1 B6 Bc BA^GA Bc^dB cA :|2 B6 z12 |]
w: yan- dım ka- _ ra _ baht- _ lı- yım * * * * * * * * * * * * yım
`
  });

  add({
    id: 'ey-sanli-ordu',
    group: 'Marşlar',
    title: 'Ey Şanlı Ordu',
    tip: 'Baştan sona noktalı yürüyüş ritmi: on altılığı kısa çalıp hemen sonraki notaya bağla. "Allahu ekber" bölümünde tiz La ve Si\'ye çıkarken başparmak deliğini yarım aç, nefesi zorlama.',
    abc: String.raw`X:1
T:Ey Şanlı Ordu
C:Muallim İsmail Hakkı Bey (1865–1927) · rast makamında mehter marşı
M:2/4
L:1/16
Q:1/4=100
K:C
% Kaynak: Adem Kılıç'ın makalesindeki nota (Nota 1, s. 954), Yegah Musicology Journal 7/4 (2024), açık erişimli dergi,
% DOI 10.51576/ymd.1583486, https://dergipark.org.tr/tr/download/article-file/4358420
% Telif: notanın başlığında "Güfte-Beste: Muallim İsmail Hakkı Bey"; 1927'de öldü, ezgi de sözler de serbest.
% Makaledeki nota tek seslidir (nota yazımı A. Kılıç); eşlik ya da düzenleme yok, yalnız ezgi ve sözler okundu.
% Ton: kaynakta karar sol (sol rast, donanımda koma bemollü si ve fa diyez); burada tam dörtlü yukarı, do karara
% aktarıldı. Rast'ın koma pes üçüncü sesi (burada mi) blokflütte düz mi olarak çalınır.
% Hız (dörtlük = 100) ve tekrarlar kaynaktaki gibidir; sondaki saz bölümü de kaynakta basılıdır.
% Okuma: sayfa 300 dpi büyütüldü, her ölçü iki kez okundu, nota başları ayrıca betikle bulundu; üçü de aynı.
% Belirsiz: karşılaştıracak ikinci bir yazılı kaynak bulunamadı.
% Saz
|: c4 c4 | c3d e3f | g3f e3d | c3B A3G |
c4 c3c | c3d e3f | g3f e3d | c4 z4 :|
% 1. bölüm
|: c4 c3c | c4 d4 | c4 B3A | B4 G4 |
w: Ey şan-lı or-du ey şan-lı as-ker
c4 c3d | e4 c4 | f4 e3d | e4 c4 :|
w: Hay-di ga-zan-fer um-ma-nı saf-ter
% 2. bölüm
|: e4 e3e | e4 c4 | f4 f3f | f4 d4 |
w: Bir el-de kal-kan bir el-de han-çer
g4 g3f | (e3d) (c3d) | (e3d) g3f | e4 c4 :|
w: Ser-had-de doğ-_ru * ey * şan-lı as-ker
% 3. bölüm
|: c4 c3c | c4 d4 | c4 B3A | B4 G4 |
w: Der-ya-da ol-sa her şey mu-zaf-fer
c4 c3c | c4 d4 | c4 B3A | B4 G4 :|
w: Dil-ler-de tek-bir Al-la-hu ek-ber
% 4. bölüm
|: f4 f3f | f4 d4 | g4 g3a | b4 g4 |
w: Al-la-hu ek-ber Al-la-hu ek-ber
g4 f3e | (e3d) (c3d) | (e3d) g3f | e3d c4 :|
w: Or-du-muz ol-_sun * da-_im mu-zaf-_fer
% Saz
|: c4 c4 | c3d e3f | g3f e3d | c3B A3G |
c4 c3c | c3d e3f | g3f e3d | c4 z4 :|
`
  });

  add({
    id: 'gafil-ne-bilir',
    group: 'Marşlar',
    title: 'Gafil Ne Bilir (Mehter Marşı)',
    tip: 'Vakur ve tok çal. Sol\'de yalnız 2 kapalı, tiz La\'da başparmak yarım açık, 1–5 kapalıdır: girişteki Sol–La geçişini yavaş çalış. Dize sonlarındaki kalın Fa♯\'te 7. ikiz deliğin yalnız büyüğünü kapat, yumuşak üfle.',
    tipOther: 'Vakur ve tok çal. Noktalı ritimde kısa notayı sonrakine yakın tut; bölüm sonlarındaki uzun notaların süresini tam ver.',
    abc: String.raw`X:1
T:Gafil Ne Bilir (Mehter Marşı)
C:Muallim İsmail Hakkı Bey (1865–1927) · mehter marşı, makamı mahur
M:4/4
L:1/16
Q:1/4=92
K:G
% Kaynak: "Mehterhâne-i Hâkanî Marşı, makamı mahur, usulü sofyan, Muallim İsmail Hakkı Bey", basılı tek sesli nota; B. Usta,
% "Mehter Musikisi, Bestekar Mehterler ve Türk Müziğine Katkıları" (yüksek lisans tezi, Hacettepe Üniversitesi, 2020), Ek 1,
% s. 157, açık erişim: https://openaccess.hacettepe.edu.tr/bitstreams/fcde70a1-a5f9-4e61-8518-0d151c36e446/download
% Telif: İsmail Hakkı Bey 1927'de öldü (aynı tez, s. 92); ezgi serbest. Söz yazılmadı: sözlerin yazarı kesinleşmedi.
% Ton: aktarım yok, kaynaktaki gibi sol majör.
% Kaynakta her perde için komalı işaret var; burada en yakın yarım ses yazıldı: 3. dizede mi bemol, si bemol ve do diyez.
% Tamamlanan: 2., 26. ve 31. ölçüde basılmamış nokta, 35. ölçüde basılmamış onaltılık çizgisi; ölçü toplamı bunu gerektiriyor.
% Karşılaştırma: SymbTr derlemesindeki bağımsız yazım. Girişin ilk 7 ölçüsü nota nota aynı, 8. ölçü orada başka. Sözlü bölümde
% ezginin çatısı aynı; orada uzun seslerin yerinde saz doldurmaları ve küçük süslemeler var. 3. dizedeki mi bemol (burada
% basılı işarete göre yarım ses) orada yalnız bir koma pes.
% Belirsiz: kaynakta hız yazmıyor, 92 varsayımdır.
% Giriş (ara nağme)
g4 d4 g4 z2ga | b3a a3g agfe f4 | a4 f4 a4 z2ab | c'3b b3a bagf g4 |
d2g2 g4 d2f2 f4 | e2ed e2f2 d2d2 d4 | c2e2 e4 B2d2 d4 | A2Ac B2A2 G2G2 G4 |
% 1. dize
|: g4 g4 f2a2 g4 | f3e e2f2 d8 | b3a g2b2 a4 d2ef | g8 z8 :|
% 2. dize (iki ezgiyle)
|: g4 g4 a2g2 f4 | e3d d2c2 e8 | d3e =f2e2 d3c c2B2 | B8 d4 z4 |
d4 d4 edcB A4 | c4 B2A2 G8 | A3G A2c2 B3G A2F2 | G8 z8 :|
% 3. ve 4. dize
|: d4 d4 _e2f2 d4 | f3_e e2d2 e8 | d4 d2^c2 _B3A B2^c2 | d8 z8 |
d4 d4 e2f2 d4 | e3d e2f2 g8 | b3a g2b2 a4 d2ef | g8 z8 :|
% 5. ve 6. dize
|: g4 g4 a2g2 f4 | e3d d2c2 e8 | d3e =f2e2 d3c c3B | B8 d4 z4 |
d4 d4 edcB A4 | c4 B2A2 G8 | A3G A2c2 B3G A2F2 | G8 z8 :|
`
  });

  add({
    id: 'genc-osman',
    group: 'Marşlar',
    title: 'Genç Osman (Mehter Marşı)',
    tip: 'Ağırbaşlı ve diri çal. Sazdaki Fa–Mi–Fa\'da iki parmak yer değiştirir: Fa\'da başparmak ve 2, Mi\'de başparmak ve 1 kapalıdır. La♭\'de başparmak ve 1 açık, 2–6 kapalıdır; Sol–La♭–Sol\'ü ayrıca yavaş çalış.',
    tipOther: 'Ağırbaşlı ve diri çal. Baştaki saz bölümünün on altılıklarını önce yavaş ve eşit çalış; uzun notayla söz başlar, orada sesi genişlet.',
    abc: String.raw`X:1
T:Genç Osman (Mehter Marşı)
C:Anonim · mehter marşı, sözü Kayıkçı Kul Mustafa'nın 17. yüzyıldaki destanından
M:2/4
L:1/16
Q:1/4=92
K:Dm
% Kaynak: "Genç Osman, müstear, nim sofyan, anonim", el yazısı tek sesli nota (yazan: "faruk");
% B. Usta, "Mehter Musikisi, Bestekar Mehterler ve Türk Müziğine Katkıları" (yüksek lisans tezi, Hacettepe Üniversitesi, 2020),
% Ek 1, s. 158, açık erişim: https://openaccess.hacettepe.edu.tr/bitstreams/fcde70a1-a5f9-4e61-8518-0d151c36e446/download
% Telif: ezgi kaynakta "anonim"; başka bir besteci adı bulunamadı. Söz, 17. yüzyıl yeniçeri şairi Kayıkçı Kul Mustafa'nın
% (ölümü 1658'den sonra) "Genç Osman Destanı"nın halk söyleyişi: https://kureansiklopedi.com/tr/detay/kayikci-kul-mustafa-2
% Ton: kaynakta karar sesi Si (koma bemollü); burada küçük üçlü tiz, karar sesi Re.
% Makam: kaynakta Si ve Mi'nin koma bemolü flütte doğal çalınır. Fa'da diyez yoktur, bu yüzden buradaki La bemoldür.
% Kaynaktaki ikişer ölçülük tekrar işaretleri açık yazıldı. Sonunda başa (saz bölümüne) dönülüp öteki kıtalar okunur; yazılmadı.
% Kontrol: her ölçü iki kez okundu, nota başları bir betikle ayrıca arandı, sonuç aynı. İkinci bir yazılı nota bulunamadı.
% Belirsiz: kaynakta hız yazmıyor, dörtlük = 92 varsayımdır.
% Aranağme (saz)
|: fef2 fef2 | fef2 fed2 | fef2 fef2 | fef2 fed2 |
efg_a gffe | f3e fed2 | efg_a gffe | f3e fed2 :|
% Birinci dize
e2f6- | f8 | e2f2 f2f2 | f2f2 f2g2 | _agfe fed2 |
w: Of of _ Genç Os- man de- di- ğin bir kü- çük _ u _ şak _ _
f3f f2f2 | f2f2 f2f2 | efg2 fed2 | e4 d^cd2 |
w: Be- li- ne bağ- la- mış ib- ri- şim _ _ ku _ şak of of _ _
% Aranağme (saz)
|: fef2 fef2 | fef2 fed2 | fef2 fef2 | fef2 fed2 |
efg_a gffe | f3e fed2 | efg_a gffe | f3e fed2 :|
% İkinci dize
e2f6- | f8 | e3f f2f2 | f2f2 f2g2 | _agfe fed2 |
w: A- man _ As- ke- rin i- çin- de bi- rin- ci _ u _ şak _ _
b3b b2b_a | _a2ag agf2 | efg2 fed2 | e4 d^cd2 |]
w: Al- lah Al- lah _ de- yip _ ge- _ çer Genç _ Os- _ _ man of of _ _
`
  });

  add({
    id: 'genclik-marsi',
    group: 'Marşlar',
    title: 'Gençlik Marşı (Dağ Başını Duman Almış)',
    tip: 'Neşeli ve diri yürü, uzun notaları sonuna kadar tut. Nakarat pes seslerdedir, yumuşak üfle: pes Fa♯\'te 7., Sol♯\'te 6. ikiz deliğin yalnız büyüğünü kapat.',
    abc: String.raw`X:1
T:Gençlik Marşı (Dağ Başını Duman Almış)
C:Felix Körling (1864–1937) · İsveç şarkısı "Tre trallande jäntor"
M:2/4
L:1/16
Q:1/4=126
K:G
% Kaynak: MEB, Müzik Dersi 9. Sınıf Öğretmen Kılavuz Kitabı, s. 99-100 (Müzik: Felix Körling; dörtlük = 126),
% https://tymm.meb.gov.tr/assets/pdf/muzik-dersi-9sinif-ogretmen-kilavuz-kitabi_20260930_183933_988.pdf
% Telif: ezgi serbest, Körling 8 Ocak 1937'de öldü (sv.wikipedia, Levande Musikarv). Türkçe sözler serbest DEĞİL
% (Ali Ulvi Elöve, ö. 1975), bu yüzden yazılmadı. Kitap telifli: yalnız tek sesli ezgi okundu, eşlik yok.
% Ton: kaynakta do majör; burada tam beşli yukarı, sol majöre aktarıldı (do majörde alto flüt için fazla kalın).
% Karşılaştırma: E. Üngör, Türk Marşları, s. 205 (E. Kutlay, Art-Sanat 19, 2023, s. 354, Şekil 3, CC BY-NC 4.0,
% https://dergipark.org.tr/tr/download/article-file/2415449). Sesler bütün ölçülerde aynı; yalnız bazı süreler farklı:
% 5 ve 6. ölçüde son çift noktalı; 18 ve 26'da noktalı dörtlük yerine dörtlük + sus; 19, 23 ve 27'de ikinci çift düz;
% 24'te ikilik; 31'de ilk dörtlük yerine sekizlik + sus. Burada MEB kitabındaki ritim yazıldı.
% 10. ölçünün ikinci vuruşunu MEB iki seçenekli basar (düz ya da noktalı); Üngör'deki gibi düzü alındı.
% Kıta
|: g4 d3d | e4 d3^c | d8 | B4 z2 B2 |
d4 e2c2 | B4 c2A2 | G8- | G4 z2 d2 |
g4 f2g2 | f4 e2f2 | e8 | d4 z2 e2 |
f4 e2d2 | e4 A2A2 | d8- | d4 z4 |
% Nakarat
G4 G3A | B6 d2 | G3F G3A | B4 z2 d2 |
b4 a4 | g4 d4 | A3^G A3B | A4 z4 |
A4 A3B | c6 e2 | A3^G A3B | c4 z2 e2 |
a2g2 f2e2 | d2d2 e2f2 | g4 g3g | g4 z4 :|
`
  });

  add({
    id: 'hos-gelisler-ola',
    group: 'Marşlar',
    title: 'Hoş Gelişler Ola',
    tip: 'Üçer sekizliği eşit ve hafif salınarak çal, her üçlünün ilk notasını biraz belirginleştir. Do–Si–La–Sol inişinde Si çatal parmaklıdır (4 açık, 5 ve 6 kapalı); tiz La\'da başparmak deliği yarım açıktır.',
    abc: String.raw`X:1
T:Hoş Gelişler Ola
C:Anonim · Kars yöresi, Birinci Dünya Savaşı yıllarından karşılama marşı
M:12/8
L:1/8
Q:3/8=112
K:C
% Kaynak: "Hoş Gelişler Ola, yöresi Kars, kimden alındığı Kars Folklor Ekibi, rast, nim çember", basılı tek sesli nota (2 sayfa);
% B. Usta, "Mehter Musikisi, Bestekar Mehterler ve Türk Müziğine Katkıları" (yüksek lisans tezi, Hacettepe Üniversitesi, 2020),
% Ek 1, s. 159-160, açık erişim: https://openaccess.hacettepe.edu.tr/bitstreams/fcde70a1-a5f9-4e61-8518-0d151c36e446/download
% Telif: notada besteci adı yok. K. Tatlısu Çağan (Milliyetçilik Araştırmaları Dergisi 8/1, 2026, s. 31-32) bunu savaş yıllarında
% Kafkasya'da "Hoş gelişleri ola kahraman Enver Paşa" diye söylenen anonim marş olarak veriyor; Mustafa Kemal Paşa için sonradan
% birkaç sözü değiştirilmiş: https://dergipark.org.tr/tr/download/article-file/5207735
% Karşı görüş: A. Memmedova (MİKAD 9/2, 2025, s. 44) 1924'teki sözleri gazeteci Mehmet Türker'e (Türkel), besteyi Karslı müzisyen
% Tağı Oşenyüzen'e veriyor; ölüm yılları bulunamadı: https://dergipark.org.tr/tr/download/article-file/5334516
% Bu yüzden ezgi anonim sayıldı, 1924'ün sözleri yazılmadı.
% Ton: kaynakta sol majör (en kalın ses re, altonun altında); burada tam dörtlü tiz, do majör.
% Sözlü bölümde uzun sesle saz aynı satırda basılı (16.-18. ve 20.-22. ölçülerin ikinci yarısı): burada sazın çizgisi çalınır.
% 12. ölçünün başı: 1. ve 2. kıta için basılan dörtlük + sekizlik yazıldı (3. kıtada üç sekizlik).
% Karşılaştırma: SymbTr derlemesindeki bağımsız yazım; 234 sesten 231'i aynı. Orada 5. ölçünün 3. sesi karar sesidir (burada do
% olurdu) ve 12. ölçü üç sekizlikle başlar.
% Belirsiz: kaynakta hız yazmıyor, noktalı dörtlük = 112 varsayımdır.
% Giriş (saz)
g2f edc g2f edc | fcf zfa fag fed | e2e geg f2e edc | dcd zdf e2d d2c |
ced cdB cBc dde | fcf zfa fag fed | e2e geg f2e edc | dcd zdf e2d d2c | ced cdB cBA G3 |
% "Hoş gelişler ola"
|: c2c e2d cBc d3 | c2e ded cBA G3 :|
|: c2c e2d cBc d3 | c2e ded cBA G3 :|
% "Arş arş arş, ileri ileri"
g3 g3 g3 z3 | g2f e2z g2f e2z | f3 f2a gag fed | e3 e2g fgf edc |
d2-d d2f efe d2c | c2e dcB c3 z3 |
f3 f2a gag fed | e3 e2g efe edc | d2d d2f efe d2c | c2e dcB c3 z3 |]
`
  });

  add({
    id: 'istiklal-marsi-ilk-beste',
    group: 'Marşlar',
    title: 'İstiklal Marşı · ilk beste (1924)',
    tip: 'Üçlemeleri eşit, noktalı ritmi diri çal; uzun notaları sonuna kadar tut. Son bölümde Si♭ (5 açık, 6 ve 7 kapalı) ve Mi♭ (2 açık, 3 ve 4 kapalı) çatal parmaklıdır; en sondaki kalın Fa\'yı yumuşak üfle.',
    abc: String.raw`X:1
T:İstiklal Marşı · ilk beste (1924)
C:Ali Rıfat Çağatay (1867–1935) · söz: Mehmet Âkif Ersoy (1873–1936)
M:2/4
L:1/16
Q:1/4=96
K:F
% Kaynak: "Müzik: Ali Rifat Çağatay", piyano eşlikli eski el yazısı baskı; M. Çetin, İstiklâl Marşı ve Mehmet Âkif Ersoy,
% s. 71-72'den İ. Çakıroğlu, "İstiklâl Marşı Beste Yarışmaları ve Beste Sayıları", Osmanlı Bilimi Araştırmaları 27/1 (2026),
% s. 226-227, Resim 1-2 (CC BY-NC 4.0), https://dergipark.org.tr/tr/download/article-file/5142279 (DOI 10.26650/oba.1762411).
% Telif: Çağatay 1935'te, Âkif 1936'da öldü (aynı makale, s. 212-213); ezgi ve sözler serbest. Piyano eşliğini kimin yazdığı
% belli değil: yalnız en üstteki ses (ezgi) alındı, akorlar yazılmadı.
% Ton: aktarım yok, kaynaktaki gibi fa majör (makamı acemaşiran). Bugünkü marş (O. Zeki Üngör) bu beste değildir.
% Karşılaştırma: aynı baskının T. Sağer, Adıyaman Üniv. SBE Dergisi 3/5 (2010), s. 223, Ek 8'deki küçük kopyası ve SymbTr
% derlemesindeki bağımsız yazım; bütün ölçülerde sesler ve süreler aynı.
% Alınmayan: sözlü bölümden sonra gelen, yalnız piyanonun çaldığı ara müziği (s. 227'nin geri kalanı).
% Belirsiz: kaynakta hız yazmıyor, 96 varsayımdır.
% Korkma, sönmez bu şafaklarda
f4 f4 | f4 (3c2d2e2 | f4 (3c2d2e2 | f4 a4 |
w: Kork-ma, sön-mez _ _ bu şa- _ _ fak-lar-
g4 f4 | e4 (3d2e2f2 | (g3f) (e3d) | c4 (3d2e2f2 |
w: da yü-zen al _ _ san- _ _ _ cak * * *
(g3f) (e3d) | c4 a4 | (g3f) (3e2f2g2 | f4 z4 |
w: Al _ _ _ _ san-cak _ _ _ _ _
% Ara müziği
c4 d3e | f3c d3e | f3c d3e | f4 z4 |
w: * * * * * * * * * * * *
% Sönmeden yurdumun üstünde
a4 a4 | b4 a4 | g4 (f3g) | (a3f) e4 |
w: Sön-me-den yur-du-mun _ üs- _ tün-
(d3e) (f3a) | g4 f4 | e4 (3d2e2g2 | c4 z4 |
w: de _ tü- _ ten en son o- _ _ cak
(e3d) (f3e) | (g3f) (a3g) | f4 (e3g) | f4 z4 |
w: Son _ _ _ _ _ o- _ cak _ _ _
% O benim milletimin yıldızıdır
a4 a4 | b4 a4 | g4 (f3g) | (a3f) e4 |
w: O be-nim mil-le-ti- _ min _ yıl-
(d3e) (f3a) | g4 f4 | e4 (3d2e2g2 | c4 z4 |
w: dı- _ zı- _ dır, par-la-ya- _ _ cak.
% O benimdir
|: (3B2A2B2 d4 | c4 g4 | f4 _e4 | d4 c4 |
w: O _ _ be-nim-dir, o be-nim mil-
B4 d4 | c4 B4 | A4 (G3A) | F4 z4 :|
w: le-ti-min-dir an- _ _ cak.
`
  });

  add({
    id: 'kacanik-marsi',
    group: 'Marşlar',
    title: 'Kaçanik Marşı (kısa)',
    tip: 'Kısa sürüm: giriş, 1. bölüm ve trio. Kaydı bulunamadı, notalar yalnız partiyle karşılaştırıldı. Si♭ minörde Re♭ ve Mi♭ çatal parmaklı; tiz Mi♭ ve Fa\'yı önce yavaş çalış.',
    abc: String.raw`X:1
T:Kaçanik Marşı (kısa)
C:İbrahim Mehmet Ali (1874–1936)
M:2/4
L:1/16
Q:1/4=112
K:Bbm
% Kaynak: İbrahim Mehmet Ali'nin (İbrahim Muharrem ve İbrahim Ethem adlarını da kullandı) el yazması mi bemol klarnet
% partisi ve trompet partisinin girişi, Millî Savunma Bakanlığı Müzik Arşivi (MSBMA 233); yayımlandığı yer: E. Demirtaş
% ve S. Okçu, "Türk Askerî Marşlarında Makamsal Öğeler", Yegah Musicology Journal IX/1 (2026), s. 85-108, Nota 7 ve 8.
% Klarnet partisi sol minörde (trio do majörde) yazılıdır; burada küçük üçlü tiz, marşın gerçek tonunda yazıldı:
% si bemol minör, trio mi bemol majör. Trompet girişi bir tam ton pes, gerçek sesle yazıldı.
% Kısa sürüm: yalnız ezgisi bu iki partide tam olan bölümler var: trompet girişi · 1. bölüm 2 kez · trio. 2. bölümde
% klarnet eşlik çalar (ezgi yayımlanmamış bir partide), C bölümü iki partide de ezgisiz; trio girişi, trompet arası,
% 6/8'lik bölüm ve Nim Sofyan bölümü de burada yok. Marş, partideki gibi trionun ilk bölümünde biter.
% Partide 8va olan trio ölçüleri alt oktavda yazıldı.
% Bu marşın kaydı bulunamadı: hız varsayımdır, notalar kayıtla değil partiyle ölçü ölçü karşılaştırıldı.
% Giriş (trompet)
B3F | B2F6- | F2z2 =d3B | =d2B6- | B2z2 F3B | =d8- | =d2z2 F3B | =d8- |
=d2z2 z2FF | B2=d2 B2FF | B2F2 B2FF | B2=d2 B2FF | B2F2 B4 | F3F B3B | F3F B3B | F2FF F2F2 |
B4 F4 | F3F B3B | F3F B3B | F2FF F2F2 | B2z2 z2(3fg=a |
% 1. bölüm
b4 d'c'd'e' | d'c'b4=ab | c'3d' e=deg | f=ef4ef | g2=ag f2=ef | =efd4ed | d'c'c'b b=aag | gff=e f_edc |
B4 dcde | dcB4=AB | c3d e=deg | f=ef4ef | g3f g2fg | =abc'4ba | c'b=ag fedc | B2{c}B=A B2(3fg=a |
% 1. bölüm (tekrar)
b4 d'c'd'e' | d'c'b4=ab | c'3d' e=deg | f=ef4ef | g2=ag f2=ef | =efd4ed | d'c'c'b b=aag | gff=e f_edc |
B4 dcde | dcB4=AB | c3d e=deg | f=ef4ef | g3f g2fg | =abc'4ba | c'b=ag fedc | B2{c}B=A B2z2 |
K:Eb
% Trio
e8 | e3d e3f | g6e2 | B4 B3B | a8 | a3g f3e | g6^fg | g4 g3g |
c'6b2 | b2fg a4 | (3a2e2f2 g4 | g2z^f g2za | g6f2 | f'e'c'd' f'3d' | c'8 | c'4 z4 |
c'3b b4 | a8 | g3b b4 | g8 | g3f f3e | e3d d3c | c3B d3c | c3B B3c |
c3B B4 | A8 | g3b b4 | g8 | g3f f3e | e3d d3c | c3B g2df | e2ee e2z2 |]
`
  });

  add({
    id: 'mahmudiye-marsi',
    group: 'Marşlar',
    title: 'Mahmudiye Marşı',
    tip: 'Temayı geniş ve törensi, tiz cevaplarını hafif çal. Si♮ çatal parmaklıdır (4 açık, 5 ve 6 kapalı); tiz La ve üstünde başparmak deliği yarım açık kalsın.',
    abc: String.raw`X:1
T:Mahmudiye Marşı
C:Giuseppe Donizetti Paşa (1788–1856) · II. Mahmud için, Osmanlı'nın ilk resmî marşı
M:4/4
L:1/16
Q:1/4=108
K:F
% Kaynak 1 (ana metin): "Sultan's March, composed by Donizetti", arp düzenlemesi E. Parish Alvars (ö. 1849),
% Londra, Lewis & Co., 1853; https://archive.org/details/sultansmarch00doni (PDF s. 3 ve 5). Katalogdaki "Gaetano"
% yanlış: besteci, kardeşi Giuseppe Donizetti Paşa.
% Kaynak 2 (karşılaştırma, oktav yeri): "Marş-ı Sultanî / Marche Impériale Ottomane, G. Donizetti Pacha", eski Osmanlı
% baskısı, piyano düzenlemesi G. Avolio; https://nationalanthems.info/ote.htm (nota: ote~1.jpg ve ote~2.jpg)
% Telif: Donizetti 1856'da öldü, baskı 1853; ikisi de serbest. Yalnız ezgi alındı; arp ve piyano eşliği,
% üçlü ve oktav katları yazılmadı. Avolio'nun ölüm yılı bulunamadı, onun eklediği hiçbir şey kullanılmadı.
% Ton: aktarım yok, iki baskı da fa majör. 1853 baskısı temayı bir oktav yukarıda verir; burada kaynak 2'deki gibi
% tema altta, cevapları üsttedir.
% İki baskının farkları (burada hep 1853): 2. ölçüde la-do düz sekizlik; 3. ölçüde sus yerine uzayan si bemol ve sonda
% si bemol; 6. ve 14. ölçülerde kısa sus yerine noktalı la; trio 1. kısımda 4. ölçü sus ve do-re ile biter, 8. ölçü do ile
% başlar; trio 2. kısımda 1-2. ölçüler çift noktalı, 6. ölçüde sus yok, son iki ölçü re do-fa la sol-mi | sol fa.
% Diğer bütün ölçüler aynı.
% Üçüncü tanık: İsveç askerî bandosunun kornet partisi (E. Kutlay, Art-Sanat 19, 2023, s. 345, Şekil 2,
% https://dergipark.org.tr/tr/download/article-file/2415449): görüntü küçük, ama aynı ezgi ve aynı biçim (Da Capo, tekrarsız).
% Biçim: 1853 baskısı tekrarları yazarak verir (burada tekrar işareti) ve trio'dan sonra ilk iki bölümü birer kez
% daha basar; öbür baskıda "Da Capo, Fine". Belirsiz: hız sayı olarak yazmıyor ("Marziale"), 108 varsayımdır.
% 1. bölüm
|: c3c | f6ed c3=Bc3d | (c8 A3)c' b3a | b3a b4 z3d' c'3=b | c'3=b c'4 z4 c3c |
f6ed c3=Bc3d | (c8 A2)zf e3d | g3e c4- c3e d3=B | c3e c3e c4 :|
% 2. bölüm
|: z4 | c4 c3c c4 c4 | _d8 c2z2 z4 | c4 c3c c4 c4 | =B8 c2z2 c3c |
f6ed c3=Bc3d | (c8 A2)zd c3=B | c3f A4- A3c B3G | F3a f3a f4 :|
% Trio, 1. kısım
|: A3B | c6dc =B2c2d2c2 | f6c2 A4 A3B | c2d4c2 B2c4B2 | A4 (gfed c4) A3B |
c6dc =B2c2d2c2 | a4 (gfed c4) c3d | e3fe3f e3dc3=B | A4 e3c A4 :|
% Trio, 2. kısım
|: A3_B | G6A2 B3cd3c | c6A2 F4 A3d | c4 B3G B4 A3F | G6AG ^F2G2A2B2 |
c6dc =B2c2d2c2 | c2z2 a4 (3a2g2f2 (3f2e2d2 | d4 c3A c4 B3G | (G8 F4) :|
% Baştan, birer kez
c3c | f6ed c3=Bc3d | (c8 A3)c' b3a | b3a b4 z3d' c'3=b | c'3=b c'4 z4 c3c |
f6ed c3=Bc3d | (c8 A2)zf e3d | g3e c4- c3e d3=B | c3e c3e c4 z4 |
c4 c3c c4 c4 | _d8 c2z2 z4 | c4 c3c c4 c4 | =B8 c2z2 c3c |
f6ed c3=Bc3d | (c8 A2)zd c3=B | c3f A4- A3c B3G | F3a f3a f4 |]
`
  });

  add({
    id: 'mecidiye-marsi',
    group: 'Marşlar',
    title: 'Mecidiye Marşı',
    tip: 'Önce iki zor yeri yavaş çalış: 2. bölümde yarım yarım tırmanan sekiz nota ve 3. bölümün onaltılık inişi. Pes La♭\'de 6. ikiz deliğin yalnız büyüğü kapalıdır.',
    abc: String.raw`X:1
T:Mecidiye Marşı
C:Giuseppe Donizetti Paşa (1788–1856) · Sultan Abdülmecid'in marşı, 1839
M:4/4
L:1/16
Q:1/4=108
K:Cm
% Kaynak: eski bir el yazması notanın tıpkıbasımı, E. Üngör, Türk Marşları, s. 86-87 ("Bestekârı: Donizetti"),
% https://nationalanthems.info/ote-61.htm (nota: https://nationalanthems.info/ote-61~.pdf). Üç dizekli piyano yazısı; yalnız üst dizeğin
% üst sesi (ezgi) alındı, eşlik ve alt oktav katları yazılmadı.
% Telif: beste 1839, Donizetti 1856'da öldü; serbest. Söz yok.
% Ton: kaynakta fa minör, ikinci yarı fa majör; burada tam beşli yukarı, do minör ve do majör (kaynak, alto
% flütün en kalın sesinin altına iner). En tiz ses 6. ölçüdeki Mi bemol, geçişte bir kez.
% Okuma: her ölçü büyütülmüş görüntüden iki ayrı zamanda okundu, ölçü toplamları tutuyor; bağlar, tekrarlar ve
% 1./2. dolap kaynaktaki gibidir. Yazılmayan tek şey: 3. ve 4. bölümde beş yerde duran küçük çarpma notaları (La'dan önce
% Si, Fa'dan önce Sol).
% Belirsiz: karşılaştıracak ikinci bağımsız nota bulunamadı (Balkan Music and Art Journal 7/2, 2025, s. 116 aynı
% notayı basar). Hız sayı olarak yazmıyor ("Tempo di Marcia"), 108 varsayımdır. Sonda "D.C." var ama bitiş yeri
% işaretli değil; burada baştan yazılmadı, istersen 1. ve 2. bölümü bir kez daha çal.
% 1. bölüm
|: (c3e) | g4 g3g a4 (c'3a) | g12 (g3c') | (c'4 =b3)=a (a4 g3)^f | (e3f) (g3e) c4 (c3e) |
(g6ab) c'4 c'3c' | (b6c'd') e'4 (e3f) | g4 g3g (b3a) (f3g) | e4 e3e e4 :|
% 2. bölüm
|: g3g | g4 g3g g4 g3g | g4 g3g g4 g3g | (g4 f3e) (e4 d3c) | G2A2=A2B2 =B2c2^c2d2 |
(e6dc) (=B6cd) | c4 c'8 c'4- | c'4 (b3a) (g3f) (d3e) | c4 c'3c' c'4 :|
% 3. bölüm (do majör)
K:C
|: (c3e) | g4 g3g (g4 a3g) | c'4 (e3g) c4 (a3g) | f4 (B3d) G4 (g3f | e4) G2c2 e2G2c2e2 |
g4 g3g (g4 a3g) |1 c'4 (e3g) c4 (c'3b) | (ab)ag (^fg)fe (de)dc (Bc)BA | G4 g3g g4 :|2 c'4 e3e e4 (f3e) |
a4 (d3e) f4 (a3b | c'2)de fgab c'4 |:
% 4. bölüm
e3e | e4 (f3^d e4) (f3d | e4) e3e e4 ^f4 | g4 (_a3^f) g4 (a3f) | g4 g3g g4 (c3e) |
g4 g3g g4 (a3g) | c'4 e3e e4 (f3e) | a4 (d3e) f4 (A3B) | c2de fgab c'4 :|
`
  });

  add({
    id: 'neside-i-zafer',
    group: 'Marşlar',
    title: 'Neşide-i Zafer Marşı',
    tip: 'Hicazkâr makamında bir marş: çatal parmaklı Re♭ çok sık geçer. Re♭–Mi ve Sol♭–La arasındaki geniş aralıkları önce yavaş çalış.',
    tipOther: 'Hicazkâr makamında bir marş: yarım sesin hemen ardından gelen geniş aralık ezginin rengidir. Bu geçişleri önce yavaş çalış, uzun notaların süresini tam ver.',
    abc: String.raw`X:1
T:Neşide-i Zafer Marşı
C:Leyla Saz (1850–1936)
M:2/4
L:1/16
Q:1/4=83
K:F
% Kaynak: Leyla Saz'ın (Leyla Hanım) el yazması 1. si bemol klarnet partisi, Millî Savunma Bakanlığı Müzik Arşivi
% (MSBMA 53); yayımlandığı yer: E. Demirtaş ve S. Okçu, "Türk Askerî Marşlarında Makamsal Öğeler", Yegah Musicology
% Journal IX/1 (2026), s. 85-108, Nota 3. Güftesi Fehime Nüzhet'indir; burada sözsüz ezgisi var.
% Klarnet partisi Sol kararlı, fa diyez donanımıyla yazılıdır (Hicazkâr karakterinde); burada bir tam ton pes,
% gerçek sesle Fa kararlı ve si bemol donanımıyla yazıldı.
% Kayıtta bölümler dakikada yaklaşık 83 vuruş, 9. bölüm hızlanır (yaklaşık 110-115); burada tek hız: ♩=83.
% Sıra, YouTube EAHMcyyxmTo kaydındaki (Kara Kuvvetleri Bando ve Armoni Mızıkası) gibi: giriş · 1.-8. bölüm ·
% 9. bölüm 2 kez; sonra partideki başa dönüşle aynı sıra bir kez daha.
% Klarnet ezgiyi bu oktavda çalar; bando onu üst oktavda da çaldığı için burada alt oktav yazıldı.
% Kayıtta 4. ve 8. bölümün ilk ölçüsündeki son onaltılık Re'yi bando Mi♭ çalıyor; burada partideki Re korundu.
% Notalar kayıtla ölçü ölçü karşılaştırıldı.
% Giriş
!f!f4 f3f | f4 (e_dcB) | (A3_G) (GAGF) | F8 |
% 1. bölüm
!p!f4 f4 | (fgfe) f4 | f4 g2_a2 | (gf)(fe) f4 | f4 g2_a2 | (g3f) (efge) | f6(e2 | fgfe f4) |
% 2. bölüm
f4 f4 | (fgfe) f4 | f4 (g_agf) | (efe_d) c4 | (c4 _d2gf) | e3_d (dedc) | c6(B2 | cBAB c4) |
% 3. bölüm
(e3f) f4 | (a_g)(gf) (f3e) | e3_d d2(dc) | (fe_dc) B4 | c4 (_dedc) | (c3B A2c2) | B6(F2 | _GFGA B4) |
% 4. bölüm
c3_d _e3=d | ._e2.e2 (e3_d) | (_d3c) (c2d2) | (fe_dc) B4 | c4 (e_dcB) | (A3_G) (GAGF) | F6(f_e) | (_ed)(d^c) d4 |
% 5. bölüm
(^c3d) d4 | (d3_e) (e3d) | (d3^c) (c2d2) | (^cBA^G) A4 | (A4 B2^c2) | (d2^cd) (_efed) | d6(_e2 | f_ede f4) |
% 6. bölüm
(_e3f) .f2.f2 | (f2b2) (b3_a) | _a3g g2(gf) | (f_edc) B4 | (c3d) _e2((3gfe) | (_e3d) (dedc) | c6(B2 | cBAB c4) |
% 7. bölüm
(e3f) f4 | (a_g)(gf) (f3e) | (e3_d) (d2dc) | (fe_dc) B4 | c4 (_dedc) | (c3B A2c2) | B6(F2 | _GFGA B4) |
% 8. bölüm
(c3_d) (_e3=d) | _e2e2 (e3_d) | (_d3c) (c2d2) | (fe_dc) B4 | c4 (e_dcB) | (A3_G) (GAGF) | F6(c_d) | (cBA_G) F4 |:
% 9. bölüm (hızlı)
z2AA A2A2 | (cB)(BA) B4 | z2cc c2c2 | (e_d)(dc) d4 | z2(c_d) (e2f2) | (_g2fe) (_dcB2) | z2(c_d) (cB)(BA) | (A_G)(GF) F4 :|
% Giriş (baştan)
!f!f4 f3f | f4 (e_dcB) | (A3_G) (GAGF) | F8 |
% 1. bölüm
!p!f4 f4 | (fgfe) f4 | f4 g2_a2 | (gf)(fe) f4 | f4 g2_a2 | (g3f) (efge) | f6(e2 | fgfe f4) |
% 2. bölüm
f4 f4 | (fgfe) f4 | f4 (g_agf) | (efe_d) c4 | (c4 _d2gf) | e3_d (dedc) | c6(B2 | cBAB c4) |
% 3. bölüm
(e3f) f4 | (a_g)(gf) (f3e) | e3_d d2(dc) | (fe_dc) B4 | c4 (_dedc) | (c3B A2c2) | B6(F2 | _GFGA B4) |
% 4. bölüm
c3_d _e3=d | ._e2.e2 (e3_d) | (_d3c) (c2d2) | (fe_dc) B4 | c4 (e_dcB) | (A3_G) (GAGF) | F6(f_e) | (_ed)(d^c) d4 |
% 5. bölüm
(^c3d) d4 | (d3_e) (e3d) | (d3^c) (c2d2) | (^cBA^G) A4 | (A4 B2^c2) | (d2^cd) (_efed) | d6(_e2 | f_ede f4) |
% 6. bölüm
(_e3f) .f2.f2 | (f2b2) (b3_a) | _a3g g2(gf) | (f_edc) B4 | (c3d) _e2((3gfe) | (_e3d) (dedc) | c6(B2 | cBAB c4) |
% 7. bölüm
(e3f) f4 | (a_g)(gf) (f3e) | (e3_d) (d2dc) | (fe_dc) B4 | c4 (_dedc) | (c3B A2c2) | B6(F2 | _GFGA B4) |
% 8. bölüm
(c3_d) (_e3=d) | _e2e2 (e3_d) | (_d3c) (c2d2) | (fe_dc) B4 | c4 (e_dcB) | (A3_G) (GAGF) | F6(c_d) | (cBA_G) F4 |:
% 9. bölüm (hızlı)
z2AA A2A2 | (cB)(BA) B4 | z2cc c2c2 | (e_d)(dc) d4 | z2(c_d) (e2f2) | (_g2fe) (_dcB2) | z2(c_d) (cB)(BA) | (A_G)(GF) F4 :|
`
  });

  add({
    id: 'ordunun-duasi',
    group: 'Marşlar',
    title: 'Ordunun Duası',
    tip: 'Kararlı ve ağırbaşlı çal, noktalı ritmi diri tut. Mi♭\'den (2 açık, 3 ve 4 kapalı) Fa♯\'e (başparmak açık, 1 ve 2 kapalı) geçişi yavaş çalış; sondaki âminleri bağlı ve yumuşak çal.',
    abc: String.raw`X:1
T:Ordunun Duası
C:Ali Rıfat Çağatay (1867–1935) · söz: Mehmet Âkif Ersoy (1873–1936)
M:4/4
L:1/16
Q:1/4=96
K:Gm
% Kaynak: "Ordunun Duası, nihavend marş, Beste: Ali Rıfat Çağatay, Güfte: Mehmet Akif Ersoy", elle çizilmiş tek sesli nota;
% B. Usta, "Mehter Musikisi, Bestekar Mehterler ve Türk Müziğine Katkıları" (yüksek lisans tezi, Hacettepe Üniversitesi, 2020),
% Ek 1, s. 163, açık erişim: https://openaccess.hacettepe.edu.tr/bitstreams/fcde70a1-a5f9-4e61-8518-0d151c36e446/download
% Telif: besteci 1935'te, şair 1936'da öldü; ezgi de söz de serbest. Millî Mücadele'nin başında bütün askerî birliklere gönderilen
% bestenin Ali Rıfat Bey'e ait olduğunu Y. C. Eyüboğlu da yazıyor (International Anatolia Academic Online Journal, Sosyal
% Bilimler Dergisi 9/1, 2023, s. 78): https://dergipark.org.tr/tr/download/article-file/2436323
% Ton: kaynaktaki gibi, sol minör; aktarım yok.
% Kaynakta ölçü sayısı yazmıyor, her ölçü dört dörtlüktür. İki yazım kusuru ölçüye göre düzeltildi: 8. ölçüde Sol'ün yanındaki
% nokta atlandı; 15. ölçüdeki Re–Do, 16., 18. ve 19. ölçülerdeki gibi onaltılık alındı (kaynakta tek kirişli).
% Kontrol: her ölçü büyütülerek iki kez okundu. İkinci bir yazılı nota bulunamadı.
% Belirsiz: kaynakta hız yazmıyor, dörtlük = 96 varsayımdır.
G3d d2e2 d2d2 e2^f2 | (d4 e2)(^f2 g4) (f2e2) |
w: Yıl- mam ö- lüm- den ya- ra- dan as- _ ke- _ rim _
|: d3a g2a2 ^f3e d2g2 | (^f3e ef)(ed) d4 z4 :|
w: Or- du- ma gâ- zi de- di pey- gam- _ _ _ be- _ rim
f3f f2f2 f3e d2g2 | (f3e d2)e2 (g4 f2e2) |
w: Bir di- le- ğim var ö- lü- rüm is- _ _ te- rim _ _
e3e e2e2 d2d2 c2c2 | (B4 A2)G2 d4 z4 |
w: Yur- du- ma tek düş- man a- yak bas- _ ma- sın
c2d2 e2f2 d2c2 B2d2 | (B3A G2)^F2 G4 z4 |
w: yur- du- ma tek düş- man a- yak bas- _ _ ma- sın
g2g2 d2d2 (d4 e2^f2) | d2d2 e2^f2 g4 z4 |
w: Â- min de- sin hep _ _ bir- den yi- ğit- ler
a2g2 (^fe)d2 e4 z4 | g2d2 e2g2 d4 z4 |
w: Al- la- hü _ ek- ber gök- ten şe- hid- ler
(e6 dc) (c6 B2) | (d6 cB) (B6 A2) | d2B2 A2G2 d4 z4 |
w: Â- _ _ min _ â- _ _ min _ Al- la- hü ek- ber
(e6 dc) (c6 B2) | (d6 cB) (B4 A2G2) | d2B2 A2d2 G4 z4 |]
w: Â- _ _ min _ â- _ _ min _ _ Al- la- hü ek- ber
`
  });

  add({
    id: 'osman-pasa-marsi',
    group: 'Marşlar',
    title: 'Osman Paşa Marşı (Plevne Marşı)',
    tip: 'Acele etmeden, hüzünlü ve bağlı çal. Cümle sonlarındaki Do–Si♭–La inişinde Si♭ çatal parmaklıdır (5 açık, 6 ve 7 kapalı); tiz La ve Si♭\'de başparmak deliği yarım açık kalsın.',
    tipOther: 'Acele etmeden, hüzünlü ve bağlı çal. Cümle sonlarında ezgi basamak basamak iner: sesi inişle birlikte azalt, son uzun notanın süresini tam ver.',
    abc: String.raw`X:1
T:Osman Paşa Marşı (Plevne Marşı)
C:Miralay Mehmet Ali Bey (1825–1895) · sözler anonim · Plevne savunması, 1877
M:3/4
L:1/16
Q:1/4=92
K:A phr
% Kaynak: basılı nota "Plevne Marşı, Beste: Mehmet Ali bey, Con tristezza" (marş kitabındaki 8 numaralı parça);
% yayımlandığı yer: E. S. Avlar, "Mehmet Naci Önal, Plevne Türküleri" (kitap tanıtımı), Çukurova Üniversitesi İlahiyat
% Fakültesi Dergisi 21/2 (2021), s. 796, üstteki nota, açık erişim: https://dergipark.org.tr/tr/download/article-file/1965374
% Notanın ilk baskısı makalede yazmıyor; "Con tristezza" ibaresi E. Üngör, Türk Marşları (TKAE, 1966), s. 176'yı
% gösteriyor (tr.wikipedia, "Plevne Marşı", dipnot 1). Notalar bu resimden okundu, ezberden yazılmadı.
% Telif: Mehmet Ali Bey 1895'te öldü (aynı makale, s. 793); sözler halk dörtlüğü. Besteyi Dikran Çuhacıyan'a
% (1837-1898), sözleri Ahmed Midhat'a (1844-1912) veren kaynaklar da var; o durumda da serbest. Kaynakta eşlik yok,
% yalnız ezgi alındı.
% Ölçü: üç kaynakta da 3/4 basılı; 3. kaynakta ayrıca "Usûlü: Semâî" yazıyor.
% Makam: 3. kaynakta "Makâmı: Kürdî" yazıyor. Karar sesinin üstündeki ses yarım ton tiz (kaynakta re-mi bemol,
% burada la-si bemol); donanımdaki tek bemolle bu "la frigyen" olur, bu yüzden K:A phr yazıldı.
% Ton: kaynakta karar sesi re; burada tam beşli tiz, karar sesi la. 3. kaynak da bu tonda (karar la) yazılı.
% Karşılaştırma 1: "Gazi Osman Paşa Türküsü" (Yönetken), aynı makale s. 796, alttaki nota (karar si, çalgı girişi yok).
% Karşılaştırma 2 (3. kaynak): A. Kılıç, "Klasik Türk Müziği Bestekârları Tarafından Bestelenmiş Marşlar", Yegah
% Musicology Journal 7/4 (2024), s. 957, Nota 7, DOI 10.51576/ymd.1583486. Nota başları betikle de okunup karşılaştırıldı.
% Sonuç: üç notada ezgi aynı, farklar yalnız süslemede. 3. kaynak bölüm sonlarına üç vuruşluk saz ölçüsü ekler;
% 1. bölümde 2. ölçüyü g2a2 b2ba a4, 3. ölçüyü g2a2 b3a a3g; 2. bölümde 1. ölçüyü e2fe d4 a4, 3. ölçüyü dde2 f3e d3c yazar.
% Belirsiz: hız kaynaklarda sayıyla yazmıyor, 92 varsayımdır. Ana kaynakta 2. bölümün ilk si bemolünün önünde okunmayan
% bir işaret var; diğer iki kaynak bu notanın donanımdaki ses (burada fa) olduğunu gösteriyor.
% Giriş (çalgı)
|: defe d4 a4 | g2f2 e3d c4 | d2e2 f3e d4 | c2d2 cBBA A4- | A8 z4 :|
% 1. bölüm
|: g2a2 a4 a4 | g2a2 b3a a4 | g2a2 b3a a2g2 | g2a2 gffe e4 :|
w: Tu-na Neh-ri ak-mam di-_yor et-ra-fı-_mı * yık-mam di-___yor
% 2. bölüm
|: e2f2 d4 a4 | g2f2 e3d c4 | d2e2 f3e e2d2 | c2d2 cBBA A4 :|
w: Şa-nı bü-yük Os-man Pa-_şa Pi-lev-ne-_den * çık-mam di-___yor
`
  });

  add({
    id: 'sancak-marsi',
    group: 'Marşlar',
    title: 'Sancak Marşı',
    tip: 'Kararlı adımlarla çal, noktalı ritmi diri tut. Fa♯ ile Fa sık sık yer değiştirir: Fa♯\'te başparmak açık, 1 ve 2 kapalı; Fa\'da başparmak ve 2 kapalı, 1 açıktır.',
    abc: String.raw`X:1
T:Sancak Marşı
C:İzzettin Hümayi Elçioğlu (1876–1950) · Rast, "Ertuğrul'un ocağında uyandın"
M:2/4
L:1/8
Q:1/4=96
K:G
% Kaynak: "Rast, Sancak Marşı, Ertuğrul'un ocağında uyandın, Müzik: İzzettin Bey", elle yazılmış tek sesli nota (İstanbul Radyosu'ndan);
% B. Usta, "Mehter Musikisi, Bestekar Mehterler ve Türk Müziğine Katkıları" (yüksek lisans tezi, Hacettepe Üniversitesi, 2020),
% Ek 1, s. 152, açık erişim: https://openaccess.hacettepe.edu.tr/bitstreams/fcde70a1-a5f9-4e61-8518-0d151c36e446/download
% Telif: besteci 3 Ekim 1950'de öldü (https://kureansiklopedi.com/tr/detay/elcioglu-izzettin-humayi); ezgi 2021'den beri serbest.
% Marşın ona ait olduğunu M. Bardakçı da yazıyor (Habertürk, 6 Şubat 2017, "İzmir Marşı muamması").
% Söz yazarı saptanamadığı için söz yazılmadı.
% Ton: kaynaktaki gibi (karar sesi sol); rast perdesinin komalı si'si blokflütte düz si alındı. Aktarım yok.
% Kontrol: her ölçü büyütülerek iki kez okundu. İkinci bir yazılı nota bulunamadı.
GB GB | GG G2 | GB GB | G/A/B/c/ d2 | d g2 f | ed cB | A =f2 e | dc BA |
B/c/B/A/ Bc | dd/c/ B/A/G | AB cB/A/ | GG G2 :|
z G2 A | B2 c2 | d2 d>c | B>A G2 | g>f ef | g2- g2 |:
d2 g2 | =f>e d2 | d2 d>c | B>A GA | B>A AG |1 G/A/B/c/ d2 :|2 G2- G2 |:
d2 d>^c | B>A G2 | d2 e2 | =f>e d2 | g>f ef | g2- g2 ::
d2 g2 | =f>e d2 | d2 d>c | B>A GA | B>A AG |1 G/A/B/c/ d2 :|2 G2- !fermata!G2 |]
`
  });

  add({
    id: 'sivastopol-marsi',
    group: 'Marşlar',
    title: 'Sivastopol Marşı',
    tip: 'Girişi önce yavaş çalış: Mi (başparmak ve 1) ile Fa (başparmak ve 2) arasında iki parmak yer değiştirir, ikisini aynı anda oynat. Tekrarlanan Do\'ları dille ayır; sondaki Si çatal parmaklıdır (4 açık, 5 ve 6 kapalı).',
    tipOther: 'İlk sekiz ölçü hızlı on altılıklarla akar: önce hızı düşür, dört notalık grupları eşit çal. Tekrarlanan notaları birbirinden ayır, her biri sözün bir hecesidir.',
    abc: String.raw`X:1
T:Sivastopol Marşı
C:Rıfat Bey (1820–1888) · sözler anonim · Kırım Savaşı, 1854-55
M:2/4
L:1/16
Q:1/4=84
K:C
% Kaynak: "Sivastopol Önünde", makamı rast; Şamlı Selim'in Risale-i Musiki dergisi, 16. sayı (İstanbul, 1928 öncesi), eski
% harfli baskı. Fotoğrafı: "Beşikten Mektebe, Mektepten Sefere… Geç Dönem Osmanlı Çocuk Şarkıları", İstanbul Üniversitesi
% OMAR (2021), s. 90, eser 42, 4. kaynak, açık erişim: https://cdn.istanbul.edu.tr/statics/osmanlimuzigi.istanbul.edu.tr/
% wp-content/uploads/2022/04/Besikten_Mektebe-kapak_ve_ic_sayfalar.pdf
% Telif: Rıfat Bey 1888'de öldü (aynı kitap, s. 27). Sözler 1856'da basılmıştı (aynı kitap, s. 24 ve 90). Girişi (ara nağme)
% kimin eklediği yazmıyor; 1928'den önce, adsız basılmış. Hepsi serbest. Kitabın kendi dizgisi ve yazıları alınmadı.
% Ton: kaynakta sol majör; burada tam dörtlü tiz, do majör. Başka değişiklik yok.
% Karşılaştırma 1: Şamlı Selim, "Sivastopol Şarkısı", piyano notası (aynı sayfa, 2. kaynak), sağ el: 24 ölçünün 24'ü aynı.
% Karşılaştırma 2: Şamlı İskender, Müntehabât 136 (aynı sayfa, 1. kaynak): 24 ölçünün 23'ü aynı; 15. ölçünün 5. notası orada bir
% ses tizdir (burada mi olurdu). İki baskıda 14. ölçüde fazladan, 2. karşılaştırmada 21. ölçüde eksik bir es var: baskı yanlışı.
% Karşılaştırma 3: en eski yazım, Apantisma (İstanbul, 1856), s. 246-247, OMAR'ın günümüz notasına çevirisiyle (aynı kitap,
% s. 150): 4/4 ölçüde, girişsiz; ezginin çatısı aynı, ritmi ve süslemesi farklı.
% Tekrarlar kaynaktaki gibi; sondaki "A.D.C." (her kıta için başa dön) yazılmadı. Tekrarda kıtanın 3. ve 4. dizesi söylenir:
% "Yardımcıdır bize kırklar yediler / Aman padişahım izin ver bize".
% Belirsiz: kaynakta hız yazmıyor, 84 varsayımdır.
% Giriş (çalgı)
|: fefg fgfe | edef efed | dcde dedc | cdef gfg2 |
fefg fgfe | edef efed | dcde dedc | c2cc c2c2 :|
% 1. dize, iki kez
|: z2cc c2c2 | d2cd e4 | fgfe d2f2 | e3f edc2 |
w: Si-vas-to-pol ö-nün-_de ya-_tan * ge-mi-ler * * * *
z2cc c2c2 | d2cd e4 | fgfe d2f2 | e3f edc2 |
w: Si-vas-to-pol ö-nün-_de ya-_tan * ge-mi-ler * * * *
% 2. dize, iki kez; arada bir çalgı ölçüsü
z2ff f2e2 | dccd e4 | c2ce dcBd | cdef gfg2 |
w: A-tar ni-zam to-_pu-_nu yer gök * i-_ni-_ler * * * * * *
z2ff f2e2 | dccd e4 | c2ce dcBd | c4 z4 :|
w: A-tar ni-zam to-_pu-_nu yer gök * i-_ni-_ler
`
  });

  add({
    id: 'sehzade-suleyman-marsi',
    group: 'Marşlar',
    title: 'Şehzade Sultan Süleyman Marşı',
    tip: 'Baştaki Si–La♯–Si adımını yavaş çalış: La♯\'te 4 ve 7 kapanır, 5 kalkar. Noktalı ritmi diri tut, uzun notaların ardındaki suslarda rahatça nefes al.',
    tipOther: 'Baştaki yarım ses inip geri çıkan üç notayı yavaş çalış. Noktalı ritmi diri tut, uzun notaların süresini ve ardındaki susu tam ver.',
    abc: String.raw`X:1
T:Şehzade Sultan Süleyman Marşı
C:Muallim Kâzım Uz (1873–1943) · Segâh, "Düştü vaktâ ki rahm-ı mâderden Osman âşikâr"
M:2/4
L:1/16
Q:1/4=96
K:G
% Kaynak: "Şehzade Sultan Süleyman, Segâh - Nim Sofyan, Muallim Kazım Bey", elle yazılmış tek sesli nota;
% B. Usta, "Mehter Musikisi, Bestekar Mehterler ve Türk Müziğine Katkıları" (yüksek lisans tezi, Hacettepe Üniversitesi, 2020),
% Ek 1, s. 151, açık erişim: https://openaccess.hacettepe.edu.tr/bitstreams/fcde70a1-a5f9-4e61-8518-0d151c36e446/download
% Telif: besteci 9 Ocak 1943'te öldü, ezgi serbest. Ansiklopedi aynı mısrayla başlayan marşı "Şehzade Osman Marşı" adıyla onun
% eserleri arasında sayıyor: https://kureansiklopedi.com/tr/detay/uz-ismail-kazim
% Söz yazarı saptanamadığı için söz yazılmadı.
% Ton: kaynaktaki gibi (karar sesi si); segâh makamının komalı si ve mi'si blokflütte düz alındı. Aktarım yok.
% Kaynakta sondan başa dönülür ve "SON" yazan 8. ölçüde bitirilir; burada dönüş yazılmadı.
% Kontrol: her ölçü büyütülerek iki kez okundu. İkinci bir yazılı nota bulunamadı.
% Belirsiz: kaynakta hız yazmıyor, dörtlük = 96 varsayımdır.
B3^A B3c | d6 z2 | (3d2e2d2 c2d2 | e6 z2 | e4 e2g2 | f3e d4 | B4 c3d | B6 z2 ::
B3c d4 | d6 z2 | ^c3d e3d | d6 z2 | d2g2 g4 | (d4 e4) | (d3e d3)c |1 B6 z2 :|2 (B4 e4) |:
e3e e4 | e6 z2 | d3e (f3e) | d6 z2 | d3g g4 | (d4 e4) | (d3e d3)c |1 (B4 e4) :|2 B6 z2 |:
d3c B4 | d3c B4 | e3d e3g | (f3e d4) | g3f (e3g) | (f3e) d2d2 | B3B c2d2 | B6 z2 :|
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
    title: 'Adım 6 · Küçük Hans',
    tip: 'Beş notayla bir şarkı. Yarımlık notaları sonuna kadar tut; nefesi dört ölçüde bir al.',
    abc: String.raw`X:1
T:Adım 6 · Küçük Hans
C:Alman çocuk şarkısı (Hänschen klein) · beş nota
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
    title: 'Adım 10 · Daha Dün Annemizin',
    tip: 'Fa\'dan Do\'ya sıçrarken sağ elin dört parmağını aynı anda kaldır; biri geç kalırsa arada başka bir ses duyulur.',
    abc: String.raw`X:1
T:Adım 10 · Daha Dün Annemizin
C:Fransız halk ezgisi (Ah! vous dirai-je, maman; Parla Parla Küçük Yıldız) · Fa majör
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
    tip: 'Noktalı sekizlik uzun, ardındaki onaltılık kısa: "tuuu-tu". Metronomu aç, vuruşu ayağınla say.',
    abc: String.raw`X:1
T:Adım 13 · Noktalı ritim: marş adımı
C:Alıştırma · noktalı sekizlik ve onaltılık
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

  // Famous melodies that suit the alto and pieces written for it (Händel's Op. 1 sonatas, Marcello), grouped by
  // difficulty (measured: notes and finger changes per second, share of pinched notes and forks), by composer
  // inside a group. Notes come from editions that are free to use, never from memory; each tune names its source.
  add({
    id: 'bach-air',
    group: 'Klasik · kolay',
    title: 'Bach · Air (BWV 1068)',
    tip: 'Uzun notalarda nefesi sonuna kadar eşit ver ki ses düşmesin. Otuzikilik notaları önce yarı hızda çalış.',
    abc: String.raw`X:1
T:Bach · Air (BWV 1068)
C:Johann Sebastian Bach (1685–1750) · 3. Orkestra Süiti BWV 1068
M:4/4
L:1/16
Q:1/4=56
K:C
% Kaynak: Mutopia Project, "Air ('on the G string')" BWV 1068, flüt ve gitar; Bach-Gesellschaft baskısından yeni
% uyarlama, dizen Mike Blackstock, lisans: Public Domain (https://www.mutopiaproject.org/ftp/BachJS/BWV1068/bach_air_bmv_1068/).
% Flüt partisinin ezgisi (asılda keman); gitar eşliği yok. Asıl ton re majör; alto flüte oturması için bir tam ton
% pes, do majöre aktarıldı. Süs notaları (küçük notalar) yazıldığı gibi; triller yalnız işaretli.
% Notalar kaynağın MIDI'siyle nota nota karşılaştırıldı.
|: !p!e16- | e2 af {e}dc Bc B4 {A}G4 | g8- g e(_BA) (d^c) gf | f8- f d(AG) (cB) (fe) |
e6 (^fg) c2 c/d/ e-e d(dc) | BA A/B/ c-c2 BA G8 :|
|: B4-B c/B/A/B/ G g6 _B2 | A2 a2-a gfe f4-f/ e/d/c/ BA | ^GA B3c d3e f4 e2 | dcBA (Bc/d/) c2 A8 |
c4-c edc a4-a2 g^f | e/d/g G2 (A3B/c/) B3A G4 | c6 (ed) d6 (fe) | e6 (gf) f8 |
G4-G Bdf fd e4-e f/g/ | c4-c eg_b a6 c2 | Bd f4 A2G2 d e/f/-f e2d | c/B/A2B (c2TB) c c8 :|
`
  });

  add({
    id: 'beethoven-7-senfoni',
    group: 'Klasik · kolay',
    title: 'Beethoven · 7. Senfoni, Allegretto (Op. 92)',
    tip: 'Aynı sesteki notaları uzun-kısa-kısa-uzun-uzun ritminde, çok yumuşak bir dille ayır; nefesin hiç kesilmesin. İkinci ezgide Re♯\'ten Mi\'ye geçerken yalnız 3. ve 4. parmaklarını kaldır.',
    abc: String.raw`X:1
T:Beethoven · 7. Senfoni, Allegretto (Op. 92)
C:Ludwig van Beethoven (1770–1827) · 7. Senfoni, la majör, op. 92, 2. bölüm, Allegretto
M:2/4
L:1/16
Q:1/4=66
K:Am
% Kaynak: Mutopia Project, "Symphony No. 7 in A Major, Op. 92 (Allegretto)", orkestra partisyonu; Litolff baskısından (Dover),
% dizen Stelios Samelis, lisans: Public Domain (https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=595).
% Temanın 24 ölçüsü (kaynakta 3-26, viyolanın üst sesi) ve ardından viyola ile çellonun karşı ezgisi (27-50). Baştaki iki
% ölçülük üflemeli akoru ve bölümün gerisi yok. Özgün ton la minör, aktarılmadı.
% Oktavlar: tema iki, karşı ezgi bir oktav tizden; kemanlar ikisini 51-74. ölçülerde tam bu oktavda birlikte çalar.
% Notalar kaynağın MIDI'siyle ve OpenScore'un partisyonuyla (lisans: CC0, https://github.com/MarkGotham/Hauptstimme) hem
% viyola hem keman partilerinden nota nota karşılaştırıldı.
!p!!tenuto!e4.e2.e2 | (.e4.e4) | !tenuto!e4.e2.e2 | (.e4.e4) |
!tenuto!e4.e2.^f2 | (.g4.g4) | !tenuto!g4.g2.g2 | g4z4 |
!tenuto!g4.g2.a2 | (.b4.b4) | !tenuto!^f4.f2.^g2 | (.a4.a4) |
!tenuto!e4.e2.e2 | (.e4.e4) | !tenuto!e4.^f2.^g2 | a4z4 |
!pp!!tenuto!=g4.g2.a2 | (.b4.b4) | !tenuto!^f4.f2.^g2 | (.a4.a4) |
!tenuto!e4.e2.e2 | (.e4.e4) | !tenuto!e4.^f2.^g2 | a4z4 |
!p!(c8 | B8) | {Bc}(d6cB) | (B2c2)c4 |
c6(cd) | (^d2e2).e2.e2 | {=de}(f6ed) | (d2e2)e4 |
(e8 | ^d8) | (=d2B^cd2ed) | (d2^c2)=c4 |
(c8 | B4c4) | {Bc}(d6cB) | .A2(AB.c2)(cd |
!pp!e8 | ^d8) | (=d2B^cd2ed) | (d2^c2)=c4 |
(c8 | B4c4) | {Bc}(d6cB) | A4z4 |]
`
  });

  add({
    id: 'beethoven-marmotte',
    group: 'Klasik · kolay',
    title: 'Beethoven · La Marmotte (Op. 52 No. 7)',
    tip: 'Dağ sıçanıyla kasaba kasaba gezen bir çocuğun şarkısı: sade ve biraz hüzünlü çal. Hiç çatal parmak yok; baştaki La–Re sıçrayışını temiz ve yumuşak başlat.',
    abc: String.raw`X:1
T:Beethoven · La Marmotte (Op. 52 No. 7)
C:Ludwig van Beethoven (1770–1827) · Op. 52 No. 7, söz: Goethe
M:6/8
L:1/16
Q:3/8=73
K:Dm
% Kaynak: OpenScore Lieder Corpus, "Marmotte", lc6491461 (MuseScore 6491461; IMSLP #47274'teki baskıdan dizen pental),
% lisans: CC0 (https://github.com/OpenScore/Lieder).
% Ses partisi, iki kıta (tekrarla); piyanonun kapanışı yok, sol elin oktavları alto flütün üstünde kalıyor.
% Asıl ton la minör; alto flüte oturması için tam dörtlü tiz, re minöre aktarıldı.
% Karşılaştırma 1: MuseScore 5182793 (CC0, mi minör); karşılaştırma 2: MuseScore 4724911 (CC0, fa minör). Ezgi aynı;
% 5182793'ün ses partisinde 11. ölçüdeki bir nota farklı (yanlış), aynı dizginin piyano partisi bu metinle aynı.
% Hız: kaynakta "Allegretto" yazıyor; 73, dizginin kendi çalma hızıdır (dörtlük = 110).
|: !p!A2 | d4d2 d4d2 | (e2f2)e2 d4d2 | e4e2 (f2e2)d2 | e6 A4A2 |
d4d2 d4d2 | (e2f2)e2 d4d2 | e4e2 A4A2 | d6 d4(de) |
f4f2 !sfz!g4g2 | a4a2 !sfz!g4g2 | (f2e2)d2 (f2e2)d2 | e6 e4(de) |
f4f2 !sfz!g4g2 | a4a2 !sfz!g4g2 | (f2e2)d2 (e2f2)e2 | d6 d4 :|
`
  });

  add({
    id: 'bishop-home-sweet-home',
    group: 'Klasik · kolay',
    title: 'Bishop · Home, Sweet Home',
    tip: 'Noktalı dörtlüğü tam say, ardındaki sekizlik kısa kalsın. Bağlı uzun notalar üç vuruş sürer: sonuna kadar tut, sonra yeni cümleye gir.',
    abc: String.raw`X:1
T:Bishop · Home, Sweet Home
C:Henry Rowley Bishop (1786–1855) · Clari operasından, 1823
M:4/4
L:1/8
Q:1/4=84
K:F
% Kaynak: OpenScore Lieder Corpus, "Home, Sweet Home" (lc6486038), CC0, dizen OpenScore gönüllüleri; dayandığı baskı:
% Goulding, D'Almaine & Co., Londra, "Fifth Edition". Birinci kıta ve nakarat; piyano ve öteki kıtalar yok.
% Baskıda 2/4 ve mi majördür; burada süreler iki katı, 4/4 ve fa majör. Sonda uzatma işaretli notanın trili ve küçük notaları yazılmadı.
% Bağlar baskıdaki hece bağlarıdır. Notalar baskının taramasıyla (https://archive.org/details/imslp-sweet-home-bishop-henry-rowley)
% gözle, OpenScore dizgisiyle nota nota karşılaştırıldı: 71 notanın hepsi aynı. Uygulamadaki bariton parçasından bu tona taşındı; taşırken her nota ve süre programla karşılaştırıldı.
F2 | (A3B) B3c | c3A A4 | (B3A) B2 G2 | A4- A2 FF |
(A3B) B3c | c4 A2 c2 | (B3A) B2 G2 | F4- F2 c2 |
(f3e) {e}d3c | c4 A2 c2 | (B3A) B2 G2 | A4- A2 c2 |
(f3e) {e}d3c | c4 A2 c2 | c2 B4 G2 | F8 |
c8 | !>(!(B4 G4)!>)! | !wedge!F4 !wedge!G4 | A4- A2 c2 |
(f3e) {e}d3c | (c4 A2) c2 | (c2 d2) B2 !fermata!G2 | F4- F2 |]
`
  });

  add({
    id: 'boccherini-menuet',
    group: 'Klasik · kolay',
    title: 'Boccherini · Menuet (Op. 11 No. 5)',
    tip: 'Dört on altılığı hafif çal, vurguyu peşinden gelen ölçü başına bırak; küçük çarpma notalarını önce atla, ezgi oturunca ekle. Fa♯\'te başparmak açık, 1 ve 2 kapalıdır.',
    abc: String.raw`X:1
T:Boccherini · Menuet (Op. 11 No. 5)
C:Luigi Boccherini (1743–1805) · Yaylı Beşli, mi majör, Op. 11 No. 5 (G. 275), Menuet
M:3/4
L:1/8
Q:1/4=92
K:C
% Kaynak: "Menuet, L. Boccherini", piyano baskısı, John Church & Co., Cincinnati, 1870-1884 arası, s. 3
% (https://archive.org/details/gml-cinci-22-bocch-minue), telif süresi dolmuş baskı; düzenleyenin adı yazılı değil.
% Menuet bölümünün tamamı, kaynaktaki tekrarlarla; triyo alınmadı.
% Baskının tonu la majör; küçük üçlü tiz, do majöre aktarıldı. İkinci bölümde üstteki uzun mi sesi (burada sol) yazılmadı,
% hareketli alt ses alındı. Trillerin bitiş notaları sonraki ölçünün başına çarpma olarak yazıldı.
% 16. ölçünün son vuruşu baskıda iki düz sekizlik; iki bağımsız dizgideki noktalı ritim alındı (4, 17 ve 18. ölçülerdeki gibi).
% Notalar baskıdan okundu ve CC0 lisanslı bir gitar dizgisiyle nota nota karşılaştırıldı (oktav dışında).
% O dizgi 17. ölçüyü bir kez yazıyor; baskıda, birinci bölümün 5-6. ölçüleri gibi, iki kez var (17 ve 18).
|: !p!(Pc'/b/c'/d'/) | .c'(c2e2g) | (gf)f2(Pf/e/f/g/) | .f(G2d2f) | (fe)e2!<(!(c'>a)!<)! |
{c}(g^f).f.fc'>a | {c}(g^f).f.fc'>a | {d}.b.g.ec'{b}Ta2 | {ga}g2z2 :|
|: _e>G | d.G.G.Gc>G | B.G.G.G_e>G | d.G.G.Gc>G | (BG)z2(Pc'/b/c'/d'/) |
!>!.c'(c2e2g) | (gf)f2(Pf/e/f/g/) | !>!.f(G2d2f) | (fe)e2f>d |
!<(!{F}(cB).B.Bf>d!<)! | cB.B.Bf>d | !>(!{G}.e.c.A.fTd2!>)! | {cd}c3z :|
`
  });

  add({
    id: 'borodin-polovec-dansi',
    group: 'Klasik · kolay',
    title: 'Borodin · Poloveç Dansları (Prens İgor)',
    tip: 'Uzun notayı düz tut, arkasından gelen ikili onaltılıkları telaşsız ona bağla. Ezgi 9. ölçüden başlayarak büyür, 11. ölçüde en tiz yerine varır ve yeniden sakinleşir.',
    abc: String.raw`X:1
T:Borodin · Poloveç Dansları (Prens İgor)
C:Aleksandr Borodin (1833–1887) · Prens İgor, 2. perde: genç kızların dansı
M:4/4
L:1/8
Q:1/4=76
K:C
% Kaynak: MuseScore 5838084, "Polovtsian Dance", lisans: CC0; dosya PDMX arşivinden: https://zenodo.org/records/15571083. Son bölüm (17-20. ölçü) Felix Blumenfeld'in
% (1863–1931) eski piyano düzenindeki biçimiyle: MuseScore 5276550, CC0. Yalnız ezgi alındı.
% Asıl ton la majör; burada do majör. İlk kaynakta süreler iki kat uzun yazılmış, burada asıldaki gibi sekizlik ve onaltılık.
% Notalar Blumenfeld'in düzeniyle ve üçüncü bir dizgiyle (MuseScore 5912041) ölçü ölçü karşılaştırıldı; onlardaki çarpma notalar yazılmadı.
!p!(dd a2- ag/a/ fe/d/ | e/f/g- g2-) (ga ed/c/ | AA d2- de dc/B/ | c/B/A- A2-) (AB ce |
dd a2- ag/a/ fe/d/ | e/f/g- g2-) (ga ed/c/ | AA d2- de dc/B/ | c/B/A- A2-) (AB ce |
!mf!dd f2- fg fe/d/ | e/f/g- g2-) (g^g =ge | !<(!^gg c'2-!<)! !f!c'd' c'_b/^g/ | =g/f/e- e2-) (ef gf/e/ |
dd f2- fg fe/d/ | c/d/e- e2-) (ef ec | dd a2- ag/a/ fe/d/ | e6- e) z |
!p!(dd a2- ag/a/ fe/d/ | e/f/g- g2-) (gg/a/ gf/e/ | AA d2- dd/e/ dc/B/ | c/B/A- A2-) (Ag/a/ gf/e/ |
!<(!dd!<)! !>(!f2- fg fe/d/!>)! | e/d/c- c2- c3) z |]
`
  });

  add({
    id: 'brahms-ninni',
    group: 'Klasik · kolay',
    title: 'Brahms · Ninni (Wiegenlied)',
    tip: 'Ninni gibi yumuşak ve bağlı çal: az nefes ver, dili "du" diye hafif kullan; en pes Fa\'da bütün delikleri sıkıca kapat.',
    tipOther: 'Ninni gibi yumuşak ve bağlı çal; üç vuruşun ilkine hafifçe yaslan, sallanma oradan gelir. Baştaki iki kısa notayı acele ettirme, uzun notaya doğru taşı.',
    abc: String.raw`X:1
T:Brahms · Ninni (Wiegenlied)
C:Johannes Brahms (1833–1897) · Op. 49 No. 4
M:3/4
L:1/8
Q:1/4=63
K:F
% Kaynak: Mutopia Project, "Wiegenlied" Op. 49 No. 4, ses ve piyano; Indiana Üniversitesi'ndeki eski baskıdan,
% lisans: Public Domain (https://www.mutopiaproject.org/ftp/BrahmsJ/O49/Wiegenlied/).
% Şarkının ezgisi; piyanonun girişi ve eşliği yok. İki kıtanın ezgisi aynı, burada bir kez.
% Asıl ton mi bemol majör; alto flüte oturması için bir tam ton tiz, fa majöre aktarıldı.
% Süs notaları kaynaktaki gibi. Notalar kaynağın MIDI'siyle nota nota karşılaştırıldı.
!p!AA | c3 A A2 | c2 z2 (Ac) | f2 e3 d | (d2 c2) (GA) | B2 G2 (GA) | B2 z2 (GB) | (ed) c2 e2 |
f2 z2 FF | f4 dB | c4 AF | B2 c2 d2 | {A}c4 FF | f4 dB | c4 AF | (B2 {cB}A2) G2 | F4 z2 |]
`
  });

  add({
    id: 'charpentier-te-deum',
    group: 'Klasik · kolay',
    title: 'Charpentier · Te Deum: Prelüdün nakaratı (H. 146)',
    tip: 'Eurovision yayınlarının açılışından tanıdığın ezgi. Ölçüde iki geniş vuruş say, dörtlükleri birbirinden hafifçe ayır; sondaki trili ağır başlatıp uzun notaya bağla.',
    abc: String.raw`X:1
T:Charpentier · Te Deum: Prelüdün nakaratı (H. 146)
C:Marc-Antoine Charpentier (1643–1704) · yaklaşık 1690
M:2/2
L:1/8
Q:1/2=66
K:D
% Kaynak: MuseScore, "Te Deum, Preludium" (44378), CC0; PDMX arşivi: https://zenodo.org/records/15571083.
% Prelüdün trompetlerle çalınan nakaratı, tekrarıyla; aradaki bölümler (couplet) yok. Burada re majör, eserin kendi tonu.
% İki ayrı dizgiyle (MuseScore 158397 ve 4874258) nota nota karşılaştırıldı: aynı. Uygulamadaki trompet parçasından bu tona taşındı; taşırken her nota ve süre programla karşılaştırıldı.
|: !f!A2 | d2 de f2 d2 | a4 f3 f | g2 ag fg a2 | edef e2 A2 |
d2 de f2 d2 | a4 f3 f | gafg !trill!e3 d | d6 :|
`
  });

  add({
    id: 'chopin-nokturn',
    group: 'Klasik · kolay',
    title: 'Chopin · Noktürn (Op. 9 No. 2)',
    tip: 'Her cümleyi tek nefeste bağlı çal, uzun notayı şarkı söyler gibi büyütüp sakince bırak. Küçük süs notalarını önce atla; pes Sol♯\'te 1\'den 5\'e kadar kapalı, 6\'da yalnız büyük delik kapanır.',
    abc: String.raw`X:1
T:Chopin · Noktürn (Op. 9 No. 2)
C:Frédéric Chopin (1810–1849) · Noktürn, mi bemol majör, Op. 9 No. 2
M:12/8
L:1/8
Q:3/8=44
K:C
% Kaynak: "Under thy window, Nocturne", piyano baskısı, gözden geçiren Hans von Bülow (1830–1894), Kunkel Brothers, St. Louis 1899,
% s. 3-4 (https://archive.org/details/b89739619), telifsiz (Public Domain Mark).
% Üst ses; sade biçim: 1-4. ölçüler tekrarlı, ikinci dolap baskının 8. ölçüsü, sonra 9-12. ölçüler ve yeniden 1-4. ölçüler.
% Baskıdaki 5-7. ve 13-16. ölçüler aynı ezginin bol süslü çeşitlemeleridir; onların yerine ezginin sade hâli yazıldı.
% Asıl ton mi bemol majör; küçük üçlü pes, do majöre aktarıldı. 12. ölçüdeki çift seslerin üst notası alındı.
% Notalar baskıdan okundu ve CC0 lisanslı bir piyano dizgisiyle nota nota karşılaştırıldı.
!p!G |: (e3- e d e d3 c2) G | (e2 A {_BA^GA}a2 e g3 f2) e | (d3 e2 B c3 A3) |1 (G .b) (a g/f/e/f/) (A/B/ c3) z2 G :|2
(G .b) (a g/f/e/f/) {f}(A/B/ c3-) c (B c) || (d3 e2 d) (d3 A3) | !pp!c c c (c B/c/d3/4) (c/4 c3 G3) |
!f!(g3 ^f2 e d3 B3 | c3 B A B G) ^G G A A B | !p!(e3- e d e d3 c2) G | (e2 A {_BA^GA}a2 e g3 f2) e |
(d3 e2 B c3 A3) | (G .b) (a g/f/e/f/) (A/B/ c3) z2 |]
`
  });

  add({
    id: 'cottrau-santa-lucia',
    group: 'Klasik · kolay',
    title: 'Cottrau · Santa Lucia (Napoli barkarolü)',
    tip: 'Kayık gibi sallanan bir barkarol: ölçünün ilk vuruşuna hafifçe yaslan. Kıtada noktalı sekizliğin ardındaki onaltılık kısa ve hafif olsun; nakarat daha tiz ve daha güçlü başlar.',
    abc: String.raw`X:1
T:Cottrau · Santa Lucia (Napoli barkarolü)
C:Napoli halk ezgisi, yay. Teodoro Cottrau (1827–1879)
M:3/4
L:1/8
Q:1/4=104
K:F
% Kaynak: "Funiculi Funicula and Santa Lucia, Mandoline or Violin", düz. Domenico Tipaldi, A. Cortada & Co., New York 1886;
% Library of Congress taraması (archive.org), telif süresi dolmuş baskı. Giriş kadansı alınmadı, yalnız şarkının ezgisi yazıldı.
% Baskı 3/8'liktir; burada bütün süreler iki katına çıkarılıp 3/4 yazıldı. Baskıda iki kez yazılı kıta burada tekrar işaretiyle.
% Baskı nakaratın yalnız ikinci dolabını verir; birinci dolap ve son ölçü PDMX derlemesinden (4677710, kamu malı) alındı.
% Baskı, PDMX'teki üç ayrı dizgi ve J. B. Chatterton'ın eski arp baskısıyla nota nota karşılaştırıldı. Burada fa majör.
% Uygulamadaki mandolin parçasından bu tona taşındı; taşırken her nota ve süre programla karşılaştırıldı.
|: !mf!c2 c3 f | f>e e4 | B2 B3 d | d>c c4 |
A2 d3 c | c>=B _B4 | B2 A2 G2 | d2 c4 ::
!f!a2 g2 f2 | e>d g4 | !p!g2 f2 d2 | =B>c f4 |
(af) (fc) (cA) | (Bg) !>!g4 |1 g2 d3 e | g2 f4 :|2 g2 !fermata!a3 g | g2 f4 |]
`
  });

  add({
    id: 'caykovski-kugu-golu',
    group: 'Klasik · kolay',
    title: 'Çaykovski · Kuğu Gölü Teması (Op. 20 No. 10)',
    tip: 'Baştaki uzun Mi\'yi düz ve sakin tut, arkasından gelen dört notayı tek nefeste bağla. En pes Fa\'da bütün delikleri sıkıca kapat ve çok yumuşak üfle.',
    tipOther: 'Baştaki uzun notayı düz ve sakin tut, arkasından gelen dört kısa notayı birbirine bağla. 9. ölçüden başlayarak ses dalga dalga büyüyüp söner; her dalga bir öncekinden biraz daha güçlü olsun.',
    abc: String.raw`X:1
T:Çaykovski · Kuğu Gölü Teması (Op. 20 No. 10)
C:Pyotr İlyiç Çaykovski (1840–1893) · Kuğu Gölü, 2. perde başındaki Sahne (Scène)
M:4/4
L:1/8
Q:1/4=80
K:Am
% Kaynak: MuseScore, "Moderato (Swan Lake Theme)", piyano düzenlemesi, dizen Hinci, lisans: CC0
% (https://musescore.com/user/29637645/scores/6298718; dosya PDMX arşivinden: https://zenodo.org/records/15571083).
% Obuanın solosu ve temanın bütün orkestrayla dönüşü (kaynakta 2-26. ölçüler); arpla açılan ilk ölçü ve temadan
% sonraki hızlanan bölüm yok. Özgün ton si minör; arızasız ve alto flütte rahat olsun diye la minöre, tam bir ses aşağı
% aktarıldı. Temanın dönüşünü asılda kornolar bir oktav pesten çalar; burada obuanın oktavında yazıldı.
% Notalar kaynakla ve bir üflemeli orkestra dizgisiyle (MuseScore 5969235, CC0) nota nota; notalar, bağlar ve nüanslar
% ilk baskı partisyonun taramasıyla (Moskova, P. Jurgenson, 1895; archive.org,
% imslp-lake-ballet-op20-tchaikovsky-pyotr) ölçü ölçü karşılaştırıldı.
!p!e4 (ABcd) | (e3c) (e3c) | (e3A) (cAFc) | A4-A(dcB) |
e4 (ABcd) | (e3c) (e3c) | (e3A) (cAFc) | A6 A2 |
!<(!(B2c2d2) (e!<)!f) | !>(!(g3fe2) (f!>)!g) | !<(!(a3gf2) (g!<)!a) | !>(!(b3a) (ecB!>)!A) |
!<(!(B2c2d2) (e!<)!f) | !>(!(g3fe2) (f!>)!g) | !<(!(a3gf2) (ga) | (_b3fd2) (f!<)!_b) |
!f!(b3^f) (b3e) | !ff!e4 ABcd | e3c e3c | e3A cAFc |
A4-AdcB | e4 ABcd | e3c e3c | e3A cAFc | A8 |]
`
  });

  add({
    id: 'caykovski-tatli-ruya',
    group: 'Klasik · kolay',
    title: 'Çaykovski · Tatlı Rüya (Op. 39 No. 21)',
    tip: 'Her iki ölçüyü tek nefeste, konuşur gibi yumuşak söyle; noktalı ritmi acele ettirme. Mi\'den La\'ya inerken 2, 3, 4 ve 5. parmaklar aynı anda kapanır; bu adımı önce yavaş çalış.',
    abc: String.raw`X:1
T:Çaykovski · Tatlı Rüya (Op. 39 No. 21)
C:Pyotr İlyiç Çaykovski (1840–1893) · Çocuk Albümü, Op. 39, no. 21, "Douce rêverie"
M:3/4
L:1/8
Q:1/4=80
K:C
% Kaynak: MuseScore, "Children's Album - P. I. Tchaikovsky Op. 39", piyano, lisans: CC0
% (MuseScore 5329984; dosya PDMX arşivinden: https://zenodo.org/records/15571083). Parçanın tamamı, özgün do majör tonunda.
% Piyanonun sağ elindeki ezgi; 17-21 ve 25-29. ölçülerde ezgi sol eldedir, alto flüte sığsın diye bir oktav tizden yazıldı.
% Notalar kaynakla nota nota, eski bir baskıyla (New York, G. Schirmer, 1904, A. Ruthardt; archive.org, albumforyoungtwe00tcha)
% ölçü ölçü karşılaştırıldı: fark yok. "Biraz daha kuvvetli" (poco più f) yerine mf yazıldı.
!p!(c2d2e2) | (!>!e>A)A4 | !<(!(d2e2f2) | (!>!f>B)!<)!B4 |
!mf!(A2g2f2) | !>(!(e>d)!>)!d4 | !p!(^F2e2d2) | (!>!c>B)B2(AG) |
(c2d2e2) | (!>!e>A)A4 | !<(!(d2e2f2) | (!>!f>B)!<)!B4 |
!f!(f2g2a2) | !>!a2(gde2) | !p!(f2ed)(AB | c6) |
!mf!(d2B2G2) | (!>!G>^F)F4 | (A2c2^f2) | (!>!e>d)d4 |
!>!g2!>!^f2!>!=f2 | !>!g2!>!^f2!>!e2 | !>(!(d2^c2=c2) | B2-(B>A)!>)!A2 |
!mf!(d2B2G2) | (!>!G>^F)F4 | (A2c2^f2) | (!>!e>d)d4 |
!>!g2!>!^f2!>!=f2 | !>!g2!>!^f2!>!e2 | !>(!(d2^c2=c2) | c2-(c>B)!>)!B2 |
!p!(c2d2e2) | (!>!e>A)A4 | !<(!(d2e2f2) | (!>!f>B)!<)!B4 |
!mf!(A2g2f2) | !>(!(e>d)!>)!d4 | !p!(^F2e2d2) | (!>!c>B)B2(AG) |
(c2d2e2) | (!>!e>A)A4 | !<(!(d2e2f2) | (!>!f>B)!<)!B4 |
!f!(f2g2a2) | !>!a2(gde2) | !p!(f2ed)(AB | c6) |]
`
  });

  add({
    id: 'caykovski-uyuyan-guzel-valsi',
    group: 'Klasik · kolay',
    title: 'Çaykovski · Uyuyan Güzel Valsi (Op. 66)',
    tip: 'Uzun notaları üç vuruş boyunca dolu tut, kısa notaları hafif bırak. Si♭ çatal parmaktır (5 açık, 6 ve 7 kapalı): La\'ya inerken 5 kapanır, 6 ve 7 açılır; bu adımı yavaş çalış.',
    abc: String.raw`X:1
T:Çaykovski · Uyuyan Güzel Valsi (Op. 66)
C:Pyotr İlyiç Çaykovski (1840–1893) · Uyuyan Güzel balesi, Op. 66, 1. perde, no. 6, "Valse"
M:3/4
L:1/8
Q:3/4=63
K:Bb
% Kaynak: MuseScore, "Valse, no. 6 from The Sleeping Beauty, op. 66", Sergei Rachmaninoff'un dört el piyano düzenlemesi
% (primo), lisans: CC0 (MuseScore 5974179; dosya PDMX arşivinden: https://zenodo.org/records/15571083).
% Valsin ana teması, iki yarısıyla: kaynakta 42-73. ölçüler; giriş ve sonraki bölümler yok. Özgün ton si♭ majör, aktarılmadı;
% oktav değişikliği yok. Kısa çalınan notalar kaynaktaki gibi; mf ve 31. ölçüdeki azalma ikinci dizgiden.
% Notalar aynı düzenlemenin iki ayrı dizgisiyle (MuseScore 4292671, Public Domain; 4014186, CC0) ve Juin Hong'un üflemeli
% beşlisi düzenlemesindeki klarnet partisiyle (MuseScore 5915557, CC0) nota nota karşılaştırıldı.
!mf!B6 | A6 | B4 .G2 | A2B2 .G2 |
A4c2 | d4 .=B2 | c6- | c6 |
f6 | =e6 | e4 .c2 | e2d2 .c2 |
g4 .f2 | e4 .d2 | d2c2=B2 | .c2G2A2 |
B6 | A6 | B4 .G2 | A2B2 .G2 |
A4 .c2 | c4 .=B2 | c6- | c6 |
d4e2- | e2=e4 | g4f2- | f2a4 |
b4a2- | a2g4 | f2!>(!=efa!>)!g | fd3z2 |]
`
  });

  add({
    id: 'dede-efendi-gulnihal',
    group: 'Klasik · kolay',
    title: 'Dede Efendi · Yine Bir Gülnihal',
    tip: 'Üç vuruşta döner gibi çal: ilk vuruşa hafifçe yaslan, uzun sesleri sonuna kadar tut. Bir kez geçen tiz Mi\'de başparmak yarım açık kalsın; zor gelirse o iki ölçüyü bir oktav pes çal.',
    abc: String.raw`X:1
T:Dede Efendi · Yine Bir Gülnihal
C:Hammamizade İsmail Dede Efendi (1778–1846) · Rast şarkı, söz ve müzik
M:3/4
L:1/8
Q:1/4=150
K:C
% Kaynak: MEB, Müzik Dersi 9. Sınıf Öğretmen Kılavuz Kitabı, s. 100-101 ("Beste ve Güfte: Hamâmîzâde İsmail Dede Efendi",
% dörtlük = 150), https://tymm.meb.gov.tr/assets/pdf/muzik-dersi-9sinif-ogretmen-kilavuz-kitabi_20260930_183933_988.pdf
% Telif: söz de müzik de Dede Efendi'nin; 1846'da öldü, ikisi de serbest. Kitaptan yalnız tek sesli ezgi ve sözler okundu.
% Ton: kaynakta karar sol; burada tam dörtlü tiz, karar do (kaynak, alto flütün en pes sesinin altına iner).
% Makam: Rast'ın üçüncü sesi (segâh, kaynakta si) aslında çok az pestir; burada kaynaktaki gibi düz yazıldı.
% Karşılaştırma: SymbTr (MTG), rast--sarki--semai--yine_bir_gulnihal--dede_efendi, https://github.com/MTG/SymbTr. Sözlü
% bölüm aynı; orada birkaç uzun sesin yerine küçük iniş (re yerine re-do-si) ve bölüm sonlarında sus var, ara nağme başka.
% Ara nağme
|: G2 c2 c2 | c2 e2 e2 | e2 f2 ^f2 | g4 ga | f4 fg | e4 ef | d2 df ed |1 dc BA G2 :|2 c4 z2 |:
% Şarkı
c4 e2 | d6 | (G2 A2) B2 | c6 | c4 e2 | d6 |1 (G2 A2) B2 | c4 z2 :|2 (d2 e2) f2 | e4 z2 |:
w: Yi-ne bir gül-_ ni-hal al-dı bu gön-_ lü-mü gön-_ lü-mü
w: Gör-me-dim kim-_ se-de böy-le bir dil-_ ru-ba dil-_ ru-ba
(f4 a2) | g6 | (d2 e2) f2 | e6 | c4 e2 | d6 |1 (G2 A2) B2 | (c2 d2 e2) :|2 (G2 A2) B2 | c4 z2 |:
w: Sim-_ ten gon-_ ca fem bî-be-del ol * gü-zel * * ol * gü-zel
w: Böy-le kaş böy-_ le göz böy-le el böy-_ le yüz * * böy-_ le yüz
(c'2 b2) a2 | (c'2 b2 a2) | (^g2 a2) b2 | a6 | (c'2 b2) a2 | (c'2 b2 a2) |1 e'4 e'2 | e'6 :|2 (^g2 a2) b2 | a4 z2 |:
w: Â-_ te-şin * * ruh-_ le-ri yak-_ tı bu * * gön-lü-mü gön-_ lü-mü
w: Â-_ şı-kın * * bağ-_ rı-nı üz-_ me-ğe * * göz sü-zer göz * sü-zer
f4 a2 | g6 | (d2 e2) f2 | e6 | c4 e2 | d6 |1 (G2 A2) B2 | (c2 d2 e2) :|2 (G2 A2) B2 | c4 z2 |]
w: Pür e-da pür * ce-fa pek kü-çük pek * gü-zel * * pek * gü-zel
w: El a-man pek * ya-man her za-man ol * gü-zel * * ol * gü-zel
`
  });

  add({
    id: 'dvorak-annemin-ogrettigi',
    group: 'Klasik · kolay',
    title: 'Dvořák · Annemin Öğrettiği Şarkılar (Op. 55 No. 4)',
    tip: '3. ölçüde ezgi bir oktav aşağı atlar: iki sesi de aynı yumuşaklıkta çal. İkinci kıtada aynı yere üç hızlı notayla (üçleme) varılır; onları sonrakine hafifçe bağla.',
    abc: String.raw`X:1
T:Dvořák · Annemin Öğrettiği Şarkılar (Op. 55 No. 4)
C:Antonín Dvořák (1841–1904) · Çingene Ezgileri, 1880
M:2/4
L:1/8
Q:1/4=50
K:F
% Kaynak: Mutopia Project, "Als die alte Mutter" (Mutopia-2006/12/18-584), dizgi Daniel Johnson, CC0; dayandığı baskı:
% The University Society, 1904. Ses partisinin iki kıtası; piyanonun girişi, dört ölçülük arası ve kapanışı yok.
% Asıl ton re majör; burada fa majör. Kaynakta piyano 6/8, ses 2/4 yazılıdır. Notalar kaynağın MIDI dosyasıyla nota nota
% (süreler 2/3 oranında), ezgi ayrıca Maud Powell'ın keman düzenlemesiyle (Breitkopf & Härtel, New York 1917;
% https://archive.org/details/imslp-songs-op55-dvok-antonn) gözle karşılaştırıldı. Uygulamadaki bariton parçasından bu tona taşındı; taşırken her nota ve süre programla karşılaştırıldı.
!p!f2 (ed) | f2 (ed) | (fb2B) | B2 z2 |
e2 (dc) | e2 (dc) | (ea2A) | A2 z2 |
!<(!d2 d2 | (ef) (ga)!<)! | !f!!>(!(b3e)!>)! | e3 z |
!>(!f3 f | e2 d2!>)! | !p!c4 | c2 z2 |
!p!f2 (ed) | f2 (ed) | ((3f/g/a/ b2B) | B2 z2 |
e2 (dc) | e2 (dc) | ((3e/f/g/ a2A) | A2 z2 |
!<(!d2 d2 | (ef) (ga)!<)! | (b4 | a2) g2 |
!f!^f3 f | (a2 g=f) | e2 e2 | (ge) (dB) |
!pp!{AB}c4 | c2 z2 |]
`
  });

  add({
    id: 'dvorak-largo',
    group: 'Klasik · kolay',
    title: 'Dvořák · Largo (Yeni Dünya Senfonisi)',
    tip: 'Çok ağır ve yumuşak çal, iki ölçüde bir nefes al. Si♮ çatal parmaklıdır (4 açık, 5 ve 6 kapalı); La–Si geçişini ayrıca çalış.',
    abc: String.raw`X:1
T:Dvořák · Largo (Yeni Dünya Senfonisi)
C:Antonín Dvořák (1841–1904) · 9. Senfoni Op. 95, 2. bölüm
M:4/4
L:1/16
Q:1/4=52
K:G
% Kaynak: Mutopia Project, "Symphony No. 9 in E minor" Op. 95, orkestra; N. Simrock 1894 baskısından, dizen Keith OHara,
% lisans: CC BY-SA 3.0 (https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=1793).
% İngiliz kornosunun ünlü solosu (7-18. ölçüler) ve klarnetin yankısı (19-21. ölçüler); eşlik akorları yok.
% Asıl ton re bemol majör; alto flüte oturması için artık dörtlü tiz, sol majöre aktarıldı (duyulan sese göre).
% Notalar kaynağın MIDI'siyle nota nota karşılaştırıldı.
!p!(B3d d4 B3A G4) | (A3B d3B A8) | (B3d d4 B3A G4) | (A2B2 A3G G8) |
!<(!(e3g g4) (f2d2 e4) | (e2g2 f2d2 e8)!<)! | !<(!(e3g g4) (f2d2 e4) | (e2g2 f2d2 e8)!<)! |
!pp!(B3d d4 B2A2 G4) | (A3B d3B A8) | !<(!(B3d d4 g3a b4)!<)! | !f!(a3g a2e2 g8) |
!pp!(a3g a2e2 g8) | (a6g2 a4e4 | g16) |]
`
  });

  add({
    id: 'elgar-pomp',
    group: 'Klasik · kolay',
    title: 'Elgar · Pomp and Circumstance No. 1',
    tip: 'Ağır ve geniş çal, uzun notaları sonuna kadar tut; nefesi suslarda ve cümle sonlarında al. 15. ölçüde tiz Do\'dan tiz Si\'ye inerken yalnız 5\'i, tiz La\'ya inerken 4\'ü de kapat; başparmak deliği hep yarım açık kalsın.',
    tipOther: 'Ağır ve geniş çal, uzun notaların süresini tam ver. Doruk 15. ölçüdeki tiz notalardır; sesi oraya doğru yavaş yavaş büyüt.',
    abc: String.raw`X:1
T:Elgar · Pomp and Circumstance No. 1
C:Edward Elgar (1857–1934) · Pomp and Circumstance, Marş No. 1, Op. 39, 1901; triyo ezgisi
M:C
L:1/8
Q:1/4=76
K:G
% Kaynak: "Land of Hope and Glory", şarkı, söz Arthur C. Benson (1862–1925), müzik Edward Elgar, Boosey & Co., New York, "No. 2 in C",
% Copyright 1902; 1902 şarkısının sonraki bir baskısı (https://archive.org/details/SM002155), kütüphane kaydına göre kamu malı (Public domain).
% Nakaratın ilk gelişi (Molto maestoso, "Land of Hope and Glory, Mother of the Free..."), s. 3-4, ses partisi, 20 ölçü.
% Bu ezgi marşın triyosudur; Elgar şarkıda bazı uzun notaları sözler için ikiye bölmüş, cümle sonlarına sus koymuştur. Söz yazılmadı.
% Asıl ton (şarkıda) do majör; tam beşli tiz, marştaki triyonun tonu olan sol majöre aktarıldı.
% Notalar baskıdan iki kez okundu ve marşın orkestra partisyonundaki triyonun birinci kemanlarıyla (Boosey 1902 dizgisi, Dover'ın aynen basımı)
% nota nota karşılaştırıldı; ayrılan yerler yalnız şarkının sözler için böldüğü ya da geciktirdiği notalardır.
!p!g3 g (fg) a2 | e4 d3 z | c c3 (Bc) d2 | A8 |
z2 !<(!B2 ^c d2 !<)!e | !>(!a4 !>)!d4- | d2 g g (g f2) e | d8 |
!<(!g2 g2 (f g2) a | e4 d4 | c2 c2 (Bc) d2 | !<)!A6 z2 |
B3 B (^c d2) e | a4 d4 | !f!c'2 c'2 (c' b2) a | b8 |
e3 e (f g2) a | d4 g4 | G2 G2 (c B2) A | G6 z2 |]
`
  });

  add({
    id: 'amazing-grace',
    group: 'Klasik · kolay',
    title: 'Geleneksel · Amazing Grace',
    tip: 'Her cümle ölçünün son vuruşunda başlar: ilk notayı hafif al, ağırlığı sonrakine bırak. En tiz nota ortadadır ve beş vuruş sürer; sesi oraya doğru büyüt.',
    abc: String.raw`X:1
T:Geleneksel · Amazing Grace
C:Geleneksel · Amerikan ilahi ezgisi "New Britain", 1829'dan beri basılı
M:3/4
L:1/8
Q:1/4=72
K:C
% Kaynak: MuseScore, "Amazing Grace" (28992), kamu malı işareti; PDMX arşivi: https://zenodo.org/records/15571083.
% Ezgi anonimdir. Kaynakta sol majör; burada do majör. Bağlar şarkının hecelerine göre. İki ayrı dizgiyle (MuseScore 1288711 ve
% 5046708) karşılaştırıldı: ezgi aynı; onlarda bazı ölçülerde iki sekizlik yerine üçleme var. Uygulamadaki trompet parçasından bu tona taşındı; taşırken her nota ve süre programla karşılaştırıldı.
!mf!G2 | c4 (ec) | e4 d2 | c4 A2 | G4 G2 |
c4 (ec) | e4 d2 | g6- | g4 e2 |
(g3 e) (ge) | c4 G2 | (A3 c) (cA) | G4 G2 |
c4 (ec) | e4 d2 | c6- | c4 |]
`
  });

  add({
    id: 'when-the-saints',
    group: 'Klasik · kolay',
    title: 'Geleneksel · When the Saints Go Marching In',
    tip: 'Cümleler bir sustan sonra başlar: ilk vuruşu içinden say, üç notayla yürüyerek uzun notaya var. Uzun notaları sonuna kadar tut; neşesi düzenli yürüyüşünden gelir.',
    abc: String.raw`X:1
T:Geleneksel · When the Saints Go Marching In
C:Geleneksel · Amerikan ilahisi
M:4/4
L:1/4
Q:1/4=160
K:F
% Kaynak: MuseScore, "Oh When the Saints" (93548), kamu malı işareti; PDMX arşivi: https://zenodo.org/records/15571083.
% Ezgi anonimdir. Kaynakta sol majör; burada fa majör. İki ayrı dizgiyle (MuseScore 137774 ve 5914201) karşılaştırıldı: notalar aynı,
% yalnız uzun notaların süresi değişiyor. Uygulamadaki trompet parçasından bu tona taşındı; taşırken her nota ve süre programla karşılaştırıldı.
|: !f!z F A B | c4- | c F A B | c4- |
c F A B | c2 A2 | F2 A2 | G4- |
G A A G | F3 F | A2 c2 | c B3- |
B B A B | c2 A2 | F2 G2 | F4 :|
`
  });

  add({
    id: 'giordani-caro-mio-ben',
    group: 'Klasik · kolay',
    title: 'Giordani · Caro mio ben',
    tip: 'Ağır ve bağlı bir arya: noktalı sekizlikleri tam say, ardından gelen onaltılık kısa ama yumuşak olsun. Uzun suslarda saymayı sürdür, yeni cümleye tam zamanında gir.',
    abc: String.raw`X:1
T:Giordani · Caro mio ben
C:Giuseppe Giordani (1751–1798) adıyla bilinir · Arya, 1780'ler
M:4/4
L:1/8
Q:1/4=56
K:Bb
% Kaynak: Mutopia, "Caro Mio Ben", dizgi: Peter Chubb, lisans: CC0 1.0; kaynağı Boosey & Hawkes baskısı, 1903
% (https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=22). Ses partisinin tamamı; piyanonun girişi, kapanışı ve ortadaki bir ölçülük
% arası yok. Kaynakta re majör; burada si bemol majör. Sona yakın uzatmalı notadaki süsleme kadansı alınmadı. Mutopia'nın MIDI
% dosyasıyla ve ayrı bir dizgiyle ("24 Arie antiche" sürümü, MuseScore 5906200) nota nota karşılaştırıldı.
% Uygulamadaki bariton parçasından bu tona taşındı; taşırken her nota ve süre programla karşılaştırıldı.
!p!b2 a3/2g/ | f4 g2 f3/2e/ | d4 e2 dc | f4 (B2 {cB}A)B |
(d2 c2) z4 | z4 g2 f3/2e/ | d4 e2 dc | (fb)(Be) (d2 c3/2)B/ |
B4 z4 | z4 f2 ga | !<(!g4 g2 ab!<)! | a4 !f!!>!c'2 ba |
(g=e)(fb) a2 (g3/2f/) | f4 g2 f3/2e/ | d2 z2 f2 ed | (d2 c2) b2 =ee |
(!fermata!f4 b2) a3/2g/ | f4 g2 f3/2e/ | d4 e2 dc | (fb)(Be) (d2 c3/2)B/ |
B4 !p!{ef}g2 f3/2e/ | d2 z2 {ef}g2 f3/2e/ | d2 z2 b2 ag | (!fermata!f4 b2) z2 |
d4 c3 B | B4 |]
`
  });

  add({
    id: 'gluck-kutsal-ruhlar',
    group: 'Klasik · kolay',
    title: 'Gluck · Kutsal Ruhların Dansı (Orfeo)',
    tip: 'Çok sakin ve bağlı çal, dörtlükler tül gibi kaysın; nefesi cümle sonlarında al. Pes Fa♯\'te başparmak ve 1\'den 6\'ya kadar kapalı, 7\'de yalnız büyük delik kapanır; bu notaya çok hafif üfle.',
    abc: String.raw`X:1
T:Gluck · Kutsal Ruhların Dansı (Orfeo)
C:Christoph Willibald Gluck (1714–1787) · Orfeo ed Euridice, 2. perde, Bale
M:3/4
L:1/8
Q:1/4=66
K:G
% Kaynak: "Orpheus", orkestra partisyonu, yayıma hazırlayan Alfred Dörffel (1821–1905), C. F. Peters, Leipzig, s. 77, No. 29 Ballet
% (https://archive.org/details/orpheusoperindre00gluc), telif süresi dolmuş baskı.
% Menuetin tamamı (28 ölçü), kaynaktaki tekrarlarla; ezgi birinci kemandadır. Re minör flüt solosu (No. 30) alınmadı.
% Asıl ton fa majör; bir tam ses tiz, sol majöre aktarıldı.
% 4, 12 ve 24. ölçülerde küçük basılmış uzun çarpma notaları, dönemin çalışına uygun olarak gerçek değerleriyle yazıldı.
% Notalar baskıdan okundu ve telifsiz bir dizgiyle nota nota karşılaştırıldı.
|: !p!d2 (Bcdg) | (g2 f2 e2) | d2 (edcd) | (c2 B2) A2 |
.g z .B z .e z | !sfz!(d2 F2 G2) | (Ac) B2 (AG) | G6 :|
|: b2 (gabc') | (b2 a2 g2) | f2 (gfed) | (d2 ^cB A2) |
(defgfg) | (f2 e2 d2) | (^cegaga) | (g2 f2 e2) |
!<(!(a4 b2 | ^c'4 d'2)!<)! | !f!ab d2 Te2 | !>(!d6-!>)! | !p!d2 (B=cdg) |
(g2 f2 e2) | d2 (edcd) | (c2 B2) A2 | .g z .B z .e z |
!sfz!(d2 F2 G2) | (Ac) B2 (AG) | G4 z2 :|
`
  });

  add({
    id: 'greensleeves',
    group: 'Klasik · kolay',
    title: 'Greensleeves',
    tip: 'Do♯ ile Si♮ çatal parmaklı notalar; Do♯–Si–Do♯ geçişini önce tek başına yavaş çalış. Nakaratın başındaki tiz Do, Si ve La notalarında başparmak deliği yarım açık kalsın.',
    tipOther: 'Üç vuruşun ilkine yaslan, ötekileri hafif bırak. Nakarat en tiz notayla başlar: oraya güçlü gir, sonra sesi ezgiyle birlikte azalt.',
    abc: String.raw`X:1
T:Greensleeves
C:Geleneksel İngiliz ezgisi (16. yüzyıl)
M:3/4
L:1/8
Q:1/4=108
K:Dm
% Kaynak: Mutopia Project, "Greensleeves" (Traditional), akordeon için sade düzenleme; dizen Ralf Axel Gehlert,
% lisans: Public Domain (https://www.mutopiaproject.org/ftp/Traditional/GreensleevesAcc/).
% Sağ elin ezgisi (kıta ve nakarat); bas ve akorlar yok. Asıl ton la minör; alto flüte oturması için dörtlü tiz,
% re minöre aktarıldı. Notalar kaynağın MIDI'siyle nota nota karşılaştırıldı.
d2 | f4 g2 | a3 b a2 | g4 e2 | c3 d e2 | f4 d2 | d3 ^c d2 | e4 ^c2 | A4 d2 |
f4 g2 | a3 b a2 | g4 e2 | c3 d e2 | f3 e d2 | ^c3 =B ^c2 | d6 | d6 |
c'6 | c'3 =b a2 | g4 e2 | c3 d e2 | f4 d2 | d3 ^c d2 | e4 ^c2 | A6 |
c'6 | c'3 =b a2 | g4 e2 | c3 d e2 | f3 e d2 | ^c3 =B ^c2 | d6 | d6 |]
`
  });

  add({
    id: 'grieg-solveig',
    group: 'Klasik · kolay',
    title: 'Grieg · Solveig\'in Şarkısı (Peer Gynt)',
    tip: 'Kıta hüzünlü ve yalın anlatılır; nakaratta ezgi majöre döner, ölçü üç vuruş olur ve ses hafifler. Sondaki uzun tiz Re\'yi yumuşak başlat, söndürürken nefesi kesme ki ses pesleşmesin.',
    abc: String.raw`X:1
T:Grieg · Solveig'in Şarkısı (Peer Gynt)
C:Edvard Grieg (1843–1907) · Peer Gynt, Op. 23, 1875
M:4/4
L:1/8
Q:1/4=72
K:Dm
% Kaynak: MuseScore 5222772, "Grieg Edvard Solvejgs Song", şan ve piyano, lisans: CC0; dosya PDMX arşivinden: https://zenodo.org/records/15571083.
% Şan partisinin bir kıtası ve nakaratı; ikinci kıta aynı ezgidir. Piyanonun giriş ve kapanış ölçüleri yok.
% Asıl ton la minör ve la majör; burada re minör ve re majör.
% Notalar ikinci bir dizgiyle (MuseScore 5829062, la minör) nota nota karşılaştırıldı: çarpma notalar ve nakaratın son sıçrayışındaki
% kırık akor dışında aynı.
!p!A2 | d2 ef g2 !<(!ab!<)! | !>(!(ba) !>)!af d2 !<(!(df)!<)! | (fe) e^c (!>!c/A3/2-) A2- | A2 z2 z2 A2 |
dd ef g2 !<(!ab!<)! | !>(!(ba) !>)!(af) d2 !<(!(df)!<)! | !>(!(fe) !>)!(ec) (c/A3/2-) A2- | A2 z2 z2 z A |
A^c !<(!ef d2 a^g!<)! | (e2 !>(!g)^f !>)!d3 d | (fe) (ed) !fermata!a2 z A | !<(!(A^c) ef da a^g!<)! |
!f!ee !>(!g^f !>)!d3 d | !>(!f3 !>)!e {ef}e3 d | {de}d4- d2 z2 | !fermata!a8 |
[M:3/4][K:D]!p!a3/2b/ a3/2g/ f3/2g/ | a2 a4 | a3/2b/ a3/2g/ f3/2g/ | a6- | a z (b4 | b)a {b}af d z |
(!>!fe {f}ec) Ac | df !<(!a4- | a !<)!z (c'3 b) | (!>!ba {b}af d) z | (!>!fe {e}ec) Ac | eA ce (3Ace |
[M:4/4]!pp!(d4 d'4- | d'4- !fermata!d'2) |]
`
  });

  add({
    id: 'gruber-sessiz-gece',
    group: 'Klasik · kolay',
    title: 'Gruber · Sessiz Gece (Stille Nacht)',
    tip: '6/8\'lik ölçüyü iki geniş vuruş say; noktalı ritim beşik gibi sallansın, sertleşmesin. Sonlara doğru gelen en tiz notaya yumuşak çık ve parçayı söndürerek bitir.',
    abc: String.raw`X:1
T:Gruber · Sessiz Gece (Stille Nacht)
C:Franz Xaver Gruber (1787–1863) · 1818
M:6/8
L:1/8
Q:3/8=46
K:G
% Kaynak: Mutopia Project, "Stille Nacht (hymntune)", dizgi Steve Dunlop, CC0 (https://www.mutopiaproject.org/ftp/GruberFX/stille_nacht/).
% Yalnız ezgi alındı. Kaynakta si bemol majör; burada sol majör. Kaynağın MIDI dosyasıyla ve ayrı bir dizgiyle (MuseScore 1560846,
% kamu malı) karşılaştırıldı: 46 notanın hepsi aynı; orada noktalı ritimler düz yazılmış.
!p!(d3/2e/d) B3 | (d3/2e/d) B3 | a2 a f3 | g2 g d3 |
e2 e (g3/2f/e) | (d3/2e/d) B3 | e2 e (g3/2f/e) | (d3/2e/d) B3 |
!mf!a2 a (c'3/2a/f) | g3 b3 | (g3/2d/B) (d3/2c/A) | !p!G6 |]
`
  });

  add({
    id: 'handel-hwv369-larghetto',
    group: 'Klasik · kolay',
    title: 'Händel · Larghetto (HWV 369)',
    tip: 'Uzun notalarda nefesi eşit ver; dörtlükleri şarkı söyler gibi birbirine bağla, nefesi cümle sonlarında al.',
    abc: String.raw`X:1
T:Händel · Larghetto (HWV 369)
C:G. F. Händel (1685–1759)
M:3/4
L:1/16
Q:1/4=80
K:F
% Alto blok flüt (flauto dolce) ve sürekli bas için yazıldı: Händel'in Op. 1 sonatlarından Fa majör Sonat (HWV 369), 1. bölüm, Larghetto.
% Kaynak: G. F. Händels Werke, Deutsche Händelgesellschaft, yay. F. Chrysander, cilt 27 (1879; kamu malı).
% Dizgi: Mutopia Project, Björn Sothmann 2008, CC BY-SA 3.0
% (https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=1397); buradan yalnız kamu malı eserin notaları alındı.
% Burada yalnız blok flüt partisi var, sürekli bas yazılmadı. Blok flüt yazıldığı seste çalar: ton kaynaktaki gibi.
% Triller T ile gösterildi.
% Notalar kaynağın MIDI'siyle nota nota karşılaştırıldı.
z4 A4 B4 | c12- | c4 c4 d4 | e8 f4 |
g4 a4 f4 | b4 g4 c'4 | a6 g2 f4 | z2 d2 G4 A3B |
A4 A4 B4 | c12- | c4 c4 d4 | e8 f4 |
g4 a4 f4 | d8 e4 | f4 d6 c2 | c12 |
z4 a4 g4 | e3d c4 z4 | z4 c'4 a4 | b6 a2 b2g2 |
a6 g2 a2f2 | g6 f2 g2e2 | f4 b4 a4 | g4 f4 e4 |
f2g2 e6 d2 | d4 b3a b4 | c4 a3g a4 | B2a2 Tg3f Tf3e |
e4 c4 c4 | c4 d2c2 B2A2 | G4 a4 a4 | a12- |
a3g f4 b4- | b6 g2 a4 | g2f2 e6 f2 | A4 A4 A4 |
f4 A4 d4 | c6 d2 B4 | A2G2 G6 F2 | F4 f4 e3d |
c12 | z4 a4 g2c2 | f2A2 =B6 c2 | c12 |]
`
  });

  add({
    id: 'handel-largo',
    group: 'Klasik · kolay',
    title: 'Händel · Largo: Ombra mai fu (Serse)',
    tip: 'Baştaki uzun Fa\'yı yumuşak başlat, sesi yavaşça büyütüp yine küçült; Largo\'nun güzelliği bu tek nefestedir. Pes Fa\'da bütün delikleri sıkıca kapat ve çok hafif üfle.',
    tipOther: 'Largo ağır ve geniş demektir: acele etme, uzun notaları sonuna kadar tut. Noktalı notalardan sonraki kısa notaları yumuşakça bir sonraki vuruşa bağla.',
    abc: String.raw`X:1
T:Händel · Largo: Ombra mai fu (Serse)
C:Georg Friedrich Händel (1685–1759) · Serse (Xerxes), HWV 40, 1738, "Ombra mai fù"
M:3/4
L:1/8
Q:1/4=63
K:Bb
% Kaynak: "Songs and Airs by George Frideric Handel", cilt I, yayıma hazırlayan Ebenezer Prout (1835–1909), Oliver Ditson,
% Boston 1905, s. 72-74 (https://archive.org/details/songsairsbygeorg0001unse), telif süresi dolmuş baskı.
% Şan partisinin tamamı: 15-46. ölçüler. Çalgıların 14 ölçülük girişi ve 6 ölçülük kapanışı alınmadı.
% 19 ve 20. ölçülerde ses susar; bu iki ölçüye kaynaktaki birinci kemanın yankısı yazıldı (ilk notası sesin son notasına bağlı).
% Asıl ton fa majör; dörtlü tiz, si bemol majöre aktarıldı. Tempo baskıdaki gibi (Larghetto, dörtlük = 63).
% Notalar baskıdan okundu ve bağımsız kamu malı bir dizginin MIDI'siyle nota nota karşılaştırıldı.
!p!z2f4- | f6- | f2d2(c>B) | B6- |
B2A2(G>F) | F6 | G2A2(B/c/d) | c3Bc2 |
g2g2a2 | b3ff2 | zge3d | d4B2- |
B2A2(G>F) | F6 | e2e2d2 | c3BB2 |
a2a2g2 | ^f3(g/f/)g2 | zcA3G | G2e4- |
e2(dc)d2 | c>Bc2g2- | g2f2(e>d) | d4z2 |
b2b2a2 | g3ff2 | (f=e)e3e | f3gf2 |
(_ed)c3a | !fermata!b6 | (c/d/e)(d2c3/)B/ | B6 |]
`
  });

  add({
    id: 'handel-lascia',
    group: 'Klasik · kolay',
    title: 'Händel · Lascia ch\'io pianga (Rinaldo)',
    tip: 'Eslerde acele etme: kısa cümleler iç çekiş gibidir, sessizlik de ezginin parçası. En pes Fa\'da bütün delikleri sıkıca kapat; Si♭ çatal parmaklıdır (5 açık, 6 ve 7 kapalı).',
    abc: String.raw`X:1
T:Händel · Lascia ch'io pianga (Rinaldo)
C:Georg Friedrich Händel (1685–1759) · Rinaldo, 2. perde, Almirena'nın aryası, 1711
M:3/2
L:1/4
Q:1/2=60
K:F
% Kaynak: G. F. Händel's Werke, cilt 58 "Rinaldo", yayımlayan Friedrich Chrysander (1826–1901), Leipzig 1874, s. 61
% (archive.org, imslp-hwv-7a-handel-george-frideric), telif süresi dolmuş baskı.
% Şan partisinin tamamı: ana bölüm, orta bölüm ve baştan tekrar (da capo). Orkestranın aralarda çaldığı sekiz ölçü atlandı.
% Asıl ton (fa majör), aktarma yok; hiçbir nota değiştirilmedi.
% Notalar baskıdan okundu ve iki ayrı CC0 dizgiyle karşılaştırıldı.
!p!A2A2zA | B2B2z2 | G2c2zB | (BA)A2z2 |
d2d2(ef/g/) | c2c2zf | (AGA2)(GF) | F6 |
!mf!A2f3d | (=BA)G2z2 | d2g3e | (c=B)c2zf |
(ede2)(dc) | c6 | !p!A2A2zd | B2B2z2 |
G2c2zB | (BA)A2z2 | d2d2(ef/g/) | c2c2zf |
(AGA2)(GF) | F6 ||
!mf!A2d3e | (^c=B)A2z2 | A2d3e | (fe)f2z2 |
f2(gf)(ed) | (g=B)c2z=B | (cd)d4 | (e^G)A4 |
(fe)(dc)(=BA) | e2^G2zd | (c=B)=B4 | A6 ||
!p!A2A2zA | B2B2z2 | G2c2zB | (BA)A2z2 |
d2d2(ef/g/) | c2c2zf | (AGA2)(GF) | F6 |
!mf!A2f3d | (=BA)G2z2 | d2g3e | (c=B)c2zf |
(ede2)(dc) | c6 | !p!A2A2zd | B2B2z2 |
G2c2zB | (BA)A2z2 | d2d2(ef/g/) | c2c2zf |
(AGA2)(GF) | F6 |]
`
  });

  add({
    id: 'handel-sarabande',
    group: 'Klasik · kolay',
    title: 'Händel · Sarabande (HWV 437)',
    tip: 'Ağır ve görkemli çal; her ölçüde ikinci uzun notaya biraz daha ağırlık ver, Sarabande\'ın yürüyüşü budur. Mi♭\'de 2 açık, 3 ve 4 kapalı; Fa♯\'te başparmak açık, 1 ve 2 kapalıdır.',
    abc: String.raw`X:1
T:Händel · Sarabande (HWV 437)
C:Georg Friedrich Händel (1685–1759) · Klavsen Süiti re minör, HWV 437, Sarabande
M:3/2
L:1/4
Q:1/2=54
K:Gm
% Kaynak: "Suites de Pièces pour le Clavecin, Second Volume", ilk dönem baskısı, John Walsh, London, No. 490, s. 27
% (https://archive.org/details/h321-images), telif süresi dolmuş baskı.
% Sarabande'ın teması, 16 ölçü, kaynaktaki tekrarla; iki çeşitleme alınmadı. Akorların üst sesi yazıldı.
% Asıl ton re minör; tam dörtlü tiz, sol minöre aktarıldı.
% Notalar baskıdan okundu ve CC0 lisanslı iki dizgiyle nota nota karşılaştırıldı.
|: B2 B2 z c | A2 A2 z2 | d2 d2 z e | c2 c2 z d |
e2 e2 z f | d2 d2 z d | g2 g2 z a | ^f2 ^f2 z2 |
B2 B2 z c | A2 A2 z2 | d2 d2 z e | c2 c2 z d |
e2 e2 z f | d3 d g ^f | g a b2 a g | g2 g2 z2 :|
`
  });

  add({
    id: 'handel-hwv369-siciliana',
    group: 'Klasik · kolay',
    title: 'Händel · Siciliana (HWV 369)',
    tip: 'Vuruşu noktalı dörtlükte say; "uzun-kısa-orta" figürünü bir ninni gibi sallanarak, yumuşak çal.',
    abc: String.raw`X:1
T:Händel · Siciliana (HWV 369)
C:G. F. Händel (1685–1759)
M:12/8
L:1/16
Q:3/8=40
K:Dm
% Alto blok flüt (flauto dolce) ve sürekli bas için yazıldı: Händel'in Op. 1 sonatlarından Fa majör Sonat (HWV 369), 3. bölüm, Siciliana (re minör).
% Kaynak: G. F. Händels Werke, Deutsche Händelgesellschaft, yay. F. Chrysander, cilt 27 (1879; kamu malı).
% Dizgi: Mutopia Project, Björn Sothmann 2008, CC BY-SA 3.0
% (https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=1397); buradan yalnız kamu malı eserin notaları alındı.
% Burada yalnız blok flüt partisi var, sürekli bas yazılmadı. Blok flüt yazıldığı seste çalar: ton kaynaktaki gibi.
% 12/8: vuruş noktalı dörtlük. Triller T ile gösterildi.
% Notalar kaynağın MIDI'siyle nota nota karşılaştırıldı.
d3ed2 a4d2 d4^c2 z4 z2 | f3gf2 c'4f2 f4e2 z2 z2 a2 | d4^c2 d3fe2 c6 d4e2 | f2e2g2 f3ed2 d6 z2 z2 g2 |
a2g2b2 a3gf2 f6 z4 z2 | g3ag2 A4g2 g4f2 z2 z2 a2 | b6- b4e2 a6- a4d2 | g6- g3ba2 Tf3ed2 z2 z2 a2 |
e2f2g2 f3ed2 d4g2 g2^f2c'2 | c'2b2d2 d2^c2a2 d'4f2 Tg6 | a24 |]
`
  });

  add({
    id: 'holst-thaxted',
    group: 'Klasik · kolay',
    title: 'Holst · Jüpiter: Thaxted ilahisi (Gezegenler)',
    tip: 'Geniş bir ilahi: ölçüde üç eşit vuruş say, sekizlikleri acele ettirme. Cümleler son vuruştaki iki sekizlikle başlar; ortada ezgi pes seslere iner, orada sesi zayıflatma.',
    abc: String.raw`X:1
T:Holst · Jüpiter: Thaxted ilahisi (Gezegenler)
C:Gustav Holst (1874–1934) · "Jüpiter"in orta ezgisi (Op. 32), ilahi biçimi, 1921
M:3/4
L:1/8
Q:1/4=80
K:F
% Kaynak: Mutopia Project, "Thaxted" (Mutopia-2005/01/18-527), dizgi Peter Chubb, CC0; dayandığı baskı: Methodist
% Hymnbook 1933, No. 900. Holst bu ilahiyi 1921'de, Gezegenler'deki "Jüpiter"in orta ezgisinden kendi yazdı.
% Yalnız ezgi alındı, piyano eşliği yok. Kaynakta si bemol majör; burada fa majör.
% Kaynağın MIDI dosyasıyla nota nota karşılaştırıldı: 89 notanın hepsi (ses ve süre) aynı. Uygulamadaki bariton parçasından bu tona taşındı; taşırken her nota ve süre programla karşılaştırıldı.
(Ac) | d3f e>c | (fg) f2 e2 | de d2 c2 | A4 (Ac) |
d3f e>c | (fg) a2 a2 | ag f2 g2 | f4 (cA) |
G3G FA | G2 c2 (cA) | G3G Ac | d4 (de) |
f>f e2 d2 | c2 f2 A2 | GF G2 A2 | c4 (Ac) |
d3f e>c | (fg) f2 e2 | de d2 c2 | A4 (Ac) |
d3f e>c | (fg) a2 a2 | ag f2 g2 | f4 |]
`
  });

  add({
    id: 'londonderry-air',
    group: 'Klasik · kolay',
    title: 'İrlanda halk ezgisi · Londonderry Air (Danny Boy)',
    tip: 'Cümlelerin çoğu üç kısa notayla yukarı tırmanarak başlar; onları acele etmeden uzun notaya bağla. En tiz nota yalnız bir kez, 14. ölçünün başında gelir: sesi oraya doğru büyüt.',
    abc: String.raw`X:1
T:İrlanda halk ezgisi · Londonderry Air (Danny Boy)
C:İrlanda halk ezgisi
M:4/4
L:1/8
Q:1/4=66
K:Bb
% Kaynak: MuseScore 5840194, lisans: CC0; dosya PDMX arşivinden: https://zenodo.org/records/15571083. İlk kez G. Petrie'nin
% "The Ancient Music of Ireland" kitabında (Dublin 1855) yayımlanan halk ezgisi; sözleri (Danny Boy) alınmadı.
% Kaynağın do majörü burada si bemol majör. İki ayrı dizgiyle karşılaştırıldı: MuseScore 118124 ve 620216; 9. ölçünün son notası
% kaynakta Sol, öbür ikisinde ve aynı ezginin 11. ölçüsünde Re: Re yazıldı.
!p!A Bc | (d3 c dg) fd | (cB) G3 B de | (f3 g fd) Bd | c4 z A Bc |
(d3 c dg) fd | (cB) G3 A Bc | (d3 e dc) Bc | B4 z !<(!f ga!<)! |
!mf!(b3 a ag) fd | (fd) B2 z !<(!f ga!<)! | !f!(b3 a ag) fd | c4 z !<(!f ff!<)! |
!f!(d'3 c' c'b) gb | !>(!(fd) B3!>)! !p!A Bc | (dg) fd (cB) GA | B4- B |]
`
  });

  add({
    id: 'auld-lang-syne',
    group: 'Klasik · kolay',
    title: 'İskoç halk ezgisi · Auld Lang Syne',
    tip: 'Noktalı dörtlüğü tam tut, ardından gelen sekizlik kısa ve hafif kalsın: ezgi bu sallanışla yürür. Nakarat kıtadan daha tiz başlar; orada sesi biraz aç.',
    abc: String.raw`X:1
T:İskoç halk ezgisi · Auld Lang Syne
C:İskoç halk ezgisi, 18. yüzyıl
M:4/4
L:1/8
Q:1/4=96
K:C
% Kaynak: MuseScore, "Auld Lang Syne" (5821867), CC0; PDMX arşivi: https://zenodo.org/records/15571083.
% Yalnız ezgi alındı; kıta ve nakarat. Kaynakta mi bemol majör; burada do majör. Ayrı bir dizgiyle (MuseScore 5987539, CC0) nota
% nota karşılaştırıldı: yalnız 3. ölçünün son iki sekizliği ile nakaratın 11. ve 13. ölçülerinin son notası orada başka.
!mf!G2 | c3 B c2 e2 | d3 c d2 (ed) | c3 c e2 g2 | a6 a2 |
g3 e (e2 c2) | d3 c d2 (ed) | c3 A (A2 G2) | c6 a2 |
!f!g3 e (e2 c2) | d3 c d2 e2 | g3 e (e2 g2) | a6 a2 |
g3 e (e2 c2) | d3 c d2 (ed) | c3 A (A2 G2) | c6 |]
`
  });

  add({
    id: 'larionov-kalinka',
    group: 'Klasik · kolay',
    title: 'Larionov · Kalinka',
    tip: 'Nakarat kısa ve canlı, kıta geniş ve ağırdır: kıtada uzatma işaretli notalarda dur, acele etme. Nakarat geri gelince yavaş başlayıp hızını azar azar artırabilirsin.',
    abc: String.raw`X:1
T:Larionov · Kalinka
C:İvan Larionov (1830–1889) · 1860
M:2/4
L:1/8
Q:1/4=108
K:Am
% Kaynak: MuseScore, "Kalinka" (4967457), kamu malı işareti; PDMX arşivi: https://zenodo.org/records/15571083.
% Tek sesli ezgi: nakarat, kıta, sonda yeniden nakarat (baştan alınışı açık yazıldı). Kaynakta re minör; burada la minör. Nakarat ayrı bir
% dizgiyle (MuseScore 5936071, CC0) nota nota karşılaştırıldı, aynı; kıta yalnız bu dizgidedir.
|: !mf!e2 | d2 Bc | d2 Bc | d2 cB | A2 ee |
 d3/2c/ Bc | d2 Bc | d2 cB | A2 :|
!p!!fermata!a4 | !fermata!g4 | (eg) (fe/d/) | c2 G2 |
(eg) (fe/d/) | c2 G2 | A2 AB | (dc) (BA) |
G2 G2 | G2 !fermata!g2 | (eg) (de) | c2 G2 |
(eg) (de) | c2 G2 | A2 AB | (dc) (BA) |
(g2 f2) | !fermata!e2 |: !f!e2 | d2 Bc | d2 Bc | d2 cB | A2 ee |
 d3/2c/ Bc | d2 Bc | d2 cB | A2 :|
`
  });

  add({
    id: 'martini-plaisir-damour',
    group: 'Klasik · kolay',
    title: 'Martini · Plaisir d\'amour (Aşkın Sevinci)',
    tip: 'Ezgi baştan sona bağlı ve sakindir; nefesi suslara sakla, cümlenin ortasında bölme. Ortadaki minör kıtada sesi biraz karart, baştaki ezgi dönünce yeniden aydınlat.',
    abc: String.raw`X:1
T:Martini · Plaisir d'amour (Aşkın Sevinci)
C:Jean-Paul-Égide Martini (1741–1816) · Plaisir d'amour, romans, 1784
M:6/8
L:1/8
Q:3/8=44
K:C
% Kaynak: MuseScore 5904111, iki viyolonsel için, lisans: CC0; dosya PDMX arşivinden: https://zenodo.org/records/15571083. Üst parti (şarkının ezgisi), nakarat, iki kıta;
% ara ölçüler ve ikinci kez aynen gelen nakarat çalgısal bölümleri yok.
% Kaynağın sol majörü burada do majör, minör kıta do minör.
% Notalar iki ayrı dizgiyle karşılaştırıldı: MuseScore 696241 (flüt ve piyano) ve 5983933 (üç ses). Minör kıtada 7. ölçüden sonra
% kaynaktaki boş ölçü, öbür ikisinde olmadığı için yazılmadı.
!mp!G | (c3 d3 | e3-) e z e | f2 f (ed)e | d3- d z G | (A3 B3) | cde Adf | (e3 d3) | c3 z2 c |
(g3 a3) | gab {d'}c'ba | (g3 f3) | e3- e z2 | ^f3 g2 ^g | a2 b (c'b)a | (g3 ^f3) | g3- g z G |
(c3 d3 | e3-) e z e | f2 f (ed)e | d3- d z G | (A3 B3) | cde Adf | (e3 d2 e) | c3 z3 |
[K:Cm]!p!e3 e2 e | d3 d2 d | e3 e2 e | d3 z2 d | e2 e f2 f | (gf)g (ab)c' | !mf!(g3 f2) z |
f3 (fg)a | b3- b3 | fff (fg)a | (b2 g) e3 | d3 (dc)=B | c3- c2 g | f2 f (ec)e | (e3 d2) !mf!G |
[K:C](c3 d3 | e3-) e z e | f2 f (ed)e | d3- d z G | (A3 B3) | cde Adf | !>(!(e3 d2 e)!>)! | c3- c2 |]
`
  });

  add({
    id: 'mozart-nachtmusik',
    group: 'Klasik · kolay',
    title: 'Mozart · Eine kleine Nachtmusik',
    tip: 'Açılıştaki Do–Sol sıçramalarını kısa ve net bir "tu" ile çal. Otuzikilik dönüşleri önce tek başına ve yavaş çalış.',
    abc: String.raw`X:1
T:Mozart · Eine kleine Nachtmusik
C:Wolfgang Amadeus Mozart (1756–1791) · Serenat K. 525, 1. bölüm
M:4/4
L:1/16
Q:1/4=132
K:C
% Kaynak: Mutopia Project, "Eine kleine Nachtmusik (1st movement)" KV 525, yaylı dörtlü; IMSLP'deki baskıdan,
% lisans: Public Domain (https://www.mutopiaproject.org/ftp/MozartWA/KV525/eine-kleine-nachtmusik-mvt1/).
% 1. kemanın açılış teması (1-10. ölçüler); akorların yalnız üst sesi. Asıl ton sol majör; alto flütte rahat
% çalınsın diye beşli pes, do majöre aktarıldı. 6. ve 8. ölçüdeki dönüş otuzikilik notalarla yazıldı;
% 9-10. ölçüdeki apojyatürler süs notası. Notalar kaynağın MIDI'siyle nota nota karşılaştırıldı.
!f!c4 z2 G2 c4 z2 G2 | c2G2 c2e2 g4 z4 | f4 z2 d2 f4 z2 d2 | f2d2 B2d2 G4 z4 |
c2 z2 c6 (e2 d2) .c2 | (d/c/d/c/ B2) B6 (d2 f2) .B2 | (d2 c2) c6 (e2 d2) .c2 | (d/c/d/c/ B2) B6 (d2 f2) .B2 |
.c2 .c2 {c}(B2 AB) .c2 .c2 {e}(d2 cd) | .e2 .e2 {g}(f2 ef) g4 z4 |]
`
  });

  add({
    id: 'mozart-klarnet-adagio',
    group: 'Klasik · kolay',
    title: 'Mozart · Klarnet Konçertosu, Adagio (K. 622)',
    tip: 'Uzun cümleleri tek nefeste, acele etmeden çal; solo yerler yumuşak, orkestra yerleri dolgun olsun. Tiz Do\'dan Fa\'ya inerken 1 ve 3. parmaklar kalkar, yarım açık duran başparmak deliği tam kapanır.',
    abc: String.raw`X:1
T:Mozart · Klarnet Konçertosu, Adagio (K. 622)
C:Wolfgang Amadeus Mozart (1756–1791) · Klarnet konçertosu, la majör, K. 622, 2. bölüm, Adagio
M:3/4
L:1/16
Q:1/4=46
K:F
% Kaynak: MuseScore, "Clarinet Concerto in A major K.622 - II. Adagio", orkestra partisyonu, lisans: CC0
% (MuseScore 5486316; dosya PDMX arşivinden: https://zenodo.org/records/15571083).
% 1-32. ölçüler: ana tema. 1-8 ve 17-24. ölçüler klarnetin solosu, 9-16 ve 25-32. ölçüler aynı temayı gür çalan orkestra
% (1. kemanın partisi; en son nota 1. flütten).
% Özgün ton re majör. Burada klarnetçinin notasındaki gibi fa majör: duyulandan tam üç yarım ses tiz; oktav değişikliği yok.
% Bağlar ve çarpmalar kaynaktaki gibi.
% Notalar kaynakla nota nota karşılaştırıldı; solo, flüt ve piyano düzenlemesiyle (MuseScore 3499976, CC0), orkestra kısmı
% Mutopia Project dizgisinin MIDI'siyle de (dizen M. Leménager, lisans: Public Domain,
% https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=1635).
!p!(c4 f6a2) | (a2g2) f4 z4 | (c6 f2a2c'2) | (c'2b2) a4 z4 |
g6(c'2a2c'2) | g6(c'2d2a2) | c8 ({e}d3c) | c4 z4 z4 |
!f!(c4 f6a2) | (a2g2) f4 z4 | (c6 f2a2c'2) | (c'2b2) a4 z4 |
(g6 c'2a2c'2) | (g6 c'2d2a2) | c8 ({e}d3c) | c2!p!(d2 c2B2A2G2) |
(a6g2 f2e2) | d4 z4 z4 | (b6a2 g2f2) | e4 z4 z4 |
(c'6b2 a2g2) | (f2b2)(b6a2) | (agbg) f4 ({a}g3f) | f4 z4 z4 |
!f!(a6g2 f2e2) | d4 z4 z4 | (b6a2 g2f2) | e4 z4 z4 |
(c'6b2 a2g2) | (f3b)(b6a2) | (gd'bg) f4 ({a}g3f) | !fermata!f4 z4 z4 |]
`
  });

  add({
    id: 'offenbach-barcarolle',
    group: 'Klasik · kolay',
    title: 'Offenbach · Barkarol (Hoffmann\'ın Masalları)',
    tip: 'Suda sallanan bir kayık gibi: her ölçüde iki geniş vuruş say ve sesleri birbirine bağla. Do\'dan Si\'ye inerken sol el yerinde kalır, yalnız sağ el 5 ve 6\'yı kapatır.',
    abc: String.raw`X:1
T:Offenbach · Barkarol (Hoffmann'ın Masalları)
C:Jacques Offenbach (1819–1880) · Les contes d'Hoffmann, 1881, "Belle nuit, ô nuit d'amour"
M:6/8
L:1/8
Q:3/8=48
K:G
% Kaynak: "Les contes d'Hoffmann", piyano ve şan partisyonu, uyarlayan Auguste Bazille (1828–1891), Choudens, Paris 1907, s. 169-174
% (https://archive.org/details/31761104096755), telif süresi dolmuş baskı.
% Düetin tamamı, çalgıların girişi olmadan (58 ölçü). Nicklausse tek başına söylerken onun, ikisi birlikteyken üstteki Giulietta'nın partisi alındı;
% 38. ölçü ve 39. ölçünün ilk yarısı Giulietta sustuğu için Nicklausse'den.
% Asıl ton re majör; dörtlü tiz, sol majöre aktarıldı. Son sesin dört ölçü uzaması kaynaktaki gibidir.
% Notalar baskıdan okundu ve bağımsız CC0 dizgilerle nota nota karşılaştırıldı.
!p!B2cc2B | (BA)cc2B | (BA)cc2B | B3B2z |
B2cc2B | (BA)cc2B | (BA)cc2B | B6 |
d2ee2f | f2gg2f | f2e{ef}e2d | d3d2z |
d2ee2f | f2gg2f | f2e{ef}e2d | d3-d2d |
d2ee2=f | g6- | gde=fed | e3eze |
e2^ff2g | a6- | aefgfe | d2zz3 |
d3-(df)e | d2zz3 | d3-(df)e | d2zd3- |
d6 | !pp!B2cc2B | (BA)cc2B | (BA)cc2B |
B3B2z | B2cc2B | (BA)cc2B | (BA)cc2B |
!sfz!!>(!d6!>)! | !p!zAB(cd)e | d3d3 | !<(!zde(fg)a!<)! |
!f!b6- | !>(!bag(fg)e | d3-d2e!>)! | f3-f2f |
g2z!pp!(dg2) | (da2-a3 | gb2)(dg2) | (da2-a3) |
(gb2-b3) | !ppp!(gb2-b3) | (dg2-g3) | (Bd2-d3) |
(d3B3) | G6- | G6- | G6- | G6- | G2z!fermata!z3 |]
`
  });

  add({
    id: 'marseillaise',
    group: 'Klasik · kolay',
    title: 'Rouget de Lisle · La Marseillaise',
    tip: 'Noktalı ritimleri keskin çal: uzun nota dolgun, onaltılık kısa ve sonraki vuruşa koşar gibi. Mi♭\'de 2 açık; başparmak, 1, 3 ve 4 kapalıdır.',
    abc: String.raw`X:1
T:Rouget de Lisle · La Marseillaise
C:Claude Joseph Rouget de Lisle (1760–1836) · La Marseillaise (1792), Fransız ulusal marşı
M:4/4
L:1/8
Q:1/4=104
K:C
% Kaynak: "La Marseillaise, chant national français", Vve Léon Hayard, Paris, yaklaşık 1910, tek sesli ezgi
% (McGill University Library, https://archive.org/details/McGillLibrary-music_fsm_f1000-15833), telif süresi dolmuş baskı.
% Bir kıta ve nakaratın tamamı. Asıl ton sol majör; tam dörtlü tiz, do majöre aktarıldı.
% 16. ölçüdeki bemol bu baskıda unutulmuş; iki eski Paris baskısına ve iki CC0 dizgiye göre eklendi (burada mi bemol).
% Notalar baskıdan okundu ve CC0 lisanslı iki dizginin ses partisiyle nota nota karşılaştırıldı.
!f!G/ G>G | c2 c2 d2 d2 | (g3 e) c z/c/ e>c | A2 !>!f4 d>B | c4 z2 c>d |
e2 e2 e2 f>e | e2 d2 z2 d>e | f2 f2 f2 g>f | e4 z2 g>g |
(g2 e3/2)c/ g2 e>c | G4 z3/2 G/ G>G | d4 f2 d>B | c2 c2 !sfz!_B4 |
A2 c>c c2 =B>c | d4- d2 z d | _e3 e e e f g | d6 _e d |
c3 c _e2 d c | (c2 B) z z2 z3/2 !ff!g/ | g4- g g e>c | d4- d2 z3/2 g/ |
g4- g g e>c | d4 z2 G2 | !>!c4 z2 d2 | !>!e4 z4 |
!ff!f4 g2 a2 | !>!d4- d z a2 | g4- g>e f>d | c4 z4 |]
`
  });

  add({
    id: 'satie-gymnopedie-1',
    group: 'Klasik · kolay',
    title: 'Satie · Gymnopédie No. 1',
    tip: 'Ağır ve sade çal, her cümleden önce derin nefes al. Dört ölçü süren uzun La\'da nefesin biterse sesi erken bırakabilirsin.',
    abc: String.raw`X:1
T:Satie · Gymnopédie No. 1
C:Erik Satie (1866–1925) · Trois Gymnopédies No. 1, 1888
M:3/4
L:1/4
Q:1/4=72
K:F
% Kaynak: Mutopia Project, "Gymnopédie No. 1", piyano; özgün baskının tıpkıbasımından (Dover), dizen Evin Robertson,
% lisans: Public Domain (https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=37).
% Ezginin tamamı (5-39. ölçüler ve ikinci bitiriş); baştaki dört ölçülük eşlik girişi ve akorlar yok.
% Asıl ton re majör; alto flüte oturması için küçük üçlü tiz, fa majöre aktarıldı.
% Notalar kaynağın MIDI'siyle nota nota karşılaştırıldı.
|: !pp!z (ac' | bae | def | c3 | A3-) | A3- | A3- | A3 |
!pp!z (ac' | bae | def | c3 | e3 | a3 | G3-) | G3- | G3 |
!p!(cd_e | gfd | f_ed | f3- | f2) (f |
g_ab | c'_ef | gfd | f3- | f2) f |1
(b3 | a3 | dcd | efg | efg | A3 | _e3) | f3 :|2
(b3 | _a3 | d_e_a | gf_e | gf_e | _A3 | _e3 | f3) |]
`
  });

  add({
    id: 'schubert-alabalik',
    group: 'Klasik · kolay',
    title: 'Schubert · Alabalık (Die Forelle, D 550)',
    tip: 'Hafif ve kıpır kıpır çal; sekizlikler derede zıplayan balık gibi kısa olsun. Mi–Si♭–Sol–Mi onaltılıklarını önce yavaş çalış: tiz Si♭\'de başparmak deliği yarım açık, 1, 2, 3, 4 ve 6 kapalıdır.',
    abc: String.raw`X:1
T:Schubert · Alabalık (Die Forelle, D 550)
C:Franz Schubert (1797–1828) · Die Forelle, Op. 32, D 550 (1817)
M:2/4
L:1/8
Q:1/4=76
K:F
% Kaynak: Mutopia Project 502, LilyPond dizgisi (C. F. Peters baskısından), dizen Maurizio Tomasi, telifsiz (Public Domain)
% (https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=502)
% Şarkı sesinin tamamı: 1. ve 2. kıta aynıdır, tekrarla yazıldı; ardından 3. kıta. Yalnız kıtalar arasındaki piyano ölçüleri atlandı.
% Asıl ton re bemol majör; büyük üçlü tiz, fa majöre aktarıldı. Dinamikler piyano partisindendir.
% Notalar kaynağın MIDI'siyle nota nota karşılaştırıldı.
|: !p!c | f f a a | f2 c c | c>c (g/f/)(e/d/) | c2 z c |
f f a a | f2 c f | e (d/e/) f =B | c2 z c |
e e (f/e/)(d/e/) | f2 c f | e e (e/b/)(g/e/) | f3 f |
d d d f | f2 c c | c>c g e | f3 f |
(e/d/) d (d/f/)(e/g/) | f2 c c | c>c g e | f2 z :|
!p!A | A A A e | f2 d z | z A A>e | f2 z2 |
z f f f | f f f f | !<(!f2 d z/!<)!d/ | g2- g/d/=B/G/ | e2 z c |
f>f e>e | a d z d | !<(!g2 g ^g | a!<)! f e =g | f2 z !p!f |
d d d f | f2 c c | c>c g e | f3 f |
(e/d/) d (d/f/)(e/g/) | f2 c c | c>c g e | f2 z |]
`
  });

  add({
    id: 'schubert-ave-maria',
    group: 'Klasik · kolay',
    title: 'Schubert · Ave Maria (D 839)',
    tip: 'Çok ağır bir ezgi: her vuruşu içinden ikiye bölerek say. Cümleleri kesmeden, bağlı çal ve nefesi eslerde al.',
    abc: String.raw`X:1
T:Schubert · Ave Maria (D 839)
C:Franz Schubert (1797–1828) · Ellens dritter Gesang, Op. 52 No. 6
M:4/4
L:1/16
Q:1/8=60
K:C
% Kaynak: Mutopia Project, "Ave Maria (Ellens dritter Gesang)" D.839, ses ve piyano; C. F. Peters baskısından,
% dizen Ph. Raynaud, lisans: Public Domain (https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=1054).
% Şarkının bir kıtası (3-14. ölçüler); üç kıtanın ezgisi aynı. Piyanonun girişi ve eşliği yok.
% Asıl ton si bemol majör; alto flüte oturması için bir tam ton tiz, do majöre aktarıldı. Süs notaları kaynaktaki gibi.
% Notalar kaynağın MIDI'siyle ve OpenScore Lieder Corpus'taki (CC0) ayrı dizgiyle nota nota karşılaştırıldı.
!p!c6 Bc (e7d) | c4 z4 (d4 {ed}cB) (AB) | c4 z2e2 e3(d/c/) BA e^f | e4 ^d3B =d3c (3(Bd)e (3(fd)B |
c6 (ed) d3B (3(A^c)e (3(ge)^c | (d4- (3dAB (3c{dc}BA) G4 z2G2 | d3d d3/^c/d3/e/ d3/(e/=c2) z2c2 | d3d (3(d^c)d (3(fe)d =c4 z2c2 |
d3d e3/e/ (3(!pralltriller!ed)e {g}f2f2 z3A | {e}d3d (3(cB)c (3(_ed)c d6 z2 | c6 Bc (=e7d) | c4 z4 z8 |]
`
  });

  add({
    id: 'schubert-serenat',
    group: 'Klasik · kolay',
    title: 'Schubert · Serenat (Ständchen, D 957)',
    tip: 'Üçlemeleri eşit ve bağlı çal, hemen arkasından gelen uzun sese yaslan. Mi♭ çatal parmaklıdır: 2 açık, 3 ve 4 kapalı.',
    abc: String.raw`X:1
T:Schubert · Serenat (Ständchen, D 957)
C:Franz Schubert (1797–1828) · Schwanengesang D 957 No. 4
M:3/4
L:1/8
Q:1/4=66
K:Gm
% Kaynak: OpenScore Lieder Corpus, "Schwanengesang D.957, No. 4 Ständchen", ses ve piyano; IMSLP'deki eski baskıdan,
% dizen pental, lisans: CC0 (https://github.com/OpenScore/Lieder).
% Şarkının ezgisi (5-28. ölçüler tekrarlı, 38-53. ölçüler). Şan sustuğunda piyanonun yankısı yazıldı (burada
% 5-6, 10-12 ve 31-32. ölçüler); piyanonun girişi, ara müziği ve sonu yok.
% Asıl ton re minör; alto flüte oturması için dörtlü tiz, sol minöre aktarıldı. Süs notaları kaynaktaki gibi.
% Notalar kaynağın MusicXML dosyasıyla nota nota karşılaştırıldı.
|: !p!(3ded g3 d | (3cdc g2 c z | d3 c (3cBA | B4 z2 |
!pp!d'3 c' (3c'ba | b6 | !p!(3ded b3 d | (3cdc a3 g |
f3 e (3edc | d4 z !pp!g | f3 e (3edc | d6 |
!mf!d>^f b3 a | g>d B3 G | {ef}(3ede g3 e | d6 |
{cd}(3c=Bc e3 c | B6 | d>^f b3 a | g>d =B3 G |
{=e^f}(3=e^d=e g3 =e | d6 | (3a^ga c'3 ^f | g6 :|
!<(!d>d ^f>^f a>a!<)! | g2 ^f2 z2 | d3 ^f a>g | ^f4 z2 |
!f!=b3 a (3ag^f | =e>^f g2 =e z | !pp!=e>^f g2 =e z | =e>^f g2 =e z |
!p!{=e^f}(3=e^d=e g3 =e | d6 | (3a^ga c'3 ^f | g6- |
g2 z2 g2 | e6 | d6 | =B6 |]
`
  });

  add({
    id: 'schubert-yaban-gulu',
    group: 'Klasik · kolay',
    title: 'Schubert · Yaban Gülü (Heidenröslein, D 257)',
    tip: 'Kıta baştan sona hafif ve konuşur gibidir; ikili onaltılıkları bağla, hızlandırma. Uzatma işaretli notada dur, sondaki küçük ezgiyi ardından sakince ekle. Tekrar, ikinci kıta içindir.',
    abc: String.raw`X:1
T:Schubert · Yaban Gülü (Heidenröslein, D 257)
C:Franz Schubert (1797–1828) · 1815
M:2/4
L:1/8
Q:1/4=69
K:G
% Kaynak: Mutopia Project, "Heidenröslein", D 257 (https://www.mutopiaproject.org/ftp/SchubertF/D257/); ses partisinin bir kıtası, kendi tonunda;
% üç kıtanın ezgisi aynıdır. Kaynağın MIDI dosyasıyla nota nota karşılaştırıldı: aynı.
|: !pp!BB BB | (d/c/)(c/B/) A2 | AA Bc | d2 g z |
BB BB | (d/^c/)(c/B/) A2 | dd e3/2d/ | (^c/d/)(e/f/) d2 |
(d/f/)(e/d/) (^c/B/)(^A/B/) | g3/2^c/ d2 | AA Bc | d(e/f/) !fermata!g2 |
eg ce | G(B/A/) G2 :|
`
  });

  add({
    id: 'smetana-moldau',
    group: 'Klasik · kolay',
    title: 'Smetana · Moldau (Vltava): ana tema',
    tip: 'Ezgi ırmak gibi basamak basamak yükselir, sonra ağır ağır iner: çıkarken sesi büyüt, inerken azalt. Ölçüde iki geniş vuruş say, her vuruşa üç sekizlik düşer.',
    abc: String.raw`X:1
T:Smetana · Moldau (Vltava): ana tema
C:Bedřich Smetana (1824–1884) · Vltava, "Vatanım" dizisinden, 1874
M:6/8
L:1/8
Q:3/8=60
K:Em
% Kaynak: eski baskı, Hans Trneček'in (1858–1914) transkripsiyonu, J. H. Zimmermann, Berlin, plaka 10040, s. 3-4
% (https://archive.org/details/moldausymphonisc00smet; telif süresi dolmuş). Baskıdan Nota Akışı için yazıldı; yalnız ezginin en üst sesi.
% Baskının mi bemol minörü burada mi minör, orkestradaki asıl ton. İkinci tema da baskıdaki gibi iki kez;
% baskıda ardından gelen onaltılık geçit yerine ilk tema bir kez daha.
% Notalar ikinci bir dizgiyle (MuseScore 5911315, piyano, mi minör) karşılaştırıldı: ezgi aynı, yalnız yinelenen sesler başka bölünür.
!p!B |:!<(!(e2 f g2 a | b2) b b3!<)! | !f!c'3 c'3 | b3- b2 b | !>(!a3 a2 a | (g2 a g2) g | f3- f2 f!>)! |1 !p!e3- e2 B :|2 e3- e2 z |:
!p!(c2 d e2 f | !<(!g2 a b2 c'!<)! | !f!d'3) (a2 c' | b3- b2) z | !p!(A2 B c2 d | !<(!e2 f g2 a!<)! | !f!b3) (f2 a | g3- g2) g |
!mf!!<(!(g3 e2) g!<)! | !f!(b3- b2) f | !mf!!<(!(g3 e2) g!<)! | !f!(b3- b2) f | b3- b3 | b3- b2 !p!B ||
!<(!(e2 f g2 a | b2) b b3!<)! | !f!c'3 c'3 | b3- b2 b | !>(!a3 a2 a | (g2 a g2) g | f3- f2 f!>)! | !p!e3- e2 |]
`
  });

  add({
    id: 'strauss-mavi-tuna',
    group: 'Klasik · kolay',
    title: 'Strauss · Mavi Tuna Valsi',
    tip: 'Her ölçünün ilk vuruşuna hafifçe yaslan, öbür ikisini hafif bırak: vals böyle döner. Si çatal parmaklıdır (4 açık, 5 ve 6 kapalı); baştaki arpejleri önce yavaş çalış.',
    abc: String.raw`X:1
T:Strauss · Mavi Tuna Valsi
C:Johann Strauss (oğul) (1825–1899) · An der schönen, blauen Donau, Op. 314
M:3/4
L:1/8
Q:1/4=168
K:G
% Kaynak: "Tänze für Flöte und Pianoforte" No. 1, flüt partisi, Aug. Cranz, Leipzig (archive.org, b10273232;
% "Public Domain Mark"); telif süresi dolmuş baskının taramasından okundu.
% Birinci valsin tamamı ve ikinci valsin ilk bölümü, kaynaktaki tekrarlarla; giriş ve öbür valsler yok.
% Asıl ton re majör; sol majöre aktarıldı (tam beşli pes). Baştaki kalın arpejler kaynakta bir oktav pestir,
% alto flütün sınırına sığsın diye yukarı alındı; onlara cevap veren notalar kaynaktaki yerinde.
% Notalar kaynaktan bağımsız bir CC0 piyano dizgisiyle nota nota karşılaştırıldı (oktav dışında).
!p!G2(B2d2) | d2z2.d2 | .d2z2.B2 | .B2z2G2 | G2(B2d2) | d2z2.d2 | .d2z2.c2 | .c2z2F2 |
F2(A2e2) | e2z2.e2 | .e2z2.c2 | .c2z2F2 | F2(A2e2) | e2z2.e2 | .e2z2.B2 | .B2z2G2 |
G2(B2d2) | !f!g2z2.g2 | .g2z2.d2 | .d2z2G2 | G2(B2d2) | g2z2.g2 | .g2z2.e2 | .e2z2A2 |
(A2c2e)z | !ff!e6- | e2.^c2.d2 | b6- | b2.g2.B2 | (B4A2) | (e4d2) | G2zg g2 ||
[K:D]!p!z2.gz.fz |: .fz.ez.ez | z2.ez.^dz | .^dz.ez.ez | !f!z2.Az.Az | (B4A2) | z2.Az.Az | (e4d2) |
!p!z2.gz.fz | .fz.ez.ez | z2.ez.fz | .az.gz.gz | !f!z2.cz.ez | (e4d2) | (c'3bge) | bbb2a2 |1
d2!p!.gz.fz :|2 d2z2!mf!d2 |: [K:G]c2z2d2 | c2z2d2 | b6- | b2(a2d2) | B2z2d2 | B2z2d2 | a6- | a2(g2d2) |
c2z2d2 | c2z2d2 | b6- | b2(a2d2) | g2a2b2 | (d'4c'2) | !f!bbb2(a/d/)z |1 g2z2d2 :|2 g2z4 |]
`
  });

  add({
    id: 'katibim',
    group: 'Klasik · kolay',
    title: 'Türk halk ezgisi · Kâtibim (Üsküdar\'a Gider İken)',
    tip: 'Ezgi ara nağmeyle başlar, sonra kıta iki kez ve nakarat gelir. Sekizlikleri eşit ve hafif çal, satır sonlarındaki uzun notaların süresini tam ver.',
    abc: String.raw`X:1
T:Türk halk ezgisi · Kâtibim (Üsküdar'a Gider İken)
C:Türk halk ezgisi
M:4/4
L:1/8
Q:1/4=112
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
    id: 'verdi-la-donna-e-mobile',
    group: 'Klasik · kolay',
    title: 'Verdi · La donna è mobile (Rigoletto)',
    tip: 'Hafif ve alaycı çal: ilk iki notayı kısa kes, üçüncüyü sonraki ölçüye bağla. Sonlara doğru üç ölçü süren Sol için önceden derin nefes al.',
    abc: String.raw`X:1
T:Verdi · La donna è mobile (Rigoletto)
C:Giuseppe Verdi (1813–1901) · Rigoletto, 3. perde, Dük'ün şarkısı
M:3/8
L:1/16
Q:1/8=138
K:C
% Kaynak: "Rigoletto", şan ve piyano partisyonu, G. Ricordi, Milano 1871, s. 197-200 (archive.org, rigolettomelodra00verd);
% ezgi ikinci bir baskıyla karşılaştırıldı: O. Ditson 1888 (archive.org, cu31924090833116). İkisinin de telif süresi dolmuş.
% Ses partisinin tamamı: orkestranın girişi, sonra kıta. İkinci kıta aynı ezgidir, tekrar işareti onun için.
% Orkestranın kıta içindeki iki ölçülük dolgusu yazıldı, yalnız eşlikten oluşan ölçüler atlandı.
% Asıl ton si majör; kolay parmaklar için yarım ton tiz, do majöre aktarıldı.
% Notalar baskıdan okundu ve iki ayrı CC0 dizgiyle karşılaştırıldı.
|: !f!!>!e2!>!e2!>!e2 | !>!(g>f d4) | !>!d2!>!d2!>!d2 | !>!(f>e c4) |
!p!(e2d2c2) | {d}(c>B B4) | (d2c2A2) | !fermata!z6 |
!mf!.e2.e2(e2 | !>!g>f d4) | .d2.d2(d2 | !>!f>e c4) |
(e2d2c2) | {d}(c>B) B4 | (d2c2A2) | {B}(A>G) G4 |
.e2.e2(e2 | !>!g>f d4) | .d2.d2(d2 | !>!f>e c4) |
!pp!(e2d2c2) | {d}(c>B) B4 | (.d2.c2.A2) | {B}(A>G) G4 |
!p!(d>e.d2.d2) | gz !>!d4 | (e>f.e2.e2) | az !>!e4 |
(g>a.g2.g2 | !f!a4 g2) | !pp!(3(fgf) .ez.dz | c4 (G>g) |
g4 (G>g) | g4 (G>g) | (3(fgf) .ez.dz | c4 z2 |
g6- | g6- | g6- | (g4^g2) | !f!(b>a) (g>f) (e>d) | c4 z2 :|
`
  });

  add({
    id: 'verdi-va-pensiero',
    group: 'Klasik · kolay',
    title: 'Verdi · Va, pensiero (Nabucco)',
    tip: 'Üçleme ile noktalı ritim art arda gelir: üçlemede üç nota vuruşa eşit dağılır, noktalıda kısa nota sonrakine yaklaşır. Koro alçak sesle başlar, 18. ölçüde birden güçlenir.',
    abc: String.raw`X:1
T:Verdi · Va, pensiero (Nabucco)
C:Giuseppe Verdi (1813–1901) · Nabucco, 3. perde: Tutsakların Korosu, 1842
M:4/4
L:1/8
Q:1/4=60
K:C
% Kaynak: MuseScore 1140631, "Va pensiero (Verdi) - SATB", lisans: CC0; dosya PDMX arşivinden: https://zenodo.org/records/15571083.
% Koronun ezgisi (soprano); koronun ikiye bölündüğü yerlerde üst ses. Orkestra girişi yok, ezgi eksiksiz.
% Asıl ton fa diyez majör; burada do majör. Notalar iki ayrı dizgiyle nota nota karşılaştırıldı: MuseScore 5754765 ve 5180903 (aynı).
!p!e3/2d/ | c2 G z/ g/ g2 e3/2c/ | (3(cBd) f2 z2 G3/2G/ | G2 c3/2e/ (e3/2d/) e3/2d/ | c2 B2 z2 e3/2d/ |
c2 G3/2g/ g2 e3/2c/ | (3(cBd) f2 z2 G3/2G/ | (3(Gce) (3(gf)d c2 (3(Be)d | c4 z2 e3/2e/ |
d2 (3(^fe)d c2 (3(ed)c | (B3/2c/) d2 z2 e3/2^f/ | !>!g2 ^f3/2e/ (3(ed^c) (3ed=c | (B3/2A/) !<(!(G4 e3/2)!<)!d/ |
c2 G3/2g/ !>!g2 e3/2c/ | (3(cBd) f2 z2 G3/2G/ | (3(Gce) (3(gf)d c2 (3(Be)d | c4 z2 g3/2g/ |
!ff!!>!b2 !>!b3/2!>!b/ !>!b2 (3(!>!b!>!a)!>!g | (!>!^f2 (3!>!e!>!f!>!g) d2 (3z !pp!dd | c z c z/ c/ c z c z/ c/ | !>!e2 d2 z2 d3/2d/ |
!ff!!>!b2 !>!b3/2!>!b/ !>!b2 (3(!>!b!>!a)!>!g | (!>!^f2 (3!>!e!>!f!>!g) d2 (3z !p!dd | c z c z/ c/ c z (3(ce)d | B4 z2 G3/2G/ |
f2 f3/2f/ _e2 e3/2e/ | d4 G z G3/2G/ | f2 f3/2f/ _e2 e3/2e/ | d2 G4 !>!=e3/2d/ |
!f!c2 G3/2g/ g2 e3/2c/ | (3(cBd) f2 z2 G3/2G/ | (3(Gce) (3(gf)d c2 (3(Be)d | c z e3/2e/ e2 e3/2e/ |
(a4- (3agf) (3(ef)d | c z e3/2e/ e2 e3/2e/ | (a4- (3agf) (3(ef)d | c z !pp!e3/2e/ e2 e3/2e/ | (e8- | e6) |]
`
  });

  add({
    id: 'bach-arioso',
    group: 'Klasik · orta',
    title: 'Bach · Arioso (BWV 156)',
    tip: 'Uzun bağlı notayı düz ve sıcak bir sesle tut, peşindeki onaltılıkları acele etmeden ona bağla. Ortadaki doruk tiz Mi♭\'dir: başparmak deliği yarım açık, 1–2 ve 4–6 kapalı, 3 açık.',
    abc: String.raw`X:1
T:Bach · Arioso (BWV 156)
C:Johann Sebastian Bach (1685–1750) · Kantat BWV 156'nın Sinfonia'sı; klavsen konçertosu BWV 1056'nın yavaş bölümü de bu ezgidir
M:4/4
L:1/16
Q:1/4=40
K:Bb
% Kaynak: MuseScore, "Arioso from Cantata BWV 156", keman ve piyano, lisans: CC0
% (MuseScore 6434477; dosya PDMX arşivinden: https://zenodo.org/records/15571083).
% Ezginin tamamı, süssüz biçimi: kaynaktaki 3-22. ölçüler (baştaki iki ölçü piyano girişi).
% Kaynakta do majör; alto flüte sığsın diye si♭ majöre, tam on yarım ses yukarı aktarıldı. Oktav değişikliği yok.
% Bağlar ve çarpmalar kaynaktaki gibi (ilk dokuz ölçüde bağ yazılı değil); p, mf ve f işaretleri eklendi.
% Notalar kaynakla ve Sam Franko'nun çello düzenlemesiyle (Schirmer 1915; Mutopia Project, dizen Hermógenes Hebert Pereira
% Oliveira, CC BY 3.0, https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=1902) nota nota karşılaştırıldı. Franko üç
% yerde başka yazmış: 2. ölçünün son notası, 6. ölçünün ikinci notası ve 10. ölçünün kadansı. BWV 1056'nın çok daha süslü
% klavsen biçimiyle de (MuseScore 53191, CC0) karşılaştırıldı: 181 notanın 151'i aynı anda aynı, kalanı orada süslenmiş.
!p!d4- defg c4- cdef | B2bg e4- ec'af Te2de | d2cB- B2z2 b4- bgab | c4- c=egb a4- afdc |
B4- Bdfa g4- g=ecB | Ac=ef f4- fgbd' T=e3f | f4 z4 !mf!_a4- afdc | =B4- Bcde fg_a=b d'2f2 |
!f!e2dc e'4- e'd'c'd'/=b/ c'4- | c'b_ag fed=b (c'3d') d'3c' | c'4 z4 !mf!e4- edce | d4- dBcd efg_a b_a/g/ _a2- |
_a2g2 zcde (3(=AG)A (3(BA)B (3(cB)c (3(dc)d | (3(ed)e c'2- c'dec dfbg feab | Td2c2 z4 !p!(d4- defg) | c4- cdef (B2bg e4- |
e)(c'af) (e2de) dfdB _A2GA | (G4- GA)(AB) (BA)(BG) ({B}TA3B) | B4- B(dg=e fb)(._e.d) ({Bcd}Tc3B) | !fermata!B8 z8 |]
`
  });

  add({
    id: 'bach-bourree',
    group: 'Klasik · orta',
    title: 'Bach · Bourrée (BWV 996)',
    tip: 'Dans adımı gibi çal: dörtlükleri kısa ve hafif tut, ikişer sekizlik bir sonraki vuruşa doğru yürüsün. Fa♯–Sol geçişinde başparmak açık kalır, yalnız 1. parmak kalkar; önce bunu yavaş çalış.',
    abc: String.raw`X:1
T:Bach · Bourrée (BWV 996)
C:Johann Sebastian Bach (1685–1750) · Lavta süiti, mi minör, BWV 996, 5. bölüm, Bourrée
M:2/2
L:1/8
Q:1/2=72
K:Gm
% Kaynak: MuseScore, "Bourrée BWV 996", keman ve viyola düzenlemesi, dizen Alexander Jewstügow, lisans: CC0
% (MuseScore 5420716; dosya PDMX arşivinden: https://zenodo.org/records/15571083).
% Parçanın tamamı, üst ses (kemanın partisi); tekrarlar kaynaktaki gibi. Alt ses alınmadı.
% Özgün ton mi minör; pes re♯ alto flüte sığsın diye sol minöre, tam üç yarım ses yukarı aktarıldı. Oktav değişikliği yok.
% Notalar, lavta tabının 1921 baskısından yapılmış Mutopia Project dizgisiyle (dizen Rudy Matela, lisans: Public Domain,
% https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=1743) ve MuseScore 4862794 ile (Public Domain) nota nota
% karşılaştırıldı. Uzun do♯5'in süsü Mutopia'dan. Kaynaklarda bağ yok; mf ve p işaretleri eklendi.
|: !mf!ga | b2ag ^f2ga | d2=e^f g2=f_e | d2cB A2Bc | dcBA G2ga |
b2ag ^f2ga | d2=e^f g2=f_e | d2cB A3B | B6 :|
|: !p!dB | f2ce d2bf | g2df e2dc | =B2cd e2dc | c6 !mf!fc |
d2bf g2df | e2c'g a2=eg | f2=ed P^c3d | d6 d'a |
=b2ag c'2g_b | a2gf b2f_a | g2c'g a2=eg | ^f2d4 gd |
e2fc d2eB | c2dA B2AG | ^F2GA B2AG | G6 :|
`
  });

  add({
    id: 'bach-jesu-joy',
    group: 'Klasik · orta',
    title: 'Bach · Jesu, Joy of Man\'s Desiring (BWV 147)',
    tip: 'Her üçlemeyi dilinle başlat, üç notayı eşit ve bağlı çal; nefesi uzun notalardan hemen önce al. Sol\'den tiz Do\'ya çıkarken başparmak tam açıktan yarım açığa geçer.',
    tipOther: 'Üçlemeleri eşit ve bağlı çal, ezgi su gibi aksın. Aralarda gelen uzun notalar koralin ezgisidir: onları daha dolgun çal, süresini tam ver.',
    abc: String.raw`X:1
T:Bach · Jesu, Joy of Man's Desiring (BWV 147)
C:Johann Sebastian Bach (1685–1750) · "Jesus bleibet meine Freude", Kantat BWV 147'nin koralı
M:3/4
L:1/8
Q:1/4=72
K:C
% Kaynak: MuseScore, "Herz und Mund und Tat und Leben BWV 147", koro, yaylılar ve org, lisans: CC0
% (https://musescore.com/score/4390641; dosya PDMX arşivinden: https://zenodo.org/records/15571083). Dosyada dizenin adı yok.
% Koralın tamamı, tek ses: koro söylerken soprano ezgisi (uzun notalar), aralarda 1. kemanın üçlemeleri; aynı seçim bir
% blokflüt düzenlemesinde de var (MuseScore 1379971, lisans: CC0, aynı arşiv). Kaynaktaki 17-31. ölçüler ilk dizenin aynen
% tekrarı olduğu için atlandı: buradaki 1-16. ölçüler kaynakta 1-16, 17-56. ölçüler kaynakta 32-71.
% Özgün ton sol majör; pes notalar alto flüte sığsın diye do majöre, tam beş yarım ses yukarı aktarıldı. Oktav değişikliği yok.
% Bağlar 1. kemandan. 44. ölçünün sonu, kaynaktaki iki dörtlük (mi-re) yerine öbür iki dizgideki gibi tek uzun re; trilli.
% Notalar bu iki dizgiyle ve üçüncü bir dizgiyle (MuseScore 5787272, Public Domain) nota nota karşılaştırıldı.
(3zcd ((3egf) ((3fag) | ((3gc'b) ((3c'ge) ((3cde) | ((3fga) ((3gfe) ((3dec) | ((3Bcd) ((3GBd) ((3fed) |
((3ecd) ((3egf) ((3fag) | ((3gc'b) ((3c'ge) ((3cde) | ((3Agf) ((3edc) ((3GcB) | (3ceg (3c'ge (3ceg |
e4 f2 | g4 g2 | f4 e2 | (3dGA (3Bdc (3dfe | (3fdB (3GBd (3fed | e4 f2 | g4 e2 | (de/f/) (e2 d2) |
((3ced) ((3egf) ((3fag) | ((3gc'b) ((3c'ge) ((3cde) | ((3fga) ((3gfe) ((3dec) | ((3Bcd) ((3GBd) ((3fed) |
((3ecd) ((3egf) ((3fag) | ((3gc'b) ((3c'ge) ((3cde) | ((3Agf) ((3edc) ((3GcB) | ((3ceg) ((3c'ge) ((3ce^f) |
d4 e2 | f4 f2 | (e3 f/g/) e2 | ((3dfe) ((3fag) ((3g_ba) | ((3ad'^c') ((3d'af) ((3def) | ((3_bag) ((3fed) ((3Ad^c) |
f4 g2 | a4 a2 | (g3 a/_b/) g2 | ((3fc'_b) ((3c'af) ((3cd_e) | ((3dfe) ((3fd_B) ((3GA_B) | ((3AFG) ((3Ac=B) ((3ced) |
e4 f2 | g4 g2 | f2 Te4 | (3dGA ((3Bdc) ((3dfe) | ((3fdB) ((3GBd) ((3fed) | e4 f2 | g4 e2 | (de/f/) Td4 |
((3ceg) ((3c'ge) ((3ceg) | ((3_bge) ((3ceg) ((3afd) | ((3Bdf) ((3gec) ((3Ace) | ((3fdB) ((3GBd) ((3fed) |
((3ecd) ((3egf) ((3fag) | ((3gc'b) ((3c'ge) ((3cde) | ((3fga) ((3gfe) ((3dec) | ((3Bcd) ((3GBd) ((3fed) |
((3ecd) ((3egf) ((3fag) | ((3gc'b) ((3c'ge) ((3cde) | ((3Agf) ((3edc) ((3GcB) | !fermata!c6 |]
`
  });

  add({
    id: 'bach-musette',
    group: 'Klasik · orta',
    title: 'Bach · Musette (BWV Anh. 126)',
    tip: 'Baştaki tiz Do, Si♭ ve La\'da başparmak deliği yarım açık kalsın; Sol\'e inerken başparmağını tamamen kaldır. En pes Fa\'da bütün delikleri sıkıca kapat ve yumuşak üfle.',
    abc: String.raw`X:1
T:Bach · Musette (BWV Anh. 126)
C:Johann Sebastian Bach (1685–1750) adıyla bilinir, bestecisi kesin değil · Anna Magdalena Bach'ın Nota Defteri, no. 22
M:2/4
L:1/16
Q:1/4=104
K:F
% Kaynak: Mutopia Project, "Musette" BWV Anh. 126, klavsen; Bach-Gesellschaft baskısından, dizen Allen Garvin,
% lisans: Public Domain (https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=79).
% Parçanın tamamı, sağ elin ezgisi; sol el yok. İkinci bölümden sonra ilk sekiz ölçü geri gelir; Mutopia dizgisinde yazılı
% olmayan bu dönüş kamu malı ikinci bir dizgiden alındı (MuseScore 4596183, lisans: Public Domain; dosya PDMX arşivinden:
% https://zenodo.org/records/15571083). Özgün ton re majör; pes notalar alto flüte sığsın diye fa majöre, tam üç yarım ses
% yukarı aktarıldı. İkinci bölümün son ölçüsü (20. ölçü, dört nota) bir oktav tizden yazıldı. Kaynakta bağ ve nüans yok.
% Notalar Mutopia'nın MIDI'siyle ve ikinci dizgiyle nota nota karşılaştırıldı.
|: c'4 bagf | c'4 bagf | ABc2 B2A2 | G2c2 A2F2 |
c'4 bagf | c'4 bagf | ABc2 B2A2 | G2c2 F4 :|
|: efg2 efg2 | c'2g2 g4 | c'2g2 c'2g2 | fedc d2G2 |
g2^f2 G2=f2- | f2e2 c'2=b2 | g2^f2 G2=f2- | f2e2 c'2=b2 |
g^fe^f g^fe^f | g2=B2 c2=f2 | efg2 c2F2 | efg2 c4 |
c'4 bagf | c'4 bagf | ABc2 B2A2 | G2c2 A2F2 |
c'4 bagf | c'4 bagf | ABc2 B2A2 | G2c2 !fermata!F4 :|
`
  });

  add({
    id: 'bach-sheep',
    group: 'Klasik · orta',
    title: 'Bach · Sheep May Safely Graze (BWV 208)',
    tip: 'Baştaki ve sondaki ikili bağlı notalar Bach\'ın alto blok flüt için yazdığı partidir: hafif, çan gibi çal; aradaki şan ezgisinde sesi genişlet. Hızlı Re–Mi♭–Fa çıkışında başparmak deliği hep yarım açıktır: Re\'de 1–2, Mi♭\'de 1–2 ve 4–6, Fa\'da 1, 4 ve 5 kapalı.',
    abc: String.raw`X:1
T:Bach · Sheep May Safely Graze (BWV 208)
C:Johann Sebastian Bach (1685–1750) · "Schafe können sicher weiden", Av Kantatı BWV 208, no. 9; iki alto blokflüt, soprano ve sürekli bas
M:4/4
L:1/16
Q:1/4=56
K:Bb
% Kaynak: Mutopia Project, "Schafe Können Sicher Weiden", Breitkopf & Härtel 1881 baskısından, dizen Jeremy Visser,
% lisans: Public Domain (https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=1794).
% Aryanın ilk bölümü, 1-21. ölçüler (21. ölçünün uzatma işaretli ilk vuruşunda biter); özgün ton si♭ majör, özgün perdeler.
% Tek ses: 1-4 ve 17-21. ölçüler ile 15. ölçünün ilk yarısı birinci blokflütün kendi partisi, araları sopranonun ezgisi.
% Oktav değişikliği yok; bağlar ve triller kaynaktaki gibi. Bach bu partiyi alto blokflüt için yazmıştır, fa6 da onundur.
% Notalar iki ayrı dizgiyle nota nota karşılaştırıldı: MuseScore 5724972 (CC0) ve 5736586 (PDMX: https://zenodo.org/records/15571083).
!mf!f2(fd) f2(fd) (f2g2)(g2b2) | e2(ec) e2(ec) (e2a2)(a2c'2) | b2-(b/c'/d') (bd')(c'f) !p!b2-(b/c'/d') (bd')(c'f) |
!f!b2(d'/e'/f') (d'b)(c'a) !p!b2(d'/e'/f') (d'b)(c'a) | !mf!B4 (d2c2) c6d2 | e4 (g2f2) Td4 (c2B2) | (d2B2)(A2G2) c6d2 |
A4 (G2F2) F8 | F4 (_A2G2) G6=A2 | B4 (d2c2) A4 (G2F2) | f4 (g2f2) (f2d2)(c2B2) | f4 (g2f2) (f2d2)(c2B2) |
e6f2 (d2c2)(B2c2) | A6B2 B8 | (f2g2)(g2b2) (g2e2)(d2c2) | f6g2 Td6cB |
!mf!b2(fd) f2(fd) (f2g2)(g2b2) | e2(ec) e2(ec) (e2a2)(a2c'2) | b2-(b/c'/d') (bd')(c'f) !p!b2-(b/c'/d') (bd')(c'f) |
!f!b2(d'/e'/f') (d'b)(c'a) !p!b2(d'/e'/f') (d'b)(c'a) | !fermata!b4 |]
`
  });

  add({
    id: 'bach-siciliano',
    group: 'Klasik · orta',
    title: 'Bach · Siciliano (BWV 1031)',
    tip: 'Noktalı ritmi beşik sallar gibi yumuşak çal, bir ölçü süren uzun notalarda nefesi sonuna kadar eşit tut. Re–Mi♭ geçişinde 2. parmak kalkarken 3 ve 4 aynı anda kapanır; bunu ayrıca çalış.',
    abc: String.raw`X:1
T:Bach · Siciliano (BWV 1031)
C:Johann Sebastian Bach (1685–1750) · Flüt ve klavsen sonatı, mi♭ majör, BWV 1031, 2. bölüm, Siciliano
M:6/8
L:1/16
Q:3/8=40
K:Gm
% Kaynak 1: MuseScore, "Siciliano aus der zweiten Flötensonate", alto blokflüt ve piyano, lisans: CC0 (MuseScore 4555661;
% dosya PDMX arşivinden: https://zenodo.org/records/15571083). Bölümün tamamı; baştaki üç ölçülük piyano girişi yok.
% Özgün ton sol minör, aktarılmadı. 20. ölçünün ikinci yarısı ile 21. ölçünün ilk iki notası alto flüte sığsın diye bir oktav
% tizden, flütün sustuğu 21-22. ölçülerde klavsenin sağ eli; ikisi de bu düzenlemedeki gibi.
% Kaynak 2: Mutopia Project, "Siciliano", flüt ve gitar; Bach-Gesellschaft baskısından, dizen Mike Blackstock, lisans: Public
% Domain (https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=1535). 30. ölçünün sonu bu kaynaktaki gibi.
% Notalar iki kaynakla ve iki ayrı partisyonla (MuseScore 5609974 ve 1071146, CC0) nota nota karşılaştırıldı. Mutopia üç
% yerde tek başına farklı: 5. ölçünün tiz do'su orada la, 14-15. ölçülerin bağı yok, 16. ölçüde bağ yerine sus var.
% Kaynaklarda cümle bağı yok; 4. ve 32. ölçülerin trilleri son iki partisyondan. Eserin J. S. Bach'a ait olduğu kesin değildir.
!mf!d3ed2 d2g2e2 | c12 | c3dc2 c2a2c2 | {c}TB3AG2 z6 |
B2d2e2- e2c'2e2 | e2d2z2 f2b2f2- | f2g2f2- f2e2d2 | cfac'bd' c'bagfe |
d2z4 z6 | f3gf2 f2b2g2 | e12 | e3fe2 e2c'2e2 |
dFGABc dfb2d2 | d2c4- c2a2c2- | cABdga b3ag2 | a3gf2- f=egfed |
^c4d2 =e^gaefd | ^c4d2 =e^gaefd | ^cd=e2A2 Bdcded | Ad^cd=ed gbagfe |
f2d2d2 eg^fgag | dg^fgag cedcBA | d3ed2 d2g2e2 | c12 |
c3dc2 c2a2c2 | BGABcd efedcB | A^cdABG ^F4G2 | A^cdABG ^F4G2 |
AGAB=cd e2d2c2 | BdcBAG e3/2c/B2A2 | G2d2B2 G2g2B2 | zBABgB B3/2c/{B}TA4 | !fermata!G12 |]
`
  });

  add({
    id: 'bach-wachet-auf',
    group: 'Klasik · orta',
    title: 'Bach · Wachet auf (BWV 645)',
    tip: 'Yürüyüş gibi düzenli say, ikili bağlarda ilk notaya hafifçe yaslan. Tiz Re ve Mi\'de başparmak deliği yarım açıktır: Re\'de yalnız 1 ve 2, Mi\'de 1, 2, 4 ve 5 kapalıdır.',
    abc: String.raw`X:1
T:Bach · Wachet auf (BWV 645)
C:Johann Sebastian Bach (1685–1750) · "Wachet auf, ruft uns die Stimme", Schübler Koralleri no. 1, BWV 645 (Kantat BWV 140, 4. bölüm)
M:4/4
L:1/16
Q:1/4=66
K:D
% Kaynak: MuseScore, "Wachet auf, ruft uns die Stimme", org, lisans: Public Domain
% (MuseScore 4604164; dosya PDMX arşivinden: https://zenodo.org/records/15571083).
% Sağ elin ünlü ezgisi; tenorun koralı alınmadı. Baştaki 1-13. ölçüler ile bitişteki 46-56. ölçüler; 13. ölçünün sonu,
% 46. ölçüden hemen öncekiyle aynı hazırlık notası olduğu için aradaki 14-45. ölçüler atlanabildi.
% Özgün ton mi♭ majör; alto flüte sığsın diye re majöre, tam on bir yarım ses yukarı aktarıldı. Oktav değişikliği yok.
% Bağlar, çarpmalar ve triller kaynaktaki gibi; mf ve p işaretleri eklendi.
% Notalar iki ayrı dizgiyle nota nota karşılaştırıldı: MuseScore 5931288 (CC0) ve Bach-Gesellschaft baskısından Mutopia
% Project 601 (dizen Bart Golsteijn, CC BY-SA 2.5, https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=601).
!mf!A2 | (de)f2 (f2e2) (g2f2) (A2G2) | (fd)e2 (G2F2) (c2d2) z2A2 | (de)f2 (f2e2) (g2f2) (A2G2) | (fd)e2 (G2F2) (c2d2) z2a2 |
a4 (gfed) (edcB) A2Bc | (de)(fe) (gfed) (f2e2) z2A2 | (f2^g4)a2 {e}dcd2 z2B2 | (^g2a4)b2 {e}dcd2 z2{bc'}d'2 |
(c'ba2) a^ga2- a(^gfe) (dcBA) | (Bcd2) {e}(dc)d2- d(^gab a^gfe) | a2e2 Tc2BA (AdcB) c2A2 | {^G}F3^G ^G3F/^G/ A4 z2!p!A2 |
(de)f2 (f2e2) (g2f2) (A2G2) | (fd)e2 (G2F2) (c2d2) z4 | z4 z2!mf!a2 a4 (gfed) | (edcB) A2Bc (de)(fe) (gfed) |
(f2e2) z2d2 (b2c'4)d'2 | gfg2 z2b2 (c'2d'4)e'2 | {a}gfg2 z2e2 fed2- Tdcd2- | d=c'ba gfed efg2- Tgfg2- |
g(cde dcBA) a2d2 fedc | (dgfe) f2d2 {c}B3c c3d | !fermata!d16 |]
`
  });

  add({
    id: 'bach-gounod-ave-maria',
    group: 'Klasik · orta',
    title: 'Bach-Gounod · Ave Maria',
    tip: 'Uzun notaları düz ve dolu tut, küçük notaları onlara bağla. Ezgi basamak basamak yükselir, 30. ölçüde en tiz yerine varır: sesi oraya kadar azar azar büyüt, sonra sakinleşerek in.',
    abc: String.raw`X:1
T:Bach-Gounod · Ave Maria
C:Charles Gounod (1818–1893), Bach'ın Do majör Prelüdü (BWV 846) üzerine, 1853
M:4/4
L:1/8
Q:1/4=72
K:C
% Kaynak: Mutopia Project, "Ave Maria: Méditation sur le premier Prélude de J. S. Bach", dizgi Yann Leprince, CC0; dayandığı baskı: Heugel, 1856
% (https://www.mutopiaproject.org/ftp/GounodC/AveMaria-PianoViolin/). Keman partisinin ilk yarısı; piyanonun girişi ve kemanın bir
% oktav tiz tekrarı yok. Son iki ölçünün beş notası alto flütün sesleri için bir oktav tize alındı. Ton kaynaktaki gibi.
% Kaynağın MIDI dosyasıyla ve ayrı bir dizgiyle (MuseScore 5366387, CC0) nota nota karşılaştırıldı; orada bazı süreler sadeleştirilmiş.
!p!e8 | f8 | g6 d2 | e6 z2 |
a4- a(A Bc) | d7/2e/ d2 z2 | g4- g(G AB) | c7/2d/ c2 z2 |
!mf!c'4- c'(c de) | (^f3 e) (d2 A2) | B4- B z d2 | e4- e(e fg) |
(a4 A2) z2 | d4- d(d ef) | (g4 G2) z2 | !p!c4- c(c de) |
f4- f(f ga) | (b3 a) (g2 d2) | e6 z3/2e/ | (g4 e2) z3/2e/ |
!mf!(a4 A2) z3/2a/ | (a4 c2) z3/2a/ | (c'4 _e2) z3/2c'/ | (c'4 d2) z3/2d/ |
!p!d4- d(d cB) | (g3 e c2) z2 | f4- f(f ed) | (d'3 b g4) |
!f!a4- a(a bc') | e'4- e'(c' ge) | d4- d(a ba) | (ag fd) (bg fd) |
c4- c z z2 |]
`
  });

  add({
    id: 'beethoven-9-senfoni',
    group: 'Klasik · orta',
    title: 'Beethoven · 9. Senfoni, Neşeye Övgü (Op. 125)',
    tip: 'Temada Fa♯\'ten Sol\'e geçerken yalnız 1. parmağını kaldır; başparmak deliği ikisinde de açık kalır. Sekizlikli çeşitlemeyi önce yarı hızda çal, iki notada bir dil vur.',
    abc: String.raw`X:1
T:Beethoven · 9. Senfoni, Neşeye Övgü (Op. 125)
C:Ludwig van Beethoven (1770–1827) · 9. Senfoni, re minör, op. 125, 4. bölüm, Allegro assai
M:4/4
L:1/8
Q:1/4=132
K:D
% Kaynak: OpenScore / Hauptstimme, "Symphony No. 9", op. 125, 4. bölüm, orkestra ve koro partisyonu, lisans: CC0
% (https://github.com/MarkGotham/Hauptstimme). Öncü ses seçilirken aynı projenin işaretlerine de bakıldı (CC BY-SA).
% Önce kemanların çaldığı tema, yazılı tekrarlarıyla (kaynakta 141-163. ölçüler); sonra obuanın geçişi (293-297) ve
% solistlerin sekizliklerle süslediği çeşitleme (297-313). Aradaki bölümler atlandı. Özgün ton re majör, aktarılmadı.
% Çeşitlemede ezgi sesten sese geçer: önce bas (burada iki oktav tizden), 32. ölçüden sonra alto (bir oktav tizden),
% 36. ölçüden sonra soprano (yazıldığı yerde). 32. ölçüde basın son notası sekizliğe kısaldı, altonun ilk notası (sol) yok.
% Notalar kaynakla ve iki ayrı partisyonla (MuseScore 5942325, tam partisyon; 192793, piyano ve koro; ikisi de CC0, PDMX
% arşivi: https://zenodo.org/records/15571083) nota nota karşılaştırıldı.
!p!(f4 g2a2) | (a2g2 f2e2) | (d4 e2f2) | (f3e) e4 |
(f4 g2a2) | (a2g2 f2e2) | (d4 e2f2) | (e3d) d4 |
(e4 f2d2) | (e2fg f2d2) | (e2fg f2e2) | !<(!(d2e2 A2)!<)!f2- |
!p!f2(f2 g2a2) | (a2g2 f2e2) | (d4 e2f2) | (e3d) d4 |
(e4 f2d2) | (e2fg f2d2) | (e2fg f2e2) | (d2e2 A2)f2- |
f2(f2 g2a2) | (a2g2 f2e2) | (d4 e2f2) | (e3d) d2!p!(a2 |
g3f) f2(d'2 | =c'3b) b2(ge | dcec BABc) | (dfec d)(fge |
fg)(ef) (ga)(ba) | (ag)(bg) (fe)(ge) | (de)(fg) (ab)(c'd') | (d'c')(e'd') c'(fag |
fg)(^ga) (^ga)(ba) | (a=g)(bg) (fe)(ge) | (de)(fg) (ab)(c'd') | (d'c')(bc') d'(def- |
fe)(de) (gf)(ed) | (fe)(de) (gf)(ed) | (fe)(de) (gf)(fe) | (ed)(de) A2f2- |
!<(!(fg)(ef) (ga)(ba) | (ag)(bg) (fe)(ge) | (ed)(c!<)!d) !f!(feg)f | (fe2)A d4 |]
`
  });

  add({
    id: 'beethoven-fur-elise',
    group: 'Klasik · orta',
    title: 'Beethoven · Für Elise',
    tip: 'Açılıştaki La–Sol♯ gidiş gelişi en zor yer: başparmak yarım açıktan tam açığa, parmaklarla aynı anda geçsin. Önce çok yavaş çal.',
    abc: String.raw`X:1
T:Beethoven · Für Elise
C:Ludwig van Beethoven (1770–1827) · Bagatel WoO 59
M:3/8
L:1/16
Q:3/8=48
K:Dm
% Kaynak: Mutopia Project, "Für Elise" WoO 59, piyano; Breitkopf & Härtel 1888 baskısından, dizen Stelios Samelis,
% lisans: Public Domain (https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=931).
% Rondonun ünlü A bölümü (1-22. ölçüler), sağ elin ezgisi; sol elin eşliği yok.
% Asıl ton la minör; alto flüte oturması için dörtlü tiz, re minöre aktarıldı.
% İkinci bölümde bir kez geçen tiz La (asılda Mi6, re minörde La6) flütün aralığı dışında: o iki nota
% (La5–La6) bir oktav pes yazıldı (La4–La5). Son ölçüdeki geçiş akorları yerine Re ile bitirildi.
% Notalar kaynağın MIDI'siyle nota nota karşılaştırıldı.
|: !pp!a^g | a^gae=gf | d2 zFAd | e2 zA^ce | f2 zAa^g | a^gae=gf | d2 zFAd | e2 zAfe |1 d4 :|2 d2 zefg |
|: a3cba | g3Bag | f3Agf | e2 zAaz | zAaz z^g | a2 z^ga^g | a^gae=gf | d2 zFAd | e2 zA^ce |
f2 zAa^g | a^gae=gf | d2 zFAd | e2 zAfe |1 d2 zefg :|2 d6 |]
`
  });

  add({
    id: 'beethoven-menuet',
    group: 'Klasik · orta',
    title: 'Beethoven · Menuet (WoO 10 No. 2)',
    tip: 'İlk vuruşa hafifçe yaslan, noktalı notaları zarif ve hafif çal. Mi–Re♯ dönüşlerinde Re♯ çatal parmaklıdır: 2 açık, 3 ve 4 kapalı.',
    abc: String.raw`X:1
T:Beethoven · Menuet (WoO 10 No. 2)
C:Ludwig van Beethoven (1770–1827) · Sechs Menuette, WoO 10 No. 2
M:3/4
L:1/16
Q:1/4=90
K:C
% Kaynak: MuseScore 5881998, "6 Minuets, WoO 10", piyano (dizen PianoXML), lisans: Public Domain
% (https://musescore.com/pianoxml/scores/5881998); PDMX veri kümesinden alındı (https://zenodo.org/records/15571083).
% Sağ elin üst sesi; asıl ton sol majör, alto flüte oturması için tam dörtlü tiz, do majöre aktarıldı.
% Değişiklik: Trio'nun 7. ölçüsünün son sekizliği (aktarınca pes re) alto flütün altında kaldığı için bir oktav tiz yazıldı.
% Karşılaştırma 1: MuseScore 5045054, yalnız keman (dizen Sean Mail, CC0); karşılaştırma 2: MuseScore 6269917, keman ve
% piyano (CC0). Farklar: 5045054 ilk bölümün 6. ölçüsünün sonunu noktalı, Trio'nun 3. ölçüsünün son notasını diyezsiz
% yazar; özgün piyano metni ile 6269917 burada yazıldığı gibidir.
% Belirsiz: hız kaynakta sayıyla yazmıyor, 90 varsayımdır.
|: !p!(e3f | g3^f g3^f g3^f | g8) (a3e) | f8 (g3d) | e4 z4 (c3d |
e3^d e3^d e3^d | e8) d2c2 | (c2B2) B2d2 (c2A2) | G4 z4 :|
|: (g2c'2) | (c'4b4) c'4 | !sfz!d'8 (c'bag) | (f4e4) (a3f) | (e4d2)z2 (c3d |
!f!e3^d e3^d e3^d | e8) (f3^c) | d8 (e3B) |1 c4 z4 :|2 c4 z2 ||
% Trio
|: !p!(g2^f2g2) | (e2g2c2e2G2e2) | (d2f2B2d2G2B2) | (c2B2c2d2e2^f2) | (g2^f2g2a2g2=f2) |
(e2^d2e2f2e2=d2) | (c2e2d2c2B2d2 | A2B2c2A2^F2d2) | G4 z2 :|
|: (g2^f2g2) | (a2f2d2) (e2d2e2) | (f2d2B2) (g2^f2g2) | (a2f2d2) (e2d2e2) | (f2d2B2) (g2^f2g2) |
e2g2c2e2G2c'2 | (a2c'2) (f2a2) (d2f2) | (B2d2G2A2^A2B2) |1 (d4c2) :|2 (d4c2) z2 ||
% Baştan (D.C.): menuet bir kez daha, tekrarsız
!p!(e3f | g3^f g3^f g3^f | g8) (a3e) | f8 (g3d) | e4 z4 (c3d |
e3^d e3^d e3^d | e8) d2c2 | (c2B2) B2d2 (c2A2) | G4 z4 (g2c'2) |
(c'4b4) c'4 | !sfz!d'8 (c'bag) | (f4e4) (a3f) | (e4d2)z2 (c3d |
!f!e3^d e3^d e3^d | e8) (f3^c) | d8 (e3B) | c4 z4 |]
`
  });

  add({
    id: 'beethoven-pastoral',
    group: 'Klasik · orta',
    title: 'Beethoven · Pastoral Senfoni, Çoban Şarkısı (Op. 68)',
    tip: 'Çoban çağrısını uzaktan gelen bir yankı gibi yumuşak çal, noktalı notaları hafif dille ayır. Temadaki tiz La–Fa–tiz Do atlamalarında başparmak deliği yarım açık, kapalı, yine yarım açık olur; yavaşça ayrı çalış.',
    abc: String.raw`X:1
T:Beethoven · Pastoral Senfoni, Çoban Şarkısı (Op. 68)
C:Ludwig van Beethoven (1770–1827) · 6. Senfoni "Pastoral", fa majör, op. 68, 5. bölüm, Hirtengesang, Allegretto
M:6/8
L:1/8
Q:3/8=60
K:F
% Kaynak: OpenScore / Hauptstimme, "Symphony No.6", op. 68, 5. bölüm, orkestra partisyonu, lisans: CC0
% (https://github.com/MarkGotham/Hauptstimme). Öncü ses seçilirken aynı projenin işaretlerine de bakıldı (CC BY-SA).
% Çoban çağrısı (klarnet, sonra korno), kemanların teması, orta kısım ve temanın dönüşü: kaynakta 1-16, 34-35 ve 38-71.
% ölçüler. Temanın hemen ardından gelen iki tekrarı (17-32) ile viyola ve çellonun aynı cümleleri (32-33, 36-37) atlandı.
% Özgün ton fa majör, aktarılmadı. Oktavlar: kornonun çağrıları, 21-22. ölçülerin başı (viyola) ve 23-30. ölçülerin pes
% notaları bir oktav tizden; 35 ve 36. ölçülerin son notası bir oktav pesten.
% Notaların tamamı kaynakla nota nota, 250'si MuseScore 2437586 ile (piyano, lisans: CC0; PDMX arşivi,
% https://zenodo.org/records/15571083) karşılaştırıldı; orada iki nota farklıdır (4. ve 42. ölçülerin son notası). 1-16.
% ölçüler G. Grove'un kitabındaki örneklerle de okundu (Beethoven and his Nine Symphonies, 1896): 4. ölçü aynı, 8. ölçünün
% ikinci yarısı orada la yerine sol.
!p!c3 (.G2.e) | c3 (.G2.e) | (.c.G.e) (.c.G.e) | (.c.G.e) (.c.G.e) |
g3 (.c2.c') | g3 (.c2.c') | !<(!(.g.c.c') (.g.c.c') | (.g.c.c') (.a.c!<)!.c') |
!p!(a3 f2c') | (a3 f2)(c | f2a c'2a) | b3-b2(g |
b3 g2c') | (a3 f2)(a | g2d e2c) | (cf2-f2)c |
!f!(cf2) (cg2) | (ca2) (c'b).g/.e/ | (cf).f (cg).g | (ca).a (c'b).g/.e/ |
!sfz!(dc).A/.F/ !sfz!(ed).=B/.G/ | !sfz!(fe).c/.G/ !sfz!(gf).d/.=B/ | (ag).e/.c/ (ag).e/.c/ | G2e .e.e.e |
(gf).d/.=B/ (gf).d/.B/ | G2d .d.d.d | (a/g/).^f/.g/.e/.c/ (a/g/).f/.g/.e/.c/ | G2e .e.e.e |
(g/f/).e/.f/.d/.=B/ (g/f/).e/.f/.d/.B/ | G2d .d.d.d | e2z !p!(fea | g=bc') !f!d'2d' |
c'z!p!(e fea | g=bc') !f!d'2.d' | !ff!(c'3 g)z.e | (d'3 a)z.f |
!f!c'3- !p!(c'ge' | c'ge' c'ge') | !>(!(c'ge' ge!>)!c') | !pp!(gec' ecg) |
(ecg) (.c.G.e) | (.c.G.e) (.c.G.c) | !p!(.g.c.c') (.g.c.c') | !<(!(.g.c.c') .B/.c/.d/.e/.f/!<)!.g/ |
!p!(a3 f2c') | (a3 f2)(c | f2a c'2a) | b3-b2(g |
b3 g2c') | (a3 f2a) | (g2d e2c) | (cf2-f2)z |]
`
  });

  add({
    id: 'beethoven-patetik-adagio',
    group: 'Klasik · orta',
    title: 'Beethoven · Patetik Sonat, Adagio (Op. 13)',
    tip: 'Uzun bağları tek nefeste taşı, sesi hiç kesmeden notadan notaya geç; nefesi bağ bitince al. Fa–Fa♯ geçişinde başparmağını kaldırırken 1. deliği kapat: bu iki sesi ayrıca yavaş çalış.',
    abc: String.raw`X:1
T:Beethoven · Patetik Sonat, Adagio (Op. 13)
C:Ludwig van Beethoven (1770–1827) · 8. Piyano Sonatı "Pathétique", do minör, op. 13, 2. bölüm, Adagio cantabile
M:2/4
L:1/16
Q:1/4=36
K:Bb
% Kaynak: Mutopia Project, "Sonata No. 8 “Pathétique” (2nd Movement: Adagio cantabile)", piyano; Berners 1908 ve Peters 1910
% baskılarından, dizen Chris Sawer, lisans: Public Domain (https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=295).
% Bölümün sonu (kaynakta 51-73. ölçüler): ünlü tema iki kez, ardından kapanış. Sağ elin ezgisi; eşlik yok.
% Özgün ton la♭ majör; pes notalar alto flüte sığsın diye si♭ majöre, tam iki yarım ses yukarı aktarıldı.
% Oktavlar: tema kaynakta önce pes, sonra bir oktav tiz çalınır; burada ikisi de tiz oktavda. 18-20. ölçülerde kaynaktaki
% oktavların alt sesi yazıldı; son iki ölçüdeki pes notalar (22. ölçünün ikinci yarısından sona kadar) bir oktav tizden.
% "rf" işaretleri aksanla gösterildi. Notalar kaynağın MIDI'siyle ve klarnet düzenlemesiyle (Henry Miller, MuseScore
% 3475681, lisans: CC0; PDMX arşivi, https://zenodo.org/records/15571083) nota nota karşılaştırıldı.
!p!(d4 c4 | f6 e2) | (d2f2b2c'2) | (f6 ^f2 |
g4) (c3d/e/) | (f4 =B4 | e4) (3(ed).c (3(cB).A | (c4 B2) z2 |
(d4 c4 | f6 e2) | (d2f2b2c'2) | (f6 ^f2 |
g4) (c3d/e/) | (f4 =B4 | e4) (3(ed).c (3(cB).A | !pp!B2z2 z2(f>^f) |
!<(!g2-(3(gf)!<)!.e !>(!(3.d.c.B (A/e/c/!>)!A/) | (!turn!B>d F2) z2(f>^f) | !<(!g2-(3(gf)!<)!.e !>(!(3.d.c.B (3(Ae!>)!A) | B2z2 (3!>!{f}(ede) (3(gf).e |
d2z2 (3!>!{d}(c=Bc) (3(ed).c | B2z2 (3!>!{d}(c=Bc) (3(ed).c | !pp!BzBz !fermata!B4 |]
`
  });

  add({
    id: 'beethoven-romans',
    group: 'Klasik · orta',
    title: 'Beethoven · Romans (Op. 50)',
    tip: 'Uzun cümleleri tek nefeste, bağlı çal; küçük süs notalarını vuruşun hemen önünde hafifçe dokundur. Tril ve grupetto işaretlerini ilk çalışmada atla, ezgi oturunca ekle.',
    abc: String.raw`X:1
T:Beethoven · Romans (Op. 50)
C:Ludwig van Beethoven (1770–1827) · Keman ve orkestra için fa majör Romans, op. 50, Adagio cantabile
M:4/4
L:1/16
Q:1/4=54
K:C
% Kaynak: Mutopia Project, "Romanze" op. 50, orkestra partisyonu; Breitkopf & Härtel baskısından (1862-65), dizen Stelios
% Samelis, lisans: Public Domain (https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=911). Solo keman partisi.
% Alınan yerler: tema (1-8. ölçüler), ilk ara ezgi (20-23) ve temanın son, süslü gelişi (79-86). Aradaki orkestra bölümleri,
% minör bölüm ve bitiş yok; iki yer kaynakta art arda değildir.
% Özgün ton fa majör; alto flütte rahat çalınsın diye tam dörtlü pese, do majöre aktarıldı.
% 5. ve 6. ölçülerde trilin bitişi, kaynakta temanın son gelişindeki gibi (bir onaltılık, iki otuzikilik) yazıldı.
% 7. ve 19. ölçülerde ikinci la'nın üstündeki grupetto işareti yazılmadı.
% Notalar J. Joachim'in keman baskısıyla nota nota karşılaştırıldı (N. Simrock, Berlin 1905-1910; archive.org,
% 3894129.0001.001.umich.edu; telif süresi dolmuş), aynı. Hız oradaki öneriden: dörtlük 50-63.
% Tema
!p!!turn!c8 (e3df3d) | c4-(cBdB) G4 z2G2 | c4 {e}(d^cd^d) e4 {g}(fefa) | e4-(ef^fg) d4 z2G2 |
(f6Td^c/d/.B2) (=c2B2c2) | (f6Td^c/d/.B2) (g2^f2g2) | a4-a.a.b.c' (c6ed) | (d6gBc2) z2 z4 |
% Ara ezgi
!turn!e8 (g6B2) | (c6ed) (d6fe) | (e6fg abc'b c'agf) | e4-(eg^fg) d4 z4 |
% Tema, süslü
!pp!!turn!c8 (e3df3d) | c4-(cBdB) G4 z2G2 | {d}(cBc^c {e}d^cd^d {f}e^deg fgaf) | e4-(e/g/c'/b/a/g/f/e/) d4 z2G2 |
(f6Td^c/d/.B2) (=c2B2c2) | (f6Td^c/d/.B2) (g2^f2g2) | a4-a.a.b.c' (c6ed) | c4 z4 z8 |]
`
  });

  add({
    id: 'beethoven-turk-marsi',
    group: 'Klasik · orta',
    title: 'Beethoven · Türk Marşı (Op. 113 No. 4)',
    tip: 'Re\'den tiz Re\'ye atlarken başparmağını yarım aç, 3. parmağını kaldır ve biraz daha hızlı üfle. Küçük süs notalarını çok kısa çal; zor gelirse önce onlarsız çalış.',
    abc: String.raw`X:1
T:Beethoven · Türk Marşı (Op. 113 No. 4)
C:Ludwig van Beethoven (1770–1827) · "Atina Harabeleri" sahne müziği, op. 113, no. 4, Marcia alla turca
M:2/4
L:1/16
Q:1/4=112
K:Bb
% Kaynak 1: MuseScore, "Turkish March", piyano düzenlemesi Anton Rubinstein, lisans: CC0 (MuseScore 5890181; dosya PDMX
% arşivinden: https://zenodo.org/records/15571083). Marşın biçimi, orta bölümü (29-40. ölçüler) ve nüansları buradan.
% Kaynak 2: Mutopia Project, "Six Variations" op. 76, piyano; Breitkopf & Härtel baskısından, dizen Stelios Samelis, lisans:
% Public Domain (https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=934): Beethoven'ın aynı temayı piyanoya yazışı.
% Marşın ilk 56 ölçüsü: tema, orta bölüm, temanın dönüşü; sonraki tekrar ve sönerek biten son yok. Özgün ton si♭ majör,
% aktarılmadı. Düzenlemede giderek tizleşen tekrarlar burada temanın ilk oktavında. 14, 18, 42, 46 ve 54. ölçülerin son
% notası (tiz re) op. 76'daki ve aşağıdaki iki baskıdaki gibi; Rubinstein orada pes re'yi tekrarlar.
% Notalar iki kaynakla nota nota; L. Auer'in keman partisiyle (New York, Carl Fischer, 1916; 1-39. ölçüler) ve W. L. Hayden'in
% gitar düzenlemesiyle (O. Ditson, 1885; archive.org, ikisi de telifsiz) ölçü ölçü karşılaştırıldı. Hayden'de 29-31.
% ölçülerin ilk sekizliği farklıdır.
!pp!{=e}!>!f2.d2 .d2.d2 | {=e}!>!f2.d2 .d2.d'2 | !>!c'bag f2.e2 | .d2.e2 f4 |
{=e}!>!f2.d2 .d2.d2 | {=e}!>!f2.d2 .d2.d'2 | !>!c'bag f2.^f2 | g4 z4 |
{ga}!>!b2.g2 .g2.g2 | {ab}!>!c'2.a2 .a2.a2 | {ab}!>!c'2.a2 {ab}!>!c'2.a2 | {bc'}!>!d'2.b2 {bc'}!>!d'2.b2 |
{=e}!>!f2.d2 .d2.d2 | {=e}!>!f2.d2 .d2.d'2 | !>!c'bag f2.e2 | .d2.e2 f4 |
!mf!{=e}!>!f2.d2 .d2.d2 | {=e}!>!f2.d2 .d2.d'2 | !>!c'bag f2.^f2 | g4 z4 |
{ga}!>!b2.g2 .g2.g2 | {ab}!>!c'2.a2 .a2.a2 | {ab}!>!c'2.a2 {ab}!>!c'2.a2 | {bc'}!>!d'2.b2 {bc'}!>!d'2.b2 |
{=e}!>!f2.d2 .d2.d2 | {=e}!>!f2.d2 .d2.d'2 | !>!c'bag f2.a2 | b4 z4 |
!f!^c2cd .=e2.A2 | f2f=e d4 | ^c2cd .=e2.A2 | {^g}a2.=e2 {^g}a2.e2 |
{=e}f2d2 {^g}a2.=e2 | {=e}f2d2 {=e}f2d2 | ^f2fg .a2.d2 | b2ba g4 |
^f2fg .a2.d2 | {^c'}!>!d'2.=b2 {^c'}!>!d'2.b2 | {^c'}!>!d'2._b2 {^c'}!>!d'2.b2 | {^c'}!>!d'2.b2 {^c'}!>!d'2.b2 |
!ff!{=e}!>!f2.d2 .d2.d2 | {=e}!>!f2.d2 .d2.d'2 | !>!c'bag f2.e2 | .d2.e2 f4 |
{=e}!>!f2.d2 .d2.d2 | {=e}!>!f2.d2 .d2.d'2 | !>!c'bag f2.^f2 | g4 z4 |
{ga}!>!b2.g2 .g2.g2 | {ab}!>!c'2.a2 .a2.a2 | {ab}!>!c'2.a2 {ab}!>!c'2.a2 | {bc'}!>!d'2.b2 {bc'}!>!d'2.b2 |
{=e}!>!f2.d2 .d2.d2 | {=e}!>!f2.d2 .d2.d'2 | !>!c'bag f2.a2 | b4 z4 |]
`
  });

  add({
    id: 'bizet-habanera',
    group: 'Klasik · orta',
    title: 'Bizet · Habanera (Carmen)',
    tip: 'Baştaki yarım seslerle inişi önce yavaş çalış: Mi♭\'de 2 açık, 3 ve 4 kapalıdır. Nakaratta Carmen\'in cümlelerini hafif, koronun yanıtlarını (f) güçlü üfle.',
    tipOther: 'Baştaki yarım ses yarım ses inişi önce yavaş ve eşit çalış; üçlemede üç nota bir vuruşa eşit dağılır. Carmen\'in cümlelerini hafif, koronun yanıtlarını (f) güçlü çal.',
    abc: String.raw`X:1
T:Bizet · Habanera (Carmen)
C:Georges Bizet (1838–1875) · Carmen, 1. perde, Carmen'in şarkısı
M:2/4
L:1/16
Q:1/4=72
K:Gm
% Kaynak: "Carmen", şan ve piyano partisyonu, G. Schirmer, New York 1895, s. 44-49 (archive.org, carmenoperainfou00bize);
% telif süresi dolmuş baskı.
% Carmen'in birinci kıtası: giriş dizeleri, sonra iki kez söylenen nakarat; ikinci bitiş baskıdaki süslü son.
% Koronun giriş dizelerini yinelediği ölçüler atlandı. Koronun kısa "Prends garde à toi!" yanıtları (f) yazıldı;
% Carmen'in aynı anda tuttuğu uzun sesler bu yüzden kısaltıldı.
% Asıl ton re minör, nakarat re majör; alto flüte oturması için dörtlü tiz, sol minör ve sol majöre aktarıldı.
% Notalar baskıdan okundu ve iki ayrı CC0 dizgiyle karşılaştırıldı.
!p!g2^f2 |
(3=f2f2f2 =e2_e2 | d3d ^c2=c2 | (3(BcB) (AB) c2B2 | A2z2 g2^f2 |
(3=f2f2f2 =e2_e2 | d2zd c2B2 | (3(ABA) (GA) B2A2 | (G4g2)^f2 |
(3=f2f2f2 =e2_e2 | d2zd ^c2=c2 | (3(BcB) (AB) c2B2 | (A4g2)^f2 |
(3=f2f2f2 =e2_e2 | d2zd c2B2 | (3(ABA) (GA) B2A2 | [K:G] G2z!p!d G2A2 |:
B3d B2A2 | G3A B2c2 | dddd e2d2 | c2ze A2B2 |
c3e c2B2 | (A3Bc)z d2 | eeee f2e2 | d2z!f!d g2a2 |
b2z!p!d B2A2 | (G3AB2)c2 |1 dddd g2f2 | {f}c2z!f!e a2b2 |
c'2z!p!e c2B2 | A2!<(!Bz c2d2!<)! | (3!fermata!f2e2d2 (3:2:3c2{dc}B3A | G2z!mf!d G2A2 :|2
dddd {d}g2(3(fgf) | c2z!f!e a2b2 | c'2z!p!e c2B2 | A2!<(!Bz c2d2!<)! |
(fe)^cd !f!!fermata!b3(3(a/b/a/) | g8- | g2z6 |]
`
  });

  add({
    id: 'bizet-toreador',
    group: 'Klasik · orta',
    title: 'Bizet · Toreador Marşı (Carmen)',
    tip: 'Marşta dilini hafif ve kısa vur; önce yavaş çalış, onaltılıklar eşitlenince hızlan. Toreador ezgisi tam tersi: geniş, bağlı ve gururlu; pes Fa\'da bütün delikler kapalıdır.',
    abc: String.raw`X:1
T:Bizet · Toreador Marşı (Carmen)
C:Georges Bizet (1838–1875) · Carmen operasının açılışı, 1875
M:2/4
L:1/16
Q:1/4=104
K:D
% Kaynak: "Carmen", şan ve piyano partisyonu, G. Schirmer, New York 1895, s. 1-3 (archive.org, carmenoperainfou00bize);
% telif süresi dolmuş baskı.
% Prelüdün en bilinen iki bölümü: marş (1-16, tekrarlı), Toreador ezgisi (55-77), yeniden marş (35-50).
% Aradaki fa diyez minör bölüm, dört ölçülük eşlik ve Toreador ezgisinin ikinci, ton değiştiren gelişi atlandı.
% Asıl ton la majör, Toreador ezgisi fa majör; alto flüte oturması için re majör ve si bemol majöre aktarıldı
% (marş beşli pes, Toreador ezgisi dörtlü tiz). Trillerin sonundaki iki küçük süs notası yazılmadı.
% Notalar baskıdan okundu; Mutopia Project MIDI'si (no 635) ve Toreador ezgisi için ayrı bir CC0 dizgiyle karşılaştırıldı.
|: !f!.d2.d.d .d.A.G.A | .d2.d.d .d.e.f.e | .d2.d.d .e.d.c.d | Te8 |
.g2.g.g .g.d.=c.d | .g2.g.g .g.a.b.a | .g2.g.f .e2.e.d | Tc8 |
.d2.d.d .d.A.G.A | .d2.d.d .d.e.f.e | .d2.d.d .e.d.c.d | Te8 |
.a2.a.a (a.g).=f.g | .a2.a.a (a.g).=f.g | .a2.A.B .c2.A.f | (e4.d2)z2 :|
[K:Bb] !p!(f4 g3f | d4 d4) | ({e}d3c d3e | d6)z2 |
(e4 c3f | d6)z2 | (B4 G3c | F6)z2 |
(c8 | c2g2f2e2 | {e}d2c2d2e2 | d6)z2 |
!<(!(A4 d4 | d4 ^c3=e!<)! | !f!a8- | a8- |
a2)(3(gag) (^f2g2 | c2d2 e4- | e2)(3(ded) (B2g2 | f6)z2 |
!p!z2(3(BcB) (F2e2 | d4 {cd}c4 | B2)z6 ||
[K:D] !f!.d2.d.d .d.A.G.A | .d2.d.d .d.e.f.e | .d2.d.d .e.d.c.d | Te8 |
.g2.g.g .g.d.=c.d | .g2.g.g .g.a.b.a | .g2.g.f .e2.e.d | Tc8 |
.d2.d.d .d.A.G.A | .d2.d.d .d.e.f.e | .d2.d.d .e.d.c.d | Te8 |
.a2.a.a (a.g).=f.g | .a2.a.a (a.g).=f.g | .a2.A.B .c2.A.f | (e4.d2)z2 |]
`
  });

  add({
    id: 'clarke-danimarka-prensi',
    group: 'Klasik · orta',
    title: 'Clarke · Danimarka Prensi\'nin Marşı (Trumpet Voluntary)',
    tip: 'Görkemli ama acelesiz bir marş: ölçüde iki geniş vuruş say. Baştaki ezgi arada iki kez geri döner. Triller zor gelirse ilk çalışmada onları atla.',
    abc: String.raw`X:1
T:Clarke · Danimarka Prensi'nin Marşı (Trumpet Voluntary)
C:Jeremiah Clarke (yaklaşık 1674–1707) · The Prince of Denmark's March, 1700
M:2/2
L:1/8
Q:1/2=60
K:F
% Kaynak: MuseScore, "Jeremiah Clarke - Trumpet Voluntary" (5089309), kamu malı işareti; PDMX arşivi: https://zenodo.org/records/15571083.
% Eserin bütünü: A B A C A. Kaynakta re majör; burada fa majör. İki ayrı dizgiyle (MuseScore 4954807 ve 4870409) karşılaştırıldı:
% notalar aynı; C bölümünün iki ölçüsünde sıra değişiyor. Uygulamadaki trompet parçasından bu tona taşındı; taşırken her nota ve süre programla karşılaştırıldı.
|: !f!f4 !trill!g3 f/g/ | a3 b a2 g2 | f2 g2 a2 gf | g2 c2 c2 c2 |
f4 !trill!g3 f/g/ | a3 b a2 g2 | fgfg !trill!g3 f | f8 :|
!mf!a4 !trill!=b3 a/b/ | c'3 d' c'2 _b2 | a2 f2 f2 c2 | f2 c2 A2 F2 |
a4 !trill!=b3 a/b/ | c'3 d' c'2 _b2 | a2 gf fgab | g8 |
!f!f4 !trill!g3 f/g/ | a3 b a2 g2 | f2 g2 a2 gf | g2 c2 c2 c2 |
f4 !trill!g3 f/g/ | a3 b a2 g2 | fgfg !trill!g3 f | f8 |
!p!c2 AB c2 f2 | c2 AB c2 f2 | c2 fg a2 f2 | e3 d c4 |
g2 ef g2 a2 | g2 ef g2 a2 | g2 fe d3 c | c8 |
!f!f4 !trill!g3 f/g/ | a3 b a2 g2 | f2 g2 a2 gf | g2 c2 c2 c2 |
f4 !trill!g3 f/g/ | a3 b a2 g2 | fgfg !trill!g3 f | f8 |]
`
  });

  add({
    id: 'caykovski-piyano-konceri',
    group: 'Klasik · orta',
    title: 'Çaykovski · 1. Piyano Konçertosu (Op. 23)',
    tip: 'Kalın Fa\'dan tiz La\'ya sıçrarken başparmak deliğini yarım aç, 6 ile 7\'yi kaldır; tiz La\'yı sert değil, dolu bir nefesle çal. Üçlemeleri eşit tut.',
    abc: String.raw`X:1
T:Çaykovski · 1. Piyano Konçertosu (Op. 23)
C:Pyotr İlyiç Çaykovski (1840–1893) · Si♭ minör 1. piyano konçertosu, Op. 23, 1. bölüm, "Allegro non troppo e molto maestoso"
M:3/4
L:1/8
Q:1/4=80
K:F
% Kaynak: MuseScore, "Tchaikovsky Piano Concerto No. 1 1st Mvmt (arr. for 2 pianos)", bestecinin kendi iki piyano
% düzenlemesi, 2. piyano (orkestra yeri), lisans: CC0 (MuseScore 5364293; dosya PDMX arşivinden:
% https://zenodo.org/records/15571083).
% Girişteki yaylıların teması, 1. kemanların ezgisi (2. piyanoda oktavların üst sesi): kaynakta 7-24. ölçüler; kornoların
% girişi ve solo piyanonun akorları yok. Özgün ton re♭ majör; pes notalar alto flüte sığsın diye fa majöre, büyük üçlü
% tize aktarıldı. Oktav değişikliği yok. 16. ölçünün ilk notası orkestra partisyonundaki gibi sekizlik ve sus (iki piyano
% düzenlemesinde dörtlük). Kaynaklar nüansta ayrıldığı için nüans yazılmadı.
% Notalar orkestra partisyonundaki 1. kemanlarla (MuseScore 5871238, CC0; PDMX bu dosyanın lisans alanlarını çelişkili diye
% işaretler) ve do majöre aktarılmış bir piyano düzenlemesiyle (MuseScore 2716181, Public Domain) nota nota karşılaştırıldı;
% ayrıca archive.org'daki bir 1. keman partisinden okundu (yayıncı bilgisi yok). Kaynaktaki 14. ölçünün 2. notası piyano
% düzenlemesinde mi♭ (burada sol5); burada öbür kaynaklardaki gibi fa (burada la5).
z3 cAG | F2 (!>!a3 g) | (!>!b3 a) (ef) | d2 (g3 a) |
d3 (ged) | c2 (g3 a) | (!>!c'3 g) (ga) | (c'3 a) (d'c') |
g2- (3g!>!e!>!d (3!>!c!>!B!>!G | F z (!>!a3 g) | (!>!b3 a) (ef) | d2 (g3 a) |
(!>!c'3 b) (ab) | a (ea) (^fg) (d | g) (ef) (Ade) | cdefga |
(ga) (d3 e) | f z z4 |]
`
  });

  add({
    id: 'caykovski-eski-fransiz-sarkisi',
    group: 'Klasik · orta',
    title: 'Çaykovski · Eski Fransız Şarkısı (Op. 39 No. 16)',
    tip: 'Sakin ve bağlı çal, nefesi her dört ölçünün sonunda al. Baştaki La–Re adımında 3, 4 ve 5. parmaklar birlikte kalkar; tiz La ve Si♭\'de başparmak deliği yarım açıktır.',
    tipOther: 'Sakin ve bağlı çal, her cümlenin sonunda sesi hafifçe azalt. Ortada ezgi değişip büyür, sonra baştaki ezgi geri gelir: onu yine sakin çal.',
    abc: String.raw`X:1
T:Çaykovski · Eski Fransız Şarkısı (Op. 39 No. 16)
C:Pyotr İlyiç Çaykovski (1840–1893) · Çocuk Albümü, Op. 39, no. 16, "Старинная французская песенка"
M:2/4
L:1/8
Q:1/4=76
K:Dm
% Kaynak: MuseScore, "Children's Album - P. I. Tchaikovsky Op. 39", piyano, lisans: CC0
% (MuseScore 5329984; dosya PDMX arşivinden: https://zenodo.org/records/15571083).
% Parçanın tamamı, sağ elin üst sesi. Kaynakta art arda iki kez yazılı ilk sekiz ölçü burada tekrar işaretiyle.
% Özgün ton sol minör; pes re alto flüte sığsın diye re minöre, tam beşli (yedi yarım ses) yukarı aktarıldı.
% Oktav değişikliği yok; bağlar ve nüanslar kaynaktaki gibi.
% Notalar kaynakla ve Schirmer 1904 baskısından yapılmış Mutopia Project dizgisiyle (dizen David McNamara, lisans: Public
% Domain, https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=2080) nota nota karşılaştırıldı.
|: !p!(A | defg) | a3(a | gabg | a3)(a |
gabg | a)(b/a/ gf) | e7/2d/ |1 d3 :|2 d4 ||
!p!d2(de | f3)(f | g2) g2 | !<(!e3(e |
a3)!<)!a | !mf!b(c'/b/ ag) | !>(!f2(ed | !>)!e3)!p!(A |
defg) | a3(a | gabg | a3)(a |
gabg | a)(b/a/ gf) | e7/2d/ | d4 |]
`
  });

  add({
    id: 'caykovski-italyan-sarkisi',
    group: 'Klasik · orta',
    title: 'Çaykovski · İtalyan Şarkısı (Op. 39 No. 15)',
    tip: 'Laterna gibi düzgün ve hafif çal, ölçünün ortasındaki vurgulu notaya yaslan. Onaltılıklarda başparmak deliği hep yarım açık kalır: Do–Si–Re–Do–Si–La dizisinde yalnız 3, 4 ve 5. parmaklar çalışır.',
    abc: String.raw`X:1
T:Çaykovski · İtalyan Şarkısı (Op. 39 No. 15)
C:Pyotr İlyiç Çaykovski (1840–1893) · Çocuk Albümü, Op. 39, no. 15, "Chanson italienne"
M:3/8
L:1/16
Q:3/8=60
K:C
% Kaynak: MuseScore, "Children's Album - P. I. Tchaikovsky Op. 39", piyano, lisans: CC0
% (MuseScore 5329984; dosya PDMX arşivinden: https://zenodo.org/records/15571083). Parçanın tamamı, piyanonun sağ elindeki ezgi.
% Özgün ton re majör; pes notalar alto flüte sığsın diye do majöre, tam on yarım ses yukarı aktarıldı. Oktav değişikliği yok.
% "Biraz daha kuvvetli" (un poco più f) yerine mf yazıldı. Notalar iki ayrı dizgiyle (MuseScore 5428859, keman için la majör;
% 5400397, piyano; ikisi de CC0) nota nota, eski bir baskıyla (New York, G. Schirmer, 1904, A. Ruthardt; archive.org,
% albumforyoungtwe00tcha) ölçü ölçü karşılaştırıldı: fark yok.
!p!z2e2f2 | g2!>!a3e | (g2e2)f2 | d6 |
z2f2g2 | a2!>!c'3b | (a2b2)g2- | g6 |
z2e2f2 | g2!>!a3e | (g2e2)f2 | d6 |
z2f2g2 | a2!>!b3g | c'6- | c'6 |
z4!mf!e2 | (a4g2) | (g2f2d2 | B6) |
z4d2 | (b4a2) | (a2g2e2 | c6-) |
c2z2g2 | !mf!(c'b).d'.c'.b.a | (ag).^f.g.a.g | b6- |
!>(!(b2a2g2) | (f2{gf}e2d2) | (a2g2!>)!e2) | c6 |
z4!p!e2 | (a4g2) | (g2f2d2 | B6) |
z4d2 | (b4a2) | (a2g2e2 | c6-) |
c2z2g2 | !mf!(c'b).d'.c'.b.a | (^ga).b.a.f.e | d6 |
z2!>(!(^c2d2 | f2)(A2!>)!B2) | !p!d6- | d6 | !fermata!c6 |]
`
  });

  add({
    id: 'caykovski-kucuk-kugular',
    group: 'Klasik · orta',
    title: 'Çaykovski · Küçük Kuğuların Dansı',
    tip: 'Sekizlikleri çok kısa ve eşit çal, notaları dilinle ayır ama nefesi kesme. La–Re–Do♯ atlamalarında başparmak yarım açık, 1 ve 2 kapalı kalır; yalnız 3, 4 ve 5 oynar.',
    tipOther: 'Sekizlikleri çok kısa ve eşit çal: dört kuğu el ele, aynı anda adım atar. Vurgulu uzun notalara yaslan, ardından yine hafifle.',
    abc: String.raw`X:1
T:Çaykovski · Küçük Kuğuların Dansı
C:Pyotr İlyiç Çaykovski (1840–1893) · Kuğu Gölü, op. 20, 2. perde, no. 13/IV
M:4/4
L:1/16
Q:1/4=100
K:Dm
% Kaynak: MuseScore, "Dance of the Swans, IV. Dance of the little Swans", piyano düzenlemesi, dizen Hinci, lisans: CC0
% (https://musescore.com/user/29637645/scores/6326853; dosya PDMX arşivinden: https://zenodo.org/records/15571083).
% Dansın tamamı, yalnız fagotun tek başına çaldığı ilk ölçü yok (kaynakta 2-38. ölçüler). En üstteki ses yazıldı.
% Özgün ton fa♯ minör; alto flütün aralığına otursun diye re minöre, tam dört yarım ses aşağı aktarıldı. Obuaların pes
% sesten çaldığı ölçüler (kaynakta 2-5, 26-29 ve 34-35) bir oktav yukarıda: flütlerin aynı ezgiyi yinelediği oktav.
% Notalar kaynakla ve bir orkestra dizgisiyle (Studio KonKon, CC0, MuseScore 5944473) nota nota, ilk baskı
% partisyonun taramasıyla (Moskova, P. Jurgenson, 1895; archive.org, imslp-lake-ballet-op20-tchaikovsky-pyotr)
% ölçü ölçü karşılaştırıldı.
!p!z2 .f2 .f2 .f2 f3(e/f/) .g2.f2 | .e2 .g2 .g2 .g2 g3(f/g/) .a2.g2 | .f2 .a2 .d'2 .^c'2 !>!a8- |
a2 .a2 .d'2 .^c'2 !>!a8- | a2 .f2 .f2 .f2 f3(e/f/) .g2.f2 | .e2 .g2 .g2 .g2 g3(f/g/) .a2.g2 |
.f2 .a2 .d'2 .^c'2 !>!a8- | a2 .a2 .d'2 .^c'2 !>!a8- | a2 .A2 .A2 .A2 .A2.A2 (dc).B.A |
G2 !>!A4 !>!B4 !>!^F4 !>!G2- | G2 .G2 .G2 .G2 .G2.G2 (cBAG | F2).c2 (edcB A2).e2 (gfed |
c2) !mf!.a2 .a2 .a2 .a2.a2 (d'c').b.a | g2 !>!a4 !>!b4 !>!^f4 !>!g2- | g2 .g2 .g2 .g2 .g2.g2 (c'b).a.g |
.f2.c2 (A=Bc^c) .d2.A2 (F^FG^G | A2) !p!.A2 .A2 .A2 .A2.A2 (dc).B.A | G2 !>!A4 !>!B4 !>!^F4 !>!G2- |
G2 .G2 .G2 .G2 .G2.G2 (cBAG | F2).c2 (edcB A2).e2 (gfed | c2) !mf!.a2 .a2 .a2 .a2.a2 (d'c').b.a |
g2 !>!a4 !>!b4 !>!^f4 !>!g2- | g2 .g2 .g2 .g2 .g2.g2 (c'b).a.g | .f2.d2 (efg^g a2).A2 (B=Bc^c |
d2) !p!.f2 .f2 .f2 f3(e/f/) .g2.f2 | .e2 .g2 .g2 .g2 g3(f/g/) .a2.g2 | .f2 .a2 .d'2 .^c'2 !>!a8- |
a2 .a2 .d'2 .^c'2 !>!a8- | a2 .f2 .f2 .f2 f3(e/f/) .g2.f2 | .e2 .g2 .g2 .g2 g3(f/g/) .a2.g2 |
.f2 .a2 .d'2 .^c'2 !>!a8- | a2 .a2 .d'2 .^c'2 !>!a8- | a2 (d'2^c'2) (a2d'2) (d'2^c'2) (a2 |
d'2) a4 g4 f4 e2 | d2 (d'2^c'2) (a2d'2) (d'2^c'2) (a2 | d'2) a4 g4 f4 e2 | d2 !ff!.^c'2 d'4 z8 |]
`
  });

  add({
    id: 'caykovski-napoli-dansi',
    group: 'Klasik · orta',
    title: 'Çaykovski · Napoli Dansı (Kuğu Gölü)',
    tip: 'İlk yarıda dilini kısa ve hafif vur, vurgulu uzun notaları sonuna kadar taşı; ikinci yarıda onaltılıklar eşit aksın. Sık gelen Sol–Fa♯–Mi inişinde önce 1 kapanır, sonra başparmak kapanırken 2 kalkar; bunu yavaş çalış.',
    tipOther: 'İlk yarıda kısa notaları hafif ve ayrı ayrı çal, vurgulu uzun notaların süresini tam ver. İkinci yarıda on altılıklar eşit aksın; orayı önce yavaş çalış.',
    abc: String.raw`X:1
T:Çaykovski · Napoli Dansı (Kuğu Gölü)
C:Pyotr İlyiç Çaykovski (1840–1893) · Kuğu Gölü balesi, Op. 20, 3. perde, "Danse napolitaine"; piyano için Çocuk Albümü, Op. 39, no. 18
M:2/4
L:1/16
Q:1/4=96
K:G
% Kaynak: Mutopia Project, "Le Lac des Cygnes – Danse Napolitaine", trompet, tef ve piyano düzenlemesi, dizen Laurence Sardain,
% lisans: Public Domain (https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=896).
% Trompet partisinin tamamı; baştaki bir ölçülük eşlik yok.
% Kaynakta mi♭ majör; pes mi♭ alto flüte sığsın diye sol majöre, tam dört yarım ses yukarı aktarıldı. Oktav değişikliği yok.
% Bağlar, noktalar ve vurgular kaynaktaki gibi; ölçü çizgisini aşan uzun notalar piyano biçimindeki gibi bağlı.
% İkinci kısım (f) asıl eserde belirgin daha hızlıdır; burada tek tempo var.
% Notalar kaynakla ve bestecinin piyano biçimiyle (MuseScore 5329984, "Children's Album", CC0, PDMX arşivinden:
% https://zenodo.org/records/15571083) nota nota karşılaştırıldı; yalnız son iki ölçüde piyano bir oktav tizdedir.
!p!z2.d.e (gf).e.d | .f2z2 !>!f4- | f2.e.f (gf).e.f | .e2z2 !>!d4- |
d2.d.d (ed).c.B | .d2z2 !>!c4- | c2.c.c (dc).B.A | .B2z2 !>!G4- |
G8- | G2z2 z4 | z2.d.e (gf).e.d | .f2z2 !>!f4- |
f2.e.f (gf).e.f | .e2z2 !>!d4- | d2.d.d (ed).c.B | .d2z2 !>!c4- |
c2.c.c (dc).B.A | !>!G8- | G4 G3(G | .e2)z2 !>!e4- |
e2.f.g (ag).f.e | .e2z2 !>!d4- | d2(^cd)(cd).f.e | .d2z2 !>!c4- |
c2(Bc)(Bc).e.d | !>!G8- | G4 G3(G | .e2)z2 !>!e4- |
e2.f.g (ag).f.e | .e2z2 !>!d4- | d2(^cd)(cd).f.e | .d2z2 !>!c4- |
c2(Bc)(Bc).e.d | !>!G8- | G6 !f!(g2 | .e2)(g2 .e2)(g2 |
.e2).g2 (agfe) | (ed).d.d (ed).d.d | (ed).d.d (edcB) | (dc).c.c (dc).c.c |
(dc).c.c (dcBA | .G)(GAB cdef | .g2)z2 z2(g2 | .e2)(g2 .e2)(g2 |
.e2).g2 (agfe) | (ed).d.d (ed).d.d | (ed).d.d (edcB) | (dc).c.c (dc).c.c |
(dc).c.c (dcBA | .G)(GAB cdef | .g)(GAB cdef | .g2)z2 !>!.g2z2 |
!>!.G2z2 !fermata!z4 |]
`
  });

  add({
    id: 'caykovski-seker-perisi',
    group: 'Klasik · orta',
    title: 'Çaykovski · Şeker Perisi\'nin Dansı (Fındıkkıran)',
    tip: 'Notaları dilinle kısa ve hafif çal. Mi\'den Mi♭\'e geçerken başparmak ve 1 kapalı kalır, 3 ile 4\'ü de kapatırsın; son ölçüdeki hızlı Re–Fa♯–La–Re çıkışını önce yavaş çalış.',
    abc: String.raw`X:1
T:Çaykovski · Şeker Perisi'nin Dansı (Fındıkkıran)
C:Pyotr İlyiç Çaykovski (1840–1893) · Fındıkkıran balesi, Op. 71, 2. perde, pas de deux, II. varyasyon, "Danse de la Fée Dragée"
M:2/4
L:1/16
Q:1/4=72
K:Gm
% Kaynak: MuseScore, "Casse-Noisette, Danse de la Fée Dragée", orkestra partisyonu ("Partition originale"), lisans: Public
% Domain (MuseScore 36758; dosya PDMX arşivinden: https://zenodo.org/records/15571083).
% Çelestanın ana teması, en üstteki ses: kaynakta 5-20. ölçüler; baştaki dört ölçülük giriş ve sonraki çağlayanlar yok.
% Özgün ton mi minör; çelesta partisi alto flüt için çok tiz olduğundan yazılı haline göre büyük altılı pese, sol minöre
% aktarıldı. Oktav değişikliği yok. Kısa çalınan notalar ve nüanslar karşılaştırılan CC0 dizgiden (MuseScore 5606908).
% Notalar Birgit Leonhardt'ın orkestra dizgisiyle (Public Domain, MuseScore 522806), aynı orkestra partisyonunun CC0
% dizgisiyle (MuseScore 5606908) ve piyano düzenlemesiyle (Public Domain, MuseScore 1270291) nota nota karşılaştırıldı.
% Kaynaktaki 11. ölçünün ilk üç notası ile 17. ölçünün 1. ve 3. notası 5606908'de mi♯ (burada sol♯5) yazılıdır; burada
% öbür üç kaynaktaki gibi 11. ölçüde fa♯ (burada la5), 17. ölçüde mi (burada sol5).
z2 !mf!.b.g .b2.a2 | .^f2.g2 .=f.f.f2 | .=e.e.e2 ._e.e.e2 | .d.g.e.g .d2z2 |
z2 .B.G .B2.A2 | .e2.d2 !f!.b.b.b2 | .a.a.a2 .g.g.g2 | .^f.a.g.a .f2z2 |
z2 !mf!.b.g .b2.a2 | .^f2.g2 .=f.f.f2 | .=e.e.e2 ._e.e.e2 | .d.g.e.g .d2z2 |
z2 .g.=e .g2.^f2 | z2 .f.d .f2.=e2 | z2 .e.c .e2.d2 | z2 !f!(d/^f/a/d'/ g2) z2 |]
`
  });

  add({
    id: 'de-curtis-torna-a-surriento',
    group: 'Klasik · orta',
    title: 'De Curtis · Torna a Surriento (Sorrento\'ya Dön)',
    tip: 'Ezgi minör başlar, 8. ölçüde majöre döner, sonra iki renk yan yana gelir: aradaki yarım sesi temiz duyur. Uzatma işaretli notalarda bekle, sonraki cümleyi acele etmeden al.',
    abc: String.raw`X:1
T:De Curtis · Torna a Surriento (Sorrento'ya Dön)
C:Ernesto De Curtis (1875–1937)
M:3/4
L:1/8
Q:1/4=80
K:Gm
% Kaynak: "Torna a Surriento (Come Back to Sorrento)", yay. haz. Mario Favilli, Oliver Ditson Company, 1909; Brigham Young University
% taraması (archive.org), telif süresi dolmuş baskı. Yalnız ses partisindeki ezgi alındı. Baskı mi minör/mi majördür; burada sol
% minör/sol majör. Bir kıta ve bitiş; piyano girişi ve ikinci kıtanın tekrarı yok. Baskıdaki alternatif küçük notalar alınmadı.
% PDMX derlemesindeki re minör dizgiyle (4587112, kamu malı) nota nota karşılaştırıldı.
% Uygulamadaki mandolin parçasından bu tona taşındı; taşırken her nota ve süre programla karşılaştırıldı.
!p!GABcdB | d2 d4 | cdecec | g2 g4 |
gabaga | d2 d4 | cdcBAB |[K:G] G4- G z |
gfdefd | e2 e4 | fedefd | e2 e4 |
BcdBAG | c2 c4 | defedf | B4- B z |
gfdefd | e2 e4 | agfgaf | g2 g4 |
!f!ga_baga | d2 d4 | cdc_B!fermata!AB | G4 z2 |
(ga) !fermata!f3 e | g6 | z fgafe | d2 d4 |
!f!!>!c2 !>!_e2 !>!g2 | !>!(_b3 a) g2- | ga !fermata!f3 f | g4 !fermata!z2 |]
`
  });

  add({
    id: 'delibes-cicek-dueti',
    group: 'Klasik · orta',
    title: 'Delibes · Çiçek Düeti (Lakmé)',
    tip: 'Her cümle kısa bir susla açılır: susu duy, sonra yumuşakça gir. Onaltılık dalgaları ölçünün iki geniş vuruşuna eşit dağıt, hiçbirini sıkıştırma.',
    abc: String.raw`X:1
T:Delibes · Çiçek Düeti (Lakmé)
C:Léo Delibes (1836–1891) · Lakmé, 1. perde: "Sous le dôme épais", 1883
M:6/8
L:1/8
Q:3/8=50
K:C
% Kaynak: MuseScore 5642661, "Viens Mallika... Sous le dôme épais", partisyon, lisans: CC0; dosya PDMX arşivinden: https://zenodo.org/records/15571083.
% Düetin üst sesi (Lakmé), ilk bölüm; ikinci kadın sesi ve ortadaki konuşur gibi söylenen bölüm yok.
% Asıl ton si majör; burada do majör.
% Notalar yaylı çalgılar için ikinci bir dizgiyle (MuseScore 4232701) ve başı eski piyano-şan baskısıyla (O. Ditson, Boston 1883, s. 35;
% https://archive.org/details/lakmoperainthree00deli_1) karşılaştırıldı: aynı.
z !p!(e2 e)(d/e/.f) | z (e2 e)(d/e/.f) | z !<(!(e/f/e/f/!<)! !>(!g/a/g/f/e/d/!>)! | c/d/c/d/c/d/ B3) |
z (e2 e)(d/e/.f) | z (e2 e)(d/e/.f) | z !<(!(e/f/e/f/!<)! g/a/g/f/e/d/ | c/d/c/d/c/d/ e3) |
z !mf!(d2 d)(d/g/) (g/d/) | z !p!(e2 e)(e/B/) (B/e/) | z !mf!(d2 d)(d/g/) (g/d/) | z (d/g/) (g/d/) z !<(!g2!<)! |
!f!(a3 a/)f/(c/A/c/f/ | a c'2 a2 f/) z/ | !p!(f3 f/c/_A/F/A/c/ | f _a2 f2 c) |
e3 (eae | g3) (gae | g)(fA) z (fA) | z (fA fA!fermata!f) |
z !pp!(e2 e)(d/e/.f) | z (e2 e)(d/e/.f) | z !<(!(e/f/e/f/!<)! !>(!g/a/g/f/e/d/!>)! | c/d/c/d/c/d/ c{e}d)c | (g6 | !fermata!g3) z3 |]
`
  });

  add({
    id: 'denza-funiculi-funicula',
    group: 'Klasik · orta',
    title: 'Denza · Funiculì, Funiculà',
    tip: 'Ölçüde iki geniş vuruş say, her vuruşa üç sekizlik düşer. Kıtadaki uzun notaları tam tut; nakaratta kısa notalar birbirine yapışmasın, hafif olsun.',
    abc: String.raw`X:1
T:Denza · Funiculì, Funiculà
C:Luigi Denza (1846–1922)
M:6/8
L:1/8
Q:3/8=112
K:G
% Kaynak: "Funiculi Funicula and Santa Lucia, Mandoline or Violin", düz. Domenico Tipaldi, A. Cortada & Co., New York 1886, mandolin
% partisi; Library of Congress taraması (archive.org), telif süresi dolmuş baskı. Çift seslerin yalnız üst sesi alındı.
% Kıtadan önceki üç ölçülük piyano geçişi yok. Mandolin partisinde kıtanın sonundaki bir ölçü eksiktir (şarkıda aynı ölçü iki kez
% gelir) ve bir nota farklıdır; o iki yer şarkının baskısına göre yazıldı (G. Schirmer, New York 1886, Brigham Young University taraması).
% Kıtanın son ölçüsünün sonundaki sekizlik, şarkıda orada sus olduğu için alınmadı. İki baskı ve PDMX derlemesindeki la majör dizgi
% (4969413, kamu malı) nota nota karşılaştırıldı. Burada sol majör. Uygulamadaki mandolin parçasından bu tona taşındı; taşırken her nota ve süre programla karşılaştırıldı.
!f!(f3 e) z z | (f3 e) z z | g2 f e2 g | f3- f z z |
(f3 e) z z | (f3 e) z z | g2 f e2 g | !pp!d z B B2 B |
B2 B B2 B | B2 B B2 B | B2 B B2 B | !f!g6 |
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
|: !p!(f3 e) z z | (f3 e) z z | g2 f e2 g | f3- f z z |
(f3 e) z z | (f3 e) z z | g2 f e2 g | d z !pp!B B2 B |
B2 B B2 B | B2 B B2 B | B2 B B2 B | !f!g6 |
a2 g e2 g | d2 B B2 c | d2 c B2 A |1 G3- G2 z :|2 G2 z g2 z |]
`
  });

  add({
    id: 'donizetti-una-furtiva-lagrima',
    group: 'Klasik · orta',
    title: 'Donizetti · Una furtiva lagrima (L\'elisir d\'amore)',
    tip: 'Ölçüde iki geniş vuruş say, sekizlikleri konuşur gibi eşit söyle. Kıtalar minör başlar, sonunda majörle aydınlanır; uzatma işaretli notalarda istediğin kadar dur.',
    abc: String.raw`X:1
T:Donizetti · Una furtiva lagrima (L'elisir d'amore)
C:Gaetano Donizetti (1797–1848) · Aşk İksiri operası, 1832
M:6/8
L:1/8
Q:3/8=36
K:Dm
% Kaynak: MuseScore, ses ve piyano (5789826), kamu malı işareti; PDMX arşivi: https://zenodo.org/records/15571083.
% Ses partisinin iki kıtası; fagotun girişi, kıta arasındaki ve sondaki sus ölçüleri yok. Sondaki kadansın küçük notaları yazılmadı.
% Kaynakta si bemol minör ve re bemol majör; burada re minör ve re majör. Ayrı bir dizgiyle (MuseScore 5964157, flüt ve iki klarnet, CC0)
% karşılaştırıldı: ezgi orada çalgılar arasında bölünmüştür.
!p!(ad)d d2 d | (d3/4^c/4 e2-) e z z | (be)e ({ef}gf)e | d2 z z3 |
(a^g)a !>!c'2 b | ^g7/4a/4a z !>!a2 | (ga)g (fe)d | A2 z z3 |
!p!(ae)e (f{gf}e)d | e2 z z3 | (ab)g (fe)d | a6 |
!f!a3 f z a | (c'ba) (ga)b | f2 c3/4c/4 (a2 {a}g) | f2 z z3 |
!p!(ad)d d2 d | (d3/4^c/4 e2-) e z z | (be)e ({ef}gf)e | d2 z z3 |
(a^g)a !>!c'2 b | !>!^g2- g/a/ a2 a | (ag3/2)g/ (gf)f | e2 z z2 z/a/ |
!>!a3/2e/e/e/ !>!(g3/2f/e/d/) | e2 z z2 a | !>!a3/2e/e/e/ !>!(g3/2f/e/d/) | !f!a6 |
[K:D]!>!(baf) (ag)e | d3 (^d/e/)(f/g/)(a/b/) | (bd)d (efe) | d z z !>!a3 |
(baf) (a/g/)(b/a/)(g/e/) | d3 (ef/g/a/b/) | (bd)d !fermata!c2 z | {c'bge}!fermata!c2 z !f!(ceg) |
!fermata!b2 z !p!(ceg) | !fermata!_b3 !fermata!a3 | d3- d z z |]
`
  });

  add({
    id: 'dvorak-humoresk',
    group: 'Klasik · orta',
    title: 'Dvořák · Humoresk (Op. 101 No. 7)',
    tip: 'Baştaki noktalı ritimde uzun notayı kısa kes, minik notayı hemen sonrakine yaklaştır; parça böyle yürür. Orta bölüm bunun tersidir: orada sesleri bağla ve uzat.',
    abc: String.raw`X:1
T:Dvořák · Humoresk (Op. 101 No. 7)
C:Antonín Dvořák (1841–1904) · Humoresk, Op. 101 No. 7, 1894; ana bölüm
M:2/4
L:1/16
Q:1/4=66
K:F
% Kaynak: eski baskı, B. F. Wood, Boston, plaka 3958, piyano, sol majöre aktarılmış baskı, s. 2-3
% (https://archive.org/details/humoreskeforpian00dvok, 1900; telif süresi dolmuş). Baskıdan Nota Akışı için yazıldı.
% İlk bölümün üst sesi; minör orta bölüm ve ardından gelen tekrar yok. Baskının sol majörü burada fa majör (asıl ton sol bemol majör).
% Baskıdaki kısa sus (onaltılık, otuzikilik sus, otuzikilik) noktalı yazıldı: noktalı notayı kısa çal.
% Notalar iki dizgiyle karşılaştırıldı: MuseScore 5936751 (keman) ve 6413640 (gitar); ayrıldıkları iki yerde baskı izlendi.
|:!p!F3/2(G/F3/2)(G/ A3/2)(c/d3/2)(c/ | {d}f3/2)(e/g3/2)(f/ e3/2)(g/f3/2)(d/ | {A}c3/2)(c/d3/2)(c/ f3/2)(d/c3/2)(A/ | G6) z2 |
F3/2(G/F3/2)(G/ A3/2)(c/d3/2)(c/ | f3/2)(e/g3/2)(f/ e3/2)(g/f3/2)(d/ | c3/2)(c/f3/2)(F/ G2c2 | F6) z2 :|
!mf!A2(a3/2.g/) (!>!g2f2) | (f2e3/2).d/ (!>!d2.c2) | (c2Bd c2B2 | AG F4) (FG) |
!mf!A2(a3/2.g/) (!>!g2.f2) | (f2e3/2).d/ (!>!d2.c2) | (cBcd AGA{c}B | A2 !>!_A4 G2) |
!pp!F3/2(G/F3/2)(G/ A3/2)(c/d3/2)(c/ | {d}f3/2)(e/g3/2)(f/ e3/2)(g/f3/2)(d/ | {A}c3/2)(c/d3/2)(c/ f3/2)(d/c3/2)(A/ | G6) z2 |
F3/2(G/F3/2)(G/ A3/2)(c/d3/2)(c/ | {d}f3/2)(e/g3/2)(f/ e3/2)(g/f3/2)(d/ | c3/2)(c/_a3/2)(c/ =B3/2)(a/g3/2)(d/ | {c}f6) z2 |]
`
  });

  add({
    id: 'elgar-nimrod',
    group: 'Klasik · orta',
    title: 'Elgar · Nimrod (Enigma Çeşitlemeleri, Op. 36)',
    tip: 'Ezgi sık sık tiz bir notadan pes bir notaya uzak atlar: iki sesi aynı dolgunlukta tut, arayı koparma. Çok hafif başla, gücünü 34. ölçüdeki tiz notaya sakla.',
    abc: String.raw`X:1
T:Elgar · Nimrod (Enigma Çeşitlemeleri, Op. 36)
C:Edward Elgar (1857–1934) · 9. çeşitleme, 1899
M:3/4
L:1/8
Q:1/4=52
K:F
% Kaynak: eski cep partisyonu, "Variations on an original theme for orchestra, Op. 36" (Novello, Londra; H. W. Gray, New York), s. 52-56,
% https://archive.org/details/variationsonorig0000unse; baskıdan Nota Akışı için yazıldı, kamu malı (Elgar 1934'te öldü).
% Uyarlama bizim: yalnız ezgi. Ezgi birinci kemanlardadır; 20-24. ölçülerde obua ve klarnette, 32-33. ölçülerde ikinci kemanlardadır.
% Asıl ton mi bemol majör; burada fa majör. 27-31 ve 41-43. ölçüler, partisyonda da ezgiyi birlikte çalan alt oktavdan alındı;
% 24. ölçünün ilk vuruşunda obuanın uzayan sesi tutuldu (kemanlar orada bir oktav aşağıdan başlar).
% İki ayrı piyano dizgisiyle (MuseScore, PDMX, CC0) nota nota karşılaştırıldı: ezgi aynı. Uygulamadaki bariton parçasından bu tona taşındı; taşırken her nota ve süre programla karşılaştırıldı.
!ppp!(AF) (B2 G2 | c2 G2) (GB | Ac f2 G2) | (e2 F2) !<(!(GB) |
(Ac) (a2!<)! =B2) | (g2 A2) !>(!(=Bd) | (fd =B3 c)!>)! | !pp!(cA G3 B) |
(AF) (B2 G2 | c2 G2) (GB) | (Ac) (f2 G2) | (e2 F2) !<(!(GB) |
(Ac) a2 B2 | g2 A2 (Bd)!<)! | !mf!(eg) d'2 e2 | c'2 d2 (eg) |
(bd) c2 (df) | !>(!(ac) B2 (ce) | (gB) (A3 G)!>)! | !pp!(c4- cd |
d4 e2) | (c4- cd | g4 c2-) | !p!!<(!c2 c2 d2 |
(f3 e d2) | c2 (d3 e) | (d3 c B2)!<)! | !f!(AF B2 G2) |
(c2 G2) (GB) | (Ac) f2 G2 | e2 F2 (GB) | (Ac) a2 B2 |
g2 A2 (Bd) | !ff!(eg) d'2 e2 | c'2 d2 (eg) | !>!(bd c2) (eg) |
!>!(bd c2) (eg) | (3!>!bf>_d !tenuto!c3 !tenuto!c | !<(!c6!<)! | !ff!af !^!b2 g2 |
!pp!c2 (G3 B) | !fermata!A6- | A2 z2 !fermata!z2 |]
`
  });

  add({
    id: 'faure-apres-un-reve',
    group: 'Klasik · orta',
    title: 'Fauré · Après un rêve (Op. 7 No. 1)',
    tip: 'Üçlemeler acele etmeden, eşit üç nota olsun; düz sekizliklerle karıştırma. Cümleler uzundur ve bağlı çalınır: önce ikişer ölçülük parçalarla çalış.',
    abc: String.raw`X:1
T:Fauré · Après un rêve (Op. 7 No. 1)
C:Gabriel Fauré (1845–1924) · Üç Şarkı, 1878
M:3/4
L:1/8
Q:1/4=60
K:Gm
% Kaynak: OpenScore Lieder Corpus, "Après un rêve" (lc6810863), CC0, dizen OpenScore gönüllüleri. Fransızca sözlere göre
% yazılmış ses partisinin tamamı; piyanonun ilk ve son ölçüsü yok. Asıl ton do minör; burada sol minör.
% Notalar OpenScore dizgisiyle ve Mutopia Project'teki ayrı dizginin (Tak-Shing Chan, Choudens 1880 baskısından, CC0) MIDI
% dosyasıyla nota nota karşılaştırıldı, aynı. 31. ölçüdeki aynı sesler Fransızca sözlerde iki hecedir, bağlanmaz (Mutopia'daki gibi).
% Uygulamadaki bariton parçasından bu tona taşındı; taşırken her nota ve süre programla karşılaştırıldı.
!p!d2 !<(!g2 a2!<)! | b2- (3bag (3bag | !>(!g4!>)! f2 | _ac a2 g^f |
!<(!g3 g f>e!<)! | d2- !>(!((3def (3efg)!>)! | d6 | d2 (3:2:2B2c (3:2:2d2e |
f2- (3fcc (3c=Bc | e4 d2 | !<(!g2 g3 _g!<)! | f2 B2 B2 |
c2- !>(!((3c_de) ((3de)f!>)! | f4 B2 | z6 | !<(!d2 g2 a2!<)! |
b2- (3bag (3bag | !>(!g4!>)! f2 | _ac a2 g^f | g3 g fe |
d2- ((3def (3efg) | d6 | d2 ((3:2:2B2c) ((3:2:2d2e) | f2- fc (3c=Bc |
e2 d2 G2 | _A2- ((3ABc) (3Bcd | d2 G2 =B2 | (3:2:2c2c (3cde (3fef |
g2 G2 g2 | !f!c'4 c2 | c2 (3cd=e (3fg_a | _a2- !>(!((3agb (3agf)!>)! |
_a4 !<(!f>f!<)! | b4 _a2 | _a2- (3agf (3edc | d2- !>(!((3ded (3cde)!>)! |
d4 d2 | g4 g2 | g4 g>a | !f!b6 |
!>(!a4 a2!>)! | !p!a4 g2 | f3 d Bc | !pp!d2- ((3dcB (3cde |
d6) | G6 |]
`
  });

  add({
    id: 'faure-pavane',
    group: 'Klasik · orta',
    title: 'Fauré · Pavane (Op. 50)',
    tip: 'Pavane ağır ve onurlu bir danstır: noktalı ritmi yumuşat, hiçbir vuruşu vurgulama. Ezgi 17. ölçüde aydınlanır, 23. ölçüde en güçlü yerine varır, sonra uzun bir notada söner.',
    abc: String.raw`X:1
T:Fauré · Pavane (Op. 50)
C:Gabriel Fauré (1845–1924) · Pavane, Op. 50, 1887
M:4/4
L:1/8
Q:1/4=84
K:Bm
% Kaynak: Mutopia Project, Gabriel Hondet 2017, CC BY-SA 4.0 (https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=2196),
% kullandığı baskı: Paris, J. Hamelle, 1901. Flüt partisi; flüt ve gitar için bu düzende fırtınalı orta bölüm yoktur.
% Asıl ton fa diyez minör; burada si minör. Son bölümü flüt bir oktav tizden çalar; burada baştaki yerinde yazıldı.
% Notalar dizginin MIDI dosyasıyla nota nota, ezgi ayrıca koro ve piyano için başka bir dizgiyle (MuseScore 5785675) karşılaştırıldı.
!p!(B2- B3/2c/ d2- d3/2e/ | dc dB c2- c3/2d/ | cB cA B3 ^A | F8) |
(f2- f3/2g/ a2- a3/2b/ | ag af g2- g3/2a/ | gf ge f3 ^e | f6) z2 |
(B2- B3/2c/ d2- d3/2e/ | dc dB c2- c3/2d/ | cB cA B3 ^A | F8) |
(d2- d3/2e/ f2- f3/2g/ | fe fd e2- e3/2f/ | dc dB B2 ^A2 | B6) z2 |
!mf!(f2- f3/2^g/ ^a2 (3^gab | c'b d'c' ^a3 ^g) | (f2- f3/2^g/ a2 (3^gab | c'b d'c' a3 ^g) |
!<(!(f2 (3^ef^g a3 g | f2 (3^ef^g a3 g)!<)! | !f!c'6 (3(bc'b) | !>(!T^a8- | ^a8!>)! |
!p!(B2- B3/2c/ d2- d3/2e/ | dc dB c2- c3/2d/ | cB cA B2- B3/2^A/ | F8) |
(f2- f3/2g/ a2- a3/2b/ | ag af g2- g3/2a/ | gf ge f3 ^e | f6) z2 |
(B2- B3/2c/ d2- d3/2e/ | dc dB c2- c3/2d/ | cB cA B2- B3/2^A/ | F8) |
(d2- d3/2e/ f2- f3/2g/ | fe fd e2- e3/2f/ | !>(!dc dB B2 ^A2 | B6)!>)! z2 |]
`
  });

  add({
    id: 'gounod-askerler-korosu',
    group: 'Klasik · orta',
    title: 'Gounod · Askerler Korosu (Faust)',
    tip: 'On iki sekizlik dört geniş vuruştur: her vuruşa üç sekizlik sığdır. Uzun notaları dolu tut, kısa notaları net ayır. Ortadaki bölüm başka tonlara uğrar: orayı önce yavaş çalış.',
    abc: String.raw`X:1
T:Gounod · Askerler Korosu (Faust)
C:Charles Gounod (1818–1893) · Faust operası, 4. perde, 1859
M:12/8
L:1/8
Q:3/8=112
K:F
% Kaynak: "Faust, a lyric drama in five acts", ses ve piyano, G. Schirmer, New York 1902, baskı no. 16100, s. 213-216
% (https://archive.org/details/faustlyricdramai1902goun); telif süresi dolmuş baskıdan Nota Akışı için yazıldı. Koronun kendi içinde
% kapanan ana bölümü: tema, ara bölüm ve temanın dönüşü (1. tenor sesi); "Vers nos foyers" ile başlayan orta kesim ve son alınmadı.
% Baskıda si bemol majör; burada fa majör. Ayrı bir dizgiyle (MuseScore 5745717, kamu malı işareti, PDMX arşivi) nota nota
% karşılaştırıldı: 127 notanın hepsi aynı, yalnız iki uzun notanın bitişi baskıya göre bir sekizlik kısa.
% Uygulamadaki trompet parçasından bu tona taşındı; taşırken her nota ve süre programla karşılaştırıldı.
!f!f6 c3 f3 | gaf g2g c'3- c' z z | a6 f3 d3 | efd e2e a3- a z z |
f6 c3 f3 | gaf g2g c'3- c' z c' | c'd'e' f' z f gab c' z c | (c'3- c'b)g f3- f z z |
!p!d z z e z z fed a3- | aA^c e2e e3- e z z | !<(!f z z g z z agf c'3- | c'ce g2g g3- g z z!<)! |
!f!a z z =b z z c'ba e'3- | e'e^g =b2b b3- b z g | a=ba c' z c' c'd'c' e' z =g | g3- ga=b c'3- c' z z |
!pp!f6 c3 f3 | gaf g2g c'3- c' z z | !<(!a6 f3 d3 | efd e2e a3- a z z |
f6 c3 f3 | gaf g2g c'3- c' z c'!<)! | !ff!c'd'e' f' z a (c'3- c'b)g | f3- f z z z6 |]
`
  });

  add({
    id: 'grieg-asenin-olumu',
    group: 'Klasik · orta',
    title: 'Grieg · Åse\'nin Ölümü (Peer Gynt)',
    tip: 'Aynı ritim baştan sona yinelenir: iki dörtlük, bir ikilik. Ses satır satır büyür, 21. ölçüde en güçlü yerine varır; sonra ezgi yarım seslerle iner ve yavaş yavaş söner.',
    abc: String.raw`X:1
T:Grieg · Åse'nin Ölümü (Peer Gynt)
C:Edvard Grieg (1843–1907) · Peer Gynt Süiti No. 1, Op. 46 No. 2
M:4/4
L:1/8
Q:1/4=50
K:Bm
% Kaynak: MuseScore, yaylılar partisyonu (5344995), CC0; PDMX arşivi: https://zenodo.org/records/15571083.
% Birinci kemanların partisi, bölümün bütünü; oktavla çalınan 17-24. ölçülerde üst ses. Son dokuz ölçü alto flütün sesleri için bir oktav
% tize alındı. Ton kaynaktaki gibi. Mutopia'daki piyano dizgisinin (O46/02-lamortdase) MIDI dosyasıyla ve üçüncü bir dizgiyle
% (MuseScore 6330843, CC0) nota nota karşılaştırıldı: ezgi aynı.
!p!(F2 B2) c4 | (F2 B2) c4 | (d2 c2) (B2 cd) | (e2 d2 c3) z |
!pp!(F2 B2) c4 | (F2 B2) c4 | (e2 d2 c2 de) | (^A2 B4) z2 |
!mf!(c2 f2) ^g4 | (c2 f2) ^g4 | (a2 ^g2) (f2 ga) | (b2 a2 ^g3) z |
!p!(c2 f2) ^g4 | (c2 f2) ^g4 | (b2 a2) (^g2 ab) | ^e2 f4- f z |
!f!(f2 b2) c'4 | (f2 b2) c'4 | (d'2 c'2) (b2 c'd') | (e'2 d'2 c'3) z |
!ff!(f2 b2) !>!c'4 | (f2 b2) !>!c'4 | !>!e'2 !>!d'2 !>!c'2 !>!d'!>!e' | !>!^a2 !>!b4 z2 |
!p!(b2 _b2 a4) | (b2 _b2 a4) | !pp!(b2 _b2 a4- | a2 g2 f3) z |
!p!(e2 _e2 d4) | (e2 _e2 d4) | !pp!(e2 _e2 d4- | d2 c2 B3) z |
!p!(B2 _B2 A4) | (B2 _B2 A4) | !pp!(B2 _B2 A4- | A2 G2 F3) z |
(e2 _e2 d4) | (e2 _e2 d4) | (e2 _e2 d4- | d2 c2 B3) z |
(d2 c2 B3) z | (d4 c4) | !pp!B4- B z z2 | B4- B z z2 |
!fermata!B8 |]
`
  });

  add({
    id: 'grieg-sabah',
    group: 'Klasik · orta',
    title: 'Grieg · Sabah (Peer Gynt)',
    tip: 'Güneş doğar gibi başla: çok yumuşak, uzun ve bağlı cümleler; ses 21. ölçüye doğru büyüsün. Küçük süs notalarını acele etmeden, asıl notanın hemen önünde çal.',
    abc: String.raw`X:1
T:Grieg · Sabah (Peer Gynt)
C:Edvard Grieg (1843–1907) · Peer Gynt Süiti No. 1, Op. 46 No. 1 "Morgenstimmung"
M:6/8
L:1/8
Q:3/8=60
K:C
% Kaynak: "First Peer Gynt Suite" Op. 46, Grieg'in kendi piyano düzeni, parmak numaralarını koyan Louis Oesterle,
% G. Schirmer, New York 1899 (archive.org, 31761045200615); telif süresi dolmuş baskının taramasından okundu.
% Ezgi: 1-29. ölçüler, sonra sakin dönüş (64-67) ve bitiş (79-87). Aradaki 30-63 ve 68-78. ölçüler atlandı.
% Asıl ton mi majör; do majöre aktarıldı. Kaynakta ezgi iki oktav arasında gidip gelir (flüt ile obua);
% burada hepsi aynı oktavda. 81-82. ölçülerde sol eldeki yankı yazıldı.
% Notalar iki ayrı CC0 dizgiyle nota nota karşılaştırıldı (oktav dışında); 79-80. ölçüler yalnız baskıdan okundu,
% baştaki iki ölçünün aynısıdır.
!p!(ged cde) | (g{ef}ed cd/e/d/e/) | ({ef}geg aea | ged c2) z |
(ged cde) | (g{ef}ed cd/e/d/e/) | ({ef}geg aea | b^g^f e2) z |
(b^g^f e^f^g) | (b{^ga}^g^f e^f/^g/^f/^g/) | ({^ga}b^gb c'^gc' | b^g^f e2) z |
(b^g^f e^f^g) | (b{^ga}^g^f e^f/^g/^f/^g/) | ({^ga}b^gb c'ac' | d'ba g2) z |
(d'ba ga/b/a/b/) | (d'ba ga/b/a/b/) | (d'bg) (dBG) | (d'bg) (dBG) |
!f!(ged cde) | (g{ef}ed cd/e/d/e/) | ({ef}geg) (aea) | (afe d2) z |
(afe def) | (a{fg}fe de/f/e/f/) | ({fg}afa) (bfb) | ({ga}bgb) (c'gc') | ({ab}c'ac') (d'ad') |
!pp!(ged cde | ged cd/e/d/e/) | (geg a^fa | Tb6) |
(ged cde) | (ged cd/e/d/e/) | z(ed cde) | z(ed cd/e/d/e/) |
!pp!g6 | a6 | c'6- | c'6- | c'2 z z3 |]
`
  });

  add({
    id: 'handel-hwv360-larghetto',
    group: 'Klasik · orta',
    title: 'Händel · Larghetto (HWV 360)',
    tip: 'Otuzikilikleri hızlı değil yumuşak çal; önce yarı hızda dörtlük vuruşa oturt, sonra hızlan.',
    abc: String.raw`X:1
T:Händel · Larghetto (HWV 360)
C:G. F. Händel (1685–1759)
M:4/4
L:1/16
Q:1/4=60
K:Gm
% Alto blok flüt (flauto dolce) ve sürekli bas için yazıldı: Händel'in Op. 1 sonatlarından Sol minör Sonat (HWV 360), 1. bölüm, Larghetto.
% Kaynak: G. F. Händels Werke, Deutsche Händelgesellschaft, yay. F. Chrysander, cilt 27 (1879; kamu malı).
% Dizgi: Mutopia Project, Björn Sothmann 2008, CC BY-SA 3.0
% (https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=1395); buradan yalnız kamu malı eserin notaları alındı.
% Burada yalnız blok flüt partisi var, sürekli bas yazılmadı. Blok flüt yazıldığı seste çalar: ton kaynaktaki gibi.
% Triller T ile gösterildi.
% Notalar kaynağın MIDI'siyle nota nota karşılaştırıldı.
g6 ba a6 c'b | b2ag T^f3g a2d2 z2 a2 | b2ag f3e d2cB f4 | z2 ed d4 z2 cB B2f2 |
gabc d2c3/2B/ B4 z4 | d6 =ef e2^fg f2g2 | a2d2 z2 a2 b3a gf=ed | ^c2A2 z2 a2 g/a/ba2 z2 f2 |
g2f2 z2 a2 b2d2 g4- | g2a2 f2=e2 f3g/e/ e3d | d4 z4 d'6 f2 | e2c'2 d2=b2 c'6 e2 |
d2b2 c2a2 b2d2 g4 | z2 =e2 a4 z2 a2 d'2c'2 | b2a2 c'2b2 a2g2 ^f2g2 | a2d2 z2 d2 c/d/ed2 z2 d2 |
g2^f2 c'4- c'2d'2 b2a2 | b3c'/a/ a3g g2b3/2g/ e4- | e2d3/2c/ d4- d2g2 c3d | d16 |]
`
  });

  add({
    id: 'handel-hwv365-larghetto',
    group: 'Klasik · orta',
    title: 'Händel · Larghetto (HWV 365)',
    tip: 'Süslü otuzikilik geçitleri önce tek tek, yavaş çalış; Si\'nin çatal parmağına önceden hazırlan.',
    abc: String.raw`X:1
T:Händel · Larghetto (HWV 365)
C:G. F. Händel (1685–1759)
M:4/4
L:1/16
Q:1/4=50
K:C
% Alto blok flüt (flauto dolce) ve sürekli bas için yazıldı: Händel'in Op. 1 sonatlarından Do majör Sonat (HWV 365), 1. bölüm, Larghetto.
% Kaynak: G. F. Händels Werke, Deutsche Händelgesellschaft, yay. F. Chrysander, cilt 27 (1879; kamu malı).
% Dizgi: Mutopia Project, Björn Sothmann 2008, CC BY-SA 3.0
% (https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=1396); buradan yalnız kamu malı eserin notaları alındı.
% Burada yalnız blok flüt partisi var, sürekli bas yazılmadı. Blok flüt yazıldığı seste çalar: ton kaynaktaki gibi.
% Triller T ile gösterildi.
% Notalar kaynağın MIDI'siyle nota nota karşılaştırıldı.
c4- cegb c'4- c'bc'g | a2cd B3c d4 z4 | c4- cegb c'4- c'bc'g | a2cd B3c d4 z2 ge |
f3/2d/e3/2f/ G2f2 f3/2d/e2- e3/2f/d3/2c/ | B3/2G/c3/2f/ e2d3/2c/ c4 z2 c'3/2a/ | _b3/2g/a3/2b/ c2b2 b3/2g/a2- a2g3/2f/ | e2de/f/ B3c c2e2 g4- |
g2^fa c'2c'2 c'ab2 z2 b2- | b2ab/c'/ a3g ^f3/2e/d2 d4- | d2ed c3B B2A2 d'4- | d'2c'b a2g2 c'2^f2 g4- |
g2ab/c'/ ^f3g g2d2 b4- | b3/2^g/a3/2b/ d2d2 Td2c2 c'4- | c'3/2^d/e3/2^f/ B2a2 Ta2g2 _b4- | _b3/2^c/d3/2e/ A2g2 Tg2f2 _a4- |
_a2g2 g2f2 e2dc f4 | _b3/2e/f3/2d/ e3f f4 f4- | f2ed e2g^f g2G2 d4- | dGce f2e3/2d/ e2c2 c'4- |
c'3/2c/f3/2a/ _b2a3/2g/ a2c'=b c'2ba | g2f/e/d/c/ e2d3/2c/ c3/2c'/b3/2a/ g4 | z cB3/2A/ G4 z gf3/2e/ d2g2 | c2c'a ^f3g g8 |]
`
  });

  add({
    id: 'kara-gozler',
    group: 'Klasik · orta',
    title: 'Hermann · Kara Gözler (Oçi Çornıye)',
    tip: 'Önce yalın ezgi gelir, ardından aynı ezgi hiç durmayan sekizliklerle yinelenir. Uzun notaları tam say; sekizlikleri önce yavaş, hepsi aynı uzunlukta çalış.',
    abc: String.raw`X:1
T:Hermann · Kara Gözler (Oçi Çornıye)
C:Florian Hermann (19. yüzyıl) · Rus romansı, 1884
M:3/4
L:1/8
Q:1/4=126
K:Gm
% Kaynak: PDMX derlemesi (MuseScore). İlk 16 ölçü: "Russian Folk Song / Ochi chorniya" (1724406), kamu malı, dizgi Jake Russell;
% yalnız ezgi alındı, uzayan notaların bağları 1926 baskısındandır. Sekizlik çeşitleme: "Schwarze Augen" (4839377), kamu malı;
% dizgide unutulan bekar işaretleri aynı kalıbın öbür ölçülerine göre tamamlandı (22, 23, 26 ve 27. ölçüler). Burada sol minör.
% Ezgi, Black Eyes adlı 1926 baskısıyla (Horlick ve Stone, Carl Fischer, New York; yalnız karşılaştırma için) ölçü ölçü karşılaştırıldı.
% Uygulamadaki mandolin parçasından bu tona taşındı; taşırken her nota ve süre programla karşılaştırıldı.
^c2d2 |
e3d d2- | d2 ^c2d2 | e3d d2- | d2 d2g2 |
g3^f f2- | f2 a2b2 | a3g g2- | g2 b2c'2 |
b3a a2- | a2 a2b2 | a3g g2- | g2 ^c2d2 |
e3d d2- | d2 A2B2 | A3G G2- | G2 ^c2d2 ||
ed^cd ed | ^cded cd | ed^cd ed | ^cded ga |
g^f=f^f gf | =f^fgf ab | ag^fg ag | ^fgag bc' |
ba^ga ba | ^gaba c'b | ag^fg ag | ag^fg ^cd |
ed^cd ed | ^cd !fermata!b2a2 | g6- | g2 |]
`
  });

  add({
    id: 'hoffstetter-serenat',
    group: 'Klasik · orta',
    title: 'Hoffstetter · Serenat (eskiden Haydn\'ın sanılırdı)',
    tip: 'Eşlik telleri parmakla çekerken ezgi üstünde süzülür. İkili bağlarda ilk notaya hafifçe yaslan, noktalı notaları kısa bırak; küçük süs notalarını çabuk ve hafif çal.',
    abc: String.raw`X:1
T:Hoffstetter · Serenat (eskiden Haydn'ın sanılırdı)
C:Roman Hoffstetter (1742–1815) · yaylı dörtlü, Haydn Op. 3 No. 5 diye bilinir, 2. bölüm
M:4/4
L:1/8
Q:1/4=84
K:C
% Kaynak: MuseScore, flüt ve arp (5180883), CC0; PDMX arşivi: https://zenodo.org/records/15571083.
% Birinci kemanın ezgisi, bölümün bütünü; ton da sesler de kaynaktaki gibi. Kaynakta süresi yazılmış çarpmalar küçük nota olarak yazıldı.
% İki dizgiyle daha (MuseScore 5441248 ve 5965209, CC0; yalnız karşılaştırma için) nota nota karşılaştırıldı: ezgi aynı.
!p!e3/2f/ | (ge) c4 (ge) | (af) c4 (fa) | (ag) .f.e (ed) .c.B | (Bc) G4 g3/2g/ |
(ga/g/) .f.e (ed) (cB) | c4 z2 e3/2f/ | (ge) c4 (ge) | (af) c4 (fa) |
(ag) .f.e (ed) .c.B | (d/c/B/c/) G4 g3/2g/ | (ga/g/) .f.e (ed) (cB) | (B2 c2) z2 c3/2d/ |
(ec) (ge) d4 | (dc) (ec) A3 c | (Bd') d'4 (c'b) | (ba) a4 (bg) |
{d}d'4 (c'_b) (ag) | {^f}d'3 a (c'_b) (ag) | (g2 ^f2) z2 d2 | {d}d'2 d'3/2d'/ (e'd') .c'.b |
{b}c'2 c'3/2c'/ c'4 | b2 (ab) (c'b) (ag) | {^f}a2 d3/2d/ d2 b3/2c'/ | d'2 d'3/2d'/ (e'd') .c'.b |
{b}c'2 c'3/2c'/ c'4 | b2 (ab) (c'a) (g^f) | (^f2 g2) z2 B3/2c/ | d2 (cB) (dc) (BA) |
(Bg) g4 (Bc) | (ed) .c.B (cA) .G.^F | G3 B (d.c) .A.^F | G3 (B/d/) (c.A) .G.^F |
(^F2 G2) z2 B3/2c/ | (dB) G4 (dB) | (ec) G4 (ec) | (gf) .e.d (fe) .d.c |
(dB) G2 z2 g3/2a/ | (bg) G4 (bg) | (c'g) G4 (c'g) | {g}(fd) z f {f}(ec) z e |
{e}(dc) (BA) G2 e3/2f/ | (ge) c4 (ge) | (af) c4 (c'a) | (ag) .f.e (ed) .c.B |
(d/c/B/c/) G4 g3/2g/ | (ga/g/) (fe) (ed) (cB) | c4 z2 g3/2g/ | g3 (a/_b/) (ba) (ag) |
(gf) (fe) f2 f3/2f/ | f3 (g/a/) (ag) (gf) | (fe) (ed) e2 c'3/2g/ | (g2 f2) e2 c'3/2g/ |
(gf) .f.d (fe) .e.c | g4 (d2 _ec) | g4 (d2 _ec) | g2 g2 g2 _e3/2c/ |
G4 z2 G2 | g2 g3/2g/ (ag) (fe) | {e}f2 f3/2f/ f4 | {ef}e2 (de) (fe) (dc) |
{B}d2 G3/2G/ G2 e3/2f/ | g2 g3/2g/ (ag) (fe) | {e}f2 f3/2f/ f4 | {ef}e2 (de) (fd) (cB) |
c4 z2 e3/2f/ | (ag) (fe) (gf) (ed) | (ec') c'4 (ef) | (ag) (fe) (fd) (cB) |
c3 e (gf) (dB) | c3 (e/g/) (fd) (cB) | (B4 c2) |]
`
  });

  add({
    id: 'iradier-la-paloma',
    group: 'Klasik · orta',
    title: 'Iradier · La Paloma (Güvercin)',
    tip: 'Bir vuruşta bazen üç, bazen iki nota var: önce tek ses üzerinde yalnız ritmi çalış. Son bölüm pes seslerde sallanır; oradaki noktalı ritmi üçlemeyle karıştırma.',
    abc: String.raw`X:1
T:Iradier · La Paloma (Güvercin)
C:Sebastián de Iradier (1809–1865)
M:2/4
L:1/8
Q:1/4=60
K:Bb
% Kaynak: "La Paloma. Original edition. English version by H. Millard" (ses ve piyano), IMSLP PMLP100689'un archive.org'daki taraması,
% telif süresi dolmuş 19. yüzyıl baskısı. Ses partisinin tamamı; piyanonun giriş müziği yok. Baskıda do majör; burada si bemol majör.
% PDMX derlemesindeki yaylı dörtlü (4816894, CC0) ve koro düzenlemesinin (5940912, CC0) ezgisiyle nota nota karşılaştırıldı; ikinci bir
% baskının (Century Music Publishing Co., New York 1906; Brigham Young University taraması, archive.org) ses partisi, ritmiyle birlikte
% aynıdır. Uygulamadaki mandolin parçasından bu tona taşındı; taşırken her nota ve süre programla karşılaştırıldı.
f | f4- | (3fde fg | (3abg af | e4 |
z2 z c' | c'4- | (3c'd'b c'a | (3(b{c'b}ag) fe | d4- |
d2 z f | f4- | (3fde fg | (3abg af | e4- |
e2 z c' | c'4- | (3c'd'b c'a | (3(b{c'b}ag) fe | d4 |
(3bbb ba | (3c'c'b ag | g f3- | f4 |
(3aaa ag | (3gff fg | f/e/ d3- | d4 |
(3bbb ba | (3c'c'b ag | g f3- | f4 |
(3aaa ag | (3gff fg | f/e/ d3- | (3dff (3fg=e |
f4 | (3zff (3ffg | a2 c'2- | (3c'd'b (3c'ab |
(3gab d'c' | (3cde gf | d4 | (3zff (3fg=e |
f4 | (3zff (3ffg | a2 c'2- | (3(c'!>!e'7/4d'/4) (3(c'd')b |
(3(c'a3/2b/) d'c' | (3cde gf | B>F BF | B>F BF |
A>F AF | A/A/A/F/ AF | B>F BF | (3(BBF) BF |
A>F AF | (3(AAF) AF | B>F BF | B/B/B/F/ BF |
A>F AF | (3AAA AF | B>F BF | (3BBF BF |
A>F AF | A/A/A/F/ AF | B2 !fermata!z2 |]
`
  });

  add({
    id: 'leoncavallo-mattinata',
    group: 'Klasik · orta',
    title: 'Leoncavallo · Mattinata',
    tip: '6/8\'lik ölçüyü iki geniş vuruş say; hızlı üçlemeler tek harekette döner. Nakarat iki kez gelir, ikincisi yukarıda biter: gücünü son uzun notaya sakla.',
    abc: String.raw`X:1
T:Leoncavallo · Mattinata
C:Ruggero Leoncavallo (1857–1919) · 1904
M:6/8
L:1/8
Q:3/8=56
K:Bb
% Kaynak: OpenScore Lieder Corpus, "Mattinata" (lc29421746), CC0, dizen OpenScore gönüllüleri; son iki ölçüdeki ikinci bitiş
% ilk baskıdan: G. Ricordi & Co., New York 1904, 114160 (https://archive.org/details/mattinatatisday00leon; telif süresi dolmuş).
% Ses partisinin tamamı; nakarat baskıdaki gibi iki kez, ikincisinde ezgi yukarıda biter. Piyanonun beş ölçülük girişi yok.
% Asıl ton mi majör; burada si bemol majör. Notalar OpenScore dizgisiyle nota nota, Ricordi baskısının taramasıyla ölçü ölçü gözle
% karşılaştırıldı, aynı. Uygulamadaki bariton parçasından bu tona taşındı; taşırken her nota ve süre programla karşılaştırıldı.
(f | bc'd' (3b/c'/b/ag | b c2- c) z (d | egb (3a/b/a/g>A | f3- f) z (d |
def d=B>G | d c2- c) z (B | Adf =e^cA | !<(!a6- |
a3- a2)!<)! (f | bc'd' (3b/c'/b/ag | b c2- c) z (d | egb (3a/b/a/g>A |
f3- f) z (f | _aga ff) (=e/f/ | d'3 c'2) (a | fcA dB=e |
f6) | z2 z !p!(fdf | g3) f{gf}df | g g2 !<(!g=eg |
a2 a gab!<)! | c'3 !f!!>!e'!>!d'>a | a2 b c'b>=e | g2 f b_gb |
(fd)B e!fermata!e>A | B2 z !p!(fdf | g3) f{gf}df | g g2 !<(!g=eg |
a2 a gab!<)! | c'3 !f!!>!e'!>!d'>a | a2 b c'b>=e | g2 f b_gb |
(fd)b e'e'>a | b3- b z2 |]
`
  });

  add({
    id: 'liszt-ask-dusu',
    group: 'Klasik · orta',
    title: 'Liszt · Aşk Düşü No. 3 (Liebestraum)',
    tip: 'Ölçüde iki geniş vuruş say. Aynı nota art arda gelse de ezgi durmaz, hep bir sonrakine yürür. Ortada sesler yarım yarım değişir: orayı önce yavaş çalış.',
    abc: String.raw`X:1
T:Liszt · Aşk Düşü No. 3 (Liebestraum)
C:Franz Liszt (1811–1886) · 1850
M:6/8
L:1/8
Q:3/8=50
K:Bb
% Kaynak: MuseScore, piyano (1578986), CC0; PDMX arşivi: https://zenodo.org/records/15571083.
% Asıl notanın ezgisi: ilk 25 ölçü ile son 23 ölçü (64-86). Aradaki iki çeşitleme ve süsleme kadansları yok. Ezgi piyanonun orta
% sesindedir; burada alto flütün seslerine çıkarıldı, sondaki dört ölçü (akorların üst sesi) bir oktav aşağıda. 6/4'lük ölçü 6/8 yazıldı.
% Kaynakta la bemol majör; burada si bemol majör. İkinci bir dizgiyle (MuseScore 6282292, CC0) vuruş vuruş karşılaştırıldı: ezgi aynı.
!p!F | d3 d3 | d3- d2 d | d2 d e2 d | d3 G2 G |
(GAB) d2 c | B3- B2 F | d3 d3 | d3- d2 d |
d2 d e2 d | g3- g2 G | (GAB) d2 c | B3- B2 z/B/ |
B2- B/A/ B2- B/c/ | d3- d2 z | d2- d/^c/ d2- d/=e/ | !mf!^f3 ^f3 |
^f3 ^f3 | ^f3 ^c3 | e3- e2 B | c3 e2 ^c |
(c=Bc) e2 ^c | (c=Bc) ^f3 | (^f=fe ^c=cB) | !fermata!A3- A2 !p!F |
d3 d3 | d3- d2 d | d2 d e2 d | d3 G2 G |
(GAB) d2 c | B3- B2 F | d3 d3 | d3- d2 d |
d2 d e2 d | !mf!g6 | z3 c3 | f6 |
z3 B3 | !p!e3- e2 d | d2 c d2 c | B3- B z2 |
!pp!d2 d ded | g6 | c2 c cdc | f6 |
e6 | c3- c2 d | !fermata!B6 |]
`
  });

  add({
    id: 'mascagni-intermezzo',
    group: 'Klasik · orta',
    title: 'Mascagni · Intermezzo (Cavalleria rusticana)',
    tip: 'Uzun cümlelerde nefes yerini önceden seç, notaları birbirinden koparma. Ezgi 21. ölçüde genişler, 33. ölçüde en tiz yerine çıkar; sesi oraya kadar azar azar büyüt.',
    abc: String.raw`X:1
T:Mascagni · Intermezzo (Cavalleria rusticana)
C:Pietro Mascagni (1863–1945) · Cavalleria rusticana, 1890
M:3/4
L:1/8
Q:1/4=60
K:D
% Kaynak: MuseScore 5500933, "Intermezzo", keman ve piyano, düzenleyen Sam Franko (1857–1937), lisans: CC0;
% dosya PDMX arşivinden: https://zenodo.org/records/15571083. Keman partisi, asıldaki bütün ölçülerle.
% Asıl ton fa majör; burada kaynaktaki gibi re majör. Son üç ölçünün Fa diyezi burada bir oktav pes: orada en tiz ses zor çıkar.
% Notalar iki ayrı dizgiyle (MuseScore 5174503 piyano, 5375854 bando; ikisi de asıl tonun ölçüleriyle) karşılaştırıldı.
!p!(d2 f2 a2 | a3 g fe) | (bd f4 | e2) (!>!f4 | f)(d cB) (b3/2^g/) | (a4 g3/2B/) |
(f2 e2) (5:4:5(!>!g/a/g/B/d/) | !<(!f3 (e d)!<)!(!>!b | b)!tenuto!a !tenuto!^g!tenuto!f !tenuto!e!tenuto!d | !>(!(d/c/e/F/!>)! c3 B | A4-) A z |
!pp!(B2 c2 {e}d2 | c6) | (B2 c2 {e}d2 | !<(!c6!<)! | c2 a2 c2 | cB) (^gf eA) |
!>(!(dF!>)! c3 B | A4-) A z | !mf!(f4 a2 | d4 f2 | B2 ba gd | f4 e2) |
(g4 B2 | f2 a2 d2 | f4 e2 | !<(!d6)!<)! | (b2 ba gd | f4 e2 |
g2 gf eB | !>(!d4 c2)!>)! | !p!d2 !<(!ef (g/a/b/c'/)!<)! | !f!d'3 (d' c'b | !>(!f2 a2 c2!>)! | d3) !>!d' !>!d'!>!d' |
!f!!>!d'3 !>!d' !>!d'!>!d' | !>!d'3 (d' c'b | !>(!f2 a2 c2!>)! | d3) !>!d' !>!d'!>!d' | !f!!>!d'3 !>!d' !>!d'!>!d' | !>!d'3 (d' c'b |
!>(!f2 a2 c2!>)! | d3) (c de | f3) (d fb | !>(!b3)!>)! (g bd') | !pp!f6- | f6- | f2 z4 |]
`
  });

  add({
    id: 'mendelssohn-dugun-marsi',
    group: 'Klasik · orta',
    title: 'Mendelssohn · Düğün Marşı (Op. 61)',
    tip: 'Borazan üçlemelerinde dili hafif ve eşit vur, sonraki uzun notayı doldur. Tiz Re\'de başparmak deliği yarım açık, 1 ve 2 kapalı; Sol♯\'te başparmak ve 1 açık, 2\'den 6\'ya kadar kapalıdır.',
    abc: String.raw`X:1
T:Mendelssohn · Düğün Marşı (Op. 61)
C:Felix Mendelssohn (1809–1847) · Bir Yaz Gecesi Rüyası, Op. 61, No. 9 Düğün Marşı
M:4/4
L:1/4
Q:1/4=132
K:D
% Kaynak: "Hochzeit-Marsch", piyano baskısı, gözden geçiren Karl Klauser, G. Schirmer, New York, No. 2658, s. 3
% (https://archive.org/details/weddingmarchfrom00mend), telif süresi dolmuş baskı.
% Borazan girişi ve marşın birinci bölümü (baskıda 1-33. ölçüler), kaynaktaki tekrarlar ve dolaplarla; sol majör orta bölümden önce biter.
% Asıl ton do majör; bir tam ses tiz, re majöre aktarıldı. Giriş ve birinci dolaptaki borazan sesleri ile yükselen akorların
% ilk notası pes re'ye (blokflütte yok) düştüğü için bir oktav tize alındı. Birinci dolapta iki elin sırayla çaldığı notalar birleştirildi.
% 31. ölçünün son notası bu baskıda mi; Parish Alvars'ın 1840'lardaki baskısında, Novello baskısında ve org dizgisinde si olduğu için si alındı.
% Notalar baskıdan okundu ve CC0 lisanslı bir org dizgisiyle nota nota karşılaştırıldı (oktav dışında).
!ff!(3d/d/d/ | d2 z (3d/d/d/ | d2 z (3d/d/d/ | f (3f/f/f/ f (3f/f/f/ | a (3a/a/a/ a (3a/a/a/ |
|: !sfz!d'2 c'>^g | (ba) .=g .e | {FA}Td2 {cd}e A/>e/ | f .d/.F/ .A/.d/.f/.a/ |
d'2 c'>^g | b a .=g .e | {FA}Td2 {cd}f e/>f/ |1 (e2 d) (3d/d/d/ |
d (3d/F/A/ d (3d/d/d/ | d (3F/A/d/ f (3d/d/d/ | f (3F/A/d/ f (3A/d/f/ | a (3A/d/f/ a (3d/f/a/ :|2
(e2 d) (3d/d/d/ |: !ff!d2 d>d | (fe) .c .A | A>d d>f | (fe) c A |
A>f f>a | (a2 g) f | e (^d/>f/ e) B/>=d/ | c !ff!!>!a !>!b !>!c' |
!sfz!d'2 c'>^g | (ba) .=g .e | {FA}Td2 {cd}e A/>e/ | f .d/.F/ .A/.d/.f/.a/ |
d'2 c'>^g | (ba) .=g .b | {FA}Td2 {cd}f e/>f/ |1 (e2 d) z :|2 (e2 d) z |]
`
  });

  add({
    id: 'mozart-21-konserto-andante',
    group: 'Klasik · orta',
    title: 'Mozart · 21. Piyano Konçertosu, Andante (K. 467)',
    tip: 'Orkestrada eşlik hep üçlemeler çalar, ezgi ise onların üstünde süzülür: noktalı uzun notaları acele etmeden tut. Uzak atlamalarda iki ses de aynı yumuşaklıkta olsun.',
    abc: String.raw`X:1
T:Mozart · 21. Piyano Konçertosu, Andante (K. 467)
C:Wolfgang Amadeus Mozart (1756–1791) · 2. bölüm, 1785
M:4/4
L:1/8
Q:1/4=72
K:F
% Kaynak: MuseScore, orkestra partisyonu (5173092), CC0; PDMX arşivi: https://zenodo.org/records/15571083.
% Bölümün orkestra girişi: birinci kemanların ezgisi, piyanonun girdiği yere kadar; eşlikle başlayan ilk ölçü yok. 8-11. ölçülerdeki kalın
% notalar alto flütün sesleri için bir oktav tize alındı. Ton kaynaktaki gibi. Hans Bischoff'un iki piyanolu partisyonunun dizgisiyle
% (MuseScore 3667186, CC0) karşılaştırıldı.
!p!(f7/2c/) (a7/2f/) | (c'6 b/a/g/f/) | (^f2 g2) z4 | (c4 e2 g2) |
b4- (bd' c'b) | (^ga) a2 z4 | !f!c'4 !p!A3 A | (cB) B2 z4 |
!f!d'4 !p!=B3 B | c6 c'2 | (_d'6 g2) | (c'6 f2) |
(b6 e2) | (_a6 d2) | (g6 c2) | f4 (ed) (cB) |
{A}!trill!G6 c2 | (B2 A2) z4 | f4 (ed) (cB) | {A}!trill!G4- G(A/4G/4^F/4G/4) c2 |
F4 z4 |]
`
  });

  add({
    id: 'mozart-ave-verum',
    group: 'Klasik · orta',
    title: 'Mozart · Ave verum corpus (K. 618)',
    tip: 'Baştan sona alçak sesle, uzun ve bağlı çalınır; ikilikleri dümdüz tut. Ezgi sık sık yarım seslerle ilerler: komşu iki sesin arasını temiz duyur.',
    abc: String.raw`X:1
T:Mozart · Ave verum corpus (K. 618)
C:Wolfgang Amadeus Mozart (1756–1791) · 1791
M:2/2
L:1/4
Q:1/2=44
K:Bb
% Kaynak: MuseScore, partisyon (5851605), CC0; PDMX arşivi: https://zenodo.org/records/15571083.
% Koronun soprano partisi; onun sustuğu yerlerde (1-2, 18-21, 29 ve 43-46. ölçüler) birinci kemanlar. Kaynakta re majör; burada si bemol majör.
% Soprano partisi ayrı bir dizgiyle (MuseScore 1140891, CC0) nota nota karşılaştırıldı: 102 notanın hepsi aynı.
!p!(B F B c) | (d B d e) | f2 (b d) | (f =e) _e2 |
(e g) (f e) | (e d) d2 | c3 c | d d e e |
(e2 d) d | c4 | c3 f | (f =e) e2 |
(c =e2) g | (g f) f f | b4- | (b a) g f |
(f2 =e) e | f2 c'2- | (c' b c' d') | f2 ({a}g3/2 f/) |
(f c) (A c) | f3 f | (f _g) g2 | (_g b) (_a g) |
(_g f) f2 | e3 e | (e _g) f e | (e2 _d/c/) d |
c (A B c) | d3 d | (d c) (B e) | e3 e |
(e d) c f | f4- | (f e) f g | (d2 c3/2) d/ |
e2 e2 | b4- | (b2 =b2 | c' g a b |
a g/f/) b e | (d2 c3/2) c/ | (B d) f2- | (f B) e2 |
d2 (!trill!c3/2 B/4c/4) | B4 |]
`
  });

  add({
    id: 'mozart-lacrimosa',
    group: 'Klasik · orta',
    title: 'Mozart · Lacrimosa (Requiem, K. 626)',
    tip: 'On iki sekizlik dört geniş vuruştur. İki notalık bağlar iç çekiş gibidir: ikinci notayı hafif bırak. 3. ölçüde tek tek yükselmeye başlayan notalar 6. ölçüde en güçlü yerine varır.',
    abc: String.raw`X:1
T:Mozart · Lacrimosa (Requiem, K. 626)
C:Wolfgang Amadeus Mozart (1756–1791) · 1791, tamamlayan Franz Xaver Süssmayr (1766–1803)
M:12/8
L:1/8
Q:3/8=44
K:Gm
% Kaynak: MuseScore, partisyon (2918781), kamu malı işareti; PDMX arşivi: https://zenodo.org/records/15571083.
% Koronun soprano partisi; onun sustuğu 17-19. ölçülerde birinci kemanların iç çeken notaları (18-19'da yer yer bir oktav aşağıda).
% İki ölçülük keman girişi yok. Kaynakta re minör; burada sol minör. Soprano partisi ayrı bir partisyonla (MuseScore 5520570, CC0) nota
% nota karşılaştırıldı: 103 notanın hepsi aynı.
!p!d3- (db)g (g3 ^f) z z | d3- (db)g (g3 ^f) z z | G z z A z z B z z c z z | d z z =e z z f z z g z z |
_a3 =a3 b3 =b3 | !f!c'3 ^c'3 d'3 d z z | !p!d3- (de)d d3- (db)g | ^f3- (fg)a (a3 g2) z |
!f!_a3- (ac')a (a3 g) z z | !p!g3- (gb)a (a3 g) z z | g3- (gc')b (b3 a2) z | a3- a2 d d3 d2 z |
!p!=e3 f3 g3 g3 | g3 f3 =e3 e3 | =e3 f3 (g3 f2) b | b3- (bg)=e f3- (f_e)c |
B2 z z (Bb) z (Bb) z (Bb) | z (Bb) z (bg) z (fd) z (ec) | z (ab) z (^fg) z (g^f) z (d^f) | !f!d3- (db)g (g3 ^f) z z |
d3- (db)g (g3 ^f) z z | z6 g3 f3 | e3 d3 c3 B3 | !f!A3 G3 (^F3 G3) |
(A3 B3 A3-) A3 | G2 z z3 z6 | !f!g12- | g12 |]
`
  });

  add({
    id: 'mozart-papageno',
    group: 'Klasik · orta',
    title: 'Mozart · Papageno\'nun Şarkısı (Sihirli Flüt)',
    tip: 'Neşeli ve kısa dille çal; hızlı Fa–Sol–La–Si♭–Do çıkışı kuşçu Papageno\'nun pan flütüdür. Sol\'den tiz La\'ya geçerken 1, 3, 4 ve 5 birlikte kapanır, başparmak deliği yarıya kadar örtülür; bunu önce yavaş çalış.',
    tipOther: 'Neşeli, hafif ve kısa kısa çal. Hızla çıkan beş nota kuşçu Papageno\'nun pan flütüdür: önce tek başına yavaş çalış, sonra parçanın hızına getir.',
    abc: String.raw`X:1
T:Mozart · Papageno'nun Şarkısı (Sihirli Flüt)
C:Wolfgang Amadeus Mozart (1756–1791) · "Der Vogelfänger bin ich ja", Sihirli Flüt operası, K. 620, 1. perde, no. 2
M:2/4
L:1/16
Q:1/4=66
K:F
% Kaynak 1: MuseScore, "Arie des Papageno", piyano, lisans: Public Domain
% (MuseScore 825076; dosya PDMX arşivinden: https://zenodo.org/records/15571083). Orada do majör ve iki kat uzun nota
% değerleriyle (4/4) yazılı; burada özgün 2/4 yazım. 8-10. ölçülerdeki orkestra yankısı o düzenlemede yok.
% Kaynak 2: MuseScore, "Der Vogelfänger bin ich ja", orkestra partisyonu (mi♭ majöre aktarılmış), lisans: CC0 (MuseScore 5964736,
% aynı arşiv; arşiv bu dosyanın iki lisans alanını çelişkili diye işaretlemiş). Yankı, noktalı ritimler ve çarpma oradan.
% Bir kıtanın tamamı, tekrarlı; giriş müziği aynı ezgi olduğu için alınmadı. Papageno'nun ezgisi (4. ve 20. ölçülerde kemanların
% süslü biçimiyle), sustuğu yerlerde pan flüt (hızlı çıkışlar), obua ve kemanlar. 1. kaynaktan beş, 2. kaynaktan
% iki yarım ses yukarı, fa majöre aktarıldı (operada sol majör). Oktav değişikliği yok.
% Notalar iki kaynakla nota nota karşılaştırıldı.
|: !p!(ag | .f2).f2 (gfef | .g2).a2 .g2(ge) | c3c c'3c' | .a2.g2 .f2(fa) |
(gfef) (gfef) | .g2.a2 .g2zg | c'3c' g3g | .e2.d2 .c2!f!g2 |
c'3c' g3g | .e2.d2 .c2!p!(ce) | .g2.g2 (agfg) | .a2.g2 .f2.c'2 |
{c'}e3e (gfef) | .g2.a2 !fermata!g2(e2 | .f2)(f/g/a/b/ .c'2)(e2 | .f2)(f/g/a/b/ .c'2)(fg) |
a3a (baga) | .b2.c'2 .d'2(bg) | e3e (fede) | (fa)(ge) .f2(f/g/a/b/ |
.c'2)(e2 .f2)(f/g/a/b/ | .c'2)(e2 .f2)!f!(fc) | (A3c) (cB)(AG) | .F2.A2 .F2 :|
`
  });

  add({
    id: 'mozart-voi-che-sapete',
    group: 'Klasik · orta',
    title: 'Mozart · Voi che sapete (Figaro\'nun Düğünü)',
    tip: 'Âşık bir delikanlının utangaç sorusu gibi yumuşak ve konuşur gibi çal; sus işaretlerinde nefes al. Fa\'dan Do\'ya inerken 2. parmak yerinde kalır, 1 ve 3 birlikte kapanır.',
    tipOther: 'Âşık bir gencin utangaç sorusu gibi yumuşak, konuşur gibi çal; cümle aralarındaki suslarda acele etme. Sonda baştaki ezgi geri gelir, onu biraz daha hafif çal.',
    abc: String.raw`X:1
T:Mozart · Voi che sapete (Figaro'nun Düğünü)
C:Wolfgang Amadeus Mozart (1756–1791) · Figaro'nun Düğünü, K. 492, 2. perde, Cherubino'nun ariettası
M:2/4
L:1/16
Q:1/4=63
K:F
% Kaynak: MuseScore, "Mozart - Voi che sapete", mezzosoprano ve piyano (ses partisi), lisans: Public Domain
% (MuseScore 5599836; dosya PDMX arşivinden: https://zenodo.org/records/15571083).
% Şarkının ses partisi baştan sona: kaynakta 9-77. ölçüler (baştaki sekiz ölçülük çalgı girişi ve sondaki iki ölçü yok).
% Özgün ton si♭ majör; pes notalar alto flüte sığsın diye fa majöre, tam beşli tize aktarıldı. Oktav değişikliği yok.
% p işareti eklendi. Notalar iki ayrı dizgiyle (MuseScore 5927669, ses ve piyano, CC0; 5967854, flüt ve piyano, CC0, sol
% majör) nota nota karşılaştırıldı. 31. ölçünün üçüncü notası (re) bu iki dizgideki gibidir; ana kaynakta mi yazılı.
!p!f4c2c2 | g4c2z2 | a4(f>g)(a>b) | g4z4 |
a4b2=b2 | (c'3a)f2z2 | g4_a2=a2 | b4z4 |
(c'2a2)c'2a2 | (g2b2)(g2b2) | f4(e>f)(g>a) | f4z4 |
g4g2g2 | (a=bc'a)g4 | (d3e)f2g2 | {f}e4z4 |
a4=b2b2 | (c'3a)e2z2 | (e3a)g2^f2 | g4z4 |
g4g2c'2 | (=b2g2)f2z2 | e4c2f2 | {e}d4z4 |
g4(ga)(=bc') | (c'=bag)f2z2 | _e4d2c2 | g4z4 |
g4g2g2 | b4_a4 | (_a2f2)d2_A2 | G4z4 |
(b2g2)b2g2 | (f2_a2)(f2_a2) | _e4{g}f3_e | _e4z4 |
g4g2g2 | (gaba)g4 | b4a2g2 | d8 |
b4a2^g2 | a4f4 | e4a2a2 | d4zfff |
(gf)f2zfff | d2z2zggg | (ag)g2zggg | e4zaaa |
(ba)a2a2aa | f2f2b2b2 | (b3c')a4 | _a4g2f2 | c8 |
!p!f4c2c2 | g4c2z2 | a4(f>g)(a>b) | g4z4 |
a4b2=b2 | (c'3a)f2z2 | g4_a2=a2 | b4z4 |
(c'2a2)c'2a2 | (g2b2)(g2b2) | f4c3c | A4z4 |
(c'2a2)c'2a2 | (g2b2)(g2b2) | f4(e>f)(g>a) | f4z4 |]
`
  });

  add({
    id: 'musorgski-promenad',
    group: 'Klasik · orta',
    title: 'Musorgski · Promenad (Bir Sergiden Tablolar)',
    tip: 'Ezgi, sergide tablodan tabloya yürüyüştür. Ölçüler beş ve altı vuruş arasında değişir: dörtlükleri adım gibi eşit say, sekizliklerde hızlanma, her notayı geniş çal.',
    abc: String.raw`X:1
T:Musorgski · Promenad (Bir Sergiden Tablolar)
C:Modest Musorgski (1839–1881) · Bir Sergiden Tablolar, 1874
M:5/4
L:1/8
Q:1/4=100
K:F
% Kaynak: Mutopia, "Pictures at an Exhibition: Promenade" (promenade-1.ly), dizgi: stelios, lisans: CC0 1.0 (dosyanın başlığında;
% sayfadaki CC BY-SA 4.0, Knute Snortum'un dizdiği öbür bölümler içindir); kaynağı Pavel Lamm'ın baskısı
% (https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=475). Piyano için yazılmış ilk Promenad'ın ezgisi, bütünü: her yerde
% en üstteki ses alındı, eşlik alınmadı. Ravel'in orkestrası kullanılmadı. Kaynakta si bemol majör; burada fa majör. 13-15. ölçüler
% bir oktav aşağıda. Mutopia'nın MIDI dosyasının üst sesiyle ve ayrı bir dizgiyle (MuseScore 5842273, CC0, PDMX arşivi) nota nota,
% 1886 tarihli Bessel baskısıyla ölçü ölçü karşılaştırıldı. Uygulamadaki trompet parçasından bu tona taşındı; taşırken her nota ve süre programla karşılaştırıldı.
!f!!tenuto!d2 !tenuto!c2 !tenuto!f2 (!tenuto!gc' !tenuto!a2) | [M:6/4](!tenuto!gc' !tenuto!a2) !tenuto!f2 !tenuto!g2 !tenuto!d2 !tenuto!c2 | [M:5/4]d2 c2 f2 gc' a2 | [M:6/4]gc' a2 f2 g2 d2 c2 |
[M:5/4]!tenuto!c2 !tenuto!d2 !tenuto!A2 (!tenuto!cd !tenuto!G2) | [M:6/4](!tenuto!de !tenuto!c2) c'2 a2 gf c2 | [M:5/4]!tenuto!c2 !tenuto!d2 !tenuto!A2 (!tenuto!cd !tenuto!B2) | [M:6/4](!tenuto!fg !tenuto!_e2) _e'2 c'2 b_a e2 |
_e2 f2 e2 fgbf e2 | _ab c'_e'_d'c' b_d'c'a b2 | [M:5/4]_e2 f2 e2 fgbf | [M:6/4]g2 a2 g2 ac'd'a g2 |
cd egfe dfec d2 | e=B c2 e2 A2 e2 A2 | cG A2 c2 A2 cG A2 | g2 e2 f2 g2 e2 fa |
g2 e2 g2 c'2 bagf | g2 a2 c'2 d'f' c'2 d'2 | c'2 bagf g2 a2 c'2 | d'f' c'2 d'2 c'2 d2 c2 |
d'f' c'2 d'2 c'2 d2 c2 | f2 gc' a2 gc' a2 f2 | g2 d2 c2 d2 c2 f2 | gc' a2 f2 b2 g2 f2 |]
`
  });

  add({
    id: 'offenbach-cancan',
    group: 'Klasik · orta',
    title: 'Offenbach · Can-can (Orfe Cehennemde)',
    tip: 'Dilini kısa ve hafif tut, her ölçünün ilk notasına küçük bir vurgu ver. Tiz Si\'den Do♯\'e atlayışı ayrıca çalış: Do♯\'te 3 açık, 4 ve 5 kapalı, 6. ikiz deliğin yalnız büyüğü kapalıdır.',
    tipOther: 'Notaları kısa ve hafif çal, her ölçünün ilk notasına küçük bir vurgu ver. Geniş atlamaları ayrıca ve yavaş çalış; hızı en son artır.',
    abc: String.raw`X:1
T:Offenbach · Can-can (Orfe Cehennemde)
C:Jacques Offenbach (1819–1880) · Orphée aux enfers operetinden "Galop infernal", 1858
M:2/4
L:1/8
Q:1/4=132
K:D
% Kaynak: "Orphée aux enfers", şan ve piyano partisyonu, Heugel, Paris 1874, s. 287-288 (archive.org, orpheauxenfers00offe);
% telif süresi dolmuş baskı.
% Galop'un başından koronun "Ce bal est original" ezgisinin sonuna kadar, atlamadan; tekrarlar ve dolaplar kaynaktaki gibi.
% Asıl ton (re majör, koro ezgisi sol majör), aktarma yok. Oktavla yazılmış yerlerde alt ses seçildi (f2d2 | B2A2);
% koro ezgisinin önündeki tek vuruşluk re, flüte kalın geldiği için orkestranın çaldığı üst oktavdan yazıldı.
% Notalar baskıdan okundu ve ayrı bir CC0 piyano dizgisiyle karşılaştırıldı.
|: !p!.A.e.e.f | {f}(ed).d.f | .g.b.d'.b | (ba)a2 |
.b.c.c.b | (ad).d.f |1 {^g}(fe)(fe) | (fe)(fe) :|2
{g}(fe)(fe) | (ed)d2 |: !f!f2d2 | B2A2 |
.a.e.f.g | (fe)d2 | f2d2 | B2A2 |
.^g.a.b.c' |1 (e'd')d'2 :|2 .d'.a.c'.a | .d'.a.c'.a |
.d'.a.c'.a | .d'.a.c'.a | .d'>d .d>d | .d>d .d>d |
.d>d .d>d | .d>d d2 |: G4 | A=cBA |
d2d2 | deB=c | A2A2 | A=cBA |
Ggfe | d=cBA | G4 | A=cBA |
d2d2 | deB=c | A2A2 | A=cBA |
GdAB |1 G2d2 :|2 G4 |]
`
  });

  add({
    id: 'petzold-menuet',
    group: 'Klasik · orta',
    title: 'Petzold · Menuet (BWV Anh. 114)',
    tip: 'Sekizlikleri dille eşit "tu-tu" diye ayır. İkinci bölümün başındaki tiz Mi, Do ve Re notalarında başparmak deliği hep yarım açık kalsın, nefesi biraz artır.',
    tipOther: 'Sekizlikleri eşit çal, her ölçünün ilk vuruşuna hafifçe yaslan: menuet bir danstır. İkinci bölüm tiz notalarla başlar; onun ilk dört ölçüsünü ayrıca çalış.',
    abc: String.raw`X:1
T:Petzold · Menuet (BWV Anh. 114)
C:Christian Petzold (1677–1733) · Anna Magdalena Bach'ın defteri, BWV Anh. 114
M:3/4
L:1/8
Q:1/4=112
K:C
% Kaynak: Mutopia Project, "Menuet in G" BWV Anh. 114, klavsen; Bach-Gesellschaft baskısından, dizen Allen Garvin,
% lisans: Public Domain (https://www.mutopiaproject.org/ftp/BachJS/BWVAnh114/anna-magdalena-04/).
% Uzun süre J. S. Bach'ın sanıldı; bugün Christian Petzold'un olduğu biliniyor. Sağ elin ezgisi; sol el yok.
% Asıl ton sol majör; alto flüte oturması için dörtlü tiz, do majöre aktarıldı (en tiz nota Mi6, iki kez).
% Mordanlar ve süs notası kaynaktaki gibi. Notalar kaynağın MIDI'siyle nota nota karşılaştırıldı.
|: g2 cdef | g2 c2 c2 | a2 !mordent!fgab | c'2 c2 c2 | !mordent!f2 gfed | e2 fedc | B2 cdec | {e}d6 |
g2 cdef | g2 c2 c2 | a2 !mordent!fgab | c'2 c2 c2 | !mordent!f2 gfed | e2 fedc | d2 edcB | c6 :|
|: e'2 c'd'e'c' | d'2 gabg | c'2 abc'g | ^f2 e^f d2 | de^fgab | c'2 b2 a2 | b2 d2 ^f2 | g6 |
g2 cB c2 | a2 cB c2 | g2 f2 e2 | dcBc d2 | GABcde | f2 !pralltriller!e2 d2 | eg c2 B2 | c6 :|
`
  });

  add({
    id: 'puccini-nessun-dorma',
    group: 'Klasik · orta',
    title: 'Puccini · Nessun dorma (Turandot)',
    tip: 'Baştaki yinelenen notaları konuşur gibi, acele etmeden söyle. Sondaki “Vincerò” için derin bir nefes al: uzun notadan en tize, oradan son uzun notaya kesintisiz geç.',
    abc: String.raw`X:1
T:Puccini · Nessun dorma (Turandot)
C:Giacomo Puccini (1858–1924) · Turandot, 3. perde, 1926
M:4/4
L:1/8
Q:1/4=58
K:Bb
% Kaynak: MuseScore 6322749, "Nessun dorma (from Turandot)", orkestra partisyonu, lisans: CC0; dosya PDMX arşivinden: https://zenodo.org/records/15571083.
% Calàf'ın (tenor) ezgisi; 22-25. ölçülerde onun sustuğu yerde kadınlar korosunun ezgisi. Orkestranın kapanışı yok.
% Asıl ton sol majör ve re majör; burada si bemol majör ve fa majör. Sözün son hecelerine göre bölünen notalar kaynaktaki gibi.
% Notalar iki ayrı dizgiyle ölçü ölçü karşılaştırıldı: MuseScore 1153101 ve 5974472. 6. ölçünün 3. vuruşu 5974472'de başkadır (Si bemol);
% öbür iki dizgi La verir. 19. ölçünün son iki notasının süresi kaynakta bozuk, öbür iki dizgiye göre yazıldı.
z4 z2 !p!f3/2f/ | f2 f2 z2 F3/2F/ | F2 F2 z4 | z2 z f ff f3/2e/ |
d2 d2 (3ddd _d3/2A/ | B2 B2 a2 a3/2g/ | f2 (ff) ff f3/2e/ | d2 (d3 d) _d3/2A/ |
B2 B2 z4 | [K:F]z !mf!f ga gf g3/2e/ | [M:2/4]d4 | [M:4/4]z g ab ag a3/2f/ |
e2 f2 g !<(!(g ab)!<)! | !f!c'4 c'2 c'3/2a/ | (a4- aa) a3/2f/ | c4 c2 g3/2e/ |
f4 z4 | [K:Bb]z4 z !p!f f3/2_e/ | dd df (a3 g) | f2 (f3 d) _d3/2A/ |
B2 B2 z4 | [K:F]z !pp!f ga gf g3/2e/ | [M:2/4]d4- | [M:4/4]dg ab ag a3/2f/ |
e2 f2 g !<(!(g ab)!<)! | !ff!c'2 c'2 c'c' c'3/2a/ | a2 a2 aa a3/2f/ | c2 cc cc g3/2e/ |
f6 !<(!d3/2f/!<)! | !ff!b6 f3/2d'/ | c'8 |]
`
  });

  add({
    id: 'ravel-bolero',
    group: 'Klasik · orta',
    title: 'Ravel · Boléro',
    tip: 'Hız baştan sona hiç değişmez, yalnız ses her tekrarda biraz büyür. Uzun notaların ardından gelen onaltılıklara tam zamanında gir: içinden hep üç vuruş say.',
    abc: String.raw`X:1
T:Ravel · Boléro
C:Maurice Ravel (1875–1937) · Boléro, 1928; iki tema
M:3/4
L:1/8
Q:1/4=72
K:C
% Kaynak: MuseScore 5955503, "Bolero de Ravel", keman için iki tema, lisans: CC0; dosya PDMX arşivinden: https://zenodo.org/records/15571083.
% Eserin iki teması, her biri asıldaki gibi iki kez; bütün eser bu iki temanın çalgı çalgı tekrarıdır.
% Ton asıldaki gibi do majör. İkinci tema fagotta iki oktavdan geniştir; 31. ölçüde sondaki iniş bir oktav yukarıdan sürer.
% Notalar partisyonla (Durand, Paris 1929; https://archive.org/details/imslp-104723-pmlp-03667-ravel-bolero-cropped, s. 3 ve 5-6) ve ikinci
% bir dizgiyle (MuseScore 5173477) karşılaştırıldı; 26. ölçünün ritmi kaynakta yanlış, partisyondaki gibi yazıldı.
|:!p!(c'2- c'b/c'/ d'/c'/b/a/ | c')(c'/a/ c'2- c'b/c'/ | a/g/e/f/ g4- | g/)(f/e/d/ e/f/g/a/ g2- |
g2- g/a/b/a/ g/f/e/d/ | e/d/c- c)(c/d/ ef | d2 g4- | g4- g) z |
(d'2- d'3/2c'/ b/a/b/c'/ | d'/c'/b- b/)(c'/b/a/ c'/b/a/f/- | f)f/f/ .f.a (c'/a/b/g/ | f)f/f/ .f.a (b/g/a/f/ |
d)(d/c/ d2- d)d/d/ | .d.f (a/f/g/e/ d)(d/c/ | d2- d)(d/c/ de/f/ | g4- g/f/e/d/ | c) z z4 :|
|:!mp!(_b2- b/a/g/f/ b/c'/a/g/ | _ba/g/ !>!b2 a/b/a/g/- | g2- g/f/e/d/ e2- | e2) z !tenuto!_b (!tenuto!c'_d'- |
_d' !tenuto!d'2) (!tenuto!d' !tenuto!d'!tenuto!d' | (3!tenuto!_d'!tenuto!d'!tenuto!d') (!>!d'c'/_b/) (!>!d'c'/b/) | (_d'/c'/_b/_a/) (!>!g/f/e- e2- | e4- e) z |
(d3 e) (d/e/f- | f2) (g_a (3fge) | (d/e/d/c/- c)(!>!_B- B2- | _B/c/B/c/ d/e/d/c/ d/c/B/_A/) |
(!>!_B/_A/G- G)(f- f2- | f2- f/g/f/_e/- e2- | _e2) (f/e/f/_d/- d2- | _d2- d/)(d/_e/d/ f/e/d/c/- | c2) z4 :|
`
  });

  add({
    id: 'ravel-pavane',
    group: 'Klasik · orta',
    title: 'Ravel · Ölü Bir Prenses İçin Pavane: ana bölüm',
    tip: 'Ağır bir saray dansı: uzun notadan sonra gelen sekizlikleri bağla, hiçbirini vurgulama. İkinci ezgi 14. ölçüde daha tiz başlar, 21. ölçüde baştaki ezgi geri döner.',
    abc: String.raw`X:1
T:Ravel · Ölü Bir Prenses İçin Pavane: ana bölüm
C:Maurice Ravel (1875–1937) · Pavane pour une infante défunte, 1899
M:4/4
L:1/8
Q:1/4=54
K:D
% Kaynak: MuseScore, yaylı dörtlü (5913000), CC0; PDMX arşivi: https://zenodo.org/records/15571083.
% Birinci kemanın partisinden: ana ezgi, ikinci ezgi, ana ezginin dönüşü ve eserin kendi bitişi (bir oktav aşağıda). Aradaki bölümler yok.
% Kaynakta sol majör; burada re majör. Piyano dizgisinin (MuseScore 4810274, CC0) üst sesiyle karşılaştırıldı: ezgi aynı, orada iç sesler
% de var.
!mf!d4- de cB | A2 Bc- cB B2 | f4- fg ed | c2 de- ef dc |
B2 cd- de cB | c4- ce cB | c2 f4 f2 | f4- fe af |
f2 e2 d2 e2 | B4- BA dc | !fermata!BF AB c4 | B4 !fermata!c4 |
[M:2/4]FA cf | [M:4/4]!mf!c'2 d'2- d'c' d'e' | a2 ^g6 | a2 b2- ba bc' |
f2 e2 c4 | e2 f2- fe f^g | c2 B2 z A Bc | [M:2/4]B2 !fermata!A2 |
[M:4/4]!mf!d4- de cB | A2 Bc- cB B2 | f4- fg ed | c2 de- ef dc |
B2 cd- de cB | c4- ce cB | c2 f4 f2 | f4- fe af |
f2 e2 d2 e2 | B4- BA dc | (BF AB) !fermata!c2 B2 | (c4 B2 A2-) |
!pp!A8 |]
`
  });

  add({
    id: 'rosas-sobre-las-olas',
    group: 'Klasik · orta',
    title: 'Rosas · Sobre las Olas (Dalgaların Üstünde), 1. vals',
    tip: 'Valsin her ölçüsünü tek geniş vuruş say. Uzun notaları ölçü çizgisinin üstünden kesmeden taşı; ikinci bölüm daha tiz ve daha güçlü başlar.',
    abc: String.raw`X:1
T:Rosas · Sobre las Olas (Dalgaların Üstünde), 1. vals
C:Juventino Rosas (1868–1894)
M:3/4
L:1/4
Q:1/4=144
K:D
% Kaynak: "Over the Waves Waltz", A. Cox & Co., Toronto (1897 ile 1921 arası, piyano); Toronto Üniversitesi taraması (archive.org),
% telif süresi dolmuş baskı. Vals dizisinin yalnız ilk valsi, yalnız ezgisi; ilk bölümün oktavla yazılı son sekiz ölçüsünde alt ses alındı.
% Piyano bağları, ikinci bölümün tekrarı ve "D.C." (ilk bölüme dönüş) yazılmadı. Baskıda sol majör; burada re majör.
% PDMX derlemesindeki dizgiyle (4674593, kamu malı) nota nota karşılaştırıldı; 22. ölçünün son notasında ve 42. ölçünün ritminde baskıya
% uyuldu, ikinci bir baskı ("Turner's Banjo Budget" No. 681, Londra, 1900 dolayı; archive.org) bu iki yeri doğrular.
% Uygulamadaki mandolin parçasından bu tona taşındı; taşırken her nota ve süre programla karşılaştırıldı.
|: !pp!F3 | ^E F A | d3- | d c d |
e d c | d F A | c3- | c z z |
G3 | F G A | c3- | c ^B c |
d c ^B | c G c | F3- | F z z |
F3 | ^E F A | d3- | d c d |
e d c | d F B | B3- | B z z |
!ff!B3 | e g b | a3- | a g f |
e d c | B c e | d3- | d z z :|
!ff!{fg}f ^e f | d' c'>b | !>!d'3- | d' c' b |
{fg}f ^e f | b a>g | !>!c3- | c z z |
!p!{cd}c ^B c | b a ^g | !>!b3- | b a g |
{cd}c ^B c | g f e | !>!d3- | d z z |
!ff!{fg}f ^e f | d' c'>b | !>!d'3- | d' c' b |
{fg}f ^e f | b a>g | !>!B3- | B z z |
!p!{Bc}B ^A B | g f e | d3- | d c ^B |
c e g | b2 a | d3- | d z z |]
`
  });

  add({
    id: 'rossini-william-tell',
    group: 'Klasik · orta',
    title: 'Rossini · Guillaume Tell: Uvertür finali',
    tip: 'Dörtnal ritmindeki onaltılıkları tu-ku diye çift dille çal, yoksa dil çabuk yorulur. Tiz La ile tiz Re arasında gidip gelirken başparmak deliği hep yarım açık kalır; yalnız 3, 4 ve 5 birlikte kalkıp iner.',
    tipOther: 'Dörtnal ritmi bir sekizlik ile iki on altılıktan oluşur; hepsini kısa ve eşit çal. Önce yavaş hızda oturt, sonra azar azar hızlan.',
    abc: String.raw`X:1
T:Rossini · Guillaume Tell: Uvertür finali
C:Gioachino Rossini (1792–1868) · Guillaume Tell, Uvertür, 1829
M:2/4
L:1/8
Q:1/4=132
K:F
% Kaynak: "Guillaume-Tell", ses ve piyano partisyonu, piyanoya uyarlayan Louis Niedermeyer (1802–1861), Léon Grus, Paris, yaklaşık 1870
% (https://archive.org/details/guillaumetellop00ross), uvertür, s. 5-7; telif süresi dolmuş baskı.
% Uvertürün son bölümünün (Allegro vivace) ilk 74 ölçüsü: boru çağrısı, dörtnal ezgisi, orta bölüm ve ezginin dönüşü.
% Asıl ton mi majör; yarım ses tiz, fa majöre aktarıldı. Kaynaktaki tempo dörtlük = 152.
% Kaynak dörtnal ezgisini her seferinde önce pes, sonra tiz oktavda verir; pes oktav flütün altında kaldığı için ikisi de tizde yazıldı.
% Kaynakta açık açık yazılan tekrarlar burada tekrar işaretiyle gösterildi. Son ölçüdeki sonraki bölüme geçiş gamı yerine sus kondu.
% Notalar baskıdan okundu ve üç CC0 dizgiyle (orkestra, oda topluluğu, üç flüt) nota nota karşılaştırıldı (oktav dışında).
!f!c2 z c/c/ | c2 z c/c/ | cAFA | cAcf |
cAFA | cAcf | c2 z c/c/ | c2 z c/c/ |
c2 z c/c/ | c2 z c/c/ | cc/c/ cc | cc/c/ cc |
cc/c/ cc | cc/c/ cc | c4- | c4- | c z z2 | z2 z !p!c/c/ |
|: cc/c/ cc/c/ | .f.g.a c/c/ | cc/c/ fa/a/ | .g.e.c c/c/ |
cc/c/ cc/c/ | fga !f!.f/.a/ | c'2- c'/.b/.a/.g/ |1 faf !p!c/c/ :|2 faf !ff!a/a/ ||
|: aa/a/ aa/a/ | ad'ad' | ad'ag | fed a/a/ |
aa/a/ aa/a/ | ad'ad' | ad'c'=b |1 c'=bc' a/a/ :|2 c'c/c/ c !p!G/G/ ||
GG/G/ GA | B G2 B | A F2 A | GGG g/g/ |
gg/g/ ga | b g2 b | a f2 a | gc/c/ c !p!c/c/ |
|: cc/c/ cc/c/ | .f.g.a c/c/ | cc/c/ fa/a/ | .g.e.c c/c/ |
cc/c/ cc/c/ | fga !f!.f/.a/ | c'2- c'/.b/.a/.g/ |1 faf !p!c/c/ :|2 faf z |]
`
  });

  add({
    id: 'korobeyniki',
    group: 'Klasik · orta',
    title: 'Rus halk ezgisi · Korobeyniki',
    tip: 'Dörtlükleri sıkı say, noktalı notayı tam tut. Ezgi hep aynı iki cümleyle döner: her dönüşte biraz hızlanabilirsin, yeter ki sekizlikler eşit kalsın.',
    abc: String.raw`X:1
T:Rus halk ezgisi · Korobeyniki
C:Rus halk ezgisi, 19. yüzyıl (sözler: N. A. Nekrasov, 1861)
M:2/4
L:1/8
Q:1/4=126
K:Dm
% Kaynak: PDMX derlemesi (MuseScore). İlk 16 ölçü: "Korobeiniki, Russian Folk Song, 19th Century" (585906), kamu malı; 4/4 yazımı 2/4'e
% bölündü. Sonraki bölüm: prima balalayka partisi "Коробейники" (4378076), CC0 1.0; çift seslerin yalnız üst sesi alındı.
% Bilgisayar oyunundaki düzenlemeden hiçbir şey alınmadı; yalnız halk ezgisi. Burada re minör. Uygulamadaki mandolin parçasından bu tona taşındı; taşırken her nota ve süre programla karşılaştırıldı.
A3^c | e2 ^cA | d3f | a2 gf |
e3f | g2 a2 | f2 d2 | d4 |:
b3c' | d'2 c'b | a3b | a2 gf |
e3f | g2 a2 | f2 d2 | d4 :|
e3f | g2 a2 | f2 d2 | a2 gf |
e3f | g2 a2 | f2 d2 | dd dd |:
b3c' | d'2 c'b | a3b | a2 gf |
e3f | g2 a2 | f2 d2 |1 dd dd :|2 d4 |]
`
  });

  add({
    id: 'saint-saens-kugu',
    group: 'Klasik · orta',
    title: 'Saint-Saëns · Kuğu (Hayvanlar Karnavalı)',
    tip: 'Her cümle iki ölçülük uzun bir çizgidir; nefesi çizginin sonundaki susta al. 7. ölçüdeki merdiven en tiz Fa\'ya çıkar: ses büyür ama sertleşmez, başparmak deliği yarım açık kalır.',
    abc: String.raw`X:1
T:Saint-Saëns · Kuğu (Hayvanlar Karnavalı)
C:Camille Saint-Saëns (1835–1921) · Hayvanlar Karnavalı, 1886
M:6/4
L:1/8
Q:1/4=60
K:Bb
% Kaynak: MuseScore 1752116, "The Swan", lisans: CC0; dosya PDMX arşivinden: https://zenodo.org/records/15571083.
% Viyolonsel ezgisinin bütünü; piyanonun bir ölçülük girişi ve son ölçüsü yok. Asıl ton sol majör; burada si bemol majör.
% Bağlar ve nüanslar için eski Durand baskısının ezgi satırına bakıldı: Durand & Cie, Paris, D. & F. 3891
% (https://archive.org/details/lecygneextraitdu1980sain; telif süresi dolmuş). Notalar bu baskıyla ölçü ölçü, kaynak dizgiyle
% nota nota karşılaştırıldı: aynı.
!p!(b2 a2 d2) (g2 f2 B2) | (c4- cd) e4 z2 | G4 AB cdef ga | (d'6- d') z z4 |
(b2 a2 d2) (g2 f2 B2) | (^c4- cd) =e6 | (A3 =B)^cd =efga =b^c' | (f'6- f') z z4 |
(f'2 d'2 b2) (g2 a2 b2) | (f4- fg) a4 z2 | (e'2 c'2 _a2) (f2 g2 a2) | (e4- ef) g4 z2 |
!<(!(g2 c2 d2) e4 fg!<)! | !>(!(a6 g4) z2!>)! | !<(!(g2 c2 d2) =e4 fg!<)! | !>(!(_a6 =a6)!>)! |
!p!(b2 a2 d2) (g2 f2 B2) | (c4- cd) e4 z2 | G4 AB cdef ga | !<(!d'12!<)! |
!mf!(d'2 c'2 g2) (b2 a2 e2) | !<(!(g2 f2 B2) (c2 d2 B2)!<)! | !^!d6 (e2 f2 d2) | g6 (g2 a2 f2) |
!pp!b12- | b6- b z z4 |]
`
  });

  add({
    id: 'satie-gnossienne-1',
    group: 'Klasik · orta',
    title: 'Satie · Gnossienne No. 1',
    tip: 'Ölçü çizgileri yalnız okumayı kolaylaştırır: ezgi serbest ve acelesizdir, uzun notaları sonuna kadar tut. Küçük süs notaları yumuşaktır, ana notaya bağlanır.',
    abc: String.raw`X:1
T:Satie · Gnossienne No. 1
C:Erik Satie (1866–1925) · 1890
M:4/4
L:1/8
Q:1/4=66
K:Fm
% Kaynak: MuseScore, flüt ve arp (5121450), CC0; PDMX arşivi: https://zenodo.org/records/15571083.
% Piyanonun sağ elindeki ezgi, eserin bütünü, kendi tonunda. Satie ölçü çizgisi koymamıştır; çizgiler okumayı kolaylaştırmak içindir.
% Uygulamadaki piyano notasının sağ eliyle nota nota karşılaştırıldı: 172 notanın hepsi aynı.
!p!z2 (ce =d2 c2 | {c}=B4 {c}B4) | z2 (ce =d2 c2 | {=e}f4 {e}f4) |
z2 (ce =d2 c2 | {c}=B4 {A}G4 | {F}G2 {F}G4-) G z | !f!{A}G2 {G}F2- F4- |
F8 | !p!z2 (ce =d2 c2 | {c}=B4 {c}B4) | z2 (ce =d2 c2 |
{=e}f4 {e}f4) | z2 (ce =d2 c2 | {c}=B4 {A}G4 | {F}G2 {F}G4-) G z |
{A}G2 {G}F2- F4- | F8 | !f!({A}B4 {A}G4 | {A}B4 {A}G4 |
{A}G2 {G}F2- F4- | F8) | !f!({A}B4 {A}G4 | {A}B4 {A}G4 |
{A}G2 {G}F2- F4- | F8) | z (c =d=e fg =bg | f2 {g}f2- f4 |
{g}f4 {f}=e4 | {d}c4 {c}=B4 | {A}G2 {G}F2-) F4- | F8 |
z (c =d=e fg =bg | f2 {g}f2- f4 | {g}f4 {f}=e4 | {d}c4 {c}=B4 |
{A}G2 {G}F2-) F4- | F8 | !f!({A}B4 {A}G4 | {A}B4 {A}G4 |
{A}G2 {G}F2- F4- | F8) | ({A}B4 {A}G4 | {A}B4 {A}G4 |
{A}G2 {G}F2- F4- | F8) | !p!z2 (ce =d2 c2 | {c}=B8) |
z2 (ce =d2 c2 | {=e}f8) | z2 (ce =d2 c2 | {c}=B8) |
z2 (ce =d2 c2 | {=e}f8) | ({A}B4 {A}G4 | {A}B4 {A}G4 |
{A}G2 {G}F2- F4- | F8) | ({A}B4 {A}G4 | {A}B4 {A}G4 |
{A}G2 {G}F2- F4- | F8) | z (c =d=e fg =bg | f2 {g}f2- f4 |
{g}f4 {f}=e4 | {d}c4 {c}=B4 | {A}G2 {G}F2-) F4- | F8 |
z (c =d=e fg =bg | f2 {g}f2- f4 | {g}f4 {f}=e4 | {d}c4 {c}=B4 |
{A}G2 {G}F2-) F4- | F8 | !f!({A}B4 {A}G4 | {A}B4 {A}G4 |
{A}G2 {G}F2- F4- | F8) | ({A}B4 {A}G4 | {A}B4 {A}G4 |
({A}G2 {G}F2-) F4 |]
`
  });

  add({
    id: 'schubert-ihlamur-agaci',
    group: 'Klasik · orta',
    title: 'Schubert · Ihlamur Ağacı (Der Lindenbaum, D 911 No. 5)',
    tip: 'Ezgi hep aynı cümleyle döner; ikinci kıta minör başlar, sonra yeniden majöre geçer. Üçlemeyi acele etmeden, eşit üç nota çal. Fırtınalı orta bölümden sonra baştaki sakinliğe dön.',
    abc: String.raw`X:1
T:Schubert · Ihlamur Ağacı (Der Lindenbaum, D 911 No. 5)
C:Franz Schubert (1797–1828) · Kış Yolculuğu, 1827
M:3/4
L:1/8
Q:1/4=56
K:C
% Kaynak: OpenScore Lieder Corpus, Winterreise No. 5 "Der Lindenbaum", CC0, dizen OpenScore gönüllüleri
% (https://github.com/OpenScore/Lieder/tree/main/scores/Schubert%2C_Franz/Winterreise%2C_D.911/05_Der_Lindenbaum).
% Ses partisinin tamamı; piyanonun girişi, kapanışı ve kıta aralarındaki sus ölçüleri yok. Asıl ton mi majör; burada do majör.
% Ayrı bir dizgiyle (MuseScore 1019686, kamu malı işareti, PDMX arşivi) nota nota karşılaştırıldı. Uygulamadaki bariton parçasından bu tona taşındı; taşırken her nota ve süre programla karşılaştırıldı.
!p!g | g3 e ee | e2 c2 z c | d3 e (3fed |
c4 z g | g3 e ee | e2 c2 z c | d3 e (3fed |
c4 z c | d3 d dd | e3/2f/ g3 g | a3 g ec |
d4 z d | d3 d dd | e3/2f/ g2 z g | (c'2 g)e f3/2d/ |
c4 z2 | [K:Cm]z4 z g | g3 e e3/2e/ | e2 c2 z c |
d3 e (3fed | c4 z g | g3 e ee | e2 c2 z c |
d3 e (3fed | c4 z c | [K:C]d3 d dd | e3/2f/ g2 z g |
a3 g ec | d4 z d | d3 d dd | e3/2f/ g2 z g |
(c'2 g)e f3/2d/ | c4 z2 | z4 z d | d3 d df |
_e2 c2 z c | d3 d g3/2f/ | _e4 z g | _a3 g ag |
_a2 _A2 z A | _A3 A AA | G4 z2 | z4 !fermata!z g |
g3 e ee | e2 c2 z c | d3 e (3fed | c4 z g |
g3 e ee | e2 c2 z c | d3 e (3fed | c4 z c |
d3 d dd | e3/2f/ g z z g | a3 g ec | d4 z d |
d3 d dd | e3/2f/ g2 z g | (c'2 g)e fd | g4 z g |
(c'2 g)e (3gfd | c4 z |]
`
  });

  add({
    id: 'schumann-traumerei',
    group: 'Klasik · orta',
    title: 'Schumann · Träumerei (Op. 15 No. 7)',
    tip: 'Her cümle pesten tırmanıp tepedeki uzun seste durur: çıkarken nefesi çoğalt, tepede acele etme. Baştaki pes Fa için bütün delikleri sıkıca kapat ve yumuşak üfle.',
    abc: String.raw`X:1
T:Schumann · Träumerei (Op. 15 No. 7)
C:Robert Schumann (1810–1856) · Kinderszenen Op. 15 No. 7
M:4/4
L:1/8
Q:1/4=60
K:Bb
% Kaynak: Mutopia Project, "Kinderscenen - Träumerei" Op. 15 No. 7, piyano; "Leichte Stücke" 1900 baskısından,
% dizen Ying-Chun Liu, lisans: Public Domain (https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=504).
% Parçanın tamamı, sağ elin ezgisi; öbür sesler ve sol el yok.
% Asıl ton fa majör; alto flüte oturması için dörtlü tiz, si bemol majöre aktarıldı.
% 8. ölçünün sonundaki aynı sesli küçük çarpma notası yazılmadı.
% Notalar kaynağın MIDI'siyle nota nota karşılaştırıldı.
!p!(F2 |: B4-B) (A Bd | fb) (b4 ag | fb) (cd eg) (Bc | df c4) (F2 |
B4-B) (A Bd | fd') (d'3c' ba | bd' gb a3_a | g2a2 f2) zF :|
(B4-B A Bd | f_a) (_a4 gf | eg cd e3d | c3G3) z(B |
e4-e) (d eg | be') (e'4 d'c' | bd' ga b3a | g3d3 c2) |
{F}(B4-B A Bd | fb) (b4 ag | fb) (cd eg) (Bc | df c4) (F2 |
B4-B) (A Bd | fd') (!fermata!d'3c' bg | fb) (cd eg) (cd | eg) !pp!(GA !fermata!B4) |]
`
  });

  add({
    id: 'sousa-yildizlar',
    group: 'Klasik · orta',
    title: 'Sousa · The Stars and Stripes Forever',
    tip: 'Marş bölümlerini kısa dil vuruşlarıyla, triyoyu uzun ve bağlı çal. Triyodaki Si–La♯–Si dönüşlerinde La♯ için 4\'ü kapat, 5\'i aç, 7\'yi de kapat; bu geçişi önce yavaş çalış.',
    abc: String.raw`X:1
T:Sousa · The Stars and Stripes Forever
C:John Philip Sousa (1854–1932) · The Stars and Stripes Forever, marş, 1896
M:C|
L:1/8
Q:1/2=104
K:D
% Kaynak: "Stars and Stripes For Ever. March.", Sousa, banjo solosu, düzenleyen Clifford Essex (ö. 1946), The John Church Company,
% Copyright 1899, s. 2-3 (https://archive.org/details/stars-and-stripes-forever-arr-clifford-essex), "Public Domain Mark": telif süresi dolmuş baskı.
% Alınan yerler: 4 ölçü giriş, birinci bölüm (16 ölçü, tekrarlı, 1. ve 2. bitişli) ve triyonun ilk gelişi (32 ölçü, p).
% Kalın seslerle oktav sıçrayan ikinci bölüm ve ara bölüm alınmadı. 2. bitişteki ikinci bölüme geçiş notaları (la, sol) yazılmadı, triyoya geçildi.
% Ezgi, banjo partisindeki akorların üst sesidir; akor sesleri yazılmadı. Banjo yazılandan bir oktav pes çıkar; burada yazılı perde alındı.
% Asıl ton mi bemol majör, triyo la bemol majör (John Church 1897 piyano baskısı); bu banjo baskısında (piyano eşliğiyle birlikte) re majör
% ve sol majör, yani yarım ses pes; bu tonlar korundu. Triyo flütün rahat bölgesine girsin diye baskıdakinden bir oktav pes yazıldı;
% triyonun 30. ölçüsündeki kalın re ve mi flütün altında kaldığı için bir oktav tiz alındı.
% Triyonun 7. ölçüsünde baskı do'yu yarımlık yazmış, ölçü eksik kalıyor; 1897 baskısı ve karşılaştırma kopyaları gibi birlik yazıldı.
% Baskıdaki ^ vurguları > olarak yazıldı; "Trem. ad lib." (banjo tremolosu), parmak ve konum işaretleri alınmadı.
% Notalar baskıdan okundu; bağımsız iki kamu malı (Public Domain Mark) dizgiyle (PDMX/MuseScore 4699267: mi bemol majör piyano; 4828882: re majör ezgi) nota nota karşılaştırıldı (oktav dışında).
!ff!!>!d4 c3 d | B2 !>!d4 e2 | !>!=f2 !>!^f2 !>!g2 !>!^g2 | !>!a2 z2 !>!A4 |:
!mf!f2 z f f2 f2 | f2 z f g2 g2 | e ^d .e .f e2 =d2 | {/d}.c2 .B2 .c2 .A2 |
a2 z a a2 a2 | a2 z a ^a2 a2 | b ^a .b .d' !>!c'2 b2 | ^a6 a2 |
a2 z a d'2 z b | a2 ^g2 a2 f2 | !f!e2 (A ^G A G A2) | e2 (A ^G A G A2) |
!p!a2 z a d'2 z b | a2 ^g2 a2 =f2 | !f!e2 (^G F G F G2) |1 A2 z2 A4 :|2 A2 z2 z4 ||
[K:G] !p!d4 c2 B2 | B4 ^A2 B2 | B8- | B4 ^A2 B2 |
B4 ^A2 B2 | d4 B3 d | (c8 | A4) A4 |
A4 ^G2 A2 | A4 ^G2 A2 | c8- | c4 B2 A2 |
B2 !>!d6 | e6 e2 | A8- | A4 d4 |
d4 c2 B2 | B4 ^A2 B2 | B8- | B4 ^A2 B2 |
B4 ^A2 B2 | c2 B2 A3 f | (A8 | G4) G4 |
G4 F2 G2 | _B4 A2 G2 | g8- | g2 G2 A2 B2 |
d z G2 A2 B2 | d z d2 e2 B2 | A8 | G2 z2 z4 |]
`
  });

  add({
    id: 'radetzky-marsi',
    group: 'Klasik · orta',
    title: 'Strauss (baba) · Radetzky Marşı (Op. 228)',
    tip: 'Marşın imzası Re–Do♯–Re dönüşüdür: sol el yerinde kalır, Do♯ için yalnız sağ el 4 ve 5\'i, 6. ikiz deliğin de büyüğünü kapatır. Dilini kısa ve hafif vur, çarpmaları çok kısa tut.',
    tipOther: 'Notaları kısa ve diri çal, çarpma notaları çok kısa tut. Marş ölçüde iki vuruşla yürür; hızı ancak ritim oturunca artır.',
    abc: String.raw`X:1
T:Strauss (baba) · Radetzky Marşı (Op. 228)
C:Johann Strauss (baba) (1804–1849) · Radetzky-Marsch, Op. 228, 1848
M:C|
L:1/8
Q:1/2=100
K:Bb
% Kaynak: "Radetzky's March", piyano düzenlemesi C. Bergmann (1821–1876), G. P. Reed & Co., Boston, yaklaşık 1852, s. 2-3
% (https://archive.org/details/gml-us1850s-45-strau-radet), "Public Domain Mark": telif süresi dolmuş baskı.
% Marş bölümünün tamamı: 4 ölçü giriş ve 48 ölçü. Triyo alınmadı; kalın re'leri bu tonda flütün altında kalıyor.
% Asıl ton re majör, bu baskıda do majör; bir tam ses pes, si bemol majöre aktarıldı. Hızlı yürüyüş olduğu için C yerine C| yazıldı.
% Baskıda oktavla yazılan yerlerde üst ses alındı. 33-34. ölçülerin kalın oktavdaki çarpmaları bu yüzden yok.
% 47. ölçüde baskının unuttuğu diyez, aynı cümlenin öbür gelişlerine göre eklendi (bağımsız dizgide de var).
% Notalar baskıdan okundu ve bağımsız CC0 org dizgisiyle nota nota karşılaştırıldı (oktav dışında).
!ff!.b.b.b z .b.b.b z | .d'2 .c'2 !>!b3 a | !<(!g^fga bz!<)!c'z | f2z2z2 !p!{e}.d.^c |
.dz{e}.d.^c .dz{e}.d.c | .dz.cz .Bz{e}.d.^c | .dz{e}.d.^c .dz{e}.d.c | .dz.gz .fz.f.d |
.ez.gz .fz.f.c | .dz.gz .fz.f.d | .cz!>!(a2 B)z!>!(g2 | A)z{g}.f.=e (fg).f._e |
!f!.dz{e}.d.^c .dz{e}.d.c | .dz.cz .Bz{e}.d.^c | .dz{e}.d.^c .dz{e}.d.c | .dz.gz .fzfd |
=ez.d'z !>!c'4 | z2.c'z !>!b4 | !>!a3g .f.e.d.c | B2B2B2 || {c}.B.A |
!ff!.Bz{c}.B.A .Bz{c}.B.A | .Bz.ez .Gz{c}.B.A | .Bz{c}.B.A .Bz{c}.B.A | .Bz.dz .Fz!p!(F/f/)z |
!>!(f4 e)z(F/g/)z | !>!(g4 f)z(fb) | .az(ag f)z.ez | .gz(gf e)z.dz |
!>!(f4 e)z(F/g/)z | !>!(g4 f)z(db | a)z!<(!.a.^f .gz.bz | .az.a.^f .gz!<)!.bz |
!ff!.d'z.d'.^c' .d'z.d'.c' | .d'z.d'.^c' .d'z.d'.c' | .d'z!>(!{e}.d.^c .dz{e}.d.c!>)! | !p!.dz{e}.d.^c .dz{e}.d.c |
.dz{e}.d.^c .dz{e}.d.c | .dz.cz .Bz{e}.d.^c | .dz{e}.d.^c .dz{e}.d.c | .dz.gz .fz.f.d |
.ez.gz .fz.f.c | .dz.gz .fz.f.d | .cz!>!(a2 B)z!>!(g2 | A)z{g}.f.=e (fg).f._e |
!f!.dz{e}.d.^c .dz{e}.d.c | .dz.cz .Bz{e}.d.^c | .dz{e}.d.^c .dz{e}.d.c | .dz.gz .fz.f.d |
.=ez.d'z !>!c'4 | z2.c'z !>!b4 | !>!a3.g .f.e.d.c | B2b2b2z2 |]
`
  });

  add({
    id: 'tanburi-cemil-cecen-kizi',
    group: 'Klasik · orta',
    title: 'Tanburi Cemil Bey · Çeçen Kızı',
    tip: 'Onaltılıkları eşit ve kıpır kıpır çal, uzun notalarda ritmi içinden say. Makamı Hüseynî\'dir: ikinci ses (segâh) geleneksel çalışta biraz pestir, burada düz yazıldı.',
    abc: String.raw`X:1
T:Tanburi Cemil Bey · Çeçen Kızı
C:Tanburi Cemil Bey (1871 ya da 1873–1916) · Hüseynî oyun havası
M:2/4
L:1/16
Q:1/4=96
K:Am
% Kaynak: MuseScore, "Tanburi Cemil Bey - Cecen Kizi" (4660963), kamu malı işareti; PDMX arşivi: https://zenodo.org/records/15571083.
% Eserin bütünü. Kaynakta karar re; burada la. Hüseynî'nin biraz pes çalınan ikinci sesi (segâh, burada si) düz si yazıldı. 26. ölçüde
% kaynaktaki "çift diyez" yazım yanlışı fa diyez olarak düzeltildi. SymbTr derlemesindeki notayla (MTG; yalnız karşılaştırma için)
% nota nota karşılaştırıldı: ezgi aynı, bazı geçiş notaları başka.
ABcd e2e2 | e8 | edea e4 | edea e4 |
edea edea | edea e4 | d2ce d2 z2 | d2ce d2 z2 |
d2gf feed | dccB BABG | ABcB cdBG | A6 z2 |
ABcd e2e2 | e8 | edea e4 | edea e4 |
edea edea | edea e4 | d2ce d2 z2 | d2ce d2 z2 |
d2gf feed | dccB BABG | ABcd BABG | A6 z2 |
|: GABc de^fg | a8 | a4 a4 | a4 a4 |
g2ag gffe | eddc cBBA | AGAB cdBG | A6 A2 ::
 Bcd2 dec2 | Bcd2 dec2 | Bcd2 dec2 | B2c2 c2B2 :|
ABcd e2e2 | eae2 z2 ed | z2 AB cded | eae2 z2 ed |
c2d2 d2dc | B2c2 c2cB | A2B2 BAG2 | A6 z2 |
ABcd e2e2 | e8 | edea e4 | edea e4 |
edea edea | edea e4 | d2ce d2 z2 | d2ce d2 z2 |
d2gf feed | dccB BABG | ABcB cdBG | A6 z2 |
ABcd e2e2 | e8 | edea e4 | edea e4 |
edea edea | edea e4 | d2ce d2 z2 | d2ce d2 z2 |
d2gf feed | dccB BABG | ABcd BABG | A6 z2 |]
`
  });

  add({
    id: 'verdi-aida-zafer-marsi',
    group: 'Klasik · orta',
    title: 'Verdi · Aida: Zafer Marşı',
    tip: 'Tekrarlanan La\'ları dille kısa kısa ayır, borazan gibi parlak çal. Sol–Do–Sol üçlemelerinde 2. parmak yerinde kalır; Do\'da başparmak, 1 ve 3 birlikte kapanır, Sol\'de birlikte kalkar.',
    tipOther: 'Tekrarlanan notaları kısa kısa ayır, borazan gibi parlak çal. Üçlemede üç nota bir vuruşa eşit dağılır; onu noktalı ritimle karıştırma.',
    abc: String.raw`X:1
T:Verdi · Aida: Zafer Marşı
C:Giuseppe Verdi (1813–1901) · Aida, 2. perde 2. sahne, Zafer Marşı (Mısır borazanları)
M:4/4
L:1/4
Q:1/4=100
K:F
% Kaynak: Aïda, ses-piyano partisyonu, G. Schirmer, New York 1897, No. 13573, s. 120-121
% (https://archive.org/details/adaoperainfourac1897verd), telif süresi dolmuş baskı.
% Mısır birliklerinin önünde yürüyen borazanların ezgisi: ilk gelişi, eksik giriş ölçüsü ve 22 ölçü; si majöre geçişten önce biter.
% Asıl ton la bemol majör; büyük altılı tiz, fa majöre aktarıldı. Eşlikteki iç sesler yazılmadı.
% Son nota baskıda sekizlik; kapanış için dörtlük yazıldı (CC0 dizgide de dörtlük).
% Notalar baskıdan okundu ve CC0 lisanslı bir orkestra dizgisindeki borazan partisiyle nota nota karşılaştırıldı.
c | !mf!f3 (3g/c/g/ | !<(!(.a .a .a (3a/b/f/)!<)! | !>(!(a>g f)!>)! z | (g/a/) (a/>g/ f/) z/ (g/>a/) |
a (g/>a/) a (f/>g/) | g3 c | f3 (3g/c/g/ | !<(!(.a .a .a (3a/b/f/)!<)! |
!>(!(a>g f)!>)! z | (g/a/) (a/>g/ f/) z/ (g/>a/) | a (g/>a/) a !f!(3!>!g/!>!a/!>!g/ | f z z !p!(3f/c/f/ |
g/>c/ c2 (3f/c/f/ | g/>c/ c2 (3f/c/f/ | g/>c'/ c'- c'/>g/ g- | g/>c/ !<(!c/>c/ c/>c/ !>!c/>c/!<)! |
f3 (3g/c/g/ | !<(!(.a .a .a (3a/b/f/)!<)! | !>(!(a>g f)!>)! z | (g/a/) (a/>g/ f/) z/ (g/>a/) |
a (g/>a/ a) (3!>!g/!>!a/!>!g/ | f z2 |]
`
  });

  add({
    id: 'verdi-brindisi',
    group: 'Klasik · orta',
    title: 'Verdi · Brindisi: Libiamo (La traviata)',
    tip: 'Kadeh şarkısı vals gibi sallanır: ölçünün üç sekizliğini tek geniş vuruş say. Küçük süs notalarını ana notaya çabucak bağla, ölçü onları beklemesin.',
    abc: String.raw`X:1
T:Verdi · Brindisi: Libiamo (La traviata)
C:Giuseppe Verdi (1813–1901) · La traviata, 1. perde: Kadeh Şarkısı, 1853
M:3/8
L:1/16
Q:3/8=69
K:Bb
% Kaynak: Mutopia Project, "La Traviata - N2 Brindisi", piyano için dizgi, lisans: CC0 1.0
% (https://www.mutopiaproject.org/cgibin/make-table.cgi?Composer=VerdiG). Orkestra girişi ve Alfredo'nun kıtası; koronun cevabı yok.
% Ton asıldaki gibi (si bemol majör). Kıta, eski bir piyano-şan baskısıyla ölçü ölçü karşılaştırıldı: L. Escudier, Paris, s. 21-22
% (https://archive.org/details/latraviataopera00verd): aynı. Hız (noktalı dörtlük 69) baskıdaki gibi.
F2 | (d6 | d2).F2.d2 | .d2.F2.d2 | (d2{ed}^c2d2) | (f6 | f2e2d2) | !pp!c2({d}c=Bcd) | c2({d}c=Bcd) |
(c4 B2) | F2 z2 F2 | (d6 | d2).F2.d2 | .d2.F2.d2 | (d2{ed}^c2d2) | (f6 | f2e2d2) | !pp!c2({d}c=Bcd) | c2({d}c=Bcd) |
B4 z2 | z4 B2 | (e4 e2) | e2({f}edef) | (e4 d2) | (d4 F2) | !p!c4 c2 | c2({d}c=Bcd) |
(c6 | B2) z2 B2 | e4 e2 | e2({f}edef) | (e6 | d4) f2 | A4 A2 | A2({B}A^GAB) |
!<(!(A6 | A2c2F2)!<)! | (d6 | d2).F2.d2 | .d2.F2.d2 | (d2{ed}^c2d2) | (!>!g6 | g2f2e2) | !pp!d2({e}d^cde) | c2({d}c=Bcd) | B4 |]
`
  });

  add({
    id: 'vivaldi-ilkbahar',
    group: 'Klasik · orta',
    title: 'Vivaldi · İlkbahar (Dört Mevsim)',
    tip: 'Kısa notaları neşeyle, dilinle ayırarak çal; aynı cümle geri gelince daha hafif üfle, yankı gibi olsun. Notaların çoğu tiz: tiz La ve üstünde başparmak deliği yarım açık kalsın.',
    tipOther: 'Kısa notaları neşeyle ve birbirinden ayırarak çal; aynı cümle hafif (p) geri gelince yankı gibi olsun.',
    abc: String.raw`X:1
T:Vivaldi · İlkbahar (Dört Mevsim)
C:Antonio Vivaldi (1678–1741) · Keman Konçertosu Op. 8 No. 1, RV 269, 1. bölüm
M:4/4
L:1/16
Q:1/4=100
K:F
% Kaynak: Mutopia Project, "La Primavera / Spring" Op. 8 No. 1, yaylılar; Performers' Facsimiles tıpkıbasımından,
% dizen Anonymous (smailliw), lisans: CC BY-SA 3.0 (https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=301).
% 1. kemanın açılış teması (1-13. ölçüler): bütün orkestranın çaldığı ünlü nakarat; her cümle önce kuvvetli,
% sonra yankı gibi hafif. Solo kemanın kuş sesleri ve sonrası yok.
% Asıl ton mi majör; alto flüte oturması için yarım ton tiz, fa majöre aktarıldı. Triller T ile gösterildi.
% Notalar kaynağın MIDI'siyle nota nota karşılaştırıldı.
!f!f2 | a2a2 a2gf c'6 c'b | a2a2 a2gf c'6 c'b | a2bc' b2a2 g2e2c2 !p!f2 | a2a2 a2gf c'6 c'b |
a2a2 a2gf c'6 c'b | a2bc' b2a2 g4 z2 !f!f2 | c'2ba b2c'2 d'2 c'4 f2 | c'2ba b2c'2 d'2 c'4 f2 |
d'2 c'4 b2 a2gf Tg4 | f4 z2 !p!f2 c'2ba b2c'2 | d'2 c'4 f2 c'2ba b2c'2 | d'2 c'4 f2 d'2 c'4 b2 |
a2gf Tg4 f4 z4 |]
`
  });

  add({
    id: 'vivaldi-kis-largo',
    group: 'Klasik · orta',
    title: 'Vivaldi · Kış, Largo (Dört Mevsim)',
    tip: 'Uzun cümleleri acele etmeden, şarkı söyler gibi çal; nefesi uzun notaların sonunda al. Bir kez geçen tiz Mi\'de başparmak deliği yarım açık kalsın, biraz daha hızlı üfle.',
    tipOther: 'Dışarıda yağmur yağarken ocak başında geçen sakin günleri anlatır: uzun cümleleri acele etmeden, şarkı söyler gibi çal. Uzun notaların süresini tam ver.',
    abc: String.raw`X:1
T:Vivaldi · Kış, Largo (Dört Mevsim)
C:Antonio Vivaldi (1678–1741) · Keman Konçertosu Op. 8 No. 4, RV 297, 2. bölüm
M:4/4
L:1/16
Q:1/4=46
K:F
% Kaynak: Mutopia Project, "L'Inverno / Winter" Op. 8 No. 4, yaylılar; Performers' Facsimiles tıpkıbasımından,
% dizen Anonymous (smailliw), lisans: CC BY-SA 3.0 (https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=351).
% Solo kemanın bütün ezgisi (1-17. ölçüler); yağmur damlaları gibi çalan yaylı eşliği yok. En sondaki uzun notanın
% kaynakta bir ölçü daha süren tekrarı alınmadı.
% Asıl ton mi bemol majör; alto flüte oturması için bir tam ton tiz, fa majöre aktarıldı. Triller T ile gösterildi.
% Notalar kaynağın MIDI'siyle nota nota karşılaştırıldı.
!mp!f2c'b a2gf g2c2 z2c2 | ba(gf) e2b2 b2a2 z2a2 | g2ab c'2d'e' f2ga b2c'd' | e2fg a2bc' d2ef g2af |
e4- e(c=Bc) g4- g(c=Bc) | a4- a(c=Bc) =b4- b(gfg) | c'2c2 z2c'2 (c'b)(ag) (fe)(dc) | Td6 c2 c4 z4 |
c2gf e2dc d2G2 z2G2 | fedc =B2f2 Tf2e2 z2c2 | bagf e2b2 Tb2a2 z2a2 | d2ef g2ab e2fg a2bc' |
f2ga b2c'd' e4 z2ef | g(edc) (abc')a g2c2 z2ef | g(edc) (abc')a g2c2 z2gc' | a2gf e3f Tf8- | f16 |]
`
  });

  add({
    id: 'bach-badinerie',
    group: 'Klasik · zor',
    title: 'Bach · Badinerie (BWV 1067)',
    tip: 'Önce yarı hızda çalış, aynı sesteki sekizlikleri kısa ve hafif çal. Baştaki Si–tiz Re–Si\'de başparmak yarım açık, 1 ve 2 kapalı kalır; yalnız 3 ve 5 kalkar.',
    abc: String.raw`X:1
T:Bach · Badinerie (BWV 1067)
C:Johann Sebastian Bach (1685–1750) · 2. Orkestra Süiti, si minör, BWV 1067, son bölüm
M:2/4
L:1/16
Q:1/4=108
K:Bm
% Kaynak: MuseScore, "Badinerie for flute by JS Bach", flüt partisi, lisans: CC0 (dosyada: Public Domain)
% (https://musescore.com/user/58480/scores/698281; dosya PDMX arşivinden: https://zenodo.org/records/15571083).
% Flüt partisinin tamamı, kaynaktaki tekrarlarla. Flüt için yazılmış özgün ton si minör alto flütün aralığına tam oturduğu
% için aktarılmadı; oktav değişikliği yok. Bağlar, kısa çalınan notalar, tril ve küçük notalar kaynaktan. Notalar iki
% bağımsız dizgiyle daha nota nota karşılaştırıldı: üflemeli beşlisi düzenlemesinin flütü (dizen Monirith Heng, MuseScore
% 5910554, lisans: CC0) ve orkestra partisyonunun flütü (MuseScore 1060576, lisans: Public Domain, yalnız birinci kısım).
|: b2d'b | f2bf d2fd | B4 FBdB | cBcB ^Acec |
d2B2 b2d'b | f2bf d2fd | B4 .d2.d2 | .d2.d2 b2d2 |
Td2c2 .f2.f2 | f2f2 d'2f2 | Tf2^e2 cfaf | ^gfgf ^egbg |
a^ga^g fa(f^e | f)b(f^e f)c'(fe | f)d'(f^e f)d'c'b | c'a^gf a2Tg2 | f4 :|
|: f2af | c2fc A2cA | F4 (=c2B2) | (e2^d)f a2gf |
g2e2 g2bg | e2ge c2ec | A4- Adfd | eded cege |
fefe df(dc | d)g(dc d)a(dc | d)b(dc d)bag | afed f2Te2 |
d4 .f2.f2 | .f2.f2 d'2f2 | Tf2e2 .e2.e2 | e2e2 c'2e2 |
Te2d2 b2d'b | {a}g4- g2(b/a/g/f/) | e4- e2(g/f/e/d/) | =cege (=cB)(cB) |
.^A2.F2 (G2F2) | (B2^A)c e2dc | d2(B/c/d/e/ f2)df | b2f2 edcd | {c}B4 :|
`
  });

  add({
    id: 'beethoven-5-senfoni',
    group: 'Klasik · zor',
    title: 'Beethoven · 5. Senfoni, 1. bölüm (Op. 67)',
    tip: 'Üç kısa notayı tok ve eşit dille, duraklı uzun notayı sonuna kadar taşı. Kornonun çağrısında (59–62. ölçüler) en kalın Fa\'ya inerken bütün delikleri sıkıca kapat ve yumuşak üfle.',
    abc: String.raw`X:1
T:Beethoven · 5. Senfoni, 1. bölüm (Op. 67)
C:Ludwig van Beethoven (1770–1827) · 5. Senfoni, do minör, op. 67, 1. bölüm, Allegro con brio
M:2/4
L:1/8
Q:1/4=184
K:Gm
% Kaynak: Mutopia Project, "Symphony No. 5 - Opus 67 (1st Movement)", orkestra partisyonu; Breitkopf & Härtel baskısından
% (1862-65), dizen Stelios Samelis, uyarlayan Johannes Heinecke, lisans: Public Domain
% (https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=941).
% Bölümün sergisi (1-122. ölçüler), tekrarı yazılmadan; gerisi yok. Tek ses, ezgi hangi çalgıya geçerse onu izler: kemanlar,
% viyola, çello (28. ve 32. ölçüler), korno (59-62), klarnet (67-70), flüt (110-117). Bu seçimde OpenScore / Hauptstimme
% projesinin öncü ses işaretlerine de bakıldı (Mark Gotham ve arkadaşları, CC BY-SA, https://github.com/MarkGotham/Hauptstimme).
% Özgün ton do minör; tam beşli yukarı, sol minöre aktarıldı.
% Oktavlar: viyola ve çellonun pes notaları (27-28, 31-32. ölçüler) bir ve iki oktav tizden; 38-45, 48-49, 52-54, 94-96,
% 101-104 ve 109-122. ölçülerin tiz notaları bir oktav pesten. 83-93. ölçülerde oktavla çalan kemanların pesi yazıldı.
% Notalar kaynağın MIDI'siyle ve iki ayrı partisyonla (OpenScore, CC0; MuseScore 6320597, CC0, PDMX arşivi:
% https://zenodo.org/records/15571083) nota nota karşılaştırıldı. Tek fark: 113. ölçünün ikinci notası OpenScore'da üçlü pes.
z !ff!ddd | !fermata!B4 | z ccc | A4- | !fermata!A4 |
z !p!ddd | B eee | d bbb | g4- | g ddd | A eee | d c'c'c' | a4- |
a d'd'c' | b BBc | d d'd'c' | b BBc | !<(!d d'd'!<)!c' | !f!b2 z2 | g2 z2 | !fermata!d'4 |
z !ff!eee | c4- | !fermata!c4 | z !p!eee | c AAA | ^F eee | d ddd |
B eee | c AAA | ^F eee | d ddd | B dgg | !<(!g4 | ^fffa | a4 | ggg!<)!b |
!sfz!(BA).A.c | !sfz!(c=B).B.d | !sfz!(dc).c.e | !sfz!(ed).d.f | !sfz!(fe).e.g | !sfz!(g^f).f.a |
!f!g bbb | g ddd | b gdd | B GGG | ^F c'aa | ^fdcc | a^fdc | A^FGG |
G !ff!bbb | g =eee | _d BBB | g =eee | =e2 z2 | z4 | f2 z2 |
z !ff!fff | !sfz!B4 | !sfz!c4 | !sfz!F4 |
!p!(f2b2 | a2b2 | c'2g2) | (g2f2) | (f2b2 | a2b2 | c'2g2) | (g2f2) |
(f2b2 | a2b2 | c'2g2) | (g2f2) | (f2g2 | _a2g2) | (f2g2 | f2e2) |
(_a2b2 | c'2b2) | (_a2b2 | _a2g2) | (B2c2 | !<(!_d2c2 | B2c2) |
(_d2c2 | B2c2) | (_d2c2 | B2c2) | (_d2c2 | B2c2 | _d2c2 | _d2!<)!=e2) |
!ff!f4- | f.g.f.e | (ed).c.B | (ba).g.a | (c'b).f.d | (ag).e.c | (gf).d.B | F(=efe |
f=efe) | .f.g.f._e | (ed).c.B | (ba).g.a | (c'b).f.d | (ag).e.c | (gf).d.B | F fff |
b d'd'd' | b fff | d BBB | F c'c'c' | d' d'd'd' | b fff | d BBB |
F fff | f2 z2 | z fff | f2 z2 | z aaa | b2 z2 |]
`
  });

  add({
    id: 'brahms-macar-dansi-5',
    group: 'Klasik · zor',
    title: 'Brahms · Macar Dansı No. 5',
    tip: 'Ana ezgide uzun notalara yaslan, kısa notaları geç ve çevik çal; ikinci ezgide hafif (p) yerde yavaşla, sonra birden hızlan. Tiz Re ve Mi♭ için başparmak deliğini yarım aç, nefesi hızlandır.',
    abc: String.raw`X:1
T:Brahms · Macar Dansı No. 5
C:Johannes Brahms (1833–1897) · Macar Dansları, birinci defter, 1869
M:2/4
L:1/16
Q:1/4=108
K:Gm
% Kaynak: "Hungarian Dances for the Piano", G. Schirmer, New York 1893, yayıma hazırlayan Wm. Scharfenberg (1819–1895), s. 20-21
% (archive.org, johannesbrahmshu0256unse), telif süresi dolmuş baskı.
% İlk iki bölüm, tekrarlarıyla: ana ezgi (1-16) ve ikinci ezgi (33-48). Majör Vivace bölümü alınmadı.
% Ana ezginin ilk sekiz ölçüsü, kaynaktaki ikinci gelişi gibi (17-24) bir oktav tizden yazıldı; kalın hali flütün altında kalıyor.
% Asıl ton fa diyez minör; yarım ton tiz, sol minöre aktarıldı (yaylı dörtlü düzenlemesi de bu tondadır).
% Notalar baskıdan okundu ve iki ayrı CC0 dizgiyle karşılaştırıldı.
|: !f!(d6g2 | b6g2) | (^f6ga | g8) |
(e6fg | d8) | (cB)(BA) (A3d) | G8 |
(d6gb | d'6b2) | (a6bc' | b8) |
!p!(efge) (defd) | (cdec) (BcdB) | (cB)(BA) (A3d) | (G4.g2)z2 :|
|: !f!.d'4.d'4 | !>!(e'6d'2) | z2c'4(=bc' | d'c'=bd' c'2)z2 |
.c'4.c'4 | !>!(d'6c'2) | z2b4(ab | c'bac' b2)z2 |
!p!(.a4.a4) | .c'2(b4a2 | .a2g4)(^fg | ag^fa g4) |
!f!.d'2z2 z3.d | .=e2z2 .^f2z2 | {a}.g2!>!g4(^fg) | (5:4:5(ag^fga .g2)z2 :|
`
  });

  add({
    id: 'chopin-etut-op-10-no-3',
    group: 'Klasik · zor',
    title: 'Chopin · Etüt, Op. 10 No. 3: ana ezgi',
    tip: 'Etüdün ezgisi tek başına ağır bir şarkıdır: onaltılıkları eşit ve bağlı çal, vurgulu notada biraz oyalan. En güçlü yer, kesik çalınan sekiz notanın ardından gelen tiz sestir.',
    abc: String.raw`X:1
T:Chopin · Etüt, Op. 10 No. 3: ana ezgi
C:Frédéric Chopin (1810–1849) · 1832
M:2/4
L:1/16
Q:1/4=40
K:C
% Kaynak: MuseScore, piyano (6307507), CC0; PDMX arşivi: https://zenodo.org/records/15571083.
% İlk 21 ölçünün üst sesi. Kaynakta mi majör; burada do majör. 21. ölçüdeki serbest ritim noktalı yazıldı.
% Ayrı bir dizgiyle (MuseScore 6075555, CC0) nota nota karşılaştırıldı: ezgi aynı.
!p!(G2 | c2Bc d4- | deed !>!e4-) | (effe a3g | feBc d4- |
deed !>!c4) | (efde fgef | a2) (!>!d4 {^f}ed- | d2{^f}ed !>!g4) |
!p!(e2Bc d4- | deed !>!e4-) | (effe a3g | feBc d4- |
deed !>!c4) | (gaag) (fgef) | (bc'c'b) (ab^ga) | !f!.c'.d'.b.c' .d'.e'.c'.d' |
!ff!(e'4- e'd'c'a | b4) (c'bae | g4) (agfc | !>!e7d | c4) z2 |]
`
  });

  add({
    id: 'caykovski-ciceklerin-valsi',
    group: 'Klasik · zor',
    title: 'Çaykovski · Çiçeklerin Valsi (Fındıkkıran)',
    tip: 'Kornoların çağrısında (Sol–Do–Mi) önce 4, 5 ve 6, sonra 2 ve 3 birlikte kalkar; ölçünün ilk vuruşuna yaslan, öbür ikisini hafif bırak. Tiz Si–Do–Si üçlemesinde yalnız 5. parmak kalkıp iner.',
    tipOther: 'Valsin her ölçüsü tek vuruş gibi sallanır: ilk notaya yaslan, ötekileri hafif bırak. Baştaki üç nota kornoların çağrısıdır; ardından gelen uzun notanın süresini tam ver.',
    abc: String.raw`X:1
T:Çaykovski · Çiçeklerin Valsi (Fındıkkıran)
C:Pyotr İlyiç Çaykovski (1840–1893) · Fındıkkıran balesi, Op. 71, no. 13, "Valse des fleurs"
M:3/4
L:1/8
Q:3/4=56
K:C
% Kaynak: MuseScore, "The Nutcracker 13. Waltz of the Flowers", piyano düzenlemesi, dizen Hinci, lisans: CC0
% (MuseScore 6159042; dosya PDMX arşivinden: https://zenodo.org/records/15571083).
% Kornoların teması ve klarnetin iki cevabı (38-69. ölçüler), ikinci tema tekrarıyla (70-89), kornoların teması
% bir kez daha (90-96), sonra eserin son iki ölçüsü (352-353). Arp kadansı ve aradaki bölümler yok. En üstteki ses yazıldı.
% Özgün ton re majör; do majöre, tam bir ton pese aktarıldı. Korno ve klarnet yerleri (38-64 ve 90-96. ölçüler, 89.
% ölçüdeki iniş) alto flüte sığsın diye bir oktav tizden.
% 73, 77 ve 81. ölçülerin başındaki beşleme burada flüt, keman ve klarnet düzenlemesindeki (CC0, MuseScore 5930685) gibi üçleme.
% 53. ölçünün son iki notası ana kaynakta farklıdır; burada Langer'in dört el düzenlemesindeki gibi (CC0, MuseScore 1460071;
% baskısı New York, G. Schirmer, 1918; archive.org, suiteforfullorch00tcha).
% Notalar bu üç kaynakla nota nota karşılaştırıldı; temalar eski baskıdan da okundu.
!p!G2c2e2 | !>!f4- f3/2e/ | e6- | e6 |
G2c2e2 | f2!>!e7/2d/ | !>!g4c2 | z2(GABc) |
(^ce^ced)z | z2(_B=c^cd) | (egegf)z | z2(defg) |
(^gba^gab) | !mf!(d'c'bc'af) | e4d2- | d(_dcBA_A) |
!p!G2c2e2 | !>!f4- f3/2e/ | e6- | e6 |
G2c2e2 | f2!>!e7/2d/ | !>!g4c2 | z2(cde^f) |
(ga^fag)z | z2(=f^fga) | (bc'^ac'b)z | z2!mf!(^AB^c^d) |
(e^fg^d^fe) | (g^d^fege) | (gegeg^d | e)(GABcd) |
|: !f!(e4B2) | (d4A2) | (c4F2) | ((3bc'b) .^az.=bz |
(f4c2) | (e4B2) | (d4G2) | ((3c'd'c') .bz.c'z |
(e4B2) | (d4A2) | (c4F2) | ((3bc'b) .^az.=bz |
[1 (f4c2) | (f4^c2) | (f4d2) | g(GABcd) :|
[2 (a4g2) | (a4g2) | bz(def^f | g)!>(!.=f.d.B(A!>)!_A) ||
!p!G2c2e2 | !>!f4- f3/2e/ | e6- | e6 |
G2c2e2 | f2!>!e7/2d/ | !>!g4c2 | !f!c'2e2g2 | c'z z4 |]
`
  });

  add({
    id: 'caykovski-findikkiran-mars',
    group: 'Klasik · zor',
    title: 'Çaykovski · Fındıkkıran, Marş',
    tip: 'Baştaki üçlemeleri kısa ve eşit çal; kemanların cevabında kısa notayı hep arkasından gelene bağla. Bir kez geçen en tiz Fa\'da başparmak deliği yarım açık, yalnız 1, 4 ve 5 kapalı.',
    abc: String.raw`X:1
T:Çaykovski · Fındıkkıran, Marş
C:Pyotr İlyiç Çaykovski (1840–1893) · Fındıkkıran Süiti op. 71a, Marş
M:4/4
L:1/16
Q:1/4=126
K:Bb
% Kaynak: MuseScore, "March" (The Nutcracker), piyano düzenlemesi, dizen Hinci, lisans: CC0
% (https://musescore.com/user/29637645/scores/6135431; dosya PDMX arşivinden: https://zenodo.org/records/15571083).
% Marşın ilk büyük bölümü: boruların çağrısı ve kemanların cevabı, kısa orta bölüm, sonra baştan ve sol majör bitiş
% (kaynakta 1-40. ölçüler); hızlı orta bölüm ve sonrası yok. En üstteki ses yazıldı. Özgün ton sol majör; kemanların pes
% notaları alto flüte sığsın diye si♭ majöre, tam üç yarım ses yukarı aktarıldı.
% Oktav değişiklikleri: 8, 32 ve 40. ölçülerdeki hızlı çıkışlar bir oktav pesten, 18 ve 22. ölçülerin ilk notası
% (trompet) bir oktav tizden. 22. ölçüdeki inişte piyano düzenlemesi do-si-la yazar; burada orkestra partisyonundaki ve
% Langer'in baskısındaki si-la♯-la (aktarılmış haliyle re-do♯-do) alındı. Notalar orkestra dizgisiyle (Studio KonKon, CC0,
% MuseScore 5904891) nota nota, dört el piyano baskısıyla (E. Langer, New York, G. Schirmer, 1918; archive.org,
% suiteforfullorch00tcha) ölçü ölçü karşılaştırıldı.
!p!.f2z2 (3.f2.f2.f2 .g2z2 .g2z2 | .a2z2 .f2z2 !mf!!>!g8 | !p!.f2z2 (3.f2.f2.f2 .g2z2 .g2z2 | .a2z2 .f2z2 !mf!!>!g6 z(G |
!p!e2)z(f e2)z(d c2)z(B A2)z(F | d2)z(e d2)z(c B2)z(A G2)z(B | A2)z(G ^F2)z(c B2)z(A G2)z(d | !mf!e2)z(d c2)z(B f2) (c/d/e/=e/ !f!f2)z2 |
!p!.f2z2 (3.f2.f2.f2 .g2z2 .g2z2 | .a2z2 .f2z2 !mf!!>!g8 | !p!.f2z2 (3.f2.f2.f2 .g2z2 .g2z2 | .a2z2 .f2z2 !mf!!>!g6 z(G |
!p!e2)z(f e2)z(d c2)z(B A2)z(c | f2)z(g f2)z(e d2)z(c B2)z(d | g2)z(f e2)z(g a2)z(g f2)z(a | b2)z(a g2)z(a ^f2) (a/b/c'/^c'/ !f!d'2)z2 |
!f!.d2z2 (3.d2.d2.d2 .B2z2 .G2z2 | .e2z2 z4 z4 !mf!{^c'}.d'2z2 | {a}.b2z2 {^f}.g2z2 {d}.e2z2 {=B}.c2z2 | {d}.e2z2 {^f}.g2z2 {^g}.a2z2 !f!{^c'}.d'2z2 |
!f!.d2z2 (3.d2.d2.d2 .B2z2 .G2z2 | .e2z2 z4 z2!mf!.d'2 .^c'2.=c'2 | .b2.a2.g2.f2 .e2.d2 {=B}.c2z2 | {=e}.f2z2 {^g}.a2z2 !f!{=e'}.f'2z2 !p!(3.F2.F2.F2 |
.f2z2 (3.f2.f2.f2 .g2z2 .g2z2 | .a2z2 .f2z2 !mf!!>!g8 | !p!.f2z2 (3.f2.f2.f2 .g2z2 .g2z2 | .a2z2 .f2z2 !mf!!>!g6 z(G |
!p!e2)z(f e2)z(d c2)z(B A2)z(F | d2)z(e d2)z(c B2)z(A G2)z(B | A2)z(G ^F2)z(c B2)z(A G2)z(d | !mf!e2)z(d c2)z(B f2) (c/d/e/=e/ !f!f2)z2 |
!p!.f2z2 (3.f2.f2.f2 .g2z2 .g2z2 | .a2z2 .f2z2 !mf!!>!g8 | !p!.f2z2 (3.f2.f2.f2 .g2z2 .g2z2 | .a2z2 .f2z2 !mf!!>!g6 z(G |
!p!e2)z(f e2)z(d c2)z(B A2)z(c | f2)z(g f2)z(e d2)z(c B2)z(d | g2)z(f e2)z(g a2)z(g f2)z(a | b2)z(a g2)z(a b2) (f/g/^g/a/ !f!b2)z2 |]
`
  });

  add({
    id: 'caykovski-kamis-flutler',
    group: 'Klasik · zor',
    title: 'Çaykovski · Kamış Flütlerin Dansı (Fındıkkıran)',
    tip: 'Kısa notaları hafif ve eşit dille çal; otuzikilik çıkışları önce yavaş çalış. Tiz Mi♭ ile tiz Re arasında gidip gelirken başparmak deliği yarım açık, 1 ve 2 kapalı kalır; yalnız 4, 5 ve 6 birlikte kalkıp iner.',
    abc: String.raw`X:1
T:Çaykovski · Kamış Flütlerin Dansı (Fındıkkıran)
C:Pyotr İlyiç Çaykovski (1840–1893) · Fındıkkıran balesi, Op. 71, no. 12e, "Danse des mirlitons"
M:2/4
L:1/16
Q:1/4=60
K:Bb
% Kaynak: MuseScore, "The Nutcracker 12e. Dance of the Mirlitons", piyano düzenlemesi, dizen Hinci, lisans: CC0
% (https://musescore.com/user/29637645/scores/6150930; dosya PDMX arşivinden: https://zenodo.org/records/15571083).
% Üç flütün açılış ezgisi, en üstteki ses (1. flüt): kaynakta 3-18. ölçüler, tekrarda 27-42. ölçüler; aradaki 19-26 yok.
% 27-39. ölçüler 3-15. ölçülerle aynı olduğu için tekrar işaretiyle yazıldı. Özgün ton re majör; tiz notalar alto flüte
% sığsın diye si♭ majöre, büyük üçlü pese aktarıldı. Son iki ölçü (41-42) bu tonda da çok tiz kaldığı için bir oktav pesten.
% Kaynaktaki 6. ve 14. ölçülerin süs notası ile 41-42. ölçüler orkestra partisyonundaki 1. flüt gibidir; piyano düzenlemesi
% orada öbür seslerin notalarını da yazar. Nüanslar orkestra partisyonundan, sadeleştirilerek.
% Notalar Jurgenson'un 1892 baskısından dizilmiş orkestra partisyonuyla (dizen kpszcz, lisans: CC0, MuseScore 2796776; PDMX
% bu dosyanın lisans alanlarını çelişkili diye işaretler) nota nota karşılaştırıldı.
|: !p!.B.A.B.A .B2.A2 | .c2(B/d/f/b/ !tenuto!d'4) | .e'.d'.e'.d' (c'b).f.d | !tenuto!B4 !tenuto!{b}a4 |
.g.G.G.G {A}.G2.F2 | .g.G.G.G {A}.G2.F2 | .b.B.B.B .B.A.c.B | .B.A.G.F !f!!>!e'2(c'/a/e/c/) |
!p!.B.A.B.A .B2.A2 | .c2(B/d/f/b/ !tenuto!d'4) | .e'.d'.e'.d' (c'b).f.d | !tenuto!B4 !tenuto!{b}a4 |
.g.G.G.G {A}.G2.F2 |
[1 .b.B.B.B {c}.B2.A2 | !mf!.d'.d.d.d .d.c.d.c | .f.=e.f.=e .g.f.g.f :|
[2 .g.G.G.G {A}.G2.F2 | !f!.B2(_G/B/c/_g/) ._g2f2- | f2B2- B2z2 |]
`
  });

  add({
    id: 'elgar-salut-damour',
    group: 'Klasik · zor',
    title: 'Elgar · Salut d\'amour (Op. 12)',
    tip: 'Cümleler küçük bir dönüşle başlar, uzun notada dinlenir; ölçüyü iki sakin vuruş say. Orta bölümde ezgi koyulaşır, sonra başa döner. Sondaki uzun tiz notayı çok hafif başlat.',
    abc: String.raw`X:1
T:Elgar · Salut d'amour (Op. 12)
C:Edward Elgar (1857–1934) · 1888
M:2/4
L:1/8
Q:1/4=76
K:F
% Kaynak: MuseScore, keman ve piyano (5605158), CC0; PDMX arşivi: https://zenodo.org/records/15571083.
% Keman partisi. Piyanonun iki ölçülük girişi ve ezgiyi piyanonun çaldığı 18 ölçü yok. Orta bölümün sonu ile son bölümde alto flütün
% seslerine sığmayan yerler bir oktav yer değiştirdi. Kaynakta mi majör; burada fa majör. Ayrı bir dizgiyle (MuseScore 5008111, CC0)
% karşılaştırıldı.
!p!(a2 ca) | (gf) e(f | b2) b2 | (b2 c) z |
(a2 ^ca) | (gf) e(f | g2) g2 | (g3 ^g) |
(a2 ca) | (gf) e(f | d'2) d'2 | (d'2 c'b) |
a2 (gf) | ({f}d2 e2) | f4- | f2 z2 |
!pp!({f}_a2 g)f | (_d2 _e)f | (g2 f)_e | (c2 _d_e) |
(f2 g_a) | (b2 c'_d') | (_e'2 {e'}g'f') | (_e'3 _d') |
!p!(c'2 b_a) | (f2 g_a) | ({_a}c'b) ag | (e2 fg) |
(_a2 bc') | (_d'2 !fermata!_a3/2g/) | (f4 | c4) |
(f'4 | c'4) | (f4 | c'4) | d'4- | !f!(d'2 c'b) |
!p!(a2 ca) | (gf) e(f | b2) b2 | (b2 c) z |
(a2 ^ca) | (gf) e(f | g2) g2 | (g3 ^g) |
(a2 ca) | (gf) e(f | d'2) d'2 | (d'2 ef) |
!p!(b g2 f) | (_e_d) (g3/2=d'/) | (d' c'2 a) | (gf) (c3/2_d/ |
!ff!b) (g2 f) | (_e_d) (G3/2=d/) | (d2 cA) | (GF) (c3/2^c/) |
(dA Bc) | (db ag) | (f^c de) | (ff') (e'd') |
(c'e gf) | (ec') !fermata!(c'3/2a/) | !p!(a2 g2 | d2 e2) |
!pp!f4- | (f2 Ac) | (^c2 d2 | ^d2 e2) |
f4- | (f2 ac') | (^c'2 d'2 | ^d'2 e'2) |
f'4- | f'4- | f'4- | f'2 z2 |]
`
  });

  add({
    id: 'gossec-gavot',
    group: 'Klasik · zor',
    title: 'Gossec · Gavot',
    tip: 'İkili bağlarda ilk notaya hafifçe yaslan, ikinciyi kısa bırak. Uzağa sıçrayan küçük süs notalarını önce yavaş çalış: süs ve ana nota tek bir harekettir.',
    abc: String.raw`X:1
T:Gossec · Gavot
C:François-Joseph Gossec (1734–1829) · Gavot (Rosine operasından), 1786
M:2/2
L:1/8
Q:1/2=76
K:D
% Kaynak: MuseScore 6122046, "Gavotte", flüt ve gitar, lisans: CC0; dosya PDMX arşivinden: https://zenodo.org/records/15571083. Flüt partisi; eşliğin iki giriş ölçüsü yok.
% Ton kaynaktaki gibi re majör, sesler flütteki yerinde.
% Notalar iki ayrı kaynakla karşılaştırıldı: eski baskı (piyano; "Piano Pieces the Whole World Plays", D. Appleton, New York 1918, s. 42-43;
% https://archive.org/details/uclamusic_9945756993606533) ve MuseScore 3746331 (piyano). 20. ölçünün sondan ikinci notası dizgide Si,
% baskıda ve öbür dizgide Do diyez: Do diyez yazıldı. 7. ölçüdeki süs yalnız flüt partisinde var.
|:!mf!(ab)af (ga)ge | .d2 {c'}.d'2 .d2 z2 | (ga)ge (fg)fd | .e2 {^g}.a2 .A2 z2 |
(ab)af (ga)ge | .d2 {c'}.d'2 .d2 z2 | (f/g/)fdB (d/e/)dB^G | .A2 {^g}.a2 .A2 z2 :|
|:(eg)fa (gf)ed | .c2 .e2 .g2 z2 | (fa)gb (ag)fe | .d2 .f2 .a2 z2 |
!<(!(ba)(ag) (gf)(fe)!<)! | !f!.e2 .g2 .b2 z2 | (af)cd (ge)Bc | .d2 {c'}.d'2 .d2 z2 :|
|:!mp!f2 f2 g2 g2 | ad'(c'd') a2 z2 | d2 d2 e2 e2 | (f/a/^g/a/ b/a/=g/f/ e)!tenuto!A!tenuto!c!tenuto!A |
B2 (dB) b2 B2 | A2 (dA) a2 A2 | g2 A2 f2 A2 | e2 (e/f/g/f/) e2 z2 :|
|:!p!g2 (g/f/e/d/) .c z !f!.c' z | .d' z .A z d2 z2 | !p!g2 (g/f/e/d/) .c z !f!.c' z | .d' z .d z f2 z2 |
!p!B2 (d/c/B/A/) .G z .b z | A2 (A/B/A/G/) .F z .a z | !f!g2 (b/a/g/f/) .e z .c z | .d2 {c'}.d'2 .d2 z2 :|
`
  });

  add({
    id: 'grieg-dag-krali',
    group: 'Klasik · zor',
    title: 'Grieg · Dağ Kralının Sarayında (Peer Gynt)',
    tip: 'Çok hafif ve biraz yavaş başla, her tekrarda azar azar hızlanıp güçlen. Bütün notalar kısa: dilinle ayır. Do♯ çatal parmaklıdır: 3 açık, 4 ve 5 kapalı, 6. ikiz deliğin yalnız büyüğü kapalı.',
    abc: String.raw`X:1
T:Grieg · Dağ Kralının Sarayında (Peer Gynt)
C:Edvard Grieg (1843–1907) · Peer Gynt Süiti No. 1, Op. 46 No. 4
M:4/4
L:1/8
Q:1/4=138
K:Dm
% Kaynak: Mutopia Project, "In the Hall of the Mountain King" Op. 46 No. 4, Grieg'in kendi piyano düzeni;
% The University Society 1918 baskısından, dizen Coyau, lisans: Public Domain
% (https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=1888).
% Mutopia dizgisinin beş hatası G. Schirmer'in 1898 baskısına göre düzeltildi (archive.org, 31761045200615):
% 25. ölçünün tamamı, 60. ve 64. ölçüde sol diyez, 65. ölçüde re diyez, 68. ölçüde re (asıl tondaki adlarıyla).
% Ezgi: 2-25. ölçüler (başlangıç), 50-83. ölçüler (hızlı son bölüm) ve son ölçü. Atlananlar: baştaki uzun ses,
% aynı ezginin oktav yukarıdaki tekrarları (26-49) ve sondan önceki gümbürtü (84-87).
% Asıl ton si minör; re minöre aktarıldı. Kaynakta ezgi her tekrarda başka oktava geçer; burada hepsi aynı oktavda.
% Kaynakta "più vivo" (daha hızlı): son bölüm !ff! işaretinden başlar.
% Notalar kaynağın MIDI'siyle nota nota karşılaştırıldı (oktav ve yukarıdaki beş düzeltme dışında).
|: !pp!.d.e.f.g !>!.a.f.a2 | !>!.^g.e.^g2 !>!.=g._e.=g2 | .d.e.f.g .a.f.a.d' | .c'.a.f.a !>!c'4 :|
|: .A.=B.^c.d !>!.e.^c.e2 | !>!.f.^c.f2 !>!.e.^c.e2 | .A.=B.^c.d !>!.e.^c.e2 | !>!.f.^c.f2 !>!e4 :|
|: !pp!.d.e.f.g !>!.a.f.a2 | !>!.^g.e.^g2 !>!.=g._e.=g2 | .d.e.f.g .a.f.a.d' |1 .c'.a.f.a !>!c'4 :|2 .a.f.a.d' !>!d4 |
|: !ff!!>!.d.e.f.g !>!.a.f.a2 | !>!.^g.e.^g2 !>!.=g._e.=g2 | .d.e.f.g .a.f.a.d' | .c'.a.f.a !>!c'4 :|
.A.=B.^c.d !>!.e.^c!>!.e2 | !>!.f.^c!>!.f2 !>!.e.^c!>!.e2 | .A.=B.^c.d !>!.e.^c!>!.e2 | !>!.f.^c!>!.f2 !>!e4 |
.A.=B.^c.d !>!.e.^c!>!.e2 | !>!.^f.^c!>!.^f2 !>!.e.^c!>!.e2 | .A.=B.^c.d !>!.e.^c!>!.e2 | !>!.^f.^c!>!.^f2 !>!e4 |
.d.e.=f.g !>!.a.f.a2 | !>!.^g.e.^g2 !>!.=g._e.=g2 | .d.e.f.g .a.f.a.d' | .c'.a.f.a !>!c'4 |
.d.e.f.g !>!.a.f.a2 | !>!.^g.e.^g2 !>!.=g._e.=g2 | .d.e.f.g .a.f.a.d' | .a.f.a.d' !>!d4 |
z2 {=bc'^c'}!sfz!.d'2 z4 | z2 {=bc'^c'}!sfz!.d'2 z4 | .d.e.f.g .a.f.a.d' | .^c'.a.^c'.e' !>!d'4 |
z2 {=bc'^c'}!sfz!.d'2 z4 | z2 {=bc'^c'}!sfz!.d'2 z4 | .d.e.f.g .a.f.a.d' | .^c'.a.^c'.e' !>!d'4 |
z2 {=bc'^c'}!sfz!.d'2 z4 | z2 {=bc'^c'}!sfz!.d'2 z4 | z2 {=bc'^c'}!ff!.d'2 z4 |]
`
  });

  add({
    id: 'handel-hwv369-allegro',
    group: 'Klasik · zor',
    title: 'Händel · Allegro (HWV 369)',
    tip: 'Alto blok flüt için yazılmış bir sonattan. Baştaki yinelenen Do\'ları dille kısa ve hafif ayır; onaltılık zincirlerini önce yarı hızda, dörder nota sayarak çalış.',
    abc: String.raw`X:1
T:Händel · Allegro (HWV 369)
C:G. F. Händel (1685–1759)
M:4/4
L:1/16
Q:1/4=96
K:F
% Alto blok flüt ve sürekli bas için yazıldı: Händel'in Op. 1 sonatlarından Fa majör Sonat (HWV 369), 2. bölüm, Allegro.
% Kaynak: G. F. Händels Werke, Deutsche Händelgesellschaft, yay. F. Chrysander, cilt 27 (1879; kamu malı).
% Dizgi: Mutopia Project, Björn Sothmann 2008, CC BY-SA 3.0
% (https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=1397); buradan yalnız kamu malı eserin notaları alındı.
% Burada yalnız blok flüt partisi var, sürekli bas yazılmadı. Blok flüt yazıldığı seste çalar: ton kaynaktaki gibi.
% Triller T ile gösterildi.
% Notalar kaynağın MIDI'siyle nota nota karşılaştırıldı.
|:c2 | f2c2 c2c2 Td2c2 z2c2 | g2c2 c2c2 Ta2g2 z2g2 | a2e2 f2g2 Te3/d/c2 z2g2 |
a2e2 f2g2 e2fg c2b2 | a2gf c2e2 f4 z2a2 | gc'bc' gc'bc' fd'c'd' =bc'ab | c'gc'=b agfe d4 z2d2 |
ecde fdef gefg cgfg | afef daga =bgfg egab | c'a=bg afge f6d'2 | e2c'2 dc'=bc' f6g2 |
e2dc =B2c2 F6f2 | e2dc =B2=b2 c'2ba g2f2 | e2dc G2=B2 c6 :|: g2 | c'2g2 g2g2 a2g2 z2a2 |
b2^f2 g2a2 f2d2 z2a2 | b2^f2 g2d2 _e2c'2 d2a2 | b2ag ^f3g g4 zgab | c'efg cgab acde fefc |
dfga bagf edc2 zfef | dBAB Ggfg ecBc Aaga | fdcd Bbab gede cc'bc' | agaf d'c'd'f gfge c'bc'e |
fefc d2b2 b6Tag | a2gf Te2f2 B6g2 | A2f2 G2e2 b6ag | a2gf e2dc f2ed c2B2 |
A2f2 G2e2 f6 :|
`
  });

  add({
    id: 'handel-hwv360-andante',
    group: 'Klasik · zor',
    title: 'Händel · Andante (HWV 360)',
    tip: 'Bağlı notalar senkop yapar: bağın üstünden dil kullanmadan geç, yürüyen eşit bir hızda kal.',
    abc: String.raw`X:1
T:Händel · Andante (HWV 360)
C:G. F. Händel (1685–1759)
M:3/4
L:1/16
Q:1/4=100
K:Gm
% Alto blok flüt (flauto dolce) ve sürekli bas için yazıldı: Händel'in Op. 1 sonatlarından Sol minör Sonat (HWV 360), 2. bölüm, Andante.
% Kaynak: G. F. Händels Werke, Deutsche Händelgesellschaft, yay. F. Chrysander, cilt 27 (1879; kamu malı).
% Dizgi: Mutopia Project, Björn Sothmann 2008, CC BY-SA 3.0
% (https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=1395); buradan yalnız kamu malı eserin notaları alındı.
% Burada yalnız blok flüt partisi var, sürekli bas yazılmadı. Blok flüt yazıldığı seste çalar: ton kaynaktaki gibi.
% İki yarı da tekrarlanır (kaynaktaki tekrar işaretleri). Triller T ile gösterildi.
% Notalar kaynağın MIDI'siyle nota nota karşılaştırıldı.
d4 g6 a2 | ^f8 g4 | a6 c'2 b2a2 | b6 a2 g4 |
z4 d4 d4- | d2g2 gfe2 edc2 | c4 c4 c4- | c2f2 fed2 dcB2 |
B4 b4 b4- | b2e'2 e'd'c'2 c'ba2 | a4 a4 a4- | a2d'2 d'c'b2 bag2 |
g4 g4 g4- | g2c'2 c'ba2 ag^f2 | ^f3g Tg6 fg | a3d abc'2 c'ba2 |
bag2 gf=e2 e3b | agf2 f=ed2 d3a | gf=e2 ed^c2 c3g | f=ed2 gfe2 agf2 |
bab2 gaf2 =efd2 | ^c4 a6 a2 | d'4 g6 g2 | g6 a2 f3=e |
f3d' f4 =e3d | d4 a6 a2 | d4 g6 B2 | A6 g2 f3=e |
f=ed2 ^c6 d2 | d12 ::
f4 b6 c'2 | a8 b4 | c4 d4 e4 | d6 =e2 f4 |
g4 a4 b3c' | a6 g2 f4 | z4 f4 f4 | f6 g2 e2d2 |
e3_a e4 d3c | c4 e4 e4 | c'6 ba b2ag | fge2 d4 c3B |
B3b bag2 gf=e2 | =e3c' c'ba2 ag^f2 | ^f3d' d'c'b2 bag2 | gfe2 edc2 cBA2 |
A3c' c'ba2 ag^f2 | ^f=ed2 dcB2 cBA2 | B3d A3d G3g | ^f3d g3d a3d |
b3d a3d g3a | ^f4 d'6 d'2 | g4 c'6 c'2 | d6 c'2 b2a2 |
bag2 ^f6 g2 | g4 d6 d2 | G4 c6 c2 | a6 g^f g3A |
B3c B4 A3G | G12 :|
`
  });

  add({
    id: 'handel-hwv369-final',
    group: 'Klasik · zor',
    title: 'Händel · Final, Allegro (HWV 369)',
    tip: 'On iki sekizlik dört geniş vuruşa bölünür: her üçlünün ilk notasına hafifçe yaslan. Baştaki zıplayan akorları (Fa–La–Fa, Do–La–Do) önce yavaş ve eşit çalış.',
    abc: String.raw`X:1
T:Händel · Final, Allegro (HWV 369)
C:G. F. Händel (1685–1759)
M:12/8
L:1/8
Q:3/8=100
K:F
% Alto blok flüt ve sürekli bas için yazıldı: Händel'in Op. 1 sonatlarından Fa majör Sonat (HWV 369), 4. bölüm, Allegro.
% Kaynak: G. F. Händels Werke, Deutsche Händelgesellschaft, yay. F. Chrysander, cilt 27 (1879; kamu malı).
% Dizgi: Mutopia Project, Björn Sothmann 2008, CC BY-SA 3.0
% (https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=1397); buradan yalnız kamu malı eserin notaları alındı.
% Burada yalnız blok flüt partisi var, sürekli bas yazılmadı. Blok flüt yazıldığı seste çalar: ton kaynaktaki gibi.
% Notalar kaynağın MIDI'siyle nota nota karşılaştırıldı.
|:faf cAc faf cAc | gbg ece agf zza | gab c'bc' f3 zzf | efg aga d3 zzg |
cde fga bag agf | gfe fed edc gfe | agf edc =bag c'ba | gfe fed c6 :|:
ceg ecG ceg c'ge | afd =Bdg edc z2z | faf cAc faf cAc | gbg ece agf zza |
bag fed ^c2b a3 | zzb a3 zzb a2g | fed Ad^c d3 zzd' | e2d' d'2d' d'c'=b c'2c' |
d2c' c'2c' c'ba b2b | c2b b2b bag abc' | d'c'b agf e3 zzc | def gab cde fga |
bc'd' c'd'b a3 zza | gab c'bc' f3 zzf | efg aga d3 zzg | cde fga bag agf |
gfe fed edc fga | def cfe f3- fge | f3- fga bag agf | gef cfe f6 :|
`
  });

  add({
    id: 'handel-hwv365-gavot',
    group: 'Klasik · zor',
    title: 'Händel · Gavot (HWV 365)',
    tip: 'Yarım ölçülük ön vuruşla başlar: ön vuruşu hafif çal, vurguyu ölçü başına ver.',
    abc: String.raw`X:1
T:Händel · Gavot (HWV 365)
C:G. F. Händel (1685–1759)
M:2/2
L:1/16
Q:1/2=80
K:C
% Alto blok flüt (flauto dolce) ve sürekli bas için yazıldı: Händel'in Op. 1 sonatlarından Do majör Sonat (HWV 365), 4. bölüm, A tempo di Gavotta.
% Kaynak: G. F. Händels Werke, Deutsche Händelgesellschaft, yay. F. Chrysander, cilt 27 (1879; kamu malı).
% Dizgi: Mutopia Project, Björn Sothmann 2008, CC BY-SA 3.0
% (https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=1396); buradan yalnız kamu malı eserin notaları alındı.
% Burada yalnız blok flüt partisi var, sürekli bas yazılmadı. Blok flüt yazıldığı seste çalar: ton kaynaktaki gibi.
% Yarım ölçülük ön vuruşla başlar; üç bölüm de tekrarlanır (kaynaktaki tekrar işaretleri).
% Notalar kaynağın MIDI'siyle nota nota karşılaştırıldı.
c2d2 e2f2 | g4 c'4 b4 a4 | g4 c4 B4 A4 | G4 c4 f4 e2f2 |
d8 ::
g2e2 c2G2 | A2c2 d2A2 B2d2 e2B2 | c2e2 f2a2 g2e2 f2d2 | e2c2 d2B2 c2e2 d2c2 |
B8 c'6 g2 | a2f2 g2e2 f2d2 e2c2 | f2d2 e2f2 G2B2 d2f2 | e2c2 d2A2 B6 c2 |
c8 ::
A2B2 c2d2 | e4 a4 ^g4 a4 | b4 e4 d4 c2B2 | c2B2 c2d2 d6 cd |
e8 c'2e2 d2c2 | d2c'2 b2a2 b2d2 c2B2 | c2b2 a2^g2 a2e2 a2=g2 | f2e2 d2c2 d2c2 B2A2 |
^g2a2 a3g/a/ b2e2 d'2b2 | c'2a2 b2c'2 ^g6 a2 | a8 d2a2 b2c'2 | b2g2 a2b2 d4 ^f4 |
g6 a2 b2g2 ^f2e2 | c'2e2 ^d2e2 b2e2 d2e2 | c'2e2 ^d2e2 b2e2 d2e2 | c'2a2 b2g2 a2^f2 g2e2 |
^d2B2 d2^f2 a2c'2 b2f2 | g2^d2 e2^f2 B4 d4 | e8 c2d2 e2f2 | g4 c'4 b4 a4 |
g4 c4 B4 A4 | G4 c4 f4 e2f2 | d8 g2e2 c2G2 | A2c2 d2A2 B2d2 e2B2 |
c2e2 f2a2 g2e2 f2d2 | e2c2 d2B2 c2e2 d2c2 | B4 A2G2 c'6 g2 | a2f2 g2e2 f2d2 e2c2 |
f2d2 e2f2 G2B2 d2f2 | e2c2 d2A2 B6 c2 | c8 c'6 g2 | a2f2 g2e2 f2d2 e2c2 |
f2d2 e2f2 G2B2 d2f2 | e2c2 d2A2 B6 c2 | Hc8 :|
`
  });

  add({
    id: 'joplin-entertainer',
    group: 'Klasik · zor',
    title: 'Joplin · The Entertainer',
    tip: 'Önce yavaş çalış ve onaltılıkları say: aksak ritim, vuruşun üstünden bağlanan notalardan gelir. Cümle başındaki Sol♯\'te 6. ikiz deliğin yalnız büyüğünü kapat.',
    abc: String.raw`X:1
T:Joplin · The Entertainer
C:Scott Joplin (1868–1917) · "The Entertainer, A Ragtime Two Step", 1902
M:2/4
L:1/16
Q:1/4=72
K:F
% Kaynak: Mutopia Project, "The Entertainer", piyano; 1902 tarihli ilk baskının tıpkıbasımından, dizen Chris Sawer,
% lisans: Public Domain (https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=263).
% İlk iki bölüm ve birincinin dönüşü (5-54. ölçüler); baştaki dört ölçülük giriş ve fa majör bölümler yok.
% Asıl ton do majör; alto flüte oturması için dörtlü tiz, fa majöre aktarıldı.
% İlk bölümde piyanonun oktav çalınan seslerinden alttaki alındı; ikinci bölümün tekrarı kaynakta bir oktav tizdir,
% burada aynı oktavda kalır. Notalar kaynağın MIDI'siyle nota nota karşılaştırıldı.
(G^G) |: !p!Af2A f2Af- | f4-ffg^g | !f!afga-aeg2 | f4-f2(G^G) |
!p!Af2A f2Af- | f4-f2dc | !f!=Bdfa-agfd | g4-g2(G^G) |
!p!Af2A f2Af- | f4-ffg^g | !f!afga-aeg2 | f4-f2fg |
afga-afgf | afga-afgf | afga-aeg2 |1 f4-f2(G^G) :|2 f4-fab=b |:
!f!c'2d'c'-c'ab=b | c'2d'c'-c'afc | defgagfg | cabc'd'c'ab |
c'2d'c'-c'ab=b | c'2d'c'-c'c'd'^d' | e'e'2e'-e'd'=bg | c'4-c'ab=b |
!p!c'2d'c'-c'ab=b | c'2d'c'-c'afc | defgagfg | f4-fc=Bc |
f2df-fdfd | cfac'-c'afc | d2f2ag2f- |1 f4-fab=b :|2 f4-f2(G^G) ||
!p!Af2A f2Af- | f4-ffg^g | !f!afga-aeg2 | f4-f2(G^G) |
!p!Af2A f2Af- | f4-f2dc | !f!=Bdfa-agfd | g4-g2(G^G) |
!p!Af2A f2Af- | f4-ffg^g | !f!afga-aeg2 | f4-f2fg |
afga-afgf | afga-afgf | afga-aeg2 | f4f2z2 |]
`
  });

  add({
    id: 'marcello-ciaccona',
    group: 'Klasik · zor',
    title: 'Marcello · Ciaccona',
    tip: 'Aynı dört ölçülük bas üzerinde çeşitlemeler: her dört ölçüyü ayrı çalış, üçlemelerde notaları eşit dağıt.',
    abc: String.raw`X:1
T:Marcello · Ciaccona
C:Benedetto Marcello (1686–1739)
M:3/4
L:1/16
Q:1/4=100
K:F
% Alto blok flüt (flauto dolce) ve sürekli bas için yazılmış bir çakona: dört ölçülük bir bas üzerinde çeşitlemeler.
% Kaynak: Gieddes Samling I,51 (el yazması; kamu malı).
% Dizgi: Mutopia Project, Björn Sothmann 2007, CC BY-SA 3.0, "Op. 2, No. 13" adıyla
% (https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=1168); buradan yalnız kamu malı eserin notaları alındı.
% Burada yalnız blok flüt partisi var, sürekli bas yazılmadı. Blok flüt yazıldığı seste çalar: ton kaynaktaki gibi.
% Triller T ile gösterildi. Noktalı sekizlik, onaltılık ve sekizlikten oluşan tek üçlemede ilk nota bağlı iki nota
% olarak yazıldı (aynı süre; abcjs eşit olmayan üçlemeyi başka türlü yanlış zamanlıyor).
% Notalar kaynağın MIDI'siyle nota nota karşılaştırıldı.
z4 f4 f4 | f4 e4 e4 | d4 A4 A4 | B4 c4 c4 |
F4 f3g a3b | c'4 c4 e4 | f4 F3G A3B | c2d2 G6 F2 |
F4 f3g a3f | g4 c3d e3c | f4 f3g a3f | g2a2 g6 f2 |
f4 a3b c'3d' | g4 g3a b3c' | f4 f3g a3b | c'2f2 g6 f2 |
f4 a4 z2 f2 | g4 c'4 z2 c2 | f4 b4 z2 d2 | e2f2 e6 f2 |
f2fg a2f2 a2f2 | z2 cd e2c2 e2c2 | z2 de f2d2 f2d2 | g4 c6 B2 |
A4 fgfg a2f2 | g4 cdcd e2c2 | f4 FGFG A2F2 | c2d2 G6 F2 |
F4 f6 f2 | Tf4 e6 e2 | Te4 d6 d2 | d4 c3d c3B |
A4 f6 f2 | g4 g6 g2 | a4 a6 b2 | b2c'2 g4 c'4 |
a4 f4 d'4 | z4 g4 c'4 | z4 f4 b4- | b2a2 g6 f2 |
f4 d'e'd'e' d'e'd'e' | d'4 c'd'c'd' c'd'c'd' | c'4 bc'bc' bc'bc' | b2a2 g2c2 c'2b2 |
a2f4 a4 gf | c'2c4 e4 dc | f2F4 A4 GF | c2d2 c6 B2 |
A2fg a4 z2 a2 | g2ef g4 z2 g2 | f2de f4 z2 f2 | e2f2 c4 e4 |
f4 z2 fg abc'd' | g4 z2 ef gabc' | f4 z2 de fgab | e2f2 g6 f2 |
fgag fgag fagf | g4 c4 e4 | fgag fgag fgab | c'2c2 Tc6 de |
f2c2 f2c2 f2c2 | z2 c2 g2c2 g2c2 | z2 d2 a2d2 a2d2 | e2f2 f4 e4 |
f2fg _a2=a2 b2=b2 | c'2ef g2g2 _a2=a2 | b2de f2g2 a2=b2 | c'2d'2 g6 f2 |
f2d'4 a4 d'2 | z2 c'4 g4 c'2 | z2 b4 f4 b2 | e2f2 f2ed cBAG |
F4 f6 f2 | f4 e6 e2 | e4 d6 d2 | G2AB c2B2 A2G2 |
Afed cBAG F2f2 | z c'ba gfed c2c'2 | z FGA Bcde fgab | c'2d'2 c'6 b2 |
agfe f4 z2 a2 | gfed e4 z2 g2 | fedc d4 z2 d2 | e2f2 g6 fg |
a4 a6 a2 | g4 g6 g2 | f4 f6 f2 | e2d2 c2dc BABc |
A2f4 ag f2f2 | g2g4 ba g2g2 | a2a4 c'b a2=b2 | c'2c'2 c2b4 ag |
afaf afaf a4 | z ege gege g4 | z dfd fdfd fgab | c'2ba g3f edcB |
Acfc Acfc AcfA | Gcec Gcec Gcec | dfaf dfaf dfaf | e2f2 Tc6 e2 |
(3f2c'2b2 (3a2g2f2 (3a2g2f2 | (3c'2g2f2 (3e2d2c2 (3e2d2c2 | (3f2a2g2 (3f2e2d2 (3f2e2d2 | (3e2f2g2 (3c2e2g2 (3B2e2g2 |
(3A2F2G2 (3A2B2c2 (3d2e2f2 | (3g2G2A2 (3B2c2d2 (3e2f2g2 | (3a2d2e2 (3f2g2a2 (3b2c'2d'2 | (3e2d2c2 B6 c2 |
(3A2f2g2 (3a2g2f2 (3a2g2f2 | (3c'2c2d2 (3e2d2c2 (3e2d2c2 | (3f2F2G2 (3A2G2F2 (3A2G2F2 | c2d2 (3G2A2B2 (3c2d2B2 |
A4 f6 f2 | f4 e6 e2 | e4 d6 d2 | g4 c3d c3B |
A4 F4 f4 | z4 c4 c'4 | z4 d4 d'4 | c'4 c'6 b2 |
(3a2c'2a2 (3f2c'2a2 (3f2c'2a2 | (3g2g2e2 (3c2g2e2 (3c2g2e2 | (3f2a2f2 (3d2a2f2 (3d2a2f2 | (3g2a2b2 (3c'2c2d2 (3e2f2g2 |
(3f2c2f2 (3f2c2f2 fgaf | (3g2c2g2 (3g2c2g2 gabg | (3a2f2a2 (3a2f2a2 (3:2:4a2-agf2 | c'2f2 g6 f2 |
(3f2c2A2 (3F2A2c2 (3f2a2f2 | (3g2g2e2 (3c2e2g2 (3c'2g2e2 | (3f2a2f2 (3d2f2a2 (3d'2a2f2 | (3e2f2g2 (3g2f2e2 (3g2f2e2 |
f4 _e6 e2 | _e4 d6 d2 | d4 c6 c2 | g4 c6 B2 |
AFGA Bcde fgfg | z cde fgab c'd'c'd' | z def gabc' d'e'd'e' | e2f2 Tg6 fe |
fcfa fcfa fcfa | gceg eceg eceg | fdfa fdfa fdfa | e2f2 e6 f2 |
f2ag f2f2 f2f2 | f2ag f2f2 f2f2 | f2ag f2f2 f2f2 | b2a2 g6 f2 |
fFGA Bcde fgfg | fFGA Bcde fgfg | fFGA Bcde fgfg | f2f2 f6 e2 |
f2_a4 f2 a2gf | g2g4 e2 g2fe | f2f4 d2 f2ed | e2f2 c6 e2 |
f4 c6 c2 | c4 c6 c2 | f4 F3G A3B | c2d2 G8 |
F12 |]
`
  });

  add({
    id: 'massenet-meditation',
    group: 'Klasik · zor',
    title: 'Massenet · Méditation (Thaïs)',
    tip: 'Uzun notadan sonra gelen üçlemeleri acele etmeden bağla. Orta bölüm hızlanır ve güçlenir, sonra baştaki ezgi geri döner. Önce cümle cümle çalış, sonra parçaları birleştir.',
    abc: String.raw`X:1
T:Massenet · Méditation (Thaïs)
C:Jules Massenet (1842–1912) · Thaïs operası, 1894
M:4/4
L:1/8
Q:1/4=56
K:Eb
% Kaynak: MuseScore, keman partisi (6088084), CC0; PDMX arşivi: https://zenodo.org/records/15571083.
% Eşliğin ilk ölçüsü ile son on altı ölçü (flajoletlere çıkan kapanış) yok: parça ana ezginin ikinci bitişinde kapanır. 29-32. ölçüler alto
% flütün sesleri için bir oktav aşağı alındı. Kaynakta re majör; burada mi bemol majör. Ayrı bir dizgiyle (MuseScore 5977910, CC0) nota
% nota karşılaştırıldı; o dizgide yalnız bazı bağlar ve oktavlar başka.
(g4- ge) ((3Beg) | (c'4 d'2 e'2) | (e3 f) ((5:4:5g/a/g/f/g/ bB) | c6 (de) |
gf a4 (=ef | g)(a bc') (c'2 c2) | !p!d4 (e2 f/e/d/e/) | f4 !f!_g4 |
!pp!(g4- ge) ((3Beg) | (c'4 d'2 e'2) | (g4- g3/2e/) (B/e/g/b/) | !f!_d'4 (e'2 f'2) |
!f!g'4- g'(=e' (3c'g=e) | (3:2:2b2(a (3fcA) (3:2:2g2f (3cAF | !p!(3:2:2e2(B (3GAB) (c2 de) | !f!f4 (g2 a2) |
f2 (g2 c2 f2) | (e4 !p!d4) | e8 | !mf!((_d4 d)A) (BF) |
(A2 G4) ((3=Bdf) | !f!(f4- fc) (dA) | (c2 B4) ((3dfa) | !f!(a3 b) (c'g) (ec) |
(f3/2g/) ((5:4:5f/=e/f/g/a/) (af) _dA | !p!_c4 (B2 A2) | b2 (a_g) f2 (e_d) | e3 (_d B3) (d |
f3) (e _d2) Bd | !ff!_g3 f ag _d=A | _gf ag- g_d =A_G | !sf!(_G7/4F/4) F2- F G2 G |
!sf!(_G7/4F/4) F2- F G2 G | !sf!(_G7/4F/4) F2- F A2 _c | !sf!(_c3/2A/) (F/A/)c/d/ f_g =ga | (ag) (_gf) ab =bc' |
!p!(c'3 a- a) (f2 d) | !pp!(g4- ge) ((3Beg) | c'4 d'2 e'2 | (e3 f) ((5:4:5g/a/g/f/g/ bB) |
c6 (de) | (gf) a4 (=ef | g)(a bc') (c'2 c2) | !p!d4 (e2 f/e/d/e/) |
f4 !f!_g4 | !p!(g4- ge) ((3Beg) | (c'4 d'2 e'2) | !f!(g4- g3/2e/) (B/e/g/b/ |
!f!_d'4) e'2 f'2 | !ff!(g'4 (3:2:2g'2)(=e' (3c'g=e) | (3:2:2b2(a (3fcA) (3:2:2g2(f (3cAF) | (3:2:2e2(B (3GAB) (c2 de) |
!f!f4 (g2 a2) | f2 (g2 c2 f2) | !pp!(e4 d4) | e8 |]
`
  });

  add({
    id: 'monti-csardas-allegro',
    group: 'Klasik · zor',
    title: 'Monti · Csárdás: Allegro vivace',
    tip: 'Onaltılıkları kısa ve eşit çal, ilk ölçüdeki bir oktavlık atlamaya önceden hazırlan. Önce yarı hızda çalış; hızı ancak her nota netleşince artır.',
    abc: String.raw`X:1
T:Monti · Csárdás: Allegro vivace
C:Vittorio Monti (1868–1922)
M:2/4
L:1/16
Q:1/4=144
K:Cm
% Kaynak: PDMX derlemesi (MuseScore), "Csardas" keman partisi (1787756) ve "Czardas for a Clarinet Duo" (5973346), ikisi de CC0 1.0.
% Hızlı bölümün minör kısmı: kendi içinde başlar ve biter, iki yarısı da tekrarlanır. Kaynakta re minör; burada do minör. Üç CC0 dizgiyle
% daha (4792995, 5951904 ve G. dos Santos'un keman partisi) ve basılı bir yayınla (S. Galas, akordeon için, PWM, Kraków 1960; yalnız
% karşılaştırma için) nota nota karşılaştırıldı; birkaç ölçüyü sadeleştiren dizgilere uyulmadı. Uygulamadaki mandolin parçasından bu tona taşındı; taşırken her nota ve süre programla karşılaştırıldı.
|: !p!.c2.c'2 z2.a2 | z2.g2 z2.e2 | (d2!>!c4=B2) | c4- c2z2 |
.c.d.e.d .c.d.e.d | .c.d.e.d .c.d.e.c | !f!e2!>!d4^c2 | d4- d2z2 |
!p!.f.g.a.g .f.g.a.g | .f.g.a.g .f.a.g.f | .e.f.g.f .e.f.g.f | .e.f.g.f .e.g.f.e |
.G.=A.=B.c .d.e.f.g | ._a.g.f.e .d.c.=B.d | .d2!>!c4.=B2 | c4 z4 ::
!mf!{Bc}.B.=A.B.d .f._a.f.d | {Bc}.B.=A.B.d .f._a.f.d | ._A.G.A.B .c.d.e.f | g4- g2z2 |
!p!{A}.G.^F.G.=B .d.=f.d.B | {A}.G.^F.G.=B .d.=f.d.B | {A}.G.^F.G.=A .=B.c.d.c | e4- e2z2 |
!pp!.a.g.f.g .a.g.f.g | .a.g.f.g .a.g.f.a | .g.f.e.f .g.f.e.f | .g.f.e.f .g.f.e.g |
.G.=A.=B.c .d.e.f.g | ._a.g.f.e .d.c.=B.d | .d2!>!c4.=B2 | !f!c4 z4 :|
`
  });

  add({
    id: 'monti-csardas-largo',
    group: 'Klasik · zor',
    title: 'Monti · Csárdás: Largo',
    tip: 'Serbest ve ağır çalınır: uzun notada bekle, küçük notaları ardından akıt. Süs notaları kısadır, ağırlık ana notadadır. En tiz seslere çıkan hızlı yerleri önce yavaş çalış.',
    abc: String.raw`X:1
T:Monti · Csárdás: Largo
C:Vittorio Monti (1868–1922)
M:4/4
L:1/8
Q:1/4=54
K:Cm
% Kaynak: PDMX derlemesi (MuseScore), "Csardas" keman partisi (1787756; ilk yarı) ve "Czardas for a Clarinet Duo" (5973346; ikinci yarı),
% ikisi de CC0 1.0. Baştaki ağır bölümün solo partisi; eşliğin dört ölçülük girişi yok. Kaynakta re minör; burada do minör. Dört CC0
% dizgiyle daha (4792995, 5951904, 1783226 ve G. dos Santos'un keman partisi) ve basılı bir yayınla (S. Galas, akordeon için, PWM, Kraków
% 1960; yalnız karşılaştırma için) nota nota karşılaştırıldı; dizgilerin ayrıldığı yerlerde birbirini tutanların notası yazıldı.
% Uygulamadaki mandolin parçasından bu tona taşındı; taşırken her nota ve süre programla karşılaştırıldı.
!p!(G{B}AG) | (g4- ge)(ef) | {ef}(ed) (a4- aA) | (AG=Bd f)(feB) | (dc) {cd}(c/=B/c/d/) e(G{_B}AG) |
(g4- ge)(ef) | {ef}(ed) (a4- aA) | (AG) (c=B) (f3 d) | !f!(dc) {cd}(c=B) c2 z2 |:
!mf!(B2- (3B/d/f/(3a/b/d'/ f'/>e'/d'/>c'/) (ba) | (ag) {ga}(g>^f) g4 | (G2- (3G/=B/d/(3f/g/=b/ d')(bg'g) | (d'c') {c'd'}(c'/=b/c'/d'/ e'2) e'2 |
(e'2 a2- !fermata!a/)(7:6:7d'/4e'/4d'/4^c'/4d'/4e'/4d'/4 (3(f'e'd') | (d'g) g2- (g^f/g/) (a/g/!fermata!b/>a/) | ({ab}a/g/{ga}g/f/ {fg}f/e/{ef}e/d/) (g3 d) | !f!(dc) {cd}(c=B) c2 z2 :|
`
  });

  add({
    id: 'mozart-40-senfoni',
    group: 'Klasik · zor',
    title: 'Mozart · 40. Senfoni (K. 550)',
    tip: 'Baştaki Mi♭–Re iç çekişi parçanın özüdür: ilk notaya yaslan, ikincisini hafif bırak. Mi♭\'den Re\'ye geçerken 2. parmak kapanır, 3 ve 4 aynı anda kalkar; hızlanmadan önce bunu tek başına çalış.',
    tipOther: 'Baştaki iki notalık iç çekiş parçanın özüdür: ilk notaya yaslan, ikincisini hafif bırak. Hızlanmadan önce bu ikilileri yavaş ve eşit çalış.',
    abc: String.raw`X:1
T:Mozart · 40. Senfoni (K. 550)
C:Wolfgang Amadeus Mozart (1756–1791) · Senfoni no. 40, sol minör, K. 550, 1. bölüm, Molto allegro
M:2/2
L:1/8
Q:1/2=100
K:Gm
% Kaynak: MuseScore, "Mozart Symphony No. 40 - I - Allegro molto", orkestra partisyonu, lisans: CC0
% (MuseScore 1898076; dosya PDMX arşivinden: https://zenodo.org/records/15571083). Özgün ton sol minör, özgün perdeler.
% Birinci tema: 1-20. ölçüler, tekrarlı (20. ölçüden sonra tema Mozart'ta da aynı notalarla yeniden başlar); ardından aynı
% mi♭-re girişiyle başlayan bitiş, 286-299. ölçüler. Aradaki 21-285. ölçüler atlandı.
% Tek ses, orkestrada öne çıkan çalgıyı izliyor: 1. keman; 14-20. ölçülerde flüt; bitişte 2. keman, 1. keman, 291-292.
% ölçülerde obua, en son notada ikinci obua. Oktav değişikliği yok; bağlar, noktalar, p ve f kaynaktaki gibi.
% Notalar iki ayrı partisyonla (MuseScore 106251 ve 3291171, CC0, aynı arşiv) nota nota karşılaştırıldı.
|: !p!(ed) | d2(ed) d2(ed) | (d2b2) z2(ba) | g2(gf) e2(ed) | c2c2 z2(dc) |
c2(dc) c2(dc) | c2a2 z2(ag) | ^f2(fe) d2(dc) | B2B2 z2(ba) |
(a2c'2^f2a2) | (g2d2) z2(ba) | (a2c'2^f2a2) | (g2b2agfe | d2) (^f2g2a2 |
b2c'b a2g2 | ^f2) z2 !f!(^c'4 | d'2) z2 (^c'4 | d'2) z2 (^c'4 | d'2).^c'2.d'2.^c'2 | d'4 z2 :|
!p!(ed) | .d2(ed) .d2(ed) | (d2g4)(_ag) | .g2(_ag) .g2(_ag) | (g2c'4b2- | b2=a4g2) |
^f6(ed) | .d2(ed) .d2(ed) | !f!(gd)bg (^fd)af | (gd)bg (^fd)af | (gd)bg (^fd)af |
(gb).a.^f (gb).a.f | g2z2 z4 | g2z2 b2z2 | g4 z4 |]
`
  });

  add({
    id: 'mozart-alla-turca',
    group: 'Klasik · zor',
    title: 'Mozart · Alla Turca (Türk Marşı, K. 331)',
    tip: 'Önce yarı hızda çal: onaltılıkları tek nefeste bağla, noktalı kısa notaları dilinle ayır. Tiz La ile Sol♯ arasında başparmak yarım açıktan tam açığa geçer; bu iki sesi ayrıca çalış.',
    tipOther: 'Önce yarı hızda çal: on altılıklar bağlı ve eşit, kısa notalar birbirinden ayrı olsun. Ton değişen bölümü (f) parlak ve diri çal ama hızlanma.',
    abc: String.raw`X:1
T:Mozart · Alla Turca (Türk Marşı, K. 331)
C:Wolfgang Amadeus Mozart (1756–1791) · La majör Sonat K. 331, 3. bölüm
M:2/4
L:1/16
Q:1/4=112
K:Am
% Kaynak: Mutopia Project, "Sonate Opus KV 331 - Rondo Alla Turca", piyano; IMSLP'deki baskıdan, dizen Rune Zedeler ve
% Chris Sawer, lisans: Public Domain (https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=108).
% Rondonun ilk 64 ölçüsü, kaynaktaki tekrarlarla: la minör tema, la majör nakarat, fa♯ minör bölüm ve nakaratın
% dönüşü; sondaki la minör tekrar ve koda yok. Sağ elin ezgisi, sol el yok. Ton asılda da la minör / la majör: alto
% flütün aralığına oturduğu için aktarılmadı. Nakarattaki oktavların ve akorların üst sesi yazıldı. Bağlar, aksanlar
% ve nüanslar kaynaktan. Notalar kaynağın MIDI'siyle nota nota karşılaştırıldı.
|: !p!(BA^GA | .c2)z2 (dcBc | .e2)z2 (fe^de | ba^ga ba^ga | !>!c'4) .a2.c'2 |
{ga}!>!.b2.a2 .g2.a2 | {ga}!>!.b2.a2 .g2.a2 | {ga}!>!.b2.a2 .g2.^f2 | !tenuto!e4 :|
|: !mp!.e2.f2 | .g2.g2 (agfe) | !>!d4 .e2.f2 | .g2.g2 (agfe) | !>!d4 .c2.d2 |
.e2.e2 (fedc) | !>!B4 .c2.d2 | .e2.e2 (fedc) | !>!B4 !p!(BA^GA | .c2)z2 (dcBc |
.e2)z2 (fe^de | ba^ga ba^ga | c'4) .a2.b2 | !>!.c'2.b2 .a2.^g2 | .a2.e2 .f2.d2 |
!tenuto!c4 (TB3A/B/ | !tenuto!A4) :|
[K:A] |: !f!.a2.b2 | !>!c'4 .a2.b2 | !>!.c'2.b2 .a2.g2 | .f2.g2 .a2.b2 | (.g2.e2) .a2.b2 |
!>!c'4 .a2.b2 | !>!.c'2.b2 .a2.g2 | .f2.b2 .g2.e2 | !tenuto!a4 :|
|: !p!(c'd'c'b | abag fagf | ^efge c^dec | f^efg agab | c'^bc'b c'd'c'=b) |
(abag fagf | =efge c^dec | ^defd ^BcdB | !tenuto!c4) :|
|: !mp!(e=dc=B | ABcd efga) | !>!(agfe) (edcB | ABcd efga) | !>!(^a2.b2) (edcB |
ABcd efga) | !>!(agfe) (edcB | ceAc BdGB | !tenuto!A4) !p!(c'd'c'b | abag fagf |
^efge c^dec) | (f^efg agab | c'^bc'b c'bc'^a) | (d'c'd'c' d'c'd'c' | d'c'ba gabg | abc'f ^efge | !tenuto!f4) :|
|: !f!.a2.b2 | !>!c'4 .a2.b2 | !>!.c'2.b2 .a2.g2 | .f2.g2 .a2.b2 | (.g2.e2) .a2.b2 |
!>!c'4 .a2.b2 | !>!.c'2.b2 .a2.g2 | .f2.b2 .g2.e2 | !tenuto!a4 :|
`
  });

  add({
    id: 'mozart-sonat-k545',
    group: 'Klasik · zor',
    title: 'Mozart · Piyano Sonatı, Allegro (K. 545)',
    tip: 'Gamları önce yavaş ve eşit çal, hızı sonra artır. Si çatal parmaktır (4 açık, 5 ve 6 kapalı); Sol\'den tiz La\'ya geçerken başparmak deliği yarıya kapanır, 1, 3, 4 ve 5 de birlikte kapanır.',
    abc: String.raw`X:1
T:Mozart · Piyano Sonatı, Allegro (K. 545)
C:Wolfgang Amadeus Mozart (1756–1791) · Do majör Piyano Sonatı, K. 545, 1. bölüm, Allegro ("Sonata facile")
M:4/4
L:1/16
Q:1/4=120
K:C
% Kaynak: MuseScore, "Mozart - Piano Sonata No. 16 - Allegro", lisans: CC0 (MuseScore 539; dosya PDMX arşivinden:
% https://zenodo.org/records/15571083). Bölümün sergisi, sağ elin ezgisi, kaynaktaki tekrarıyla: ana tema ve gamlar
% (1-12. ölçüler), ikinci tema ve kapanış (14-28); yalnız eşlik olan 13. ölçü atlandı. Özgün do majör tonunda.
% Alto flütte olmayan pes notalar bir oktav tizden (kaynaktaki numaralarla): 8. ölçünün ilk ve son notası, 9. ölçünün ilk
% vuruşu, 27. ölçünün ikinci vuruşundan 28. ölçünün ilk notasına kadar. Nüans işaretleri eklendi.
% Notalar üç ayrı dizgiyle (MuseScore 110272 ve 6112246, CC0; Mutopia Project, dizen Alejandro Sierra, CC BY-SA 3.0,
% https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=998) nota nota karşılaştırıldı.
|: !mf!c8e4g4 | (B6cd)c4z4 | a8g4c'4 | g4(!trill!f2ef)e4z4 |
A2Bc defg agfe dcBA | G2AB cdef gfed cBAG | F2GA Bcde fedc BAGF | e2FG ABcd edcB AGFe |
d2ef GAB^c dABc defg | abc'b agfe fgag fedc | B2g2e2c2 d2g2e2c2 | d4g4G4z4 |
!p!(d'2b2)(g6ab)a2.g2 | (!trill!g3^f)f4z8 | (d'2b2)(g6ab)a2.g2 | (!trill!g3^f)f4z8 |
!mf!d'4zd'bg e4zege | c'4zc'a^f d4zdfd | b4zbge c4zcec | a4za^fd B4zgdB |
A8{B}c4{^d}e4 | {^g}a6(b/a/^g/a/)(c'2a2)(c'2a2) | (b2g2)d'8c'bag | !trill!a16 |
!f!{ga}g4gdgb d'bgb c'a^fa | g4gdgb d'bgb c'a^fa | g4b4g4z4 :|
`
  });

  add({
    id: 'pachelbel-kanon',
    group: 'Klasik · zor',
    title: 'Pachelbel · Kanon',
    tip: 'Baştaki uzun sesleri düz ve sakin tut; hızlı notalar başlayınca tempoyu değiştirme. Önce yarı hızda çalış, hızlı ölçüleri Döngü ile ayrı ayrı tekrarla.',
    abc: String.raw`X:1
T:Pachelbel · Kanon
C:Johann Pachelbel (1653–1706) · 3 keman ve bas için Kanon, P. 37
M:4/4
L:1/16
Q:1/4=54
K:F
% Kaynak: Mutopia Project, "Canon per 3 Violini e Basso", IMSLP'deki baskıdan, dizen Michael Fischer v. Mollard,
% lisans: CC BY 4.0 (https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=2047).
% 1. kemanın 3-22. ölçüleri: temanın dörtlüklerden otuzikiliklere hızlanan en ünlü bölümü; bas ve öbür kemanlar yok.
% Kapanış için 23. ölçünün ilk notası (Fa) bir ölçü uzatıldı.
% Asıl ton re majör; alto flüte oturması için bir küçük üçlü tiz, fa majöre aktarıldı. Flütün altında kalan üç nota
% (6. ve 12. ölçüdeki Re, 9. ölçüdeki Mi) bir oktav tiz yazıldı.
% Notalar kaynağın MIDI'siyle nota nota karşılaştırıldı.
!p!a4 g4 f4 e4 | d4 c4 d4 e4 | f4 e4 d4 c4 | B4 A4 B4 G4 |
F2A2c2B2 A2F2A2G2 | F2d2F2c2 B2d2c2B2 | A2F2G2e2 f2a2c'2c2 | d2B2c2A2 F2f2 f3e |
!mf!fefF ecGA Ffed eac'd' | bagb agfe dcBA GBAG | FGAB cGcB AdcB cBAG | Fdde fedc BAGd cdcB |
A2a2 g4 z2f2 a4 | d'4 c'4 d'4 e'4 | f'2f2 e4 z2d2 f4 | f6 f2 f2b2g2c'2 |
!f!c'a/b/c'a/b/ c'/c/d/e/f/g/a/b/ af/g/aA/B/ c/d/c/B/c/A/B/c/ | Bd/c/BA/G/ A/G/F/G/A/B/c/d/ Bd/c/de/f/ c/d/e/f/g/a/b/c'/ |
af/g/ag/f/ g/e/f/g/a/g/f/e/ fd/e/fF/G/ A/B/A/G/A/f/e/f/ | df/e/dc/B/ c/B/A/B/c/d/e/f/ df/e/fe/d/ e/f/g/f/e/f/d/e/ | f16 |]
`
  });

  add({
    id: 'rahmaninov-vokaliz',
    group: 'Klasik · zor',
    title: 'Rahmaninov · Vokaliz (Op. 34 No. 14)',
    tip: 'Sözsüz bir şarkıdır: küçük notalar süs değil, ezginin parçasıdır. Ölçü yer yer iki vuruşa iner, saymayı sürdür. Cümleler uzundur: aralarını önceden işaretle.',
    abc: String.raw`X:1
T:Rahmaninov · Vokaliz (Op. 34 No. 14)
C:Sergey Rahmaninov (1873–1943) · 1915
M:4/4
L:1/8
Q:1/4=48
K:Gm
% Kaynak: MuseScore, keman ve piyano (5303491), CC0; PDMX arşivi: https://zenodo.org/records/15571083.
% Eserin bütünü, bestecinin tekrarlarıyla. Kaynakta mi minör, asıl ton do diyez minör; burada sol minör. Ayrı bir dizgiyle (MuseScore 6212249,
% CC0) nota nota karşılaştırıldı: 199 notanın 198'i aynı.
|: z3 !mp!(b/a/ b3) (g/a/ | [M:2/4]ba/g/ af/g/) | [M:4/4]a4- a(g/f/ ge/f/) | g4- g(f/e/ d3/2c/) |
(d3/2e/ d2- d/)(e/g/b/) (c'3/2d'/) | (b3 _a) g2 (!trill!^f2 | g4) z (g2 f) | =e4- e(e fg) |
(gf/g/) a2- a(d/=e/ fg/a/) | =b4- b(^g ab) | (=ba/b/) c'2- c'(b ag) | a3 (g/^f/ g3) (d/=e/ |
^fg/a/) b2- b(a g=f) | (f=e/f/) g2- g(f/e/ fc/d/) | (=ef/g/) _a2- a(g f_e) | d4 (^c3 g) |
[M:2/4](a3/2g/) (f/g/=e) |1 [M:4/4]d8 :|2 [M:4/4]d4 z (a2 g) |: (^f2 a2- a) (a2 g) |
(^f2 a2- a)(b ag) | (fg af) !p!(d2- d/=e/^f/c'/ | b4) z (b2 a) | (g2 b2- b)(b ag/f/) |
(g2 b2- b)(c' ba) | (ga bg) e2- e/(f/g/b/) | c'4 (d3 c') | d'6 c'2 |
(=ba/b/) c'2- c'(_b ag) | (^f=f/^f/) g2- g (=f2 e) | [M:2/4]!p!(d3/2c/) (Bc/A/) |1 [M:4/4]G4 z !pp!(a2 g) :|2 [M:4/4]G4 z2 !p!(Bc) |
[M:2/4](dc/d/) (ed/e/) | [M:4/4]f3 (e/f/ g2) a2 | (b3 c') d'4- | d'e' !>!f'!>!g' (e'd') (c'b/c'/) |
(d'3 c') b2 (!trill!a2 | g8-) | [M:2/4]g4 | [M:4/4]!fermata!g8 |]
`
  });

  add({
    id: 'villoldo-el-choclo',
    group: 'Klasik · zor',
    title: 'Villoldo · El Choclo (tango)',
    tip: 'Ağır bir tango: ölçüde iki vuruş say, onaltılıkları kısa ve net çal. Vuruş başındaki hızlı üçlemeleri önce yavaş çalış. Ortada ezgi minörden majöre geçer.',
    abc: String.raw`X:1
T:Villoldo · El Choclo (tango)
C:Ángel Villoldo (1861–1919) · tango, 1905
M:2/4
L:1/16
Q:1/4=66
K:Dm
% Kaynak: "El Choclo, le vrai tango argentin", piyano için, E. Wende & Co., Varşova 1910, plaka E 978 W
% (https://archive.org/details/jbc.bj.uj.edu.pl.NDIGMUZ035222; telif süresi dolmuş). Sağ elin ezgisi alındı, sol el alınmadı;
% çift seslerin yalnız üst sesi yazıldı. Eserin kendi tonunda: re minör / re majör. Piyano bağları yazılmadı; baştan alınan ilk bölüm
% (D.C.) açık yazıldı. PDMX 5985408 (CC0) ile üç bölümün 300 notası karşılaştırıldı: perde ve süreler aynı. Uygulamadaki mandolin parçasından bu tona taşındı; taşırken her nota ve süre programla karşılaştırıldı.
!f!AAB |
BAAd dffb | (3bc'ba2 zaad' | d'aaf fggf | (3fgfe2 zAAB |
BAA^c ceeb | (3bc'ba2 za^ga | e'^c'^c'a aggf | (3efed2 zAAB |
BAAd dffb | (3bc'ba2 zaad' | d'aa^f faac' | (3c'd'c'b2 zBBb |
baag gffe | (3efedd dfed | (3ded^ce egfe | d2z2 zc=Bc |:
!ff!!>!bb2b c'ba^g | !>!ba2e gfed | !>!fe2B edc=B | !>!d2!>!c2 z!p!A^GA |
gg2g agfe | g2f4(3fgf | ed^cd efg^g |1 !f!a2z2 zc=Bc :|2 a2z2 zAa^f ||
[K:D]dAzf dAdf | (3gage2 zAge | cAzc Aceg | (3fgfd2 zAfe |
^dB^AB cdef | (3abag2 ze^de | (3f^gfe2 zded | (3dedc2 zAaf |
dAza dAdf | (3gage2 zAge | cAzc Aceg | (3fgfd2 zAfe |
^dB^AB cdef | (3abag2 zBgf | {fg}fe^de B=dce | d2z2 zAA_B ||
[K:Dm]BAAd dffb | (3bc'ba2 zaad' | d'aaf fggf | (3fgfe2 zAAB |
BAA^c ceeb | (3bc'ba2 za^ga | e'^c'^c'a aggf | (3efed2 zAAB |
BAAd dffb | (3bc'ba2 zaad' | d'aa^f faac' | (3c'd'c'b2 zBBb |
baag gffe | (3efedd dfed | (3ded^ce egfe | d4 z4 |]
`
  });

  add({
    id: 'nese-ye-ovgu',
    group: 'Melodiler',
    title: 'Neşeye Övgü',
    tip: 'Ezgi neredeyse hep komşu notalarla yürür; dörtlükleri eşit ve sakin çal. 4., 8. ve 16. ölçülerde noktalı notayı tam say, ardından gelen kısa notayı aceleye getirme.',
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
    tip: 'Her ölçü iki kez gelir: ilkini güçlü, ikincisini yankı gibi hafif çal. 5. ve 6. ölçülerdeki sekizlikleri eşit tut; hızı onlara göre seç.',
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

  // The steps teach the recorder's fingers; the other instruments have their own (lessons.js).
  for (const s of songs) if (s.group === 'Adım adım') s.instrument = 'alto';

  // The recorder's groups, and those of the other instruments, whose own pieces come before what they share with it.
  const GROUPS = ['Marşlar', 'Adım adım', 'Klasik · kolay', 'Klasik · orta', 'Klasik · zor', 'Melodiler'];
  const OWN_GROUPS = ['Adım adım', 'Marşlar', 'Dünya marşları', 'Kolay parçalar', 'Orta parçalar', 'Zor parçalar', 'Ünlü ezgiler'];
  // Which of the songs above suit another instrument as well: ids by the instrument's (its own song file says them).
  const shared = {};
  // For an instrument that takes over every one of them, how each stands in its list: a function of the song.
  const whole = {};

  // Sentences that hold for the recorder only: its fingers and holes, the steps of its course, and notes by the names they
  // have in its key.
  const RECORDER = /Adım \d|delik|deliğ|parma[kğ]|kapalı|kapan|kapat|çatal|üfle|(?:^|[^A-Za-zÇĞİÖŞÜçğıöşü])(?:Do|Re|Mi|Fa|Sol|La|Si)(?![a-zçğıöşü])/;
  // And those that only a wind player can follow.
  const BREATH = /nefes|(?:^|\s)dil|"tu/i;
  /**
   * What the advice of a song of the recorder says to a player of another instrument: its other sentences. Where they are
   * too few to help, the song has an advice of its own for all of them (tipOther), without breath, tongue and fingers.
   */
  function adviceFor(instrument, song) {
    const plucked = instrument === 'mandolin' || instrument === 'guitar';
    const rest = (song.tip || '').replace(/([.!?])\s+(?=[A-ZÇĞİÖŞÜ"])/g, '$1\n').split('\n')
      .filter((sentence) => !RECORDER.test(sentence) && !(plucked && BREATH.test(sentence))).join(' ');
    return rest.length < 40 && song.tipOther ? song.tipOther : rest;
  }

  /**
   * The songs for an instrument, in the order of its list. The melodies of this file are the recorder's; another
   * instrument has its own pieces and takes over the marches and tunes that suit it. The piano and the guitar, which
   * play more than a melody, have a version of their own of every march and take over nothing. The soprano recorder has
   * all of the alto's.
   */
  function songsFor(instrument) {
    const mine = songs.filter((s) => s.instrument === instrument);
    const common = songs.filter((s) => !s.instrument);
    if (instrument === 'alto') return songs.filter((s) => !s.instrument || s.instrument === instrument);
    if (whole[instrument]) return mine.concat(common.map(whole[instrument]));
    if (!shared[instrument]) return mine.concat(common);
    const taken = shared[instrument].map((id) => common.find((s) => s.id === id)).filter(Boolean)
      .map((s) => Object.assign({}, s, { group: s.group === 'Marşlar' ? 'Marşlar' : 'Ünlü ezgiler', tip: adviceFor(instrument, s) }));
    const all = mine.concat(taken);
    return OWN_GROUPS.flatMap((g) => all.filter((s) => s.group === g));
  }

  function share(instrument, ids) {
    shared[instrument] = ids;
  }

  function shareAll(instrument, forIt) {
    const made = new Map();
    whole[instrument] = (s) => {
      if (!made.has(s)) made.set(s, forIt(s));
      return made.get(s);
    };
  }

  BF.library = { songs, add, songsFor, shared, share, shareAll, groups: GROUPS, ownGroups: OWN_GROUPS };
})(typeof window !== 'undefined' ? window : globalThis);

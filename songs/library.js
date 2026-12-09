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

  add({
    id: 'amalimiz-efkarimiz',
    group: 'Marşlar',
    title: 'Amalimiz Efkarımız',
    tip: 'Hicaz makamında bir marş: Mi♭ ile Fa♯ arasındaki geniş aralığı temiz çal. Hızlı son bölümü önce yavaş çalış.',
    abc: String.raw`X:1
T:Amalimiz Efkarımız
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
    id: 'neside-i-zafer',
    group: 'Marşlar',
    title: 'Neşide-i Zafer Marşı',
    tip: 'Hicazkâr makamında bir marş: çatal parmaklı Re♭ çok sık geçer. Re♭–Mi ve Sol♭–La arasındaki geniş aralıkları önce yavaş çalış.',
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
    id: 'alay-marsi',
    group: 'Marşlar',
    title: 'Alay Marşı',
    tip: 'Noktalı ritmi canlı çal: kısa notayı uzun tutma, bir sonraki vuruşa yasla. B bölümü tiz Do ve Re\'ye çıkar; başparmak deliğini yarım aç ve bu geçişleri önce yavaş çalış.',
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

  // Famous melodies that suit the alto, easiest first, then pieces written for it (Händel's Op. 1 sonatas,
  // Marcello). Notes come from public-domain editions, never from memory; each tune names its source.
  add({
    id: 'brahms-ninni',
    group: 'Klasik eserler',
    title: 'Brahms · Ninni (Wiegenlied)',
    tip: 'Ninni gibi yumuşak ve bağlı çal: az nefes ver, dili "du" diye hafif kullan; en pes Fa\'da bütün delikleri sıkıca kapat.',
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
    id: 'greensleeves',
    group: 'Klasik eserler',
    title: 'Greensleeves',
    tip: 'Do♯ ile Si♮ çatal parmaklı notalar; Do♯–Si–Do♯ geçişini önce tek başına yavaş çalış. Nakaratın başındaki tiz Do, Si ve La notalarında başparmak deliği yarım açık kalsın.',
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
    id: 'mozart-nachtmusik',
    group: 'Klasik eserler',
    title: 'Mozart · Eine kleine Nachtmusik',
    tip: 'Açılıştaki Do–Sol sıçramalarını kısa ve net bir "tu" ile çal. Otuz ikilik dönüşleri önce tek başına ve yavaş çalış.',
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
% çalınsın diye beşli pes, do majöre aktarıldı. 6. ve 8. ölçüdeki dönüş otuz ikilik notalarla yazıldı;
% 9-10. ölçüdeki apojyatürler süs notası. Notalar kaynağın MIDI'siyle nota nota karşılaştırıldı.
!f!c4 z2 G2 c4 z2 G2 | c2G2 c2e2 g4 z4 | f4 z2 d2 f4 z2 d2 | f2d2 B2d2 G4 z4 |
c2 z2 c6 (e2 d2) .c2 | (d/c/d/c/ B2) B6 (d2 f2) .B2 | (d2 c2) c6 (e2 d2) .c2 | (d/c/d/c/ B2) B6 (d2 f2) .B2 |
.c2 .c2 {c}(B2 AB) .c2 .c2 {e}(d2 cd) | .e2 .e2 {g}(f2 ef) g4 z4 |]
`
  });

  add({
    id: 'petzold-menuet',
    group: 'Klasik eserler',
    title: 'Petzold · Menuet (BWV Anh. 114)',
    tip: 'Sekizlikleri dille eşit "tu-tu" diye ayır. İkinci bölümün başındaki tiz Mi, Do ve Re notalarında başparmak deliği hep yarım açık kalsın, nefesi biraz artır.',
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
    id: 'bach-air',
    group: 'Klasik eserler',
    title: 'Bach · Air (BWV 1068)',
    tip: 'Uzun notalarda nefesi sonuna kadar eşit ver ki ses düşmesin. Otuz ikilik notaları önce yarı hızda çalış.',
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
    id: 'beethoven-fur-elise',
    group: 'Klasik eserler',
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
    id: 'handel-hwv369-larghetto',
    group: 'Klasik eserler',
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
    id: 'handel-hwv369-siciliana',
    group: 'Klasik eserler',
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
    id: 'handel-hwv360-larghetto',
    group: 'Klasik eserler',
    title: 'Händel · Larghetto (HWV 360)',
    tip: 'Otuz ikilikleri hızlı değil yumuşak çal; önce yarı hızda dörtlük vuruşa oturt, sonra hızlan.',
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
    id: 'handel-hwv360-andante',
    group: 'Klasik eserler',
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
    id: 'handel-hwv365-larghetto',
    group: 'Klasik eserler',
    title: 'Händel · Larghetto (HWV 365)',
    tip: 'Süslü otuz ikilik geçitleri önce tek tek, yavaş çalış; Si\'nin çatal parmağına önceden hazırlan.',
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
    id: 'handel-hwv365-gavot',
    group: 'Klasik eserler',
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
    id: 'marcello-ciaccona',
    group: 'Klasik eserler',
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

  BF.library = { songs, add, groups: ['Marşlar', 'Adım adım', 'Klasik eserler', 'Melodiler'] };
})(typeof window !== 'undefined' ? window : globalThis);

/*
 * BlokFlüt — pieces for the classical guitar: the melody in the voice M and the bass in B, written an octave above the sound; !s1! to !s6!
 * before a note is the string it asks for (score.js takes that out before the score is drawn).
 *
 * Only works whose composers and arrangers died in or before 1955, or old folk tunes; where the notes come from, who set
 * them and under which licence stands in each piece's "% Kaynak" lines and in songs/LICENSES.md. They are written as the
 * instrument's player reads them and are never moved to fit it. Format: see library.js.
 */
(function (root) {
  'use strict';
  const BF = root.BF;
  const add = (song) => BF.library.add(Object.assign({ instrument: 'guitar' }, song));

  add({
    id: 'gitar-mars-osman-pasa',
    group: 'Marşlar',
    title: 'Osman Paşa Marşı (Plevne Marşı)',
    tip: 'Her ölçü başparmağının bir bas sesiyle başlar; o ses çınlarken üstteki akor notalarını ardından çal. Kararda bas Do-La-Mi diye iner: üç vuruşu eşit say.',
    abc: String.raw`X:1
T:Osman Paşa Marşı (Plevne Marşı)
C:Miralay Mehmet Ali Bey (1825–1895) · Plevne savunması, 1877 · gitar düzenlemesi
M:3/4
L:1/16
Q:1/4=92
%%score (M A B)
V:M clef=treble stem=up
V:A clef=treble stem=down
V:B clef=treble stem=down
K:E phr
% Kaynak: ezgi, uygulamanın kitaplığındaki "Osman Paşa Marşı (Plevne Marşı)" (osman-pasa-marsi) ile aynıdır. Onun kaynağı: basılı
% nota "Plevne Marşı, Beste: Mehmet Ali bey, Con tristezza"; yayımlandığı yer: E. S. Avlar, Çukurova Üniversitesi
% İlahiyat Fakültesi Dergisi 21/2 (2021), s. 796, https://dergipark.org.tr/tr/download/article-file/1965374
% Telif: Mehmet Ali Bey 1895'te öldü; besteyi Dikran Çuhacıyan'a (ö. 1898) veren kaynaklar da var, o durumda da serbest.
% Düzenleme: BlokFlüt için yazıldı; bas ve ara sesler yenidir, başka bir düzenlemeden alınmadı.
% Ton: kitaplıkta karar la, burada karar mi (Kürdî); yazılan nota kitaplıktakinden 5 yarım ses pes. Gitar, yazılandan bir oktav
% pes duyulur.
% Makama uygun olsun diye bölümler üçlüsüz, açık beşliyle (Mi-Si) biter.
% Denetim: ezgi, tekrar işaretleriyle birlikte, kitaplıktakiyle nota nota karşılaştırıldı (68 nota, hepsi aynı). Eşlik, tel, perde
% ve
% parmak olarak bir betikle baştan sona denendi: bir telde tek ses, en çok dört perde açıklık, her ses yazıldığı süre boyunca
% tutulabiliyor.
[V:M] |: ABcB A4 e4 | d2c2 B3A G4 | A2B2 c3B A4 | G2A2 GFFE E4- |
[V:A] |: x4 E4 [Ac]4 | x8 [B,D]4 | x12 | x12 |
[V:B] |: A,12 | B,4 G,8 | F,4 A,8 | C4 A,4 E,4 |
[V:M] E8 z4 :|
[V:A] x12 :|
[V:B] B,4 E,8 :|
% 1. bölüm
[V:M] |: d2e2 e4 e4 | d2e2 f3e e4 | d2e2 f3e e2d2 | d2e2 dccB B4 :|
[V:A] |: x4 [Ac]4 [Ac]4 | x4 A4 [Ac]4 | x4 A4 x4 | x8 [EG]4 :|
[V:B] |: A,12 | A,4 D4 A,4 | A,4 D4 G,4 | C4 A,4 E,4 :|
% 2. bölüm
[V:M] |: B2c2 A4 e4 | d2c2 B3A G4 | A2B2 c3B B2A2 | G2A2 GFFE E4 :|
[V:A] |: x4 E4 [Ac]4 | x8 [B,D]4 | x12 | x8 B,4 :|
[V:B] |: A,12 | B,4 G,8 | F,4 A,8 | C4 A,4 E,4 :|
`
  });

  add({
    id: 'gitar-mars-sivastopol',
    group: 'Marşlar',
    title: 'Sivastopol Marşı',
    tip: 'Bütün baslar boş tellerdir: Re, La ve kalın Mi; sol elin yalnız ezgiyi düşünür. Girişteki on altılıklarda sağ elinin işaret ve orta parmağını sırayla kullan, bası yalnız vuruş başlarında çal.',
    abc: String.raw`X:1
T:Sivastopol Marşı
C:Rifat Bey (1820–1888) · Kırım Savaşı, 1854-55 · gitar düzenlemesi
M:2/4
L:1/16
Q:1/4=84
%%score (M A B)
V:M clef=treble stem=up
V:A clef=treble stem=down
V:B clef=treble stem=down
K:A
% Kaynak: ezgi, uygulamanın kitaplığındaki "Sivastopol Marşı" (sivastopol-marsi) ile aynıdır. Onun kaynağı: "Sivastopol Önünde",
% makamı rast; Şamlı Selim, Risale-i Musiki, 16. sayı (İstanbul, 1928 öncesi); fotoğrafı "Beşikten
% Mektebe, Mektepten Sefere…", İstanbul Üniversitesi OMAR (2021), s. 90,
% https://cdn.istanbul.edu.tr/statics/osmanlimuzigi.istanbul.edu.tr/wp-content/uploads/2022/04/Besikten_Mektebe-kapak_ve_ic_sayfalar.pdf
% Telif: Rifat Bey 1888'de öldü. Ezgi serbest.
% Düzenleme: BlokFlüt için yazıldı; bas ve ara sesler yenidir, başka bir düzenlemeden alınmadı.
% Ton: kitaplıkta do majör, burada la majör (Rast); yazılan nota kitaplıktakinden 3 yarım ses pes. Gitar, yazılandan bir oktav pes
% duyulur.
% Denetim: ezgi, tekrar işaretleriyle birlikte, kitaplıktakiyle nota nota karşılaştırıldı (138 nota, hepsi aynı). Eşlik, tel,
% perde ve
% parmak olarak bir betikle baştan sona denendi: bir telde tek ses, en çok dört perde açıklık, her ses yazıldığı süre boyunca
% tutulabiliyor.
[V:M] |: dcde dedc | cBcd cdcB | BABc BcBA | ABcd ede2 |
[V:A] |: x8 | x8 | x8 | x8 |
[V:B] |: D4 A,4 | A,4 E,4 | E,4 E,4 | A,8 |
[V:M] dcde dedc | cBcd cdcB | BABc BcBA | A2AA A2A2 :|
[V:A] x8 | x8 | x8 | E4 E4 :|
[V:B] D4 A,4 | A,4 E,4 | E,4 E,4 | A,4 E,4 :|
% 1. dize, iki kez
[V:M] |: z2AA A2A2 | B2AB c4 | dedc B2d2 | c3d cBA2 |
[V:A] |: x8 | x6 [EA]2 | x8 | x8 |
[V:B] |: A,4 E,4 | E,4 A,4 | D4 E,4 | A,4 E,2A,2 |
[V:M] z2AA A2A2 | B2AB c4 | dedc B2d2 | c3d cBA2 |
[V:A] x8 | x6 [EA]2 | x8 | x8 |
[V:B] A,4 E,4 | E,4 A,4 | D4 E,4 | A,4 E,2A,2 |
% 2. dize, iki kez; arada bir çalgı ölçüsü
[V:M] z2dd d2c2 | BAAB c4 | A2Ac BAGB | ABcd ede2 |
[V:A] x8 | x6 [EA]2 | x8 | x8 |
[V:B] D4 A,4 | E,4 A,4 | A,4 E,4 | A,8 |
[V:M] z2dd d2c2 | BAAB c4 | A2Ac BAGB | A4 z4 :|
[V:A] x8 | x6 [EA]2 | x8 | x4 E4 :|
[V:B] D4 A,4 | E,4 A,4 | A,4 E,4 | A,8 :|
`
  });

  add({
    id: 'gitar-mars-ceddin-deden',
    group: 'Marşlar',
    title: 'Ceddin Deden (Eski Ordu Marşı)',
    tip: 'İlk iki ölçüde sol elin la minör akorunu tutar; ezgi susunca başparmağın 4. vuruşu tek başına çalar. Basların çoğu boş 5., 6. ve 4. teldir, onları elinle durdurma.',
    abc: String.raw`X:1
T:Ceddin Deden (Eski Ordu Marşı)
C:Ali Rıza Şengel (1879–1953) · 1914'te yeniden kurulan mehter için · gitar düzenlemesi
M:4/4
L:1/16
Q:1/4=100
%%score (M A B)
V:M clef=treble stem=up
V:A clef=treble stem=down
V:B clef=treble stem=down
K:Am
% Kaynak: ezgi, uygulamanın kitaplığındaki "Ceddin Deden (Eski Ordu Marşı)" (ceddin-deden) ile aynıdır. Onun kaynağı: "Eski Ordu
% Marşı, Beste: Ali Rıza Şengel"; MEB, Müzik Dersi 9. Sınıf Öğretmen Kılavuz Kitabı, s. 24 (R. Süer, Millî
% Marşlarımızdan Bir Demet, 1975, s. 20'den),
% https://tymm.meb.gov.tr/assets/pdf/muzik-dersi-9sinif-ogretmen-kilavuz-kitabi_20260930_183933_988.pdf
% Telif: Şengel 28 Eylül 1953'te öldü, koruma 2023 sonunda bitti. Ezgi serbest.
% Düzenleme: BlokFlüt için yazıldı; bas ve ara sesler yenidir, başka bir düzenlemeden alınmadı.
% Ton: kitaplıktaki gibi karar la; aktarım yok. Gitar, yazılandan bir oktav pes duyulur.
% İlk iki ölçünün dördüncü vuruşunda ezgi susar, bas mehterin davulu gibi sürer.
% Denetim: ezgi, tekrar işaretleriyle birlikte, kitaplıktakiyle nota nota karşılaştırıldı (78 nota, hepsi aynı). Eşlik, tel, perde
% ve
% parmak olarak bir betikle baştan sona denendi: bir telde tek ses, en çok dört perde açıklık, her ses yazıldığı süre boyunca
% tutulabiliyor.
[V:M] e4 e4 e4 z4 | e4 e4 e4 z4 | e2-ee e2f2 e2d2 c2e2 | d4 d4 dece d4 |
[V:A] [Ac]4 [Ac]4 [Ac]4 x4 | [Ac]4 [Ac]4 [Ac]4 x4 | x16 | A4 A4 x8 |
[V:B] A,4 E,4 A,4 E,4 | A,4 E,4 A,4 E,4 | A,4 E,4 A,4 C4 | D4 A,4 D4 A,4 |
[V:M] A4 f3e d8 |
[V:A] x12 A4 |
[V:B] D4 A,4 D4 A,4 |
[V:M] |: d3c e3d c3B A3B | c3d B3G A8 :|
[V:A] |: x16 | x12 E4 :|
[V:B] |: G,4 C4 A,4 E,4 | A,4 E,4 A,8 :|
% Söz
[V:M] |: A4 e3e e8 | d3e f3g e8 :| f3e d4 e3d c4 | f4 e3d d8 |
[V:A] |: x12 [Ac]4 | x12 [Ac]4 :| x16 | x12 A4 |
[V:B] |: A,4 A,4 E,4 A,4 | D4 D4 E,4 A,4 :| D4 G,4 C4 A,4 | D4 A,4 D4 A,4 |
[V:M] |: f4 e3d d8 | e3d c3B A4 d4 | d4 c3d B6 G2 | A3B c3B A8 :|
[V:A] |: x12 A4 | x16 | x16 | x12 E4 :|
[V:B] |: D4 A,4 D4 A,4 | C4 A,4 F,4 D4 | G,4 A,4 E,8 | A,4 E,4 A,8 :|
`
  });

  add({
    id: 'gitar-mars-sancak',
    group: 'Marşlar',
    title: 'Sancak Marşı',
    tip: 'Bas Sol, 6. telin 3. perdesindedir; başta ezginin Sol ve Si\'si boş tellerdir, sol elin yalnız bası tutar. Üçüncü bölümde bas ezgiyle birlikte adım adım yürür, onu ayrı çalış.',
    abc: String.raw`X:1
T:Sancak Marşı
C:İzzettin Hümayi Elçioğlu (1876–1950) · Rast, "Ertuğrul'un ocağında uyandın" · gitar düzenlemesi
M:2/4
L:1/8
Q:1/4=96
%%score (M A B)
V:M clef=treble stem=up
V:A clef=treble stem=down
V:B clef=treble stem=down
K:G
% Kaynak: ezgi, uygulamanın kitaplığındaki "Sancak Marşı" (sancak-marsi) ile aynıdır. Onun kaynağı: "Rast, Sancak Marşı, Müzik:
% İzzettin Bey", elle yazılmış tek sesli nota (İstanbul Radyosu'ndan); B. Usta, "Mehter Musikisi, Bestekar Mehterler ve Türk
% Müziğine Katkıları" (yüksek lisans tezi, Hacettepe Üniversitesi, 2020),
% Ek 1, s. 152, https://openaccess.hacettepe.edu.tr/bitstreams/fcde70a1-a5f9-4e61-8518-0d151c36e446/download
% Telif: Besteci 3 Ekim 1950'de öldü. Ezgi serbest.
% Düzenleme: BlokFlüt için yazıldı; bas ve ara sesler yenidir, başka bir düzenlemeden alınmadı.
% Ton: kitaplıktaki gibi sol (Rast); aktarım yok. Gitar, yazılandan bir oktav pes duyulur.
% Denetim: ezgi, tekrar işaretleriyle birlikte, kitaplıktakiyle nota nota karşılaştırıldı (129 nota, hepsi aynı). Eşlik, tel,
% perde ve
% parmak olarak bir betikle baştan sona denendi: bir telde tek ses, en çok dört perde açıklık, her ses yazıldığı süre boyunca
% tutulabiliyor.
[V:M] GB GB | GG G2 | GB GB | G/A/B/c/ d2 |
[V:A] x4 | [B,D]2 [B,D]2 | x4 | x3 [DG] |
[V:B] G,2 D2 | G,2 G,2 | G,2 D2 | G,2 G,2 |
[V:M] dg2 f | ed cB | A=f2 e | dc BA |
[V:A] x4 | x4 | x4 | x4 |
[V:B] G,2 D2 | C2 G,2 | D2 C2 | G,2 D2 |
[V:M] B/c/B/A/ Bc | dd/c/ B/A/G | AB cB/A/ | GG G2 :|
[V:A] x4 | x4 | x4 | [B,D]2 [B,D]2 :|
[V:B] G,2 E,2 | G,2 E,2 | A,2 D2 | G,2 G,2 :|
[V:M] zG2 A | B2 c2 | d2 d>c | B>A G2 |
[V:A] x4 | x4 | x4 | x3 [B,D] |
[V:B] G,2 D2 | G,2 A,2 | B,2 D2 | G,2 G,2 |
[V:M] g>f ef | g2- g2 |
[V:A] x4 | x[GB] x[GB] |
[V:B] E,2 D2 | G,2 D2 |
[V:M] |: d2 g2 | =f>e d2 | d2 d>c | B>A GA |
[V:A] |: x4 | x4 | x4 | x4 |
[V:B] |: G,2 B,2 | D2 G,2 | G,2 D2 | G,2 E,2 |
[V:M] B>A AG |1 G/A/B/c/ d2 :|2 G2- G2 |
[V:A] x4 |1 x3 [DG] :|2 x[B,D] x2 |
[V:B] A,2 D2 |1 G,2 G,2 :|2 G,2 D2 |
[V:M] |: d2 d>^c | B>A G2 | d2 e2 | =f>e d2 |
[V:A] |: x4 | x4 | x4 | x4 |
[V:B] |: B,2 A,2 | G,2 E,2 | B,2 C2 | D2 G,2 |
[V:M] g>f ef | g2- g2 :|
[V:A] x4 | x[GB] x[GB] :|
[V:B] E,2 D2 | G,2 D2 :|
[V:M] |: d2 g2 | =f>e d2 | d2 d>c | B>A GA |
[V:A] |: x4 | x4 | x4 | x4 |
[V:B] |: G,2 B,2 | D2 G,2 | G,2 D2 | G,2 E,2 |
[V:M] B>A AG |1 G/A/B/c/ d2 :|2 G2- !fermata!G2 |]
[V:A] x4 |1 x3 [DG] :|2 x2 [B,D]2 |]
[V:B] A,2 D2 |1 G,2 G,2 :|2 G,4 |]
`
  });

  add({
    id: 'gitar-mars-ey-sanli-ordu',
    group: 'Marşlar',
    title: 'Ey Şanlı Ordu',
    tip: 'Basların çoğu boş La ve kalın Mi telidir: her vuruşa bir bas, başparmağın hiç durmasın. Dördüncü bölümde mi majör akorunu bütün olarak bas ve ezgiyi 1. telde duyur.',
    abc: String.raw`X:1
T:Ey Şanlı Ordu
C:Muallim İsmail Hakkı Bey (1865–1927) · rast makamında mehter marşı · gitar düzenlemesi
M:2/4
L:1/16
Q:1/4=100
%%score (M A B)
V:M clef=treble stem=up
V:A clef=treble stem=down
V:B clef=treble stem=down
K:A
% Kaynak: ezgi, uygulamanın kitaplığındaki "Ey Şanlı Ordu" (ey-sanli-ordu) ile aynıdır. Onun kaynağı: A. Kılıç, "Klasik Türk
% Müziği Bestekârları Tarafından Bestelenmiş Marşlar", Yegah Musicology Journal 7/4 (2024), Nota 1,
% https://dergipark.org.tr/tr/download/article-file/4358420
% Telif: Besteci 1927'de öldü. Ezgi serbest.
% Düzenleme: BlokFlüt için yazıldı; bas ve ara sesler yenidir, başka bir düzenlemeden alınmadı.
% Ton: kitaplıkta karar do, burada karar la (Rast); yazılan nota kitaplıktakinden 3 yarım ses pes. Gitar, yazılandan bir oktav pes
% duyulur.
% Denetim: ezgi, tekrar işaretleriyle birlikte, kitaplıktakiyle nota nota karşılaştırıldı (139 nota, hepsi aynı). Eşlik, tel,
% perde ve
% parmak olarak bir betikle baştan sona denendi: bir telde tek ses, en çok dört perde açıklık, her ses yazıldığı süre boyunca
% tutulabiliyor.
[V:M] |: A4 A4 | A3B c3d | e3d c3B | A3G F3E |
[V:A] |: E4 E4 | x8 | x8 | x8 |
[V:B] |: A,4 E,4 | A,4 A,4 | A,4 E,4 | F,4 B,4 |
[V:M] A4 A3A | A3B c3d | e3d c3B | A4 z4 :|
[V:A] E4 x4 | x8 | x8 | x4 E4 :|
[V:B] A,4 E,4 | A,4 A,4 | A,4 E,4 | A,8 :|
% 1. bölüm
[V:M] |: A4 A3A | A4 B4 | A4 G3F | G4 E4 |
[V:A] |: x8 | x6 [EG]2 | x8 | x8 |
[V:B] |: A,4 E,4 | A,4 E,4 | A,4 B,4 | E,4 B,4 |
[V:M] A4 A3B | c4 A4 | d4 c3B | c4 A4 :|
[V:A] x8 | x2[EA]2 x4 | x8 | x2[EA]2 x4 :|
[V:B] A,4 E,4 | A,4 F,4 | D4 E,4 | A,4 A,4 :|
% 2. bölüm
[V:M] |: c4 c3c | c4 A4 | d4 d3d | d4 B4 |
[V:A] |: x8 | x2[EA]2 x4 | x8 | x8 |
[V:B] |: A,4 E,4 | A,4 F,4 | D4 A,4 | D4 G,4 |
[V:M] e4 e3d | c3B A3B | c3B e3d | c4 A4 :|
[V:A] x8 | x8 | x8 | x2[EA]2 x4 :|
[V:B] A,4 A,4 | A,4 E,4 | A,4 E,4 | A,4 A,4 :|
% 3. bölüm
[V:M] |: A4 A3A | A4 B4 | A4 G3F | G4 E4 |
[V:A] |: x8 | x6 [EG]2 | x8 | x8 |
[V:B] |: A,4 E,4 | A,4 E,4 | A,4 B,4 | E,4 B,4 |
[V:M] A4 A3A | A4 B4 | A4 G3F | G4 E4 :|
[V:A] x8 | x6 [EG]2 | x8 | x8 :|
[V:B] A,4 E,4 | A,4 E,4 | A,4 B,4 | E,4 B,4 :|
% 4. bölüm
[V:M] |: d4 d3d | d4 B4 | e4 e3f | g4 e4 |
[V:A] |: x4 A4 | A4 x4 | [GB]4 [GB]4 | B4 [GB]4 |
[V:B] |: F,4 D4 | D4 E,4 | E,4 B,4 | E,4 E,4 |
[V:M] e4 d3c | c3B A3B | c3B e3d | c3B A4 :|
[V:A] x8 | x8 | x8 | x8 :|
[V:B] A,4 E,4 | A,4 E,4 | A,4 E,4 | E,4 A,4 :|
% Saz
[V:M] |: A4 A4 | A3B c3d | e3d c3B | A3G F3E |
[V:A] |: E4 E4 | x8 | x8 | x8 |
[V:B] |: A,4 E,4 | A,4 A,4 | A,4 E,4 | F,4 B,4 |
[V:M] A4 A3A | A3B c3d | e3d c3B | A4 z4 :|
[V:A] E4 x4 | x8 | x8 | x4 E4 :|
[V:B] A,4 E,4 | A,4 A,4 | A,4 E,4 | A,8 :|
`
  });

  add({
    id: 'gitar-mars-genc-osman',
    group: 'Marşlar',
    title: 'Genç Osman (Mehter Marşı)',
    tip: 'Ezgi neredeyse hep 2. teldedir: Si boş, Do♯ 2., Re 3. perde. Basların çoğu boş 4. ve 5. teldir; 6. telin 3. perdesindeki Sol\'e orta ya da yüzük parmağınla bas.',
    abc: String.raw`X:1
T:Genç Osman (Mehter Marşı)
C:Anonim · mehter marşı, sözü Kayıkçı Kul Mustafa'nın 17. yüzyıldaki destanından · gitar düzenlemesi
M:2/4
L:1/16
Q:1/4=92
%%score (M A B)
V:M clef=treble stem=up
V:A clef=treble stem=down
V:B clef=treble stem=down
K:Bm
% Kaynak: ezgi, uygulamanın kitaplığındaki "Genç Osman (Mehter Marşı)" (genc-osman) ile aynıdır. Onun kaynağı: "Genç Osman,
% müstear, nim sofyan, anonim", el yazısı tek sesli nota; B. Usta, "Mehter Musikisi, Bestekar Mehterler ve Türk Müziğine
% Katkıları" (yüksek lisans tezi, Hacettepe Üniversitesi, 2020),
% Ek 1, s. 158, https://openaccess.hacettepe.edu.tr/bitstreams/fcde70a1-a5f9-4e61-8518-0d151c36e446/download
% Telif: Ezgi kaynakta anonim; başka bir besteci adı bulunamadı. Ezgi serbest.
% Düzenleme: BlokFlüt için yazıldı; bas ve ara sesler yenidir, başka bir düzenlemeden alınmadı.
% Ton: kitaplıkta karar re, burada kaynaktaki gibi karar si; yazılan nota kitaplıktakinden 3 yarım ses pes. Gitar, yazılandan bir
% oktav pes duyulur.
% Eşlik Re ve Sol dem sesleriyle yürür; makamda Fa diyez olmadığı için baslarda da yoktur.
% Denetim: ezgi, tekrar işaretleriyle birlikte, kitaplıktakiyle nota nota karşılaştırıldı (175 nota, hepsi aynı). Eşlik, tel,
% perde ve
% parmak olarak bir betikle baştan sona denendi: bir telde tek ses, en çok dört perde açıklık, her ses yazıldığı süre boyunca
% tutulabiliyor.
[V:M] |: dcd2 dcd2 | dcd2 dcB2 | dcd2 dcd2 | dcd2 dcB2 |
[V:A] |: x8 | x8 | x8 | x8 |
[V:B] |: D4 A,4 | D4 G,4 | D4 A,4 | D4 G,4 |
[V:M] cde=f eddc | d3c dcB2 | cde=f eddc | d3c dcB2 :|
[V:A] x8 | x8 | x8 | x8 :|
[V:B] A,4 E,4 | D4 G,4 | A,4 E,4 | D4 G,4 :|
% Birinci dize
[V:M] c2d6- | d8 | c2d2 d2d2 | d2d2 d2e2 |
[V:A] x8 | x2A2 x2A2 | x8 | x8 |
[V:B] A,2D6 | D4 A,4 | A,4 D4 | D4 A,4 |
[V:M] =fedc dcB2 | d3d d2d2 | d2d2 d2d2 | cde2 dcB2 |
[V:A] x8 | x8 | x8 | x8 |
[V:B] D4 G,4 | D4 A,4 | G,4 D4 | E,4 G,4 |
[V:M] c4 B^AB2 |
[V:A] x8 |
[V:B] A,4 G,4 |
% Aranağme (saz)
[V:M] |: dcd2 dcd2 | dcd2 dcB2 | dcd2 dcd2 | dcd2 dcB2 |
[V:A] |: x8 | x8 | x8 | x8 |
[V:B] |: D4 A,4 | D4 G,4 | D4 A,4 | D4 G,4 |
[V:M] cde=f eddc | d3c dcB2 | cde=f eddc | d3c dcB2 :|
[V:A] x8 | x8 | x8 | x8 :|
[V:B] A,4 E,4 | D4 G,4 | A,4 E,4 | D4 G,4 :|
% İkinci dize
[V:M] c2d6- | d8 | c3d d2d2 | d2d2 d2e2 |
[V:A] x8 | x2A2 x2A2 | x8 | x8 |
[V:B] A,2D6 | D4 A,4 | A,4 D4 | D4 A,4 |
[V:M] =fedc dcB2 | g3g g2g=f | =f2fe fed2 | cde2 dcB2 |
[V:A] x8 | [GB]4 [GB]4 | A4 A4 | x8 |
[V:B] D4 G,4 | G,4 D4 | D4 D4 | E,4 G,4 |
[V:M] c4 B^AB2 |]
[V:A] x8 |]
[V:B] A,4 B,4 |]
`
  });

  add({
    id: 'gitar-mars-ordunun-duasi',
    group: 'Marşlar',
    title: 'Ordunun Duası',
    tip: 'Başparmağın her vuruşta bir bas çalar; en çok geçen ikisi boş 6. tel ile 5. telin 2. perdesidir. Önce yalnız basları eşit say, sonra ezgiyi üstüne koy.',
    abc: String.raw`X:1
T:Ordunun Duası
C:Ali Rıfat Çağatay (1867–1935) · gitar düzenlemesi
M:4/4
L:1/16
Q:1/4=84
%%score (M B)
V:M clef=treble stem=up
V:B clef=treble stem=down
K:Em
% Kaynak: ezgi, uygulamanın kitaplığındaki "Ordunun Duası" (ordunun-duasi) ile aynıdır. Onun kaynağı: "Ordunun Duası, nihavend
% marş", elle çizilmiş tek sesli nota; B. Usta, "Mehter Musikisi, Bestekar Mehterler ve Türk Müziğine Katkıları" (yüksek lisans
% tezi, Hacettepe Üniversitesi, 2020), Ek 1, s. 163,
% https://openaccess.hacettepe.edu.tr/bitstreams/fcde70a1-a5f9-4e61-8518-0d151c36e446/download
% Telif: Besteci 1935'te öldü. Ezgi serbest.
% Düzenleme: BlokFlüt için yazıldı; bas ve ara sesler yenidir, başka bir düzenlemeden alınmadı.
% Ton: kitaplıkta sol minör, burada mi minör; yazılan nota kitaplıktakinden 3 yarım ses pes. Gitar, yazılandan bir oktav pes
% duyulur.
% Hız kitaplıkta 96 (kaynakta yazmıyor); iki sesli çalış için burada 84.
% Denetim: ezgi, tekrar işaretleriyle birlikte, kitaplıktakiyle nota nota karşılaştırıldı (123 nota, hepsi aynı). Eşlik, tel,
% perde ve parmak olarak bir betikle baştan sona denendi: bir telde tek ses, en çok dört perde açıklık, her ses yazıldığı süre
% boyunca tutulabiliyor.
[V:M] E3B B2c2 B2B2 c2^d2 | B4 c2^d2 e4 d2c2 |
[V:B] E,4 G,4 E,4 A,4 | G,4 A,4 E,4 B,4 |
[V:M] |: B3f e2f2 ^d3c B2e2 | ^d3c cdcB B4 z4 :| d3d d2d2 d3c B2e2 | d3c B2c2 e4 d2c2 |
[V:B] |: B,4 G,4 B,4 E,4 | B,4 A,4 B,4 B,4 :| G,4 D4 B,4 G,4 | B,4 G,4 C4 B,4 |
[V:M] c3c c2c2 B2B2 A2A2 | G4 F2E2 B4 z4 | A2B2 c2d2 B2A2 G2B2 | G3F E2^D2 E4 z4 |
[V:B] A,4 A,4 G,4 F,4 | E,4 A,4 B,4 B,4 | F,4 D4 G,4 E,4 | B,4 B,4 E,4 B,4 |
[V:M] e2e2 B2B2 B4 c2^d2 | B2B2 c2^d2 e4 z4 | f2e2 ^dcB2 c4 z4 | e2B2 c2e2 B4 z4 |
[V:B] E,4 G,4 E,4 A,4 | G,4 A,4 E,4 B,4 | B,4 B,4 A,4 E,4 | G,4 A,4 B,4 B,4 |
[V:M] c6 BA A6 G2 | B6 AG G6 F2 | B2G2 F2E2 B4 z4 | c6 BA A6 G2 |
[V:B] A,4 E,4 F,4 D4 | G,4 D4 B,4 B,4 | E,4 A,4 B,4 B,4 | A,4 E,4 F,4 D4 |
[V:M] B6 AG G4 F2E2 | B2G2 F2B2 E4 z4 |]
[V:B] G,4 D4 B,4 B,4 | B,4 B,4 E,4 z4 |]
`
  });

  add({
    id: 'gitar-mars-sehzade-suleyman',
    group: 'Marşlar',
    title: 'Şehzade Sultan Süleyman Marşı',
    tip: 'Her ölçüde iki bas vardır: Sol 6. telin 3. perdesinde, Re boş 4. teldir. Ezgi uzun bir seste dururken ortadaki sesleri hafifçe çal; çoğu boş teldir.',
    abc: String.raw`X:1
T:Şehzade Sultan Süleyman Marşı
C:Muallim Kâzım Uz (1873–1943) · gitar düzenlemesi
M:2/4
L:1/16
Q:1/4=84
%%score (M A B)
V:M clef=treble stem=up
V:A clef=treble stem=down
V:B clef=treble stem=down
K:G
% Kaynak: ezgi, uygulamanın kitaplığındaki "Şehzade Sultan Süleyman Marşı" (sehzade-suleyman-marsi) ile aynıdır. Onun kaynağı:
% "Şehzade Sultan Süleyman, Segâh - Nim Sofyan, Muallim Kazım Bey", elle yazılmış tek sesli nota; B. Usta, "Mehter Musikisi,
% Bestekar Mehterler ve Türk Müziğine Katkıları" (yüksek lisans tezi, Hacettepe Üniversitesi, 2020), Ek 1, s. 151,
% https://openaccess.hacettepe.edu.tr/bitstreams/fcde70a1-a5f9-4e61-8518-0d151c36e446/download
% Telif: Besteci 9 Ocak 1943'te öldü. Ezgi serbest.
% Düzenleme: BlokFlüt için yazıldı; bas ve ara sesler yenidir, başka bir düzenlemeden alınmadı.
% Ton: kitaplıktaki gibi, karar si (Segâh); yazılan nota kitaplıktakiyle aynı. Gitar, yazılandan bir oktav pes duyulur.
% Hız kitaplıkta 96 (kaynakta yazmıyor); iki sesli çalış için burada 84.
% Denetim: ezgi, tekrar işaretleriyle birlikte, kitaplıktakiyle nota nota karşılaştırıldı (89 nota, hepsi aynı). Eşlik, tel, perde
% ve parmak olarak bir betikle baştan sona denendi: bir telde tek ses, en çok dört perde açıklık, her ses yazıldığı süre boyunca
% tutulabiliyor.
[V:M] B3^A B3c | d6 z2 | (3d2e2d2 c2d2 | e6 z2 |
[V:A] x4 x4 | x2G2 x2G2 | x8 | x2[GB]2 x2[GB]2 |
[V:B] G,4 D4 | G,4 B,4 | G,4 F,4 | E,4 E,4 |
[V:M] e4 e2g2 | f3e d4 | B4 c3d | B6 z2 :|
[V:A] x8 | x8 | x8 | x2[DG]2 x2[DG]2 :|
[V:B] C4 E,4 | D4 F,4 | G,4 D4 | G,4 G,4 :|
[V:M] |: B3c d4 | d6 z2 | ^c3d e3d | d6 z2 |
[V:A] |: x8 | x2G2 x2G2 | x8 | x2A2 x2A2 |
[V:B] |: G,4 G,4 | G,4 B,4 | A,4 A,4 | D4 D4 |
[V:M] d2g2 g4 | d4 e4 | d3e d3c |1 B6 z2 :|
[V:A] x8 | x8 | x8 |1 x2[DG]2 x2[DG]2 :|
[V:B] B,4 G,4 | B,4 C4 | D4 D4 |1 G,4 G,4 :|
[V:M] [2 B4 e4 |
[V:A] [2 x8 |
[V:B] [2 G,4 E,4 |
[V:M] |: e3e e4 | e6 z2 | d3e f3e | d6 z2 |
[V:A] |: x8 | x2G2 x2G2 | x8 | x2A2 x2A2 |
[V:B] |: C4 G,4 | C4 C4 | D4 A,4 | D4 D4 |
[V:M] d3g g4 | d4 e4 | d3e d3c |1 B4 e4 :|
[V:A] x8 | x8 | x8 |1 x8 :|
[V:B] G,4 G,4 | B,4 C4 | D4 D4 |1 G,4 E,4 :|
[V:M] [2 B6 z2 |
[V:A] [2 x2[DG]2 x2[DG]2 |
[V:B] [2 G,4 G,4 |
[V:M] |: d3c B4 | d3c B4 | e3d e3g | f3e d4 |
[V:A] |: x8 | x8 | x8 | x8 |
[V:B] |: G,4 G,4 | G,4 D4 | C4 C4 | D4 D4 |
[V:M] g3f e3g | f3e d2d2 | B3B c2d2 | B6 z2 :|
[V:A] x8 | x8 | x8 | x2[DG]2 x4 :|
[V:B] E,4 C4 | D4 F,4 | G,4 D4 | G,4 G,4 :|
`
  });

  add({
    id: 'gitar-mars-genclik',
    group: 'Marşlar',
    title: 'Gençlik Marşı (Dağ Başını Duman Almış)',
    tip: 'Nakaratın ortasında ezgi 1. telde 7. ve 5. perdeye çıkar; bas orada boş 4. teldir, elini rahatça kaydır. Kıtada sol elin çoğu zaman sol majör ve do majör akorlarının içinde kalır: önce bu iki akoru bul.',
    abc: String.raw`X:1
T:Gençlik Marşı (Dağ Başını Duman Almış)
C:Felix Körling (1864–1937) · İsveç şarkısı "Tre trallande jäntor" · gitar düzenlemesi
M:2/4
L:1/16
Q:1/4=112
%%score (M A B)
V:M clef=treble stem=up
V:A clef=treble stem=down
V:B clef=treble stem=down
K:G
% Kaynak: ezgi, uygulamanın kitaplığındaki "Gençlik Marşı (Dağ Başını Duman Almış)" (genclik-marsi) ile aynıdır. Onun kaynağı:
% MEB, Müzik Dersi 9. Sınıf Öğretmen Kılavuz Kitabı, s. 99-100 (yalnız tek sesli ezgi okundu),
% https://tymm.meb.gov.tr/assets/pdf/muzik-dersi-9sinif-ogretmen-kilavuz-kitabi_20260930_183933_988.pdf
% Telif: Körling 8 Ocak 1937'de öldü. Türkçe sözler serbest değil (A. U. Elöve, ö. 1975), yazılmadı. Ezgi serbest.
% Düzenleme: BlokFlüt için yazıldı; bas ve ara sesler yenidir, başka bir düzenlemeden alınmadı.
% Ton: kitaplıktaki gibi sol majör; aktarım yok. Gitar, yazılandan bir oktav pes duyulur.
% Hız kitaplıkta 126; iki sesli çalış için burada 112.
% Denetim: ezgi, tekrar işaretleriyle birlikte, kitaplıktakiyle nota nota karşılaştırıldı (78 nota, hepsi aynı). Eşlik, tel, perde
% ve
% parmak olarak bir betikle baştan sona denendi: bir telde tek ses, en çok dört perde açıklık, her ses yazıldığı süre boyunca
% tutulabiliyor.
[V:M] |: g4 d3d | e4 d3^c | d8 | B4 z2B2 |
[V:A] |: x2[GB]2 x4 | x2[Gc]2 x4 | x2[DG]2 x2[DG]2 | x2[DG]2 x4 |
[V:B] |: G,4 B,4 | C4 G,4 | G,4 B,4 | G,4 D4 |
[V:M] d4 e2c2 | B4 c2A2 | G8- | G4 z2d2 |
[V:A] x2[DG]2 x4 | x2G2 x4 | x2[B,D]2 x2[B,D]2 | x2[B,D]2 x4 |
[V:B] G,4 C4 | D4 D4 | G,4 G,4 | G,4 F,4 |
[V:M] g4 f2g2 | f4 e2f2 | e8 | d4 z2e2 |
[V:A] x2[GB]2 x4 | x2A2 x4 | x2[A^c]2 x2[A^c]2 | x2A2 x4 |
[V:B] E,4 D4 | D4 A,4 | E,4 A,4 | D4 A,4 |
[V:M] f4 e2d2 | e4 A2A2 | d8- | d4 z4 |
[V:A] x2A2 x4 | x2[GB]2 x4 | x2A2 x2A2 | x8 |
[V:B] D4 B,4 | E,4 ^C4 | D4 A,4 | D4 C2A,2 |
% Nakarat
[V:M] G4 G3A | B6 d2 | G3F G3A | B4 z2d2 |
[V:A] x2[B,D]2 x4 | x2[DG]2 x4 | x8 | x2[DG]2 x4 |
[V:B] G,4 D4 | G,4 B,4 | G,4 D4 | G,4 B,4 |
[V:M] b4 a4 | g4 d4 | A3^G A3B | A4 z4 |
[V:A] x2G2 x4 | x2[GB]2 x4 | x8 | x8 |
[V:B] D4 D4 | G,4 B,4 | D4 A,4 | D4 C2B,2 |
[V:M] A4 A3B | c6 e2 | A3^G A3B | c4 z2e2 |
[V:A] x8 | x2[EA]2 x2[EA]2 | x8 | x2A2 x4 |
[V:B] A,4 E,4 | A,4 E,4 | D4 A,4 | D4 F,4 |
[V:M] a2g2 f2e2 | d2d2 e2f2 | g4 g3g | g4 z4 :|
[V:A] x8 | x8 | x2[GB]2 x4 | [GB]4 x4 :|
[V:B] D4 C4 | B,4 D4 | G,4 D4 | G,2D2 G,2z2 :|
`
  });

  add({
    id: 'gitar-mars-hos-gelisler-ola',
    group: 'Marşlar',
    title: 'Hoş Gelişler Ola',
    tip: 'Baslar baştan sona boş tellerdir: La, Mi ve Re; ölçüde dört kez, her üç sekizlikte bir. Bölüm sonunda 6. telin 4. perdesindeki Sol♯ seni yeniden La\'ya götürür.',
    abc: String.raw`X:1
T:Hoş Gelişler Ola
C:Anonim · Kars yöresi, Birinci Dünya Savaşı yıllarından karşılama marşı · gitar düzenlemesi
M:12/8
L:1/8
Q:3/8=100
%%score (M A B)
V:M clef=treble stem=up
V:A clef=treble stem=down
V:B clef=treble stem=down
K:A
% Kaynak: ezgi, uygulamanın kitaplığındaki "Hoş Gelişler Ola" (hos-gelisler-ola) ile aynıdır. Onun kaynağı: "Hoş Gelişler Ola,
% yöresi Kars, rast, nim çember", basılı tek sesli nota; B. Usta, "Mehter Musikisi, Bestekar Mehterler ve Türk Müziğine Katkıları"
% (yüksek lisans tezi, Hacettepe Üniversitesi, 2020),
% Ek 1, s. 159-160, https://openaccess.hacettepe.edu.tr/bitstreams/fcde70a1-a5f9-4e61-8518-0d151c36e446/download
% Telif: Notada besteci adı yok; K. Tatlısu Çağan (Milliyetçilik Araştırmaları Dergisi 8/1, 2026) savaş yıllarının anonim marşı
% sayıyor. Ezgi serbest.
% Düzenleme: BlokFlüt için yazıldı; bas ve ara sesler yenidir, başka bir düzenlemeden alınmadı.
% Ton: kitaplıkta do majör, burada la majör (Rast); yazılan nota kitaplıktakinden 3 yarım ses pes. Gitar, yazılandan bir oktav pes
% duyulur.
% Hız kitaplıkta noktalı dörtlük 112; iki sesli çalış için burada 100. 1924'ün sözleri yazılmadı.
% Denetim: ezgi, tekrar işaretleriyle birlikte, kitaplıktakiyle nota nota karşılaştırıldı (201 nota, hepsi aynı). Eşlik, tel,
% perde ve
% parmak olarak bir betikle baştan sona denendi: bir telde tek ses, en çok dört perde açıklık, her ses yazıldığı süre boyunca
% tutulabiliyor.
[V:M] e2d cBA e2d cBA | dAd zdf dfe dcB | c2c ece d2c cBA | BAB zBd c2B B2A |
[V:A] x12 | x12 | x12 | x12 |
[V:B] A,3 E,3 A,3 E,3 | D3 A,3 D3 E,3 | A,3 A,3 D3 A,3 | E,3 E,3 A,3 A,3 |
[V:M] AcB ABG AGA BBc | dAd zdf dfe dcB | c2c ece d2c cBA | BAB zBd c2B B2A |
[V:A] x12 | x12 | x12 | x12 |
[V:B] A,3 E,3 A,3 E,3 | D3 A,3 D3 E,3 | A,3 A,3 D3 A,3 | E,3 E,3 A,3 A,3 |
[V:M] AcB ABG AGF E3 |
[V:A] x12 |
[V:B] A,3 E,3 A,3 E,2G, |
% "Hoş gelişler ola"
[V:M] |: A2A c2B AGA B3 | A2c BcB AGF E3 :|
[V:A] |: x10 [EG]2 | x12 :|
[V:B] |: A,3 E,3 A,3 E,3 | A,3 E,3 A,3 E,2G, :|
[V:M] |: A2A c2B AGA B3 | A2c BcB AGF E3 :|
[V:A] |: x10 [EG]2 | x12 :|
[V:B] |: A,3 E,3 A,3 E,3 | A,3 E,3 A,3 E,2G, :|
% "Arş arş arş, ileri ileri"
[V:M] e3 e3 e3 z3 | e2d c2z e2d c2z | d3 d2f efe dcB | c3 c2e ded cBA |
[V:A] [Ac]3 [Ac]3 [Ac]3 x3 | x12 | xA2 x9 | x12 |
[V:B] A,3 E,3 A,3 E,3 | A,3 E,3 A,3 E,3 | D3 D3 A,3 E,3 | A,3 A,3 D3 A,3 |
[V:M] B2-B B2d cdc B2A | A2c BAG A3 z3 | d3 d2f efe dcB | c3 c2e cdc cBA |
[V:A] x12 | x7 E2 x3 | xA2 x9 | x12 |
[V:B] E,3 E,3 A,3 E,3 | A,3 E,3 A,6 | D3 D3 A,3 E,3 | A,3 A,3 E,3 A,3 |
[V:M] B2B B2d cdc B2A | A2c BAG A3 z3 |]
[V:A] x12 | x7 E2 x3 |]
[V:B] E,3 E,3 A,3 E,3 | A,3 E,3 A,6 |]
`
  });

  add({
    id: 'gitar-mars-cihadi-ekber',
    group: 'Marşlar',
    title: 'Cihad-ı Ekber Marşı (Mehter Marşı)',
    tip: 'Ezgide bir vuruşa üç nota düşer, bas o sırada tek nota çalar: üçlemeyi işaret ve orta parmakla sırayla çal, başparmağı yalnız vuruşun başına koy. Re boş 4. tel, La boş 5. teldir.',
    abc: String.raw`X:1
T:Cihad-ı Ekber Marşı (Mehter Marşı)
C:Muallim İsmail Hakkı Bey (1866–1927) · gitar düzenlemesi
M:4/4
L:1/8
Q:1/4=80
%%score (M B)
V:M clef=treble stem=up
V:B clef=treble stem=down
K:D
% Kaynak: ezgi, uygulamanın kitaplığındaki "Cihad-ı Ekber Marşı (Mehter Marşı)" (cihadi-ekber-marsi) ile aynıdır. Onun kaynağı:
% "Acemaşiran Cihadı Ekber Marşı", elle yazılmış tek sesli nota; B. Usta, "Mehter Musikisi, Bestekar Mehterler ve Türk Müziğine
% Katkıları" (yüksek lisans tezi, Hacettepe Üniversitesi, 2020), Ek 1, s. 146,
% https://openaccess.hacettepe.edu.tr/bitstreams/fcde70a1-a5f9-4e61-8518-0d151c36e446/download
% Telif: Besteci 1927'de öldü. Ezgi serbest.
% Düzenleme: BlokFlüt için yazıldı; bas ve ara sesler yenidir, başka bir düzenlemeden alınmadı.
% Ton: kitaplıkta fa majör, burada re majör; yazılan nota kitaplıktakinden 3 yarım ses pes. Gitar, yazılandan bir oktav pes
% duyulur.
% Hız kitaplıkta 96 (kaynakta yazmıyor); iki sesli çalış için burada 80.
% Denetim: ezgi, tekrar işaretleriyle birlikte, kitaplıktakiyle nota nota karşılaştırıldı (136 nota, hepsi aynı). Eşlik, tel,
% perde ve parmak olarak bir betikle baştan sona denendi: bir telde tek ses, en çok dört perde açıklık, her ses yazıldığı süre
% boyunca tutulabiliyor.
[V:M] d>A d>A d>e f2 | (3gfe (3dcB (3BcB A2 | d>A d>A d>e f2 | (3gfe (3dcB (3ABc d2 |
[V:B] D2 A,2 D2 A,2 | G,2 B,2 E,2 A,2 | F,2 A,2 D2 A,2 | G,2 B,2 C2 D2 |
[V:M] |: (3AGA (3BAG (3GFG (3AGF |1 (3FEF (3GFE D>B A2 :|2 (3FEF (3GFE D>D D2 |
[V:B] |: F,2 G,2 A,2 F,2 |1 F,2 A,2 B,2 D2 :|2 F,2 A,2 A,2 D2 |
[V:M] |: A2 B>c d4 | A2 B>c d4 | d2 c>d B4 | A>B c>B B4 |
[V:B] |: F,2 A,2 D2 A,2 | F,2 A,2 D2 A,2 | B,2 A,2 G,2 D2 | A,2 F,2 B,2 F,2 |
[V:M] d2 c>B A4 | B>A G>F E2 A2 | A2 G>A F3 D | E2 F>E D4 :|
[V:B] G,2 A,2 F,2 D2 | G,2 E,2 A,2 A,2 | F,2 A,2 B,2 B,2 | G,2 A,2 D2 A,2 :|
[V:M] |: A2 B>c d4 | e2 ^df e4 | d2 c>d B4 | A>B c>B B4 |
[V:B] |: F,2 A,2 D2 A,2 | E,2 B,2 E,2 B,2 | B,2 A,2 G,2 D2 | A,2 F,2 B,2 F,2 |
[V:M] d2 c>B A4 | B>A G>F E2 A2 | A2 G>A F3 D | E2 F>E D4 :|
[V:B] G,2 A,2 F,2 D2 | G,2 E,2 A,2 A,2 | F,2 A,2 B,2 B,2 | G,2 A,2 D2 A,2 :|
`
  });

  add({
    id: 'gitar-mars-gafil-ne-bilir',
    group: 'Marşlar',
    title: 'Gafil Ne Bilir (Mehter Marşı)',
    tip: 'Bas her vuruşta bir kez gelir ve ezginin altında yürür; 11. ölçüde Re–Si–La–Sol diye iner. Onu önce başparmağınla tek başına çal. Ortadaki bölümde Si♭ ile Do♯ arasındaki geniş adımı 3. ve 2. telde ayrıca çalış.',
    abc: String.raw`X:1
T:Gafil Ne Bilir (Mehter Marşı)
C:Muallim İsmail Hakkı Bey (1865–1927) · gitar düzenlemesi
M:4/4
L:1/16
Q:1/4=80
%%score (M B)
V:M clef=treble stem=up
V:B clef=treble stem=down
K:D
% Kaynak: ezgi, uygulamanın kitaplığındaki "Gafil Ne Bilir (Mehter Marşı)" (gafil-ne-bilir) ile aynıdır. Onun kaynağı:
% "Mehterhâne-i Hâkanî Marşı, makamı mahur, Muallim İsmail Hakkı Bey", basılı tek sesli nota; B. Usta, "Mehter Musikisi, Bestekar
% Mehterler ve Türk Müziğine Katkıları" (yüksek lisans tezi, Hacettepe Üniversitesi, 2020), Ek 1, s. 157,
% https://openaccess.hacettepe.edu.tr/bitstreams/fcde70a1-a5f9-4e61-8518-0d151c36e446/download
% Telif: Besteci 1927'de öldü. Ezgi serbest.
% Düzenleme: BlokFlüt için yazıldı; bas ve ara sesler yenidir, başka bir düzenlemeden alınmadı.
% Ton: kitaplıkta sol majör, burada re majör (Mahur); yazılan nota kitaplıktakinden 5 yarım ses pes. Gitar, yazılandan bir oktav
% pes duyulur.
% Hız kitaplıkta 92 (kaynakta yazmıyor); iki sesli çalış için burada 80.
% Denetim: ezgi, tekrar işaretleriyle birlikte, kitaplıktakiyle nota nota karşılaştırıldı (192 nota, hepsi aynı). Eşlik, tel,
% perde ve parmak olarak bir betikle baştan sona denendi: bir telde tek ses, en çok dört perde açıklık, her ses yazıldığı süre
% boyunca tutulabiliyor.
[V:M] d4 A4 d4 z2de | f3e e3d edcB c4 | e4 c4 e4 z2ef | g3f f3e fedc d4 |
[V:B] D4 F,4 B,4 A,4 | D4 B,4 E,4 A,4 | A,4 E,4 A,4 E,4 | E,4 F,4 A,4 D4 |
[V:M] A2d2 d4 A2c2 c4 | B2BA B2c2 A2A2 A4 | G2B2 B4 F2A2 A4 | E2EG F2E2 D2D2 D4 |
[V:B] D4 F,4 A,4 E,4 | G,4 A,4 D4 A,4 | E,4 G,4 B,4 F,4 | G,4 A,4 F,4 A,4 |
% 1. dize
[V:M] |: d4 d4 c2e2 d4 | c3B B2c2 A8 | f3e d2f2 e4 A2Bc | d8 z8 :|
[V:B] |: D4 F,4 A,4 D4 | A,4 E,4 A,4 E,4 | D4 B,4 A,4 G,4 | F,4 A,4 D4 A,4 :|
% 2. dize (iki ezgiyle)
[V:M] |: d4 d4 e2d2 c4 | B3A A2G2 B8 | A3B =c2B2 A3G G2F2 | F8 A4 z4 |
[V:B] |: D4 B,4 E,4 A,4 | G,4 F,4 E,4 B,4 | D4 F,4 D4 A,4 | B,4 F,4 D4 A,4 |
[V:M] A4 A4 BAGF E4 | G4 F2E2 D8 | E3D E2G2 F3D E2C2 | D8 z8 :|
[V:B] F,4 D4 G,4 A,4 | E,4 A,4 B,4 F,4 | G,4 E,4 A,4 A,2z2 | D4 A,4 D4 A,4 :|
% 3. ve 4. dize
[V:M] |: A4 A4 _B2c2 A4 | c3_B B2A2 B8 | A4 A2^G2 =F3E F2G2 | A8 z8 |
[V:B] |: A,4 E,4 G,4 E,4 | A,4 G,4 G,4 D4 | A,4 E,4 A,4 A,4 | A,4 E,4 A,4 G,4 |
[V:M] A4 A4 B2c2 A4 | B3A B2c2 d8 | f3e d2f2 e4 A2Bc | d8 z8 :|
[V:B] F,4 D4 G,4 F,4 | G,4 A,4 B,4 F,4 | D4 B,4 A,4 G,4 | F,4 A,4 D4 A,4 :|
% 5. ve 6. dize
[V:M] |: d4 d4 e2d2 c4 | B3A A2G2 B8 | A3B =c2B2 A3G G3F | F8 A4 z4 |
[V:B] |: D4 B,4 E,4 A,4 | G,4 F,4 E,4 B,4 | D4 F,4 D4 A,4 | B,4 F,4 D4 A,4 |
[V:M] A4 A4 BAGF E4 | G4 F2E2 D8 | E3D E2G2 F3D E2C2 | D8 z8 :|
[V:B] F,4 D4 G,4 A,4 | E,4 A,4 B,4 F,4 | G,4 E,4 A,4 A,2z2 | D4 A,4 D4 A,4 :|
`
  });

  add({
    id: 'gitar-mars-istiklal',
    group: 'Marşlar',
    title: 'İstiklal Marşı · ilk beste (1924)',
    tip: 'Üçlemelerde bir vuruşa üç eşit nota düşer, bas o sırada tek nota çalar: önce yalnız ezgiyi sesli say. Bas sık sık Do♯–Si–La–Sol diye iner; hepsi 5. ve 6. teldedir.',
    abc: String.raw`X:1
T:İstiklal Marşı · ilk beste (1924)
C:Ali Rıfat Çağatay (1867–1935) · gitar düzenlemesi
M:2/4
L:1/16
Q:1/4=80
%%score (M B)
V:M clef=treble stem=up
V:B clef=treble stem=down
K:D
% Kaynak: ezgi, uygulamanın kitaplığındaki "İstiklal Marşı · ilk beste (1924)" (istiklal-marsi-ilk-beste) ile aynıdır. Onun
% kaynağı: piyano eşlikli eski el yazısı baskı, "Müzik: Ali Rifat Çağatay" (yalnız ezgi alındı); İ. Çakıroğlu, Osmanlı Bilimi
% Araştırmaları 27/1 (2026), s. 226-227, https://dergipark.org.tr/tr/download/article-file/5142279
% Telif: Besteci 1935'te öldü. Bugünkü marş (O. Zeki Üngör) bu beste değildir. Ezgi serbest.
% Düzenleme: BlokFlüt için yazıldı; bas ve ara sesler yenidir, başka bir düzenlemeden alınmadı.
% Ton: kitaplıkta fa majör, burada re majör; yazılan nota kitaplıktakinden 3 yarım ses pes. Gitar, yazılandan bir oktav pes
% duyulur.
% Hız kitaplıkta 96 (kaynakta yazmıyor); iki sesli çalış için burada 80.
% Denetim: ezgi, tekrar işaretleriyle birlikte, kitaplıktakiyle nota nota karşılaştırıldı (122 nota, hepsi aynı). Eşlik, tel,
% perde ve parmak olarak bir betikle baştan sona denendi: bir telde tek ses, en çok dört perde açıklık, her ses yazıldığı süre
% boyunca tutulabiliyor.
[V:M] d4 d4 | d4 (3A2B2c2 | d4 (3A2B2c2 | d4 f4 |
[V:B] D4 A,4 | D4 F,4 | B,4 A,4 | G,4 D4 |
[V:M] e4 d4 | c4 (3B2c2d2 | e3d c3B | A4 (3B2c2d2 |
[V:B] C4 B,4 | A,4 G,4 | C4 E,4 | A,4 G,4 |
[V:M] e3d c3B | A4 f4 | e3d (3c2d2e2 | d4 z4 |
[V:B] C4 E,4 | A,4 D4 | G,4 A,4 | D4 A,4 |
% Ara müziği
[V:M] A4 B3c | d3A B3c | d3A B3c | d4 z4 |
[V:B] F,4 G,4 | F,4 G,4 | F,4 G,2A,2 | D4 A,4 |
% Sönmeden yurdumun üstünde
[V:M] f4 f4 | g4 f4 | e4 d3e | f3d c4 |
[V:B] D4 A,4 | E,4 D4 | C4 B,4 | D4 A,4 |
[V:M] B3c d3f | e4 d4 | c4 (3B2c2e2 | A4 z4 |
[V:B] G,4 B,4 | C4 B,4 | A,4 G,4 | A,4 E,4 |
[V:M] c3B d3c | e3d f3e | d4 c3e | d4 z4 |
[V:B] A,4 B,4 | C4 D4 | G,4 A,4 | D4 A,4 |
% O benim milletimin yıldızıdır
[V:M] f4 f4 | g4 f4 | e4 d3e | f3d c4 |
[V:B] D4 A,4 | E,4 D4 | C4 B,4 | D4 A,4 |
[V:M] B3c d3f | e4 d4 | c4 (3B2c2e2 | A4 z4 |
[V:B] G,4 B,4 | C4 B,4 | A,4 G,4 | A,4 E,2F,2 |
% O benimdir
[V:M] |: (3G2F2G2 B4 | A4 e4 | d4 =c4 | B4 A4 |
[V:B] |: G,4 D4 | A,4 =C4 | B,4 A,4 | G,4 F,4 |
[V:M] G4 B4 | A4 G4 | F4 E3F | D4 z4 :|
[V:B] E,4 G,4 | F,4 E,4 | B,4 C4 | D4 A,4 :|
`
  });

  add({
    id: 'gitar-mars-estergon-kalasi',
    group: 'Marşlar',
    title: 'Estergon Kal\'ası',
    tip: 'Ölçü 2+2+2+3 sayılır: son vuruş bir sekizlik uzundur. Önce yalnız basları çalarak bu sayımı otur, sonra inen on altılıkları ekle; orada bas Do-Si-La diye 5. telde iner.',
    abc: String.raw`X:1
T:Estergon Kal'ası
C:Anonim · Rumeli serhat türküsü, mehter takımlarının da çaldığı ezgi · gitar düzenlemesi
M:2+2+2+3/8
L:1/16
Q:1/4=76
%%score (M A B)
V:M clef=treble stem=up
V:A clef=treble stem=down
V:B clef=treble stem=down
K:Am
% Kaynak: ezgi, uygulamanın kitaplığındaki "Estergon Kal'ası" (estergon-kalasi) ile aynıdır. Onun kaynağı: "Estergon Kal'ası,
% hicaz serhat türküsü, aksak", el yazısı tek sesli nota; B. Usta, "Mehter Musikisi, Bestekar Mehterler ve Türk Müziğine
% Katkıları" (yüksek lisans tezi, Hacettepe Üniversitesi, 2020),
% Ek 1, s. 153, https://openaccess.hacettepe.edu.tr/bitstreams/fcde70a1-a5f9-4e61-8518-0d151c36e446/download
% Telif: Söz ve ezgi anonim (M. Güneş, Türkbilig 21, 2011, s. 184; F. Bayram, Avrasya Etüdleri 56, 2019, s. 205). Ezgi serbest.
% Düzenleme: BlokFlüt için yazıldı; bas ve ara sesler yenidir, başka bir düzenlemeden alınmadı.
% Ton: kitaplıkta karar si, burada karar mi (Hicaz); donanım boş, Sol diyezler notanın önünde; yazılan nota kitaplıktakinden 7
% yarım ses pes. Gitar, yazılandan bir oktav pes duyulur.
% Kaynakta "Davul" yazılı 4., 18. ve 29. ölçülerde ezgi susar; burada davulun yerine boş 6. tel çalar.
% Denetim: ezgi, tekrar işaretleriyle birlikte, kitaplıktakiyle nota nota karşılaştırıldı (320 nota, hepsi aynı). Eşlik, tel,
% perde ve
% parmak olarak bir betikle baştan sona denendi: bir telde tek ses, en çok dört perde açıklık, her ses yazıldığı süre boyunca
% tutulabiliyor.
[V:M] |: E4 ^C2D2 E2E2 !fermata!e6 | ed2e dccd cBAB A^GFEF2 | A4 A>^GFG F3E E6 | F4 z4 z4 z4z2 |
[V:A] |: x12 [B,E^GB]6 | x18 | x18 | x18 |
[V:B] |: E,8 E,4 E,6 | C4 B,4 A,4 E,6 | A,4 E,4 A,4 E,6 | A,4 E,4 E,2E,2 E,2E,2E,2 |
[V:M] z4 ^C2D2 E4 e6 | ed2e dccd cBAB A^GFEFE | A2A2 A^GFG F3E E6 |1 E6 EF ED^CD EF^GEFD :|
[V:A] x12 [B,E^GB]6 | x18 | x18 |1 x4 B,4 x10 :|
[V:B] E,4 E,4 E,4 E,6 | C4 B,4 A,4 E,4B,2 | A,4 E,4 A,4 E,6 |1 E,8 E,4 E,6 :|
[V:M] [2 E6 Bc BAA^G A3EFG ||
[V:A] [2 x4 B,2 x12 ||
[V:B] [2 E,8 E,4 A,6 ||
% "Estergon Kal'ası"
[V:M] A4 d2cB BAA^G A6 | E4 F>^GFE EDD^C D4z2 | ^GAB^c d2=cB cBAG AGFED2 | A8 A^GFG F4ED |
[V:A] x14 E4 | x18 | x18 | x18 |
[V:B] A,8 E,4 A,6 | A,4 E,4 E,4 G,6 | E,4 B,4 A,4 F,6 | A,8 E,4 A,6 |
[V:M] D6 EF ED^CD EF^GEFD ||
[V:A] x18 ||
[V:B] G,6 E,6 E,6 ||
% "Kemirir gönlümü"
[V:M] |: E4 ^C2D2 E4 e6 | ed2e dccd cBAB A>^GFEF2 |1 A4 A>^GFG F3E E6 | F4 z4 z4 z4z2 :|
[V:A] |: x12 [B,E^GB]6 | x18 |1 x18 | x18 :|
[V:B] |: E,8 E,4 E,6 | C4 B,4 A,4 E,6 |1 A,4 E,4 A,4 E,6 | A,4 E,4 E,2E,2 E,2E,2E,2 :|
[V:M] [2 A4 A^GFG F3E E6 | E6 Bc BAA^G A3EFG ||
[V:A] [2 x18 | x4 B,2 x12 ||
[V:B] [2 A,4 E,4 A,4 E,6 | E,8 E,4 A,6 ||
% "Gönül yâr peşinde"
[V:M] A4 d2cB BAA^G A6 | E4 F2FE EDD^C D4z2 | ^GAB^c d2=cB cBAG AGFED2 | A8 A>^GFG F4ED |
[V:A] x14 E4 | x18 | x18 | x18 |
[V:B] A,8 E,4 A,6 | A,4 E,4 E,4 G,6 | E,4 B,4 A,4 F,6 | A,8 E,4 A,6 |
[V:M] D6 EF ED^CD EF^GEFD ||
[V:A] x18 ||
[V:B] G,6 E,6 E,6 ||
% "Akma Tuna"
[V:M] |: E4 ^C2D2 EE3 !fermata!e6 | ed2e dccd cBAB A^GFEF2 | A4 A>^GFG F3E E6 | F4 z4 z4 z4z2 |
[V:A] |: x12 [B,E^GB]6 | x18 | x18 | x18 |
[V:B] |: E,8 E,4 E,6 | C4 B,4 A,4 E,6 | A,4 E,4 A,4 E,6 | A,4 E,4 E,2E,2 E,2E,2E,2 |
[V:M] z4 ^C2D2 E4 e6 | ed2e dccd cBAB A^GFEFE | A2A2 A^GFG F3E E6 |1 E6 EF ED^CD EF^GEFD :|
[V:A] x12 [B,E^GB]6 | x18 | x18 |1 x4 B,4 x10 :|
[V:B] E,4 E,4 E,4 E,6 | C4 B,4 A,4 E,4B,2 | A,4 E,4 A,4 E,6 |1 E,8 E,4 E,6 :|
[V:M] [2 E6 z12 |]
[V:A] [2 x6 B,12 |]
[V:B] [2 E,18 |]
`
  });

  add({
    id: 'gitar-mars-amalimiz-efkarimiz',
    group: 'Marşlar',
    title: 'Amalimiz Efkarımız',
    tip: 'Bas çoğu yerde boş 6. ve 5. teldir. Baştaki Mi–Sol♯–Si çıkışını ve Si–La–Sol♯–Fa inişini 1. pozisyonda, parmakların yerini değiştirmeden çal; hızlı son bölümü yarı hızda öğren.',
    abc: String.raw`X:1
T:Amalimiz Efkarımız
C:Rıfat Bey (1820–1888) · gitar düzenlemesi
M:4/4
L:1/16
Q:1/4=60
%%score (M A B)
V:M clef=treble stem=up
V:A clef=treble stem=down
V:B clef=treble stem=down
K:E phr
% Kaynak: ezgi, uygulamanın kitaplığındaki "Amalimiz Efkarımız" (amalimiz-efkarimiz) ile aynıdır. Onun kaynağı: Rıfat Bey'in 1. si
% bemol trompet (kornet) partisi, Millî Savunma Bakanlığı Müzik Arşivi (MSBMA 55); E. Demirtaş ve S. Okçu, "Türk Askerî
% Marşlarında Makamsal Öğeler", Yegah Musicology Journal IX/1 (2026), Nota 4.
% Telif: Rıfat Bey 1888'de öldü. Ezgi serbest.
% Düzenleme: BlokFlüt için yazıldı; bas ve ara sesler yenidir, başka bir düzenlemeden alınmadı.
% Ton: kitaplıkta karar re, burada karar mi (Hicaz); donanım boş, değişen sesler notanın önünde; yazılan nota kitaplıktakinden 2
% yarım ses tiz. Gitar, yazılandan bir oktav pes duyulur.
% Hız kitaplıkta 70; iki sesli çalış için burada 60. Hızlı son bölüm kitaplıktaki gibi yarı sürelerle yazılıdır.
% Denetim: ezgi, tekrar işaretleriyle birlikte, kitaplıktakiyle nota nota karşılaştırıldı (440 nota, hepsi aynı). Eşlik, tel,
% perde ve parmak olarak bir betikle baştan sona denendi: bir telde tek ses, en çok dört perde açıklık, her ses yazıldığı süre
% boyunca tutulabiliyor.
[V:M] E3^G BAGF E3G BAGF | E2{^d}e2 E2{^d}e2 E2z2 ^d4 |
[V:A] x16 | x16 |
[V:B] E,4 B,4 E,4 B,4 | E,4 E,4 E,4 B,4 |
% 1. bölüm
[V:M] e7 ^d e4 B4 | c7 B A4 ^G4 | A4 B4 c4 ^d4 | e4 ^d3f e2z2 E4 |
[V:A] x2[^GB]2 x4 x8 | x16 | x16 | x16 |
[V:B] E,4 B,4 E,4 B,4 | A,4 E,4 D4 E,4 | A,4 ^G,4 A,4 B,4 | E,4 B,4 E,4 E,4 |
% 2. bölüm
[V:M] |: e4 d3B c4 A4 | B7 ^G E4 E4 | e7 B A3^G F3G | E4 E3E E4 E4 :|
[V:A] |: x16 | x16 | x16 | x16 :|
[V:B] |: A,4 ^G,4 A,4 E,4 | E,4 ^G,4 E,4 B,4 | C4 E,4 F,4 B,4 | E,4 B,4 E,4 B,4 :|
% 3. bölüm
[V:M] B4 ^c3d B4 d4 | ^c3B A3^G ^F4 =F4 | E4 E3E ^F3A ^G3B | A4 A3A A4 A4 |
[V:A] x16 | x16 | x16 | x16 |
[V:B] E,4 A,4 E,4 ^G,4 | A,4 E,4 A,4 A,4 | A,4 E,4 B,4 E,4 | A,4 E,4 A,4 E,4 |
[V:M] B4 c3B A4 B4 | c3d e3B c4 B4 | c4 ^d4 e4 d3f | e4 E3E E4 E4 |
[V:A] x16 | x16 | x16 | x16 |
[V:B] ^G,4 A,4 F,4 E,4 | A,4 ^G,4 A,4 E,4 | A,4 B,4 C4 B,4 | E,4 B,4 E,4 B,4 |
% 2. bölüm
[V:M] |: e4 d3B c4 A4 | B7 ^G E4 E4 | e7 B A3^G F3G | E4 E3E E4 E4 :|
[V:A] |: x16 | x16 | x16 | x16 :|
[V:B] |: A,4 ^G,4 A,4 E,4 | E,4 ^G,4 E,4 B,4 | C4 E,4 F,4 B,4 | E,4 B,4 E,4 B,4 :|
% 4. bölüm (hızlı)
[V:M] e3/2d/c3/2B/ A3/2B/c2 d3/2c/B3/2A/ ^G3/2A/B2 | c2B3/2A/ ^G3/2e/^d3/2f/ e2e3/2e/ e2z2 | e3/2d/c3/2B/ A3/2B/c2 d3/2c/B3/2A/ ^G3/2A/B2 | c2B3/2A/ ^G3/2B/F3/2B/ E2E3/2E/ E2E2 |
[V:A] x16 | x16 | x16 | x16 |
[V:B] A,4 A,4 F,4 E,4 | A,4 E,2B,2 E,4 B,2z2 | A,4 A,4 F,4 E,4 | A,4 E,2B,2 E,4 B,4 |
[V:M] e3/2d/c3/2B/ A3/2B/c2 d3/2c/B3/2A/ ^G3/2A/B2 | c2B3/2A/ ^G3/2e/^d3/2f/ e2e3/2e/ e2z2 | e3/2d/c3/2B/ A3/2B/c2 d3/2c/B3/2A/ ^G3/2A/B2 | c2B3/2A/ ^G3/2B/F3/2B/ E2E3/2E/ E2z2 |
[V:A] x16 | x16 | x16 | x16 |
[V:B] A,4 A,4 F,4 E,4 | A,4 E,2B,2 E,4 B,2z2 | A,4 A,4 F,4 E,4 | A,4 E,2B,2 E,4 E,2z2 |
% Giriş (baştan)
[V:M] E3^G BAGF E3G BAGF | E2{^d}e2 E2{^d}e2 E2z2 ^d4 |
[V:A] x16 | x16 |
[V:B] E,4 B,4 E,4 B,4 | E,4 E,4 E,4 B,4 |
% 1. bölüm
[V:M] e7 ^d e4 B4 | c7 B A4 ^G4 | A4 B4 c4 ^d4 | e4 ^d3f e2z2 E4 |
[V:A] x2[^GB]2 x4 x8 | x16 | x16 | x16 |
[V:B] E,4 B,4 E,4 B,4 | A,4 E,4 D4 E,4 | A,4 ^G,4 A,4 B,4 | E,4 B,4 E,4 E,4 |
% 2. bölüm
[V:M] |: e4 d3B c4 A4 | B7 ^G E4 E4 | e7 B A3^G F3G | E4 E3E E4 E4 :|
[V:A] |: x16 | x16 | x16 | x16 :|
[V:B] |: A,4 ^G,4 A,4 E,4 | E,4 ^G,4 E,4 B,4 | C4 E,4 F,4 B,4 | E,4 B,4 E,4 B,4 :|
% 3. bölüm
[V:M] B4 ^c3d B4 d4 | ^c3B A3^G ^F4 =F4 | E4 E3E ^F3A ^G3B | A4 A3A A4 A4 |
[V:A] x16 | x16 | x16 | x16 |
[V:B] E,4 A,4 E,4 ^G,4 | A,4 E,4 A,4 A,4 | A,4 E,4 B,4 E,4 | A,4 E,4 A,4 E,4 |
[V:M] B4 c3B A4 B4 | c3d e3B c4 B4 | c4 ^d4 e4 d3f | e4 E3E E4 E4 |
[V:A] x16 | x16 | x16 | x16 |
[V:B] ^G,4 A,4 F,4 E,4 | A,4 ^G,4 A,4 E,4 | A,4 B,4 C4 B,4 | E,4 B,4 E,4 B,4 |
% 2. bölüm
[V:M] |: e4 d3B c4 A4 | B7 ^G E4 E4 | e7 B A3^G F3G | E4 E3E E4 E4 :|
[V:A] |: x16 | x16 | x16 | x16 :|
[V:B] |: A,4 ^G,4 A,4 E,4 | E,4 ^G,4 E,4 B,4 | C4 E,4 F,4 B,4 | E,4 B,4 E,4 B,4 :|
% 4. bölüm (hızlı)
[V:M] e3/2d/c3/2B/ A3/2B/c2 d3/2c/B3/2A/ ^G3/2A/B2 | c2B3/2A/ ^G3/2e/^d3/2f/ e2e3/2e/ e2z2 | e3/2d/c3/2B/ A3/2B/c2 d3/2c/B3/2A/ ^G3/2A/B2 | c2B3/2A/ ^G3/2B/F3/2B/ E2E3/2E/ E2E2 |
[V:A] x16 | x16 | x16 | x16 |
[V:B] A,4 A,4 F,4 E,4 | A,4 E,2B,2 E,4 B,2z2 | A,4 A,4 F,4 E,4 | A,4 E,2B,2 E,4 B,4 |
[V:M] e3/2d/c3/2B/ A3/2B/c2 d3/2c/B3/2A/ ^G3/2A/B2 | c2B3/2A/ ^G3/2e/^d3/2f/ e2e3/2e/ e2z2 | e3/2d/c3/2B/ A3/2B/c2 d3/2c/B3/2A/ ^G3/2A/B2 | c2B3/2A/ ^G3/2B/F3/2B/ E2E3/2E/ E2z2 |]
[V:A] x16 | x16 | x16 | x16 |]
[V:B] A,4 A,4 F,4 E,4 | A,4 E,2B,2 E,4 B,2z2 | A,4 A,4 F,4 E,4 | A,4 E,2B,2 E,4 E,2z2 |]
`
  });

  add({
    id: 'gitar-mars-mahmudiye',
    group: 'Marşlar',
    title: 'Mahmudiye Marşı',
    tip: '4. ölçüde ezgi 1. telde 7. perdeye çıkar, bas orada boş 6. teldir. Ezgi 4. tele inince bas boş 5. tele geçer: bu yer değiştirmeleri önce yavaş, yalnız baslarla çalış.',
    abc: String.raw`X:1
T:Mahmudiye Marşı
C:Giuseppe Donizetti Paşa (1788–1856) · II. Mahmud için, Osmanlı'nın ilk resmî marşı · gitar düzenlemesi
M:4/4
L:1/16
Q:1/4=100
%%score (M A B)
V:M clef=treble stem=up
V:A clef=treble stem=down
V:B clef=treble stem=down
K:D
% Kaynak: ezgi, uygulamanın kitaplığındaki "Mahmudiye Marşı" (mahmudiye-marsi) ile aynıdır. Onun kaynağı: "Sultan's March,
% composed by Donizetti", arp düzenlemesi E. Parish Alvars, Londra, Lewis & Co., 1853 (yalnız ezgi),
% https://archive.org/details/sultansmarch00doni ; oktav yeri "Marş-ı Sultanî" baskısından, https://nationalanthems.info/ote.htm
% Telif: Donizetti 1856'da öldü, baskı 1853. Baskıların arp ve piyano eşlikleri kullanılmadı. Ezgi serbest.
% Düzenleme: BlokFlüt için yazıldı; bas ve ara sesler yenidir, başka bir düzenlemeden alınmadı.
% Ton: kitaplıkta fa majör, burada re majör; yazılan nota kitaplıktakinden 3 yarım ses pes. Gitar, yazılandan bir oktav pes
% duyulur.
% Hız kitaplıkta 108; iki sesli çalış için burada 100.
% Denetim: ezgi, tekrar işaretleriyle birlikte, kitaplıktakiyle nota nota karşılaştırıldı (282 nota, hepsi aynı). Eşlik, tel,
% perde ve
% parmak olarak bir betikle baştan sona denendi: bir telde tek ses, en çok dört perde açıklık, her ses yazıldığı süre boyunca
% tutulabiliyor.
[V:M] |: A3A | d6 cB A3^G A3B | A8 F3a g3f | g3f g4 z3b a3^g |
[V:A] |: x4 | x16 | x16 | x2[DGB]2 x2[DGB]2 x8 |
[V:B] |: z4 | D4 A,4 D4 A,4 | D4 A,4 A,4 D4 | G,4 G,4 E,4 E,4 |
[V:M] a3^g a4 z4 A3A | d6 cB A3^G A3B | A8 F2zd c3B | e3c A4- A3c B3^G |
[V:A] x4 [EA]4 x8 | x16 | x16 | x16 |
[V:B] A,4 E,4 A,2B,2 C4 | D4 A,4 D4 A,4 | D4 A,4 A,4 ^G,4 | A,4 E,4 A,4 E,4 |
[V:M] A3c A3c A4 :|
[V:A] x8 E4 :|
[V:B] A,4 E,4 A,4 :|
% 2. bölüm
[V:M] |: z4 | A4 A3A A4 A4 | _B8 A2z2 z4 | A4 A3A A4 A4 |
[V:A] |: x4 | x16 | x2D2 x2D2 x8 | x16 |
[V:B] |: z4 | D4 A,4 D4 A,4 | G,8 D4 A,4 | D4 A,4 D4 A,4 |
[V:M] ^G8 A2z2 A3A | d6 cB A3^G A3B | A8 F2zB A3^G | A3d F4- F3A G3E |
[V:A] x2[B,E]2 x2[B,E]2 x8 | x16 | x16 | x16 |
[V:B] E,8 A,4 C4 | D4 A,4 D4 A,4 | D4 A,4 B,4 E,4 | A,8 A,8 |
[V:M] D3f d3f d4 :|
[V:A] x8 A4 :|
[V:B] z4 A,4 D4 :|
% Trio, 1. kısım
[V:M] |: F3G | A6 BA ^G2A2 B2A2 | d6 A2 F4 F3G | A2B4 A2 G2A4 G2 |
[V:A] |: x4 | x16 | x16 | x16 |
[V:B] |: z4 | D4 A,4 D4 F,4 | D8 A,8 | A,4 E,4 A,4 E,4 |
[V:M] F4 edcB A4 F3G | A6 BA ^G2A2 B2A2 | f4 edcB A4 A3B | c3d c3d c3B A3^G |
[V:A] x16 | x16 | x16 | x16 |
[V:B] A,4 D4 D4 A,4 | D4 A,4 D4 F,4 | D4 A,4 D4 A,4 | F,8 C8 |
[V:M] F4 c3A F4 :|
[V:A] x12 :|
[V:B] F,8 F,4 :|
% Trio, 2. kısım
[V:M] |: F3G | E6 F2 G3A B3A | A6 F2 D4 F3B | A4 G3E G4 F3D |
[V:A] |: x4 | x16 | x16 | x16 |
[V:B] |: z4 | A,4 E,4 A,4 E,4 | D4 A,4 z4 A,4 | A,4 E,4 A,4 A,4 |
[V:M] E6 FE ^D2E2 F2G2 | A6 BA ^G2A2 B2A2 | A2z2 f4 (3f2e2d2 (3d2c2B2 | B4 A3F A4 G3E |
[V:A] x16 | x16 | x4 x2A2 x8 | x16 |
[V:B] A,4 E,4 A,4 E,4 | D4 A,4 D4 F,4 | D4 D4 B,4 G,4 | G,4 A,4 A,4 A,4 |
[V:M] E8 D4 :|
[V:A] x12 :|
[V:B] A,8 z4 :|
% Baştan, birer kez
[V:M] A3A | d6 cB A3^G A3B | A8 F3a g3f | g3f g4 z3b a3^g |
[V:A] x4 | x16 | x16 | x2[DGB]2 x2[DGB]2 x8 |
[V:B] z4 | D4 A,4 D4 A,4 | D4 A,4 A,4 D4 | G,4 G,4 E,4 E,4 |
[V:M] a3^g a4 z4 A3A | d6 cB A3^G A3B | A8 F2zd c3B | e3c A4- A3c B3^G |
[V:A] x4 [EA]4 x8 | x16 | x16 | x16 |
[V:B] A,4 E,4 A,2B,2 C4 | D4 A,4 D4 A,4 | D4 A,4 A,4 ^G,4 | A,4 E,4 A,4 E,4 |
[V:M] A3c A3c A4 z4 | A4 A3A A4 A4 | _B8 A2z2 z4 | A4 A3A A4 A4 |
[V:A] x8 E4 x4 | x16 | x2D2 x2D2 x8 | x16 |
[V:B] A,4 E,4 A,4 z4 | D4 A,4 D4 A,4 | G,8 D4 A,4 | D4 A,4 D4 A,4 |
[V:M] ^G8 A2z2 A3A | d6 cB A3^G A3B | A8 F2zB A3^G | A3d F4- F3A G3E |
[V:A] x2[B,E]2 x2[B,E]2 x8 | x16 | x16 | x16 |
[V:B] E,8 A,4 C4 | D4 A,4 D4 A,4 | D4 A,4 B,4 E,4 | A,8 A,8 |
[V:M] D3f d3f d4 |]
[V:A] x8 A4 |]
[V:B] z4 A,4 D4 |]
`
  });

  add({
    id: 'gitar-mars-neside-i-zafer',
    group: 'Marşlar',
    title: 'Neşide-i Zafer Marşı',
    tip: 'Karar sesi Mi boş 1. ve 6. teldir. Makamın tadı Sol♯–Fa–Mi ve Re♯–Do–Si inişlerindedir: önce bu ikisini basla birlikte çok yavaş çal. İkinci yarı ilk yarının aynısıdır.',
    abc: String.raw`X:1
T:Neşide-i Zafer Marşı
C:Leyla Saz (1850–1936) · gitar düzenlemesi
M:2/4
L:1/16
Q:1/4=72
%%score (M A B)
V:M clef=treble stem=up
V:A clef=treble stem=down
V:B clef=treble stem=down
K:E phr
% Kaynak: ezgi, uygulamanın kitaplığındaki "Neşide-i Zafer Marşı" (neside-i-zafer) ile aynıdır. Onun kaynağı: Leyla Saz'ın el
% yazması 1. si bemol klarnet partisi, Millî Savunma Bakanlığı Müzik Arşivi (MSBMA 53); E. Demirtaş ve S. Okçu, "Türk Askerî
% Marşlarında Makamsal Öğeler", Yegah Musicology Journal IX/1 (2026), Nota 3.
% Telif: Leyla Saz 1936'da öldü. Ezgi serbest.
% Düzenleme: BlokFlüt için yazıldı; bas ve ara sesler yenidir, başka bir düzenlemeden alınmadı.
% Ton: kitaplıkta karar fa, burada karar mi (Hicazkâr); donanım boş, değişen sesler notanın önünde; yazılan nota kitaplıktakinden
% 1 yarım ses pes. Gitar, yazılandan bir oktav pes duyulur.
% Hız kitaplıkta 83; iki sesli çalış için burada 72.
% Denetim: ezgi, tekrar işaretleriyle birlikte, kitaplıktakiyle nota nota karşılaştırıldı (662 nota, hepsi aynı). Eşlik, tel,
% perde ve parmak olarak bir betikle baştan sona denendi: bir telde tek ses, en çok dört perde açıklık, her ses yazıldığı süre
% boyunca tutulabiliyor.
[V:M] !f!e4 e3e | e4 ^dcBA | ^G3F FGFE | E8 |
[V:A] x2[^GB]2 x2[^GB]2 | x2[^GB]2 x4 | x8 | x8 |
[V:B] E,4 B,4 | E,4 B,4 | E,4 A,4 | E,4 B,4 |
% 1. bölüm
[V:M] !p!e4 e4 | e^fe^d e4 | e4 ^f2g2 | ^fee^d e4 |
[V:A] x2[^GB]2 x2[^GB]2 | x8 | x8 | x8 |
[V:B] E,4 B,4 | E,4 B,4 | E,4 B,4 | B,4 E,4 |
[V:M] e4 ^f2g2 | ^f3e ^defd | e6 ^d2 | e^fe^d e4 |
[V:A] x8 | x8 | x8 | x8 |
[V:B] C4 B,4 | B,4 ^F,4 | E,4 B,4 | E,4 E,4 |
% 2. bölüm
[V:M] e4 e4 | e^fe^d e4 | e4 ^fgfe | ^dedc B4 |
[V:A] x2[^GB]2 x2[^GB]2 | x8 | x8 | x8 |
[V:B] E,4 B,4 | E,4 B,4 | E,4 B,4 | B,4 B,4 |
[V:M] B4 c2^fe | ^d3c cdcB | B6 A2 | BA^GA B4 |
[V:A] x8 | x8 | x8 | x8 |
[V:B] B,4 A,4 | ^F,4 A,4 | E,4 B,4 | E,4 E,4 |
% 3. bölüm
[V:M] ^d3e e4 | ^gffe e3^d | ^d3c c2cB | e^dcB A4 |
[V:A] x8 | x8 | x8 | x8 |
[V:B] B,4 E,4 | E,4 B,4 | B,4 A,4 | ^G,4 A,4 |
[V:M] B4 c^dcB | B3A ^G2B2 | A6 E2 | FEF^G A4 |
[V:A] x8 | x8 | x8 | x8 |
[V:B] ^G,4 A,4 | B,4 E,4 | A,4 E,4 | A,4 A,4 |
% 4. bölüm
[V:M] B3c d3^c | .d2.d2 d3c | c3B B2c2 | e^dcB A4 |
[V:A] x8 | x8 | x8 | x8 |
[V:B] ^G,4 E,4 | ^G,4 E,4 | A,4 E,4 | ^G,4 A,4 |
[V:M] B4 ^dcBA | ^G3F FGFE | E6 ed | d^cc=c ^c4 |
[V:A] x8 | x8 | x8 | x8 |
[V:B] ^G,4 B,4 | E,4 A,4 | E,4 B,4 | ^F,4 A,4 |
% 5. bölüm
[V:M] c3^c c4 | ^c3d d3c | ^c3=c c2^c2 | cA^G=G ^G4 |
[V:A] x8 | x8 | x8 | x8 |
[V:B] A,4 E,4 | A,4 D4 | A,4 ^G,4 | ^G,4 E,4 |
[V:M] ^G4 A2c2 | ^c2=c^c dedc | ^c6 d2 | ed^cd e4 |
[V:A] x8 | x8 | x8 | x8 |
[V:B] E,4 ^F,4 | A,4 D4 | A,4 E,4 | A,4 E,4 |
% 6. bölüm
[V:M] d3e .e2.e2 | e2a2 a3g | g3^f f2fe | ed^cB A4 |
[V:A] x8 | x8 | x8 | x8 |
[V:B] E,4 B,4 | A,4 C4 | E,4 B,4 | ^G,4 A,4 |
[V:M] B3^c d2(3^fed | d3^c cdcB | B6 A2 | BA^GA B4 |
[V:A] x8 | x8 | x8 | x8 |
[V:B] ^G,4 E,4 | A,4 A,4 | E,4 B,4 | E,4 E,4 |
% 7. bölüm
[V:M] ^d3e e4 | ^gffe e3^d | ^d3c c2cB | e^dcB A4 |
[V:A] x8 | x8 | x8 | x8 |
[V:B] B,4 E,4 | E,4 B,4 | B,4 A,4 | ^G,4 A,4 |
[V:M] B4 c^dcB | B3A ^G2B2 | A6 E2 | FEF^G A4 |
[V:A] x8 | x8 | x8 | x8 |
[V:B] ^G,4 A,4 | B,4 E,4 | A,4 E,4 | A,4 A,4 |
% 8. bölüm
[V:M] B3c d3^c | d2d2 d3c | c3B B2c2 | e^dcB A4 |
[V:A] x8 | x8 | x8 | x8 |
[V:B] ^G,4 E,4 | ^G,4 E,4 | A,4 E,4 | ^G,4 A,4 |
[V:M] B4 ^dcBA | ^G3F FGFE | E6 Bc | BA^GF E4 |
[V:A] x8 | x8 | x8 | x8 |
[V:B] ^G,4 B,4 | E,4 A,4 | E,4 B,4 | A,4 E,4 |
% 9. bölüm (hızlı)
[V:M] |: z2^GG G2G2 | BAA^G A4 | z2BB B2B2 | ^dccB c4 |
[V:A] |: x8 | x8 | x8 | x8 |
[V:B] |: E,4 E,4 | E,4 A,4 | ^G,4 E,4 | B,4 A,4 |
[V:M] z2Bc ^d2e2 | f2e^d cBA2 | z2Bc BAA^G | ^GFFE E4 :|
[V:A] x8 | x8 | x8 | x8 :|
[V:B] B,4 B,4 | B,4 A,4 | ^G,4 B,4 | B,4 E,4 :|
% Giriş (baştan)
[V:M] !f!e4 e3e | e4 ^dcBA | ^G3F FGFE | E8 |
[V:A] x2[^GB]2 x2[^GB]2 | x2[^GB]2 x4 | x8 | x8 |
[V:B] E,4 B,4 | E,4 B,4 | E,4 A,4 | E,4 B,4 |
% 1. bölüm
[V:M] !p!e4 e4 | e^fe^d e4 | e4 ^f2g2 | ^fee^d e4 |
[V:A] x2[^GB]2 x2[^GB]2 | x8 | x8 | x8 |
[V:B] E,4 B,4 | E,4 B,4 | E,4 B,4 | B,4 E,4 |
[V:M] e4 ^f2g2 | ^f3e ^defd | e6 ^d2 | e^fe^d e4 |
[V:A] x8 | x8 | x8 | x8 |
[V:B] C4 B,4 | B,4 ^F,4 | E,4 B,4 | E,4 E,4 |
% 2. bölüm
[V:M] e4 e4 | e^fe^d e4 | e4 ^fgfe | ^dedc B4 |
[V:A] x2[^GB]2 x2[^GB]2 | x8 | x8 | x8 |
[V:B] E,4 B,4 | E,4 B,4 | E,4 B,4 | B,4 B,4 |
[V:M] B4 c2^fe | ^d3c cdcB | B6 A2 | BA^GA B4 |
[V:A] x8 | x8 | x8 | x8 |
[V:B] B,4 A,4 | ^F,4 A,4 | E,4 B,4 | E,4 E,4 |
% 3. bölüm
[V:M] ^d3e e4 | ^gffe e3^d | ^d3c c2cB | e^dcB A4 |
[V:A] x8 | x8 | x8 | x8 |
[V:B] B,4 E,4 | E,4 B,4 | B,4 A,4 | ^G,4 A,4 |
[V:M] B4 c^dcB | B3A ^G2B2 | A6 E2 | FEF^G A4 |
[V:A] x8 | x8 | x8 | x8 |
[V:B] ^G,4 A,4 | B,4 E,4 | A,4 E,4 | A,4 A,4 |
% 4. bölüm
[V:M] B3c d3^c | .d2.d2 d3c | c3B B2c2 | e^dcB A4 |
[V:A] x8 | x8 | x8 | x8 |
[V:B] ^G,4 E,4 | ^G,4 E,4 | A,4 E,4 | ^G,4 A,4 |
[V:M] B4 ^dcBA | ^G3F FGFE | E6 ed | d^cc=c ^c4 |
[V:A] x8 | x8 | x8 | x8 |
[V:B] ^G,4 B,4 | E,4 A,4 | E,4 B,4 | ^F,4 A,4 |
% 5. bölüm
[V:M] c3^c c4 | ^c3d d3c | ^c3=c c2^c2 | cA^G=G ^G4 |
[V:A] x8 | x8 | x8 | x8 |
[V:B] A,4 E,4 | A,4 D4 | A,4 ^G,4 | ^G,4 E,4 |
[V:M] ^G4 A2c2 | ^c2=c^c dedc | ^c6 d2 | ed^cd e4 |
[V:A] x8 | x8 | x8 | x8 |
[V:B] E,4 ^F,4 | A,4 D4 | A,4 E,4 | A,4 E,4 |
% 6. bölüm
[V:M] d3e .e2.e2 | e2a2 a3g | g3^f f2fe | ed^cB A4 |
[V:A] x8 | x8 | x8 | x8 |
[V:B] E,4 B,4 | A,4 C4 | E,4 B,4 | ^G,4 A,4 |
[V:M] B3^c d2(3^fed | d3^c cdcB | B6 A2 | BA^GA B4 |
[V:A] x8 | x8 | x8 | x8 |
[V:B] ^G,4 E,4 | A,4 A,4 | E,4 B,4 | E,4 E,4 |
% 7. bölüm
[V:M] ^d3e e4 | ^gffe e3^d | ^d3c c2cB | e^dcB A4 |
[V:A] x8 | x8 | x8 | x8 |
[V:B] B,4 E,4 | E,4 B,4 | B,4 A,4 | ^G,4 A,4 |
[V:M] B4 c^dcB | B3A ^G2B2 | A6 E2 | FEF^G A4 |
[V:A] x8 | x8 | x8 | x8 |
[V:B] ^G,4 A,4 | B,4 E,4 | A,4 E,4 | A,4 A,4 |
% 8. bölüm
[V:M] B3c d3^c | d2d2 d3c | c3B B2c2 | e^dcB A4 |
[V:A] x8 | x8 | x8 | x8 |
[V:B] ^G,4 E,4 | ^G,4 E,4 | A,4 E,4 | ^G,4 A,4 |
[V:M] B4 ^dcBA | ^G3F FGFE | E6 Bc | BA^GF E4 |
[V:A] x8 | x8 | x8 | x8 |
[V:B] ^G,4 B,4 | E,4 A,4 | E,4 B,4 | A,4 E,4 |
% 9. bölüm (hızlı)
[V:M] |: z2^GG G2G2 | BAA^G A4 | z2BB B2B2 | ^dccB c4 |
[V:A] |: x8 | x8 | x8 | x8 |
[V:B] |: E,4 E,4 | E,4 A,4 | ^G,4 E,4 | B,4 A,4 |
[V:M] z2Bc ^d2e2 | f2e^d cBA2 | z2Bc BAA^G | ^GFFE E4 :|
[V:A] x8 | x8 | x8 | x8 :|
[V:B] B,4 B,4 | B,4 A,4 | ^G,4 B,4 | B,4 E,4 :|
`
  });

  add({
    id: 'gitar-mars-izmir',
    group: 'Marşlar',
    title: 'İzmir Marşı',
    tip: 'İlk bölümde başparmağın 1. vuruşta boş 6. teli, 2. vuruşta çoğu zaman 5. telin 2. perdesini çalar: önce yalnız basları say. Ortadaki bölümde bas Mi-Re-Do-Si diye adım adım iner, orada iki sesi ayrı ayrı öğren.',
    abc: String.raw`X:1
T:İzmir Marşı
C:Mehmet Ali Bey (1825–1895) · gitar düzenlemesi
M:2/4
L:1/16
Q:1/4=100
%%score (M A B)
V:M clef=treble stem=up
V:A clef=treble stem=down
V:B clef=treble stem=down
K:Em
% Kaynak: ezgi, uygulamanın kitaplığındaki "İzmir Marşı" (izmir-marsi) ile aynıdır. Onun kaynağı: el yazması 1. si bemol klarnet
% partisi, Millî Savunma Bakanlığı Müzik Arşivi (MSBMA 40);
% yayımlandığı yer: E. Demirtaş ve S. Okçu, "Türk Askerî Marşlarında Makamsal Öğeler", Yegah Musicology Journal IX/1 (2026), Nota
% 2.
% Telif: Mehmet Ali Bey 1895'te öldü. Ezgi serbest.
% Düzenleme: BlokFlüt için yazıldı; bas ve ara sesler yenidir, başka bir düzenlemeden alınmadı.
% Ton: kitaplıkta sol minör, burada mi minör; yazılan nota kitaplıktakinden 3 yarım ses pes. Gitar, yazılandan bir oktav pes
% duyulur.
% Klarnet partisinin yayları (bağlı çalma) yazılmadı: gitarda yay başka bir tekniktir. Ezginin sustuğu 5-6., 31-32. ve 85-86.
% ölçülerde eşlik sürer.
% Hız kitaplıkta 114; iki sesli çalış için burada 100.
% Denetim: ezgi, tekrar işaretleriyle birlikte, kitaplıktakiyle nota nota karşılaştırıldı (459 nota, hepsi aynı). Eşlik, tel,
% perde ve
% parmak olarak bir betikle baştan sona denendi: bir telde tek ses, en çok dört perde açıklık, her ses yazıldığı süre boyunca
% tutulabiliyor.
[V:M] !f!{Bc^d}e4 ^d3c | B6 Bc | cBBA AGGF | E2z2 !>!^d4 |
[V:A] x8 | x4 [EG]4 | x8 | x4 A4 |
[V:B] E,4 F,4 | G,8 | A,4 B,4 | E,2z2 B,4 |
[V:M] !>!e2z2 z4 | z8 |
[V:A] [GB]2x2 x2[GB]2 | x2[GB]2 x2[GB]2 |
[V:B] E,2z2 B,2z2 | E,2z2 B,2z2 |
% 1. bölüm
[V:M] |: E4- EFG^A | B8 | cB^AG =AGFE | E6 (3EFE |
[V:A] |: x8 | x2[EG]2 x2[EG]2 | x8 | x8 |
[V:B] |: E,4 B,4 | E,4 B,4 | E,4 B,4 | E,4 C4 |
[V:M] ^D6 E2 | F6 A2 | A3G G3F | F4- FB^DF |
[V:A] x8 | x8 | x8 | x8 |
[V:B] B,4 F,4 | B,4 F,4 | B,4 E,4 | B,4 B,4 |
[V:M] E6 (3GAG | F6 B2 | B3^A =AGFE | F4 F4 |
[V:A] x8 | x8 | x8 | x8 |
[V:B] E,4 B,4 | B,4 A,4 | G,4 C4 | B,4 B,4 |
[V:M] F3A G3F | E^DEF GFGE | F2B2 !>!^D3F | E2E2 E2z2 :|
[V:A] x8 | x8 | x8 | x8 :|
[V:B] B,4 E,4 | E,4 C4 | B,4 B,4 | E,2B,2 E,2z2 :|
% 2. bölüm
[V:M] |: G3F G3F | E6 (3EFE | ^D3E F3A | G3F E2z2 |
[V:A] |: x8 | x8 | x8 | x8 |
[V:B] |: E,4 B,4 | C4 A,4 | B,4 F,4 | E,4 E,2z2 |
[V:M] B3A ABAG | F6 FG | A2B2 !>!^D3F | E2E2 E2z2 :|
[V:A] x8 | x8 | x8 | x8 :|
[V:B] G,4 A,4 | B,4 A,4 | F,4 B,4 | E,2B,2 E,2z2 :|
[V:M] z8 | z8 |
[V:A] x2[GB]2 x2[GB]2 | x2[GB]2 x2[GB]2 |
[V:B] E,2z2 B,2z2 | E,2z2 B,2z2 |
% Trio
[V:M] |: !p!{^d}e8 | {^d}e4 {^d}e4 | efef e3B | efef e3B |
[V:A] |: x2[GB]2 x2[GB]2 | x2[GB]2 x2[GB]2 | x2[GB]2 x4 | x2[GB]2 x4 |
[V:B] |: E,4 B,4 | E,4 B,4 | E,4 G,4 | E,4 G,4 |
[V:M] ^d4 d4 | ^d4 d4 | ^dffe eddc | cee^d dccB |
[V:A] x2A2 x2A2 | x2A2 x2A2 | x8 | x8 |
[V:B] F,4 B,4 | F,4 B,4 | B,4 F,4 | A,4 B,4 |
[V:M] !>!c4 !>!c4 | !>!c4 !>!c4 | Bc^de fedc | ^dcB^A B4 |
[V:A] x2[EA]2 x2[EA]2 | x2[EA]2 x2[EA]2 | x8 | x6 ^D2 |
[V:B] A,4 E,4 | A,4 E,4 | B,4 A,4 | F,4 B,4 |
[V:M] BccB B3A | ABBA A3G | FGAc BAGF | E2E2 E2z2 :|
[V:A] x8 | x8 | x8 | x8 :|
[V:B] E,4 G,4 | A,4 E,4 | F,4 B,4 | E,2B,2 E,2z2 :|
% D bölümü (bando arası)
[V:M] !f!g4 g4 | !p!aggf fee^d | !f!g4 g4 | !p!aggf fee^d |
[V:A] [GB]4 [GB]4 | x8 | [GB]4 [GB]4 | x8 |
[V:B] E,4 E,4 | E2D2 C2B,2 | E,4 E,4 | E2D2 C2B,2 |
[V:M] ^dccB BAGA | B6 ^d2 | ^dccB BAGA | B6 z2 |
[V:A] x8 | x2[FA]2 x4 | x8 | x2[FA]2 x4 |
[V:B] B,4 E,4 | B,4 F,4 | B,4 E,4 | B,4 F,2z2 |
[V:M] !f!g4 g4 | !p!aggf fee^d | !f!g4 g4 | !p!aggf fee^d |
[V:A] [GB]4 [GB]4 | x8 | [GB]4 [GB]4 | x8 |
[V:B] E,4 E,4 | E2D2 C2B,2 | E,4 E,4 | E2D2 C2B,2 |
[V:M] f6 e2 | ^dfed cedc | B^dcB AcBA | GBAG FAGF |
[V:A] x2[^DA]2 x4 | x8 | x8 | x8 |
[V:B] B,4 B,4 | B,4 A,4 | G,4 F,4 | E,4 B,4 |
% Trio
[V:M] !p!{^d}e8 | {^d}e4 {^d}e4 | efef e3B | efef e3B |
[V:A] x2[GB]2 x2[GB]2 | x2[GB]2 x2[GB]2 | x2[GB]2 x4 | x2[GB]2 x4 |
[V:B] E,4 B,4 | E,4 B,4 | E,4 G,4 | E,4 G,4 |
[V:M] ^d4 d4 | ^d4 d4 | ^dffe eddc | cee^d dccB |
[V:A] x2A2 x2A2 | x2A2 x2A2 | x8 | x8 |
[V:B] F,4 B,4 | F,4 B,4 | B,4 F,4 | A,4 B,4 |
[V:M] !>!c4 !>!c4 | !>!c4 !>!c4 | Bc^de fedc | ^dcB^A B4 |
[V:A] x2[EA]2 x2[EA]2 | x2[EA]2 x2[EA]2 | x8 | x6 ^D2 |
[V:B] A,4 E,4 | A,4 E,4 | B,4 A,4 | F,4 B,4 |
[V:M] BccB B3A | ABBA A3G | FGAc BAGF | E2E2 E2z2 |
[V:A] x8 | x8 | x8 | x8 |
[V:B] E,4 G,4 | A,4 E,4 | F,4 B,4 | E,2B,2 E,2z2 |
% Giriş (geçiş)
[V:M] !f!{Bc^d}e4 ^d3c | B6 Bc | cBBA AGGF | E2z2 !>!^d4 |
[V:A] x8 | x4 [EG]4 | x8 | x4 A4 |
[V:B] E,4 F,4 | G,8 | A,4 B,4 | E,2z2 B,4 |
[V:M] !>!e2z2 z4 | z8 |
[V:A] [GB]2x2 x2[GB]2 | x2[GB]2 x2[GB]2 |
[V:B] E,2z2 B,2z2 | E,2z2 B,2z2 |
% 1. bölüm
[V:M] |: E4- EFG^A | B8 | cB^AG =AGFE | E6 (3EFE |
[V:A] |: x8 | x2[EG]2 x2[EG]2 | x8 | x8 |
[V:B] |: E,4 B,4 | E,4 B,4 | E,4 B,4 | E,4 C4 |
[V:M] ^D6 E2 | F6 A2 | A3G G3F | F4- FB^DF |
[V:A] x8 | x8 | x8 | x8 |
[V:B] B,4 F,4 | B,4 F,4 | B,4 E,4 | B,4 B,4 |
[V:M] E6 (3GAG | F6 B2 | B3^A =AGFE | F4 F4 |
[V:A] x8 | x8 | x8 | x8 |
[V:B] E,4 B,4 | B,4 A,4 | G,4 C4 | B,4 B,4 |
[V:M] F3A G3F | E^DEF GFGE | F2B2 !>!^D3F | E2E2 E2z2 :|
[V:A] x8 | x8 | x8 | x8 :|
[V:B] B,4 E,4 | E,4 C4 | B,4 B,4 | E,2B,2 E,2z2 :|
% 2. bölüm
[V:M] |: G3F G3F | E6 (3EFE | ^D3E F3A | G3F E2z2 |
[V:A] |: x8 | x8 | x8 | x8 |
[V:B] |: E,4 B,4 | C4 A,4 | B,4 F,4 | E,4 E,2z2 |
[V:M] B3A ABAG | F6 FG | A2B2 !>!^D3F | E2E2 E2z2 :|
[V:A] x8 | x8 | x8 | x8 :|
[V:B] G,4 A,4 | B,4 A,4 | F,4 B,4 | E,2B,2 E,2z2 :|
`
  });

  add({
    id: 'gitar-mars-alay',
    group: 'Marşlar',
    title: 'Alay Marşı',
    tip: '21. ölçüde ezgi 1. telde 5. ve 7. perdeye çıkar; bas orada boş 4. teldir. İkinci yarı ilk yarının aynısıdır: ilk yarıyı öğrenince bütün marşı çalarsın.',
    abc: String.raw`X:1
T:Alay Marşı
C:Rıfat Bey (1820–1888) · gitar düzenlemesi
M:2/4
L:1/16
Q:1/4=96
%%score (M A B)
V:M clef=treble stem=up
V:A clef=treble stem=down
V:B clef=treble stem=down
K:D
% Kaynak: ezgi, uygulamanın kitaplığındaki "Alay Marşı" (alay-marsi) ile aynıdır. Onun kaynağı: Rıfat Bey'in 1. si bemol trompet
% (kornet) partisi, Millî Savunma Bakanlığı Müzik Arşivi (MSBMA 149); E. Demirtaş ve S. Okçu, "Türk Askerî Marşlarında Makamsal
% Öğeler", Yegah Musicology Journal IX/1 (2026), Nota 5.
% Telif: Rıfat Bey 1888'de öldü. Ezgi serbest.
% Düzenleme: BlokFlüt için yazıldı; bas ve ara sesler yenidir, başka bir düzenlemeden alınmadı.
% Ton: kitaplıkta fa majör, burada re majör; yazılan nota kitaplıktakinden 3 yarım ses pes. Gitar, yazılandan bir oktav pes
% duyulur.
% Hız kitaplıkta 116; iki sesli çalış için burada 96.
% Denetim: ezgi, tekrar işaretleriyle birlikte, kitaplıktakiyle nota nota karşılaştırıldı (398 nota, hepsi aynı). Eşlik, tel,
% perde ve parmak olarak bir betikle baştan sona denendi: bir telde tek ses, en çok dört perde açıklık, her ses yazıldığı süre
% boyunca tutulabiliyor.
[V:M] D4 F3B | A2F2 DEFG | A2z2 !>!c4 | d2z2 z4 ||
[V:A] x8 | x8 | x4 [EG]4 | x8 ||
[V:B] D4 B,4 | F,4 A,4 | A,4 A,4 | D2A,2 D2z2 ||
% A bölümü
[V:M] D4 D4 | FGFE F4 | A3B G4 | F3E D4 |
[V:A] x8 | x8 | x8 | x8 |
[V:B] D4 A,4 | A,4 F,4 | F,4 E,4 | A,4 D4 |
[V:M] A4 A4 | B3A c3B | A3F G3E | F4 z4 |
[V:A] x8 | x8 | x8 | x8 |
[V:B] F,4 D4 | G,4 A,4 | F,4 A,4 | F,4 D4 |
[V:M] D4 D4 | FGFE F4 | A3B G4 | F3E D4 |
[V:A] x8 | x8 | x8 | x8 |
[V:B] D4 A,4 | A,4 F,4 | F,4 E,4 | A,4 D4 |
[V:M] A4 A4 | B3A c3B | A3F G3E | A8 |
[V:A] x8 | x8 | x8 | x8 |
[V:B] F,4 D4 | G,4 A,4 | F,4 B,4 | A,4 B,2C2 |
% B bölümü
[V:M] |: a4 b4 | g3f e4 | a4 g4 | f3e d4 |
[V:A] |: x8 | x8 | x8 | x8 |
[V:B] |: D4 D4 | E,4 A,4 | A,4 A,4 | D4 A,4 |
[V:M] f3e e3d | c3B A4 | d3e f3e | d4 z4 :|
[V:A] x8 | x8 | x8 | x8 :|
[V:B] B,4 G,4 | A,4 E,4 | F,4 A,4 | D4 A,4 :|
% C bölümü
[V:M] |: c4 c4 | c4 c4 | e3d c3B | A3G F4 |
[V:A] |: x2[EG]2 x2[EG]2 | x2[EG]2 x2[EG]2 | x8 | x8 |
[V:B] |: A,4 E,4 | A,4 E,4 | A,4 E,4 | F,4 B,4 |
[V:M] B4 B4 | A3B c3B | ABAG FEFG | A8 :|
[V:A] x8 | x8 | x8 | x8 :|
[V:B] G,4 D4 | F,4 A,4 | F,4 B,4 | A,4 B,2C2 :|
% B bölümü
[V:M] |: a4 b4 | g3f e4 | a4 g4 | f3e d4 |
[V:A] |: x8 | x8 | x8 | x8 |
[V:B] |: D4 D4 | E,4 A,4 | A,4 A,4 | D4 A,4 |
[V:M] f3e e3d | c3B A4 | d3e f3e | d4 z4 :|
[V:A] x8 | x8 | x8 | x8 :|
[V:B] B,4 G,4 | A,4 E,4 | F,4 A,4 | D4 A,4 :|
% D bölümü
[V:M] c4 e4 | dedc B4 | c4 d4 | cdcB A4 |
[V:A] x8 | x8 | x8 | x8 |
[V:B] A,4 E,4 | B,4 B,4 | F,4 B,4 | E,4 A,4 |
[V:M] A4 G4 | F4 A4 | D3E F3E | D4 z4 |
[V:A] x8 | x8 | x8 | x8 |
[V:B] D4 E,4 | B,4 F,4 | G,4 A,4 | D4 A,4 |
[V:M] B3A G3F | E8 | A3G F3E | D4 z4 |
[V:A] x8 | x8 | x8 | x8 |
[V:B] G,4 E,4 | A,4 G,4 | F,4 A,4 | D4 A,4 |
[V:M] f3e e3d | c3B A4 | d3e f3e | d4 z4 ||
[V:A] x8 | x8 | x8 | x8 ||
[V:B] B,4 G,4 | A,4 E,4 | F,4 A,4 | D4 A,4 ||
% B bölümü (son)
[V:M] a4 b4 | g3f e4 | a4 g4 | f3e d4 |
[V:A] x8 | x8 | x8 | x8 |
[V:B] D4 D4 | E,4 A,4 | A,4 A,4 | D4 A,4 |
[V:M] f3e e3d | c3B A4 | d3e f3e | d2d2 d2z2 ||
[V:A] x8 | x8 | x8 | x8 ||
[V:B] B,4 G,4 | A,4 E,4 | F,4 A,4 | D2A,2 D2z2 ||
% Giriş (baştan)
[V:M] D4 F3B | A2F2 DEFG | A2z2 !>!c4 | d2z2 z4 ||
[V:A] x8 | x8 | x4 [EG]4 | x8 ||
[V:B] D4 B,4 | F,4 A,4 | A,4 A,4 | D2A,2 D2z2 ||
% A bölümü
[V:M] D4 D4 | FGFE F4 | A3B G4 | F3E D4 |
[V:A] x8 | x8 | x8 | x8 |
[V:B] D4 A,4 | A,4 F,4 | F,4 E,4 | A,4 D4 |
[V:M] A4 A4 | B3A c3B | A3F G3E | F4 z4 |
[V:A] x8 | x8 | x8 | x8 |
[V:B] F,4 D4 | G,4 A,4 | F,4 A,4 | F,4 D4 |
[V:M] D4 D4 | FGFE F4 | A3B G4 | F3E D4 |
[V:A] x8 | x8 | x8 | x8 |
[V:B] D4 A,4 | A,4 F,4 | F,4 E,4 | A,4 D4 |
[V:M] A4 A4 | B3A c3B | A3F G3E | A8 |
[V:A] x8 | x8 | x8 | x8 |
[V:B] F,4 D4 | G,4 A,4 | F,4 B,4 | A,4 B,2C2 |
% B bölümü
[V:M] |: a4 b4 | g3f e4 | a4 g4 | f3e d4 |
[V:A] |: x8 | x8 | x8 | x8 |
[V:B] |: D4 D4 | E,4 A,4 | A,4 A,4 | D4 A,4 |
[V:M] f3e e3d | c3B A4 | d3e f3e | d4 z4 :|
[V:A] x8 | x8 | x8 | x8 :|
[V:B] B,4 G,4 | A,4 E,4 | F,4 A,4 | D4 A,4 :|
% C bölümü
[V:M] |: c4 c4 | c4 c4 | e3d c3B | A3G F4 |
[V:A] |: x2[EG]2 x2[EG]2 | x2[EG]2 x2[EG]2 | x8 | x8 |
[V:B] |: A,4 E,4 | A,4 E,4 | A,4 E,4 | F,4 B,4 |
[V:M] B4 B4 | A3B c3B | ABAG FEFG | A8 :|
[V:A] x8 | x8 | x8 | x8 :|
[V:B] G,4 D4 | F,4 A,4 | F,4 B,4 | A,4 B,2C2 :|
% B bölümü
[V:M] |: a4 b4 | g3f e4 | a4 g4 | f3e d4 |
[V:A] |: x8 | x8 | x8 | x8 |
[V:B] |: D4 D4 | E,4 A,4 | A,4 A,4 | D4 A,4 |
[V:M] f3e e3d | c3B A4 | d3e f3e | d4 z4 :|
[V:A] x8 | x8 | x8 | x8 :|
[V:B] B,4 G,4 | A,4 E,4 | F,4 A,4 | D4 A,4 :|
% D bölümü
[V:M] c4 e4 | dedc B4 | c4 d4 | cdcB A4 |
[V:A] x8 | x8 | x8 | x8 |
[V:B] A,4 E,4 | B,4 B,4 | F,4 B,4 | E,4 A,4 |
[V:M] A4 G4 | F4 A4 | D3E F3E | D4 z4 |
[V:A] x8 | x8 | x8 | x8 |
[V:B] D4 E,4 | B,4 F,4 | G,4 A,4 | D4 A,4 |
[V:M] B3A G3F | E8 | A3G F3E | D4 z4 |
[V:A] x8 | x8 | x8 | x8 |
[V:B] G,4 E,4 | A,4 G,4 | F,4 A,4 | D4 A,4 |
[V:M] f3e e3d | c3B A4 | d3e f3e | d4 z4 ||
[V:A] x8 | x8 | x8 | x8 ||
[V:B] B,4 G,4 | A,4 E,4 | F,4 A,4 | D4 A,4 ||
% B bölümü (son)
[V:M] a4 b4 | g3f e4 | a4 g4 | f3e d4 |
[V:A] x8 | x8 | x8 | x8 |
[V:B] D4 D4 | E,4 A,4 | A,4 A,4 | D4 A,4 |
[V:M] f3e e3d | c3B A4 | d3e f3e | d2d2 d2z2 |]
[V:A] x8 | x8 | x8 | x8 |]
[V:B] B,4 G,4 | A,4 E,4 | F,4 A,4 | D2A,2 D2z2 |]
`
  });

  add({
    id: 'gitar-mars-mecidiye',
    group: 'Marşlar',
    title: 'Mecidiye Marşı',
    tip: 'İlk bölümün 7. ölçüsünde ezgi 1. telde 8. perdeye çıkar; bas orada boş 4. ve 6. teldir, elin serbesttir. İkinci bölümün başında la minör ve mi majör akorlarını sırayla bas: orada yalnız iki parmağın çalışır.',
    abc: String.raw`X:1
T:Mecidiye Marşı
C:Giuseppe Donizetti Paşa (1788–1856) · Sultan Abdülmecid'in marşı, 1839 · gitar düzenlemesi
M:4/4
L:1/16
Q:1/4=100
%%score (M A B)
V:M clef=treble stem=up
V:A clef=treble stem=down
V:B clef=treble stem=down
K:Am
% Kaynak: ezgi, uygulamanın kitaplığındaki "Mecidiye Marşı" (mecidiye-marsi) ile aynıdır. Onun kaynağı: eski bir el yazması
% notanın tıpkıbasımı, E. Üngör, Türk Marşları, s. 86-87, https://nationalanthems.info/ote-61.htm
% (yalnız üst dizeğin ezgisi; kaynağın piyano eşliği kullanılmadı).
% Telif: Beste 1839, Donizetti 1856'da öldü. Ezgi serbest.
% Düzenleme: BlokFlüt için yazıldı; bas ve ara sesler yenidir, başka bir düzenlemeden alınmadı.
% Ton: kitaplıkta do minör ve do majör, burada la minör ve la majör; yazılan nota kitaplıktakinden 3 yarım ses pes. Gitar,
% yazılandan bir oktav pes duyulur.
% Hız kitaplıkta 108; iki sesli çalış için burada 100.
% Denetim: ezgi, tekrar işaretleriyle birlikte, kitaplıktakiyle nota nota karşılaştırıldı (225 nota, hepsi aynı). Eşlik, tel,
% perde ve
% parmak olarak bir betikle baştan sona denendi: bir telde tek ses, en çok dört perde açıklık, her ses yazıldığı süre boyunca
% tutulabiliyor.
[V:M] |: A3c | e4 e3e f4 a3f | e12 e3a | a4 ^g3^f f4 e3^d |
[V:A] |: x4 | x2[Ac]2 x12 | x2[Ac]2 x2[Ac]2 x2[Ac]2 x4 | x16 |
[V:B] |: z4 | A,4 E,4 D4 A,4 | A,4 E,4 A,4 E,4 | A,4 E,4 B,4 E,4 |
[V:M] c3d e3c A4 A3c | e6 fg a4 a3a | g6 ab c'4 c3d | e4 e3e g3f d3e |
[V:A] x16 | x2[Gc]2 x12 | x4 [GB]4 x2G2 x4 | x2[Gc]2 x12 |
[V:B] A,4 E,4 A,4 A,4 | C8 A,4 D4 | D8 E,4 C4 | C4 C4 G,4 G,4 |
[V:M] c4 c3c c4 :|
[V:A] x2[EG]2 x2[EG]2 [EG]4 :|
[V:B] C4 G,4 C4 :|
% 2. bölüm
[V:M] |: e3e | e4 e3e e4 e3e | e4 e3e e4 e3e | e4 d3c c4 B3A |
[V:A] |: x4 | [Ac]4 [^GB]4 [Ac]4 [^GB]4 | [Ac]4 [^GB]4 [Ac]4 [^GB]4 | x16 |
[V:B] |: z4 | A,4 E,4 A,4 E,4 | A,4 E,4 A,4 E,4 | C4 B,4 A,4 E,4 |
[V:M] E2F2 ^F2G2 ^G2A2 ^A2B2 | c6 BA ^G6 AB | A4 a8 a4- | a4 g3f e3d B3c |
[V:A] x16 | x4E4 x4E4 | x4 x2[EA]2 x2[EA]2 x4 | x16 |
[V:B] E,16 | A,8 E,8 | A,4 E,4 A,4 E,4 | A,4 D4 E,4 E,4 |
[V:M] A4 a3a a4 :|
[V:A] x4 [EA]4 [EA]4 :|
[V:B] A,4 E,4 A,4 :|
% 3. bölüm (do majör)
[V:M] |: [K:A] A3c | e4 e3e e4 f3e | a4 c3e A4 f3e | d4 G3B E4 e3d |
[V:A] |: [K:A] x4 | x2[Ac]2 x4 x2[Ac]2 x4 | x16 | x8 B,4 x4 |
[V:B] |: [K:A] z4 | A,4 E,4 A,4 D4 | A,8 A,4 D4 | E,8 E,8 |
[V:M] c4 E2A2 c2E2 A2c2 | e4 e3e e4 f3e |1 a4 c3e A4 a3g | fgfe ^dedc BcBA GAGF |
[V:A] x16 | x2[Ac]2 x4 x2[Ac]2 x4 |1 x16 | x16 |
[V:B] A,8 A,8 | A,4 E,4 A,4 D4 |1 A,8 A,4 E,4 | A,4 B,4 E,4 B,4 |
[V:M] E4 e3e e4 :|2 a4 c3c c4 d3c | f4 B3c d4 f3g | a2Bc defg a4 |
[V:A] x4 [GB]4 [GB]4 :|2 x16 | x8 x2G2 x4 | x8 [Ac]4 |
[V:B] E,4 B,4 E,4 :|2 A,4 E,4 A,4 A,4 | D4 B,4 E,4 E,4 | A,4 E,4 A,4 |
% 4. bölüm
[V:M] |: c3c | c4 d3=c ^c4 d3=c | c4 c3c c4 ^d4 | e4 =f3^d e4 f3d |
[V:A] |: x4 | x2[EA]2 x4 x2[EA]2 x4 | x2[EA]2 x12 | x2[GB]2 x4 x2[GB]2 x4 |
[V:B] |: z4 | A,8 A,8 | A,4 E,4 A,4 B,4 | E,4 B,4 E,4 B,4 |
[V:M] e4 e3e e4 A3c | e4 e3e e4 f3e | a4 c3c c4 d3c | f4 B3c d4 F3G |
[V:A] x2[GB]2 x4 x2[GB]2 x4 | x2[Ac]2 x4 x2[Ac]2 x4 | x16 | x8 x2G2 x4 |
[V:B] E,4 B,4 E,4 z4 | A,4 E,4 A,4 D4 | A,4 E,4 A,4 A,4 | D4 B,4 E,4 E,4 |
[V:M] A2Bc defg a4 :|
[V:A] x8 [Ac]4 :|
[V:B] A,4 E,4 A,4 :|
`
  });

  add({
    id: 'gitar-mars-aziziye',
    group: 'Marşlar',
    title: 'Aziziye Marşı',
    tip: '11. ölçüde ezgi 1. telde 7. perdeye çıkar; bas orada boş 6. teldir, elin rahatça kayar. Girişteki yarım yarım inişi parmak parmak yavaş çalış.',
    abc: String.raw`X:1
T:Aziziye Marşı
C:Callisto Guatelli Paşa (1819–1899) · gitar düzenlemesi
M:C|
L:1/16
Q:1/4=126
%%score (M A B)
V:M clef=treble stem=up
V:A clef=treble stem=down
V:B clef=treble stem=down
K:Am
% Kaynak: ezgi, uygulamanın kitaplığındaki "Aziziye Marşı" (aziziye-marsi) ile aynıdır. Onun kaynağı: S. Okçu ve M. Yanar,
% "Callisto Guatelli'nin Sultan Abdülaziz'in Müzikal Kimliği Üzerindeki Etkileri", Yegah Musicology Journal 7/3 (2024), s.
% 409-411, Nota 4, https://dergipark.org.tr/tr/download/article-file/4095397 (yalnız ezgi).
% Telif: Guatelli 1899'da öldü. Ezgi serbest.
% Düzenleme: BlokFlüt için yazıldı; bas ve ara sesler yenidir, başka bir düzenlemeden alınmadı.
% Ton: kitaplıkta do minör, burada la minör; yazılan nota kitaplıktakinden 3 yarım ses pes. Gitar, yazılandan bir oktav pes
% duyulur.
% Hız kitaplıkta 160 (kaynakta yalnız "Tempo di marcia"); iki sesli çalış için burada 126.
% Denetim: ezgi, tekrar işaretleriyle birlikte, kitaplıktakiyle nota nota karşılaştırıldı (200 nota, hepsi aynı). Eşlik, tel,
% perde ve parmak olarak bir betikle baştan sona denendi: bir telde tek ses, en çok dört perde açıklık, her ses yazıldığı süre
% boyunca tutulabiliyor.
[V:M] A4 A2c2 f4 e4 | ^d4 e4 z8 | c4 A2B2 c4 B2A2 | ^G2B2 E8 z4 |
[V:A] x16 | x8 [^GB]4 x4 | x16 | x16 |
[V:B] A,4 E,4 D4 A,4 | B,4 E,4 E,4 z4 | A,4 E,4 A,4 E,4 | E,4 B,4 E,4 E,4 |
[V:M] A4 A2c2 f4 e4 | d4 f4 z8 | z2e2 ^d2=d2 ^c2=c2 B2_B2 | A4 z4 z8 |
[V:A] x16 | x8 A4 x4 | x16 | x16 |
[V:B] A,4 E,4 D4 A,4 | D4 A,4 D4 z4 | E,8 E,8 | A,4 E,4 A,4 z4 |
% 1. bölüm
[V:M] |: E2A2 B8 c4 | A2c2 ^d8 e4 | f2^g2 b8 a4 | a2ez e8 e4 |
[V:A] |: x16 | x16 | x16 | x16 |
[V:B] |: A,4 E,4 A,4 E,4 | A,4 C4 A,4 E,4 | D4 E,4 E,4 A,4 | C4 E,4 A,4 E,4 |
[V:M] d2b2 e8 d4 | c2a2 d8 c4 | B2^g2 c8 B4 | A2^G2 A2B2 E4 z4 |
[V:A] x16 | x16 | x16 | x16 |
[V:B] E,8 E,8 | A,8 A,4 E,4 | E,4 E,4 E,4 ^G,4 | A,4 B,4 E,4 E,4 |
[V:M] E2A2 B8 c4 | A2c2 ^d8 e4 | f2^g2 a2g2 b2a2 d2f2 | f2ez e8 e4 |
[V:A] x16 | x16 | x16 | x16 |
[V:B] A,4 E,4 A,4 E,4 | A,4 C4 A,4 E,4 | D4 D4 E,4 E,4 | A,4 E,4 A,4 E,4 |
[V:M] e2g2 f4- f2d2 c2B2 | ^d2f2 e4- e2c2 B2A2 | e2^d2 e2f2 e2d2 c2B2 | A2c2 e2a2 A4 z4 :|
[V:A] x16 | x16 | x16 | x16 :|
[V:B] D4 A,4 D4 A,4 | C4 E,4 A,4 ^G,4 | E,4 B,4 E,4 E,4 | A,4 C4 A,4 z4 :|
% 2. bölüm
[V:M] |: g6 b2 a4 f4 | e4 a4 g8 | G2e2 d2^c2 d6 F2 | E2A2 G2^F2 G8 |
[V:A] |: x16 | x16 | x16 | x16 |
[V:B] |: G,4 D4 D4 G,4 | C4 G,4 C4 G,4 | G,4 G,4 G,4 B,4 | C4 E,4 C4 G,4 |
[V:M] g6 b2 a4 f4 | e4 a4 g8 | F2A2 ^G2F2 =G6 E2 | E2c2 B2^A2 B6 E2 |
[V:A] x16 | x16 | x16 | x16 |
[V:B] G,4 D4 D4 G,4 | C4 G,4 C4 G,4 | A,4 F,4 C4 G,4 | ^G,4 E,4 B,4 E,4 |
[V:M] E2c2 B2^A2 B6 E2 | E2d2 c2B2 c6 F2 | E2e2 d2^c2 d6 E2 | E2f2 e2^d2 e2e2 e2e2 |
[V:A] x16 | x16 | x16 | x16 |
[V:B] ^G,4 E,4 ^G,4 B,4 | A,4 E,4 A,4 A,4 | E,4 B,4 E,4 B,4 | E,4 B,4 E,4 E,4 |
[V:M] e2g2 f4- f2d2 c2B2 | ^d2f2 e4- e2c2 B2A2 | e2c2 d2B2 c2A2 B2^G2 | A4 c2e2 a4 z4 :|
[V:A] x16 | x16 | x16 | x16 :|
[V:B] D4 A,4 D4 A,4 | C4 E,4 A,4 ^G,4 | C4 B,4 A,4 E,4 | A,4 E,4 A,4 z4 :|
`
  });

  add({
    id: 'gitar-mars-kacanik',
    group: 'Marşlar',
    title: 'Kaçanik Marşı (kısa)',
    tip: 'Girişte ezgi trompet çağrısıdır, başparmağın altında boş 6. teli davul gibi vurur. 1. bölümün on altılıklarını dört dört, çok yavaş çalış; bas her vuruşta tek notadır.',
    abc: String.raw`X:1
T:Kaçanik Marşı (kısa)
C:İbrahim Mehmet Ali (1874–1936) · gitar düzenlemesi
M:2/4
L:1/16
Q:1/4=92
%%score (M A B)
V:M clef=treble stem=up
V:A clef=treble stem=down
V:B clef=treble stem=down
K:Em
% Kaynak: ezgi, uygulamanın kitaplığındaki "Kaçanik Marşı (kısa)" (kacanik-marsi) ile aynıdır. Onun kaynağı: İbrahim Mehmet
% Ali'nin el yazması mi bemol klarnet partisi ve trompet partisinin girişi, Millî Savunma Bakanlığı Müzik Arşivi (MSBMA 233); E.
% Demirtaş ve S. Okçu, "Türk Askerî Marşlarında Makamsal Öğeler", Yegah Musicology Journal IX/1 (2026), Nota 7 ve 8.
% Telif: Besteci 1936'da öldü. Ezgi serbest.
% Düzenleme: BlokFlüt için yazıldı; bas ve ara sesler yenidir, başka bir düzenlemeden alınmadı.
% Ton: kitaplıkta si bemol minör, triosu mi bemol majör; burada mi minör, triosu la majör; yazılan nota kitaplıktakinden 6 yarım
% ses pes. Gitar, yazılandan bir oktav pes duyulur.
% Kısa sürüm: giriş, 1. bölüm ve trio (kitaplıktaki gibi). Hız kitaplıkta 112 (varsayım, kaydı yok); iki sesli çalış için burada
% 92.
% Denetim: ezgi, tekrar işaretleriyle birlikte, kitaplıktakiyle nota nota karşılaştırıldı (349 nota, hepsi aynı). Eşlik, tel,
% perde ve parmak olarak bir betikle baştan sona denendi: bir telde tek ses, en çok dört perde açıklık, her ses yazıldığı süre
% boyunca tutulabiliyor.
[V:M] E3B, | E2B,6- | B,2z2 ^G3E | ^G2E6- |
[V:A] x4 | x8 | x8 | x8 |
[V:B] z4 | E,4 E,4 | E,4 E,4 | E,4 E,4 |
[V:M] E2z2 B,3E | ^G8- | ^G2z2 B,3E | ^G8- |
[V:A] x8 | x8 | x8 | x8 |
[V:B] E,4 E,4 | E,4 E,4 | E,4 E,4 | E,4 E,4 |
[V:M] ^G2z2 z2B,B, | E2^G2 E2B,B, | E2B,2 E2B,B, | E2^G2 E2B,B, |
[V:A] x8 | x8 | x8 | x8 |
[V:B] E,4 E,4 | E,4 E,4 | E,4 E,4 | E,4 E,4 |
[V:M] E2B,2 E4 | B,3B, E3E | B,3B, E3E | B,2B,B, B,2B,2 |
[V:A] x8 | x8 | x8 | x8 |
[V:B] E,4 E,4 | E,4 E,4 | E,4 E,4 | E,4 E,4 |
[V:M] E4 B,4 | B,3B, E3E | B,3B, E3E | B,2B,B, B,2B,2 |
[V:A] x8 | x8 | x8 | x8 |
[V:B] E,4 E,4 | E,4 E,4 | E,4 E,4 | E,4 E,4 |
[V:M] E2z2 z2(3Bc^d |
[V:A] x8 |
[V:B] E,4 z4 |
% 1. bölüm
[V:M] e4 gfga | gfe4 ^de | f3g A^GAc | B^AB4 AB |
[V:A] x8 | x8 | x8 | x8 |
[V:B] E,4 B,4 | E,4 B,4 | B,4 F,4 | E,4 B,4 |
[V:M] c2^dc B2^AB | ^ABG4 AG | gffe e^ddc | cBB^A B=AGF |
[V:A] x8 | x8 | x8 | x8 |
[V:B] A,4 E,4 | E,4 E,4 | E,4 B,4 | A,4 F,4 |
[V:M] E4 GFGA | GFE4 ^DE | F3G A^GAc | B^AB4 AB |
[V:A] x8 | x8 | x8 | x8 |
[V:B] E,4 B,4 | E,4 B,4 | B,4 F,4 | E,4 B,4 |
[V:M] c3B c2Bc | ^def4 ed | fe^dc BAGF | E2{F}E^D E2(3Bc^d |
[V:A] x8 | x8 | x8 | x8 |
[V:B] A,4 E,4 | B,4 F,4 | B,4 F,4 | E,2B,2 E,2z2 |
% 1. bölüm (tekrar)
[V:M] e4 gfga | gfe4 ^de | f3g A^GAc | B^AB4 AB |
[V:A] x8 | x8 | x8 | x8 |
[V:B] E,4 B,4 | E,4 B,4 | B,4 F,4 | E,4 B,4 |
[V:M] c2^dc B2^AB | ^ABG4 AG | gffe e^ddc | cBB^A B=AGF |
[V:A] x8 | x8 | x8 | x8 |
[V:B] A,4 E,4 | E,4 E,4 | E,4 B,4 | A,4 F,4 |
[V:M] E4 GFGA | GFE4 ^DE | F3G A^GAc | B^AB4 AB |
[V:A] x8 | x8 | x8 | x8 |
[V:B] E,4 B,4 | E,4 B,4 | B,4 F,4 | E,4 B,4 |
[V:M] c3B c2Bc | ^def4 ed | fe^dc BAGF |
[V:A] x8 | x8 | x8 |
[V:B] A,4 E,4 | B,4 F,4 | B,4 F,4 |
[V:M] E2{F}E^D E2z2 | [K:A] A8 | A3G A3B | c6 A2 |
[V:A] x8 | [K:A] x8 | x8 | x2[EA]2 x4 |
[V:B] E,2B,2 E,2z2 | [K:A] A,4 E,4 | A,4 E,4 | A,4 E,4 |
[V:M] E4 E3E | d8 | d3c B3A | c6 =c^c |
[V:A] x8 | x2[EG]2 x2[EG]2 | x8 | x2[EA]2 x4 |
[V:B] A,4 A,4 | E,4 E,4 | E,4 E,4 | A,4 E,4 |
[V:M] c4 c3c | f6 e2 | e2Bc d4 | (3d2A2B2 c4 |
[V:A] x2[EA]2 x4 | x2A2 x4 | x8 | x8 |
[V:B] A,4 E,4 | D4 A,4 | E,4 B,4 | E,4 A,4 |
[V:M] c2z=c ^c2zd | c6 B2 | bafg b3g | f8 |
[V:A] x8 | x2[EA]2 x4 | x8 | x2[^DA]2 x2[^DA]2 |
[V:B] A,4 E,4 | A,4 E,4 | E,4 E,4 | B,4 B,4 |
[V:M] f4 z4 | f3e e4 | d8 | c3e e4 |
[V:A] x8 | x8 | x2[EG]2 x2[EG]2 | x8 |
[V:B] B,4 E,4 | A,4 E,4 | E,4 E,4 | A,4 E,4 |
[V:M] c8 | c3B B3A | A3G G3F | F3E G3F |
[V:A] x2[EA]2 x2[EA]2 | x8 | x8 | x8 |
[V:B] A,4 E,4 | E,4 F,4 | C4 B,4 | A,4 B,4 |
[V:M] F3E E3F | F3E E4 | D8 | c3e e4 |
[V:A] x8 | x8 | x8 | x8 |
[V:B] E,4 E,4 | A,4 E,4 | E,4 B,4 | A,4 E,4 |
[V:M] c8 | c3B B3A | A3G G3F | F3E c2GB |
[V:A] x2[EA]2 x2[EA]2 | x8 | x8 | x8 |
[V:B] A,4 E,4 | E,4 F,4 | C4 B,4 | A,4 E,4 |
[V:M] A2AA A2z2 |]
[V:A] x8 |]
[V:B] A,2E,2 A,2z2 |]
`
  });

  add({
    id: 'gitar-carulli-vals-op241-1',
    group: 'Kolay parçalar',
    title: 'Carulli · Vals, Do majör (Op. 241 No. 1)',
    tip: 'Baş parmak ölçünün ilk vuruşunda bası çalar, sonra iki parmak aynı çifti iki kez birlikte çeker. Bası basan parmağını ölçü bitene kadar kaldırma.',
    abc: String.raw`X:1
T:Carulli · Vals, Do majör (Op. 241 No. 1)
C:Ferdinando Carulli (1770–1841)
M:3/8
L:1/8
Q:3/8=54
%%score (M B)
V:M clef=treble stem=up
V:B clef=treble stem=down
K:C
% Kaynak: Mutopia Project (Mutopia-2018/12/04-1656), dizgi Louie van Bommel, CC BY 4.0;
% dayandığı baskı: A. Eggers, Guitar-Skole, Kopenhag, 1900 (Danimarka Kraliyet Kütüphanesi, RiBS 0213).
% Parmak numaraları baskıdaki gibi. "D.C. al Fine" açıldı: üçüncü bölümden sonra ilk iki bölüm tekrarsız bir kez daha yazıldı.
% Kaynakta aynı anda iki seste birden yazılı notalar burada bir kez, onu uzun tutan seste yazıldı.
% Notalar kaynağın MIDI dosyasıyla ve eski baskının taramasıyla ölçü ölçü karşılaştırıldı.
[V:M] |: z[ce][ce] | z[Bf][Bf] | z[ce][ce] | !4!dBG |
[V:B] |: !>!C3 | D3 | C3 | x3 |
[V:M] z[ce][ce] | z[Bf][Bf] | GAB | c2 z :|
[V:B] C3 | D3 | x3 | C2 z :|
[V:M] |: z[GB][GB] | z[Gc][Gc] | z[Bf][Bf] | z[ce][ce] |
[V:B] |: F3 | E3 | D3 | C3 |
[V:M] z[GB][GB] | z[Gc][Gc] | fdB | c2 z :|
[V:B] F3 | E3 | D3 | C2 z :|
[V:M] |: Ace | Ace | !4!dcB | cBc |
[V:B] |: A,3 | A,3 | E,3 | A,3 |
[V:M] Ace | Ace | !4!dcB | A2 z :|
[V:B] A,3 | A,3 | E,3 | A,2 z :|
% Baştan Fine'ye kadar (D.C. al Fine), tekrarsız
[V:M] z[ce][ce] | z[Bf][Bf] | z[ce][ce] | !4!dBG |
[V:B] !>!C3 | D3 | C3 | x3 |
[V:M] z[ce][ce] | z[Bf][Bf] | GAB | c2 z |
[V:B] C3 | D3 | x3 | C2 z |
[V:M] z[GB][GB] | z[Gc][Gc] | z[Bf][Bf] | z[ce][ce] |
[V:B] F3 | E3 | D3 | C3 |
[V:M] z[GB][GB] | z[Gc][Gc] | fdB | c2 z |]
[V:B] F3 | E3 | D3 | C2 z |]
`
  });

  add({
    id: 'gitar-mertz-andantino-la-minor',
    group: 'Kolay parçalar',
    title: 'Mertz · Andantino, La minör',
    tip: 'Ezgi ince telin 5. perdesindeki la notasından gam gibi aşağı iner: dördüncü parmağını önce oraya hazırla. Altındaki kalın la boş teldir, bütün ölçü boyunca çınlamalı.',
    abc: String.raw`X:1
T:Mertz · Andantino, La minör
C:Johann Kaspar Mertz (1806–1856)
M:4/4
L:1/8
Q:1/4=92
%%score (M A B)
V:M clef=treble stem=up
V:A clef=treble stem=down
V:B clef=treble stem=down
K:Am
% Kaynak: Mutopia Project (Mutopia-2009/06/08-1659), dizgi Louie van Bommel, CC BY 4.0;
% dayandığı baskı: A. Eggers, Guitar-Skole, Kopenhag, 1900 (Danimarka Kraliyet Kütüphanesi, RiBS 0213).
% Dizginin baskıya göre düzeltilen yerleri: 12. ölçünün ilk notası üst seste de sol diyez (dizgide sol natürel), 15. ölçüdeki re notasının parmağı (4) eklendi.
% Parmak numaraları baskıdaki gibi.
% Kaynakta aynı anda iki seste birden yazılı notalar burada bir kez, onu uzun tutan seste yazıldı.
% Notalar kaynağın MIDI dosyasıyla ve eski baskının taramasıyla ölçü ölçü karşılaştırıldı.
[V:M] !4!a2 !2!g!1!f e!3!d !1!cB | !2!A2 [!4!d!1!f]2 [!2!A!1!ce]2 z2 | !4!a2 !2!g!1!f e!3!d cB | !2!A2 [A!4!d]2 [!1!^GBe]2 z2 |
[V:A] x8 | x8 | x8 | x8 |
[V:B] A,8 | x2 D2 A,2 x2 | A,8 | x2 !3!F2 !2!E2 x2 |
[V:M] !4!a2 !2!g!1!f e!3!d !1!cB | !2!A2 [GB!4!g]!1!f [Gce]2 z2 | (3[!2!Ae]!4!de !>!!4!g3/2f/2 c2 Bc | e2 !4!d2 !1!c2 z2 ||
[V:A] x8 | x8 | x8 | x8 ||
[V:B] A,8 | x2 !3!G,2 C2 x2 | !3!F2 D2 G2 x2 | [!3!G,GB]4 [!3!C!2!EG]2 x2 ||
[V:M] Bc !>!!4!d4 e2 | !4!de !>!!2!f4 e2 | (!>!!1!fe) dc ze ze | ze ze ze ze |
[V:A] x8 | x8 | z4 B2 A2 | ^G2 !>!E2 D2 B,2 |
[V:B] x4 [!3!F!2!A]2 [!2!E!1!^G]2 | x4 [E,!1!^GB]4 | E,8 | E,8 |
[V:M] !4!a2 !2!g!1!f e!3!d !1!cB | !2!A2 [!4!d!1!f]2 [Ace]2 z2 | !4!a2 !2!g!1!f e!4!d cB | c2 [^GB]2 A2 z2 |]
[V:A] x8 | x8 | x8 | x8 |]
[V:B] A,8 | x2 D2 A,2 x2 | A,4 xD E!3!F | E2 E,2 A,2 x2 |]
`
  });

  add({
    id: 'gitar-carulli-andantino-op241-5',
    group: 'Kolay parçalar',
    title: 'Carulli · Andantino, Sol majör (Op. 241 No. 5)',
    tip: 'İlk dört ölçüde ezginin her notasının ardından boş sol teli çalınır: önce yalnız ezgiyle bası çal, sonra aradaki solleri hafifçe ekle. İkinci bölümde bas vuruşta, öteki notalar hemen arkasında gelir.',
    abc: String.raw`X:1
T:Carulli · Andantino, Sol majör (Op. 241 No. 5)
C:Ferdinando Carulli (1770–1841)
M:2/4
L:1/16
Q:1/4=72
%%score (M B)
V:M clef=treble stem=up
V:B clef=treble stem=down
K:G
% Kaynak: Mutopia Project (Mutopia-2018/12/04-1662), dizgi Louie van Bommel, CC BY 4.0;
% dayandığı baskı: A. Eggers, Guitar-Skole, Kopenhag, 1900 (Danimarka Kraliyet Kütüphanesi, RiBS 0213).
% Parmak numaraları baskıdaki gibi.
% Kaynakta aynı anda iki seste birden yazılı notalar burada bir kez, onu uzun tutan seste yazıldı.
% Notalar kaynağın MIDI dosyasıyla ve eski baskının taramasıyla ölçü ölçü karşılaştırıldı.
[V:M] |: BGBG cGcG | !4!dGdG d2e!2!f | !4!gGgG !2!fGfG | eGeG !4!d2z2 |
[V:B] |: !mf!G,2G,2 A,2A,2 | !2!B,2B,2 B,2z2 | !2!E2E2 D2D2 | !3!C2C2 !2!B,2x2 |
[V:M] [Ac]D[Ac]D [Ac]Ded | [GB]D[GB]D [GB]D!3!g!2!f | zez!4!d zczB | Bc^cd A2z2 :|
[V:B] x8 | x8 | !3!C2!2!B,2 A,2G,2 | D4 D2x2 :|
[V:M] |: z!1!c!3!fc zcfc | z!4!gz!3!d zBzd | z!1!c!3!fc zcfc | z!4!gz!3!d zBz!4!d |
[V:B] |: D4 D4 | !>!G2!>!G2 !>!G2!>!G2 | D4 D4 | !>!G2!>!G2 !>!G2!>!G2 |
[V:M] zGez zG!4!dz | z!2!A!3!fz zB!4!gz | zecA BdcA | zGz2 z4 :|
[V:B] !3!C3C !2!B,3B, | D3D !2!E3E | C4 D2D2 | !>!G,2!>!D!>!B, !>!G,2x2 :|
`
  });

  add({
    id: 'gitar-carulli-vals-re-major',
    group: 'Kolay parçalar',
    title: 'Carulli · Vals, Re majör',
    tip: 'Çoğu ölçü iki hızlı notayla başlar, vurgu onların ardından gelen uzun notadadır: önce ritmi elinle vur, sonra çal. Kalın re ve la basları boş teldir, sol elin ezgiye kalır.',
    abc: String.raw`X:1
T:Carulli · Vals, Re majör
C:Ferdinando Carulli (1770–1841)
M:3/8
L:1/16
Q:3/8=50
%%score (M B)
V:M clef=treble stem=up
V:B clef=treble stem=down
K:D
% Kaynak: Mutopia Project (Mutopia-2018/12/04-1665), dizgi Louie van Bommel, CC BY 4.0;
% dayandığı baskı: A. Eggers, Guitar-Skole, Kopenhag, 1900 (Danimarka Kraliyet Kütüphanesi, RiBS 0213).
% Parmak numaraları baskıdaki gibi; dizgideki bir numara baskıya göre düzeltildi (4. ölçünün son notası: 3 yerine 1).
% Kaynakta aynı anda iki seste birden yazılı notalar burada bir kez, onu uzun tutan seste yazıldı.
% Notalar kaynağın MIDI dosyasıyla ve eski baskının taramasıyla ölçü ölçü karşılaştırıldı.
[V:M] |: !mf!!1!A2 | A!3!d!>!!2!f2d2 | d2!2!c2A2 | !1!A!2!c!4!g2e2 | e2!3!d2!1!A2 |
[V:B] |: x2 | D6 | A,4 z2 | A,6 | D4 z2 |
[V:M] Ad!>!f2d2 | Ac!>!!4!g2e2 | fdzfec | d2z2 :|
[V:B] D6 | A,6 | D2A2A,2 | D2x2 :|
[V:M] |: !f!A2 | Ace2[ce]2 | Adf2[df]2 | Ac!4!g2[cg]2 | f2e2d2 |
[V:B] |: x2 | A,4 A,2 | A,4 A,2 | A,4 A,2 | D6 |
[V:M] Ace2[ce]2 | Adf2[df]2 | Ac!4!g2[df]2 | [ce]2z2!mf!A2 |
[V:B] A,4 A,2 | A,4 A,2 | A,4 A,2 | A,2x2z2 |
[V:M] Ad!>!f2d2 | d2c2A2 | Ac!>!!4!g2e2 | e2d2A2 |
[V:B] D6 | A,4 z2 | A,6 | D4 z2 |
[V:M] Ad!>!f2d2 | Ac!>!!4!g2e2 | fdzfec | d2z2 :|
[V:B] D6 | A,6 | D2A2A,2 | D2x2 :|
`
  });

  add({
    id: 'gitar-aguado-etut-la-minor',
    group: 'Kolay parçalar',
    title: 'Aguado · Etüt, La minör',
    tip: 'Her vuruşta baş parmak bir bas çalar, ardından üç hızlı nota gelir: önce bu dört notayı akor gibi birden bas, elin yerini öğren, sonra tek tek çal. 2. ölçünün sonunda aynı mi sesi bir 2. telin 5. perdesinde, bir boş ince telde çıkar.',
    abc: String.raw`X:1
T:Aguado · Etüt, La minör
C:Dionisio Aguado (1784–1849)
M:4/4
L:1/16
Q:1/4=69
%%score (M B)
V:M clef=treble stem=up
V:B clef=treble stem=down
K:Am
% Kaynak: Mutopia Project (Mutopia-2016/07/18-1833), dizgi Glen Larsen, CC BY-SA 4.0;
% dayandığı baskı: D. Aguado, Nuevo Método para Guitarra, Schonenberger, Paris (S. 1320), 2. bölüm, 10. alıştırma (Boije 18).
% Dizginin baskıya göre düzeltilen yeri: 9. ölçünün üçüncü vuruşunda üst nota re (dizgide mi).
% Parmak numaraları ve teller baskıdaki gibi; 7. ölçünün başındaki 4 ile 15. ölçünün basındaki 4, hangi notanın olduğu belli olmadığı için yazılmadı.
% Kaynakta aynı anda iki seste birden yazılı notalar burada bir kez, onu uzun tutan seste yazıldı.
% Notalar kaynağın MIDI dosyasıyla ve eski baskının taramasıyla ölçü ölçü karşılaştırıldı.
[V:M] |: zcec zcec zded zBeB | zcec zcec zcec z!4!!s2!ee!s2!e | zded zded zBeB zded | zcec zcec zcec zcec |
[V:B] |: A,4 A4 !4!!s3!B4 ^G4 | A4 A,4 A4 !3!!s3!c4 | !3!!s3!B4 !1!E4 ^G4 E4 | !3!A4 !2!E4 !4!C4 E4 |
[V:M] zcec zcec zded zBeB | zcec zcec z!1!^cec z!1!cec | zdfd zdfd zBeB z^G!4!dG | z!3!AcA zAcA x4 z4 :|
[V:B] A,4 A4 !s3!B4 ^G4 | A4 A,4 A4 G4 | F4 D4 E4 E,4 | A,4 E4 A,4 z4 :|
[V:M] |: zBeB zBeB zBdB zded | zcec zcec zcec z!4!!s2!ee!s2!e | z!4!!s2!ee!s2!e zded zded zcec | zBeB zBeB x8 |
[V:B] |: ^G4 E4 E,4 !4!!s3!B4 | !3!A4 !2!E4 E,4 !3!!s3!c4 | !3!!s3!c4 !3!!s3!B4 !3!!s3!B4 A4 | ^G4 E4 E,4 z4 |
[V:M] zBeB zBeB zBeB zded | zcec zcec zAcA zAcA | zABA zABA z^GBG zG!4!dG | zAcA zAcA x4 z4 :|
[V:B] ^G4 E4 E,4 !s3!B4 | !3!A4 E4 A,4 C4 | D4 F4 E4 E,4 | A,4 E4 A,4 z4 :|
`
  });

  add({
    id: 'gitar-coste-menuet-mi-minor',
    group: 'Orta parçalar',
    title: 'Menuet, Mi minör (17. yüzyıldan, düz. Coste)',
    tip: 'Üstte ezgi yürürken alttaki uzun notayı basan parmağını kaldırma, iki ses birlikte duyulsun. İkinci bölümün ilk ölçüsünde birinci parmağını 4. perdede iki telin üzerine yatır.',
    abc: String.raw`X:1
T:Menuet, Mi minör (17. yüzyıldan, düz. Coste)
C:17. yüzyıl, düzenleyen Napoléon Coste (1805–1883)
M:3/4
L:1/8
Q:1/4=96
%%score (M B)
V:M clef=treble stem=up
V:B clef=treble stem=down
K:Em
% Kaynak: Mutopia Project (Mutopia-2009/06/08-1664), dizgi Louie van Bommel, CC BY 4.0;
% dayandığı baskı: A. Eggers, Guitar-Skole, Kopenhag, 1900 (Danimarka Kraliyet Kütüphanesi, RiBS 0213).
% Baskı bestecinin adını vermez: "17. yüzyıldan, N. Coste eliyle".
% Dizginin baskıya göre düzeltilen yeri: 3. ölçünün ikinci notası ince sol (dizgide bir oktav aşağıda).
% Parmak numaraları baskıdaki gibi. 9. ve 15. ölçülerdeki tel işaretleri bu parmaklardan çıkar (9. ölçü: birinci parmak iki telde 4. perdede).
% Kaynakta aynı anda iki seste birden yazılı notalar burada bir kez, onu uzun tutan seste yazıldı.
% Notalar kaynağın MIDI dosyasıyla ve eski baskının taramasıyla ölçü ölçü karşılaştırıldı.
[V:M] |: e2 !4!^d2 e2 | !3!f2 B2 !3!g2 | !2!f2 !4!g2 e2 | !4!^d2 B2 z2 |
[V:B] |: !1!E6 | !1!^D4 !1!E2 | =D4 !3!C2 | !1!B,2 x4 |
[V:M] e2 !4!^d2 e2 | !3!f2 B2 !3!g2 | !2!f2 !4!g2 e2 | !4!^d4 z2 :|
[V:B] !1!E6 | !1!^D4 !1!E2 | =D4 !3!C2 | !1!B,4 x2 :|
[V:M] |: !4!b2 b2 !2!a2 | !3!g2 (!2!f!3!g) e2 | !4!a2 a2 !2!g2 | !2!f2 (ef) !3!d2 |
[V:B] |: [!1!!s3!B!1!^d]6 | [!1!EB]6 | [A,^c]6 | [D!1!A]6 |
[V:M] !4!g2 !2!f2 !4!g2 | e2 !2!f2 !4!g2 | [!3!!s3!c!4!a]z [!3!!s3!B!4!^d]3 [GBe] | [GBe]6 :|
[V:B] [!1!B,!3!d]6 | [!3!C!1!c]6 | A,z !1!B,3 z | E,6 :|
`
  });

  add({
    id: 'gitar-mertz-mars-fa-major',
    group: 'Orta parçalar',
    title: 'Mertz · Marş, Fa majör',
    tip: 'Çoğu ölçüde bas ilk vuruşta susar, ikinci ve üçüncü vuruşta girer: önce bası sayarak tek başına çal, sonra ezgiyi ekle. Uzun-kısa giden noktalı ritmi diri tut.',
    abc: String.raw`X:1
T:Mertz · Marş, Fa majör
C:Johann Kaspar Mertz (1806–1856)
M:4/4
L:1/8
Q:1/4=100
%%score (M B)
V:M clef=treble stem=up
V:B clef=treble stem=down
K:F
% Kaynak: Mutopia Project (Mutopia-2009/06/08-1675), dizgi Louie van Bommel, CC BY 4.0;
% dayandığı baskı: A. Eggers, Guitar-Skole, Kopenhag, 1900 (Danimarka Kraliyet Kütüphanesi, RiBS 0213). Baskıdaki başlığı "Tempo di marcia".
% Parmak numaraları baskıdaki gibi; dizgide yanlış ya da eksik olan ikisi (son akorda fa: 1; ikinci bölümde bas fa: 3) ve bir "p" işareti baskıdan eklendi.
% Notalar kaynağın MIDI dosyasıyla ve eski baskının taramasıyla ölçü ölçü karşılaştırıldı.
[V:M] |: !2!A2 A3/2A/2 A2 ^GA | !4!d2 [=Gc]c [Gc]2 !4!de | !1!f2 [!2!Af]f [G=Bf]2 !4!g2 | g2 [EGc]3/2c/2 [EGc]2 !4!_B2 |
[V:B] |: !mf!!3!F4 F4 | z2 E2 E2 z2 | z2 D2 !3!G,2 z2 | z2 C2 C2 z2 |
[V:M] A2 A3/2A/2 A2 ^GA | !<(!c2 [Ac]c [Ac]2 =B!<)!c | !>(![^G=Be]2 Bc d2 c!>)!B | [1 A2 A3/2A/2 A2 !4!_B2 :|
[V:B] F4 F4 | z2 E,2 E,2 z2 | E,4 E,4 | [1 A,2 A,2 A,2 !3!C2 :|
[V:M] [2 A2 A3/2A/2 A2 ||
[V:B] [2 A,2 A,2 A,2 ||
[V:M] |: !p!!4!dc | [EG]2 GA !3!Bc de | f2 [!1!^G=B]2 [Ac]2 !4!dc | [EG]2 !<(!GA !3!Bc d!<)!e | (gf) !>(![^G=B]2 !>)![Ac]2 !mf!!4!de |
[V:B] |: x2 | C2 z2 z4 | z2 !3!F2 F2 z2 | C2 z2 z4 | z2 F2 F2 z2 |
[V:M] f2 !2!A3/2A/2 !<(!A2 f3/2!<)!f/2 | f2 !3!B3/2B/2 =B2 !<(!f3/2f/2 | !<)!f2 A3/2A/2 G2 [!4!Be]2 | [!2!A!1!f]2 z2 z2 :|
[V:B] z2 !3!F2 !1!_E2 z2 | z2 D2 !4!_D2 z2 | z2 C2 C2 !3!C2 | !3!F2 !1!F,3/2F,/2 F,2 :|
`
  });

  add({
    id: 'gitar-mertz-adagio-mi-minor',
    group: 'Orta parçalar',
    title: 'Mertz · Adagio, Mi minör',
    tip: 'Son iki satırda el 7. ve 12. perdeye kayar. Kaymadan hemen önceki mi minör akorunun bütün notaları boş teldir: elini onlar çınlarken yeni yerine götür.',
    abc: String.raw`X:1
T:Mertz · Adagio, Mi minör
C:Johann Kaspar Mertz (1806–1856)
M:4/4
L:1/8
Q:1/4=66
%%score (M B)
V:M clef=treble stem=up
V:B clef=treble stem=down
K:Em
% Kaynak: Mutopia Project (Mutopia-2009/06/08-1663), dizgi Louie van Bommel, CC BY 4.0;
% dayandığı baskı: A. Eggers, Guitar-Skole, Kopenhag, 1900 (Danimarka Kraliyet Kütüphanesi, RiBS 0213).
% Dizginin baskıya göre düzeltilen yerleri: 17. ve 18. ölçülerin üçüncü vuruşunda akorun üst notası ince mi,
% 16. ve 18. ölçülerde aynı vuruşun bası kalın mi, 20. ölçünün ikinci vuruşunda bas kalın sol (dizgide hepsi bir oktav kaymış).
% Parmak numaraları baskıdaki gibi. 10. ölçüde bas si, 2. parmak ezgideki 7. perdeyle birlikte ancak orada basılabildiği için kalın mi teline yazıldı.
% Notalar kaynağın MIDI dosyasıyla ve eski baskının taramasıyla ölçü ölçü karşılaştırıldı.
[V:M] [GB]2 cB [GB!3!g]2 fe | [Ace]2 !4!dc [GB]2 z2 | !2!A2 BA G2 e!1!f | !4!ag fe [!2!AB!3!f]4 |
[V:B] !p!E,4 E,4 | A,4 E,2 x2 | !1!B,4 E,4 | [E,GB]4 !1!B,4 |
[V:M] [GB]2 cB [GB!3!g]2 fe | d2 [Ac]2 [GB]2 z2 | !2!A2 Bc [GBe]2 dG | B2 A2 G2 z2 |
[V:B] E,4 E,4 | z2 D2 G,2 x2 | !3!C2 z2 D4 | z2 D2 G,2 x2 |
[V:M] [!3!AB]2 B3/2B/2 !>![A!1!c]2 B2 | cB !3!ge !3!b2 B2 | [!3!AB]2 B3/2B/2 !>![A!1!c]2 B2 | (3[GB!3!g]fe (3d^c=c B2 z2 |
[V:B] !mf!!2!B,4 B,4 | [E,G]4 !2!!s6!B,4 | !2!B,4 B,4 | E,2 A,2 (3!>(!!2!B,CB, (3A,G,!>)!F, |
[V:M] [GB]2 cB [GB!3!g]2 fe | [Ace]2 !4!dc [GB]2 z2 | !2!A2 GA [GB]2 e3/2e/2 | !4!g2 [!2!AB!3!f]2 [GBe]2 !>!!2!c'3/2!1!b/2 |
[V:B] !p!E,4 E,4 | A,4 E,2 x2 | !3!C4 !1!B,4 | z2 !1!B,2 E,2 z2 |
[V:M] b2 [!2!AB!3!f]3/2!4!g/2 [GBe]2 !>!!2!c'3/2!1!b/2 | b2 [!2!AB!3!f]3/2!4!g/2 [GBe]2 z3/2[GB!4!e']/2 | [GBe']2 [GBe']2 [GBe']7/2 [GBe]/2 | [GBe]2 [GBe]2 !fermata![GBe]4 |]
[V:B] z2 !1!B,2 E,2 z2 | z2 !1!B,2 E,2 x3/2!f!E,/2 | E,2 E,2 E,7/2 !p!!2!E/2 | !1!B,2 !3!G,2 !fermata!E,4 |]
`
  });

  add({
    id: 'gitar-bach-prelud-bwv-999',
    group: 'Orta parçalar',
    title: 'Bach · Prelüd, Re minör (BWV 999)',
    tip: 'Her ölçü tek bir akordur ve sağ el hep aynı sırayla çeker. Önce her ölçünün akorunu birden basıp akordan akora geçişi öğren, sonra notaları tek tek çal.',
    abc: String.raw`X:1
T:Bach · Prelüd, Re minör (BWV 999)
C:Johann Sebastian Bach (1685–1750)
M:3/4
L:1/16
Q:1/4=84
%%score (M B)
V:M clef=treble stem=up
V:B clef=treble stem=down
K:Dm
% Kaynak: Mutopia Project, "Prelude in D Minor" BWV 999 (Mutopia-2013/01/22-60), dizgi Jakob Bagterp, CC0; dayandığı baskı belirtilmemiş.
% Asılda lavta için, do minör; gitarcılar re minörde çalar. Tamamı (43 ölçü); parça dominantta, La majör akorunda biter.
% Kaynağın MIDI dosyasıyla nota nota aynı. Ayrıca başka bir kişinin yazdığı MIDI ile (D. Hoover) karşılaştırıldı: orada 37. ölçü eksik ve
% son akor kırık çalınmış, başka fark yok (43 ölçü ve 34.-43. ölçülerin armonisi parçanın yayımlanmış çözümlemesine uyuyor).
% Kaynakta parmak numarası yok.
[V:M] zdfa fdfd zdzd | zdfa fdfd zdzd | zdgb gdgd zdzd | zdgb gdgd zdzd |
[V:B] D4 z4 A2F2 | D4 z4 A2F2 | D4 z4 B2G2 | D4 z4 B2G2 |
[V:M] z^ceg ecec zczc | z^ceg ecec zczc | zAdf dAdA zAzA | zAdf dAdA zAzA |
[V:B] D4 z4 B2G2 | D4 z4 B2G2 | D4 z4 F2D2 | C4 z4 F2D2 |
[V:M] zAdf dAdA zAzA | zAdf dAdA zAzA | z=Bdf dBdB zBzB | z=Bdf dBdB zBzB |
[V:B] B,4 z4 F2D2 | A,4 z4 F2D2 | ^G,4 z4 F2D2 | ^G,4 z4 ^G2E2 |
[V:M] z=Bce cBcB zBzB | zAce cAcA zAzA | zcea ecec zczc | z=Bfa fBfB zBzB |
[V:B] A,4 z4 E2C2 | A,4 z4 C2A,2 | F,4 z4 A2F2 | D4 z4 D2=B,2 |
[V:M] z=Bd^g dBdB zBzB | z=Bd^g dBdB zBzB | zcea ecec zczc | zd^g=b gdgd zdzd |
[V:B] E,4 z4 E2=B,2 | E,4 z4 E2=B,2 | E,4 z4 E2C2 | E,4 z4 F2D2 |
[V:M] zeac' aeae zeze | ze^gd' gege zeze | z^dac' adad zdzd | zdf=b fdfd zdzd |
[V:B] E,4 z4 A2E2 | E,4 z4 =B2^G2 | E,4 z4 A2F2 | E,4 z4 ^G2E2 |
[V:M] zc^fa fcfc zczc | z=Bda dBdB zBzB | z=Bd^g dBdB zBzB | zAc^f cAcA zAzA |
[V:B] E,4 z4 ^F2^D2 | E,4 z4 F2D2 | E,4 z4 E2=B,2 | E,4 z4 ^D2C2 |
[V:M] z^G=Bf BGBG zGzG | zAce cAcA zAzA | zA=Bd BABA zAzA | z^G=Bd BGBG zGzG |
[V:B] E,4 z4 D2=B,2 | E,4 z4 C2A,2 | E,4 z4 F2D2 | E,4 z4 E2=B,2 |
[V:M] z^G=Bd BGBG zGzG | zA=Bd ^cAcA zAzA | z=Bd^g dBdB zBzB | zd^g=b gdgd zdzd |
[V:B] A,4 z4 F2D2 | A,4 z4 E2^C2 | A,4 z4 F2D2 | A,4 z4 F2D2 |
[V:M] z^cea ecec zczc | z^ceg ecec zczc | zAdf dAdA zAzA | z^Gdf dGdG zGzG |
[V:B] A,4 z4 A2E2 | A,4 z4 B2G2 | A,4 z4 F2D2 | A,4 z4 F2D2 |
[V:M] z^Gdf dGdG zGzG | zA^ce cAce fd=B^g | !fermata![A^ca]4 z4 z4 |]
[V:B] A,4 z4 F2D2 | A,4 z4 z4 | !fermata![A,E]4 z4 z4 |]
`
  });

  add({
    id: 'gitar-bach-bourree-mi-minor',
    group: 'Orta parçalar',
    title: 'Bach · Bourrée, Mi minör (BWV 996)',
    tip: 'Aynı anda iki ezgi çalarsın: başparmak bası, işaret ve orta parmak üst sesi çeker. Önce ikisini ayrı ayrı ezberle, sonra dörder ölçü yavaşça birleştir; bas notalarını bir sonrakine kadar basılı tut.',
    abc: String.raw`X:1
T:Bach · Bourrée, Mi minör (BWV 996)
C:Johann Sebastian Bach (1685–1750)
M:2/2
L:1/8
Q:1/2=72
%%score (M B)
V:M clef=treble stem=up
V:B clef=treble stem=down
K:Em
% Kaynak: Mutopia Project, "Bourrée in E Minor" BWV 996 (Mutopia-2011/04/01-1743), dizgi Rudy Matela, CC0; dayandığı baskı:
% J. S. Bach, Kompositionen für die Laute, yay. H. D. Bruger (1894–1932), Zwißler, Wolfenbüttel 1921.
% Lavta için yazıldı; tamamı, tekrarlarıyla. Mi minör lavtanın kendi tonu; nota gitarcıların okuduğu gibi bir oktav ince yazıldı.
% Gitarın en kalın teli mi olduğu için bastaki üç kalın re (7., 9. ve 12. ölçülerin son vuruşu) bir oktav yukarı alındı; başka değişiklik yok.
% Kaynağın MIDI dosyasıyla nota nota karşılaştırıldı (bu üç re dışında aynı); üst ses ayrıca uygulamadaki Bourrée ile (başka bir
% dizgi, MuseScore 5420716, CC0) karşılaştırıldı: aynı. Kaynakta parmak numarası yok.
[V:M] |: ef | g2 fe ^d2 ef | B2 ^c^d e2 =d=c | B2 AG F2 GA | BA GF E2 ef |
[V:B] |: G,F, | E,2 A,2 B,2 A,2 | G,2 F,2 E,2 F,2 | G,2 A,2 B,2 A,2 | G,2 B,2 E,F, G,F, |
[V:M] g2 fe ^d2 ef | B2 ^c^d e2 =d=c | B2 AG F3 G | [B,DG]6 ::
[V:B] E,2 A,2 B,2 A,2 | G,2 F,2 E,2 F,2 | G,2 C2 D2 D2 | G,6 ::
[V:M] BG | d2 Ac B2 gd | e2 Bd c2 BA | ^G2 AB c2 BA |
[V:B] G,2 | F,2 D2 G,2 B,2 | C2 ^G,2 A,2 D2 | E2 A,2 E2 E,2 |
[V:M] A6 dA | B2 gd e2 Bd | c2 ae f2 ^ce | d2 ^cB !pralltriller!^A3 B |
[V:B] A,B, A,G, F,2 D2 | G,2 B,2 C2 ^G,2 | A,2 ^C2 D2 ^A,2 | B,2 E2 F2 F,2 |
[V:M] B6 bf | ^g2 fe a2 e=g | f2 ed g2 d=f | e2 ae f2 ^ce |
[V:B] B,^A, B,^C ^D2 B,2 | E2 D2 ^C2 A,2 | D2 C2 B,2 G,2 | C2 B,2 A,2 F,2 |
[V:M] ^d2 B4 eB | c2 dA B2 cG | A2 BF G2 FE | ^D2 EF G2 FE |
[V:B] B,3 C B,A, ^G,2 | A,E F2 G,^D E2 | F,^C ^D2 E,2 A,2 | B,2 A,2 B,4 |
[V:M] E6 :|
[V:B] E,6 :|
`
  });

  add({
    id: 'gitar-tarrega-alhambra',
    group: 'Zor parçalar',
    title: 'Tárrega · Recuerdos de la Alhambra',
    tip: 'Ezginin her notası üç kez çalınır: başparmaktan sonra yüzük, orta ve işaret parmağı sırayla aynı teli çeker. Önce yalnız başparmağın notalarını çal, sonra tremoloyu tek telde çok yavaş ve eşit çalış; hızı en sona bırak.',
    abc: String.raw`X:1
T:Tárrega · Recuerdos de la Alhambra
C:Francisco Tárrega (1852–1909)
M:3/4
L:1/32
Q:1/4=74
%%score (M A B)
V:M clef=treble stem=up
V:A clef=treble
V:B clef=treble stem=down
K:Am
% Kaynak: Mutopia Project, "Recuerdos de la Alhambra" (Mutopia-2009/05/09-810), dizgi Stewart Holmes, CC BY-SA 3.0;
% dayandığı baskı: Orfeo Tracio, Madrid. Tamamı. Kaynaktaki "D.C. al Coda" açık yazıldı: 38.-57. ölçüler başın tekrarsız yinelenişi,
% 58.-72. ölçüler ikinci bölümünki, 73. ölçüden sonrası koda.
% M: ezgi, tremolo (a-m-i); A: başparmağın çaldığı ara sesler; B: uzun baslar. Başparmağın notası asılda iki sesin sapını birden taşır, burada bir kez yazıldı.
% Parmak numaraları kaynaktan. Tel ipuçları kaynağın yuvarlak içindeki tel numaralarından, konum yazılarından (V, CIII, CVIII …) ve parmaklarından.
% Kaynağın MIDI dosyasıyla nota nota karşılaştırıldı (1338 notanın hepsi; 34. ölçüde kaynakta yazılı bir mi MIDI dosyasında yok).
% Başka bir kişinin MIDI dosyasıyla (F. Faucher; orada D.C. çalınmıyor) da karşılaştırıldı: son iki akorun kırılışı dışında aynı.
[V:M] |: x!4!!s2!e!s2!e!s2!e x!s2!e!s2!e!s2!e x!s2!e!s2!e!s2!e x!s2!e!s2!e!s2!e x!2!ddd xddd | x!1!ccc xccc xccc xccc x!2!ddd xddd | x!4!!s2!e!s2!e!s2!e x!s2!e!s2!e!s2!e x!s2!e!s2!e!s2!e x!s2!e!s2!e!s2!e x!s2!e!s2!e!s2!e x!s2!e!s2!e!s2!e | x!s2!e!s2!e!s2!e x!s2!e!s2!e!s2!e x!s2!e!s2!e!s2!e x!s2!e!s2!e!s2!e x!2!!s2!f!s2!f!s2!f x!s2!f!s2!f!s2!f |
[V:A] |: x4 !1!E4 !3!!s3!c4 E4 !3!!s3!B4 !1!E4 | x4 !2!E4 !3!A4 E4 !3!!s3!B4 !1!E4 | x4 !1!E4 !3!!s3!c4 E4 !s3!c4 E4 | x4 E4 !s3!c4 E4 !3!!s3!d4 !1!!s4!G4 |
[V:B] |: A,24 | A,24 | A,24 | A,24 |
[V:M] x!1!ggg xggg xggg xggg x!2!!s2!f!s2!f!s2!f x!s2!f!s2!f!s2!f | x!4!!s2!e!s2!e!s2!e x!s2!e!s2!e!s2!e x!s2!e!s2!e!s2!e x!s2!e!s2!e!s2!e x!2!!s2!f!s2!f!s2!f x!s2!f!s2!f!s2!f | x!1!ggg xggg xggg xggg xggg xggg | xggg xggg xggg xggg xggg xggg |
[V:A] x4 !3!!s4!G4 !4!!s2!e4 !s4!G4 !3!!s3!d4 !1!!s4!G4 | x4 !2!!s4!G4 !3!!s3!c4 !s4!G4 !3!!s3!d4 !1!!s4!G4 | x4 !3!!s4!G4 !4!!s2!e4 !s4!G4 !s2!e4 !s4!G4 | x4 !s4!G4 !s2!e4 !s4!G4 !s2!e4 !s4!G4 |
[V:B] !1!C24 | C24 | C24 | C24 |
[V:M] x!1!c'c'c' xc'c'c' xc'c'c' xc'c'c' x!1!bbb xbbb | x!3!aaa xaaa xaaa xaaa x!3!bbb xbbb | x!2!aaa xa(3(a!4!ba) x!2!^ggg xggg xggg xggg | x^ggg xggg xggg xggg xggg xggg |
[V:A] x4 !3!!s4!c4 !4!!s2!a4 !s4!c4 !2!!s2!g4 !4!!s4!c4 | x4 !2!!s3!c4 !4!!s2!f4 !3!!s3!c4 x4 !2!!s2!f4 | x4 !1!!s3!B4 !3!!s2!e4 !1!!s3!B4 !s2!e4 !s3!B4 | x4 !4!!s3!d4 !2!!s2!e4 !s3!d4 !s2!e4 !s3!d4 |
[V:B] !1!!s5!F24 | F16 D8 | E,24 | E,24 |
[V:M] x!3!_bbb xbbb xbbb xbbb x!1!aaa xaaa | x!2!ggg xggg xggg xggg x!1!aaa xaaa | x!1!ggg xg(3(g!4!ag) x!1!fff xfff xfff xfff | xfff xfff xfff xfff xfff xfff |
[V:A] x4 !2!!s3!^c4 !1!!s2!e4 !s3!c4 !s2!e4 !s3!c4 | x4 !1!A4 !4!!s2!e4 A4 !4!!s2!f4 !3!!s4!A4 | x4 !3!!s2!e4 !4!d4 !2!A4 d4 A4 | x4 A4 d4 A4 d4 A4 |
[V:B] A,24 | !3!^C24 | D24 | D24 |
[V:M] x!4!!s2!e!s2!e!s2!e x!s2!e!s2!e!s2!e x!s2!e!s2!e!s2!e x!s2!e!s2!e!s2!e x!2!ddd xddd | x!1!ccc xccc xccc xccc x!4!ddd xddd | x!1!ccc xc(3(c!4!dc) x!s2!BBB xBBB xBBB xBBB | xBBB xBBB xBBB xBBB xBBB xBBB :: [K:A]
[V:A] x4 !1!A4 !3!!s3!B4 A4 !s3!B4 A4 | x4 !1!^D4 !2!A4 D4 A4 D4 | x4 !2!E4 !1!^G4 !2!E4 G4 E4 | x4 E4 ^G4 E4 G4 E4 :: [K:A]
[V:B] D24 | !1!F,24 | E,24 | E,24 :: [K:A]
[V:M] xeee xeee xeee xeee x!2!ddd xddd | x!1!ccc xccc xccc xccc xddd x!2!ddd | xeee xeee xeee xeee xeee xeee | xeee xeee xeee xeee xeee xeee |
[V:A] x4 !1!E4 !2!c4 E4 !3!!s3!B4 E4 | x4 !1!E4 !1!A4 E4 !3!!s3!B4 E4 | x4 E4 c4 E4 c4 E4 | x4 E4 c4 E4 c4 E4 |
[V:B] A,24 | A,24 | A,24 | A,24 |
[V:M] x!2!fff xfff xfff xfff xfff xfff | x!1!d'd'd' xd'd'd' xd'd'd' xd'd'd' xfff xfff | xfff xf(3(f!4!gf) xeee xeee xeee xeee | xeee xeee xeee xeee xeee xeee |
[V:A] x4 !3!F4 !2!d4 F4 d4 F4 | x4 !2!!s4!d4 !3!!s2!b4 !s4!d4 d4 F4 | x4 d4 c4 E4 c4 E4 | x4 E4 c4 E4 c4 E4 |
[V:B] A,24 | A,24 | A,24 | A,24 |
[V:M] x!4!aaa xaaa xaaa xaaa xaaa xaaa | x!1!ggg xggg xggg xggg x^ddd xddd | x!4!!s2!f!s2!f!s2!f x!s2!f!s2!f!s2!f x!2!!s2!e!s2!e!s2!e x!s2!e!s2!e!s2!e x!s2!e!s2!e!s2!e x!s2!e!s2!e!s2!e | x!s2!e!s2!e!s2!e x!s2!e!s2!e!s2!e x!s2!e!s2!e!s2!e x!s2!e!s2!e!s2!e x!s2!e!s2!e!s2!e x!s2!e!s2!e!s2!e |
[V:A] x4 !3!F4 !1!A4 !1!c4 A4 F4 | x4 !3!!s4!G4 !2!!s3!^B4 !1!^d4 !s3!B4 !s4!G4 | x4 !3!!s4!G4 !2!!s3!c4 !s4!G4 !s3!c4 !s4!G4 | x4 !s4!G4 !s3!c4 !s4!G4 !s3!c4 !s4!G4 |
[V:B] !1!F,24 | !1!G,24 | !1!C24 | C24 |
[V:M] x!4!ddd xddd xddd xddd xddd xddd | x!2!ccc xccc xccc xccc xBBB xBBB | xBBB xB(3(B!2!cB) x!1!!s3!A!s3!A!s3!A x!s3!A!s3!A!s3!A x!s3!A!s3!A!s3!A x!s3!A!s3!A!s3!A |1 xAAA xAAA xAAA x!4!!s3!B!s3!B!s3!B x!1!ccc x!2!ddd :|2 xAAA xAAA xAAA xBBB x!1!=ccc x!3!ddd | [K:Am]
[V:A] x4 !3!=F4 F4 D4 !2!E4 !3!F4 | x4 !1!E4 E4 E4 E,4 D4 | x4 E4 E4 E4 !3!F4 !4!!s4!G4 |1 x4 !1!E4 !3!C4 E4 !1!A4 !3!!s3!B4 :|2 x4 E4 E4 !2!G4 !2!A4 !4!!s3!B4 | [K:Am]
[V:B] !1!B,24 | E,24 | A,24 |1 A,24 :|2 A,24 | [K:Am]
[V:M] x!4!!s2!e!s2!e!s2!e x!s2!e!s2!e!s2!e x!s2!e!s2!e!s2!e x!s2!e!s2!e!s2!e x!2!ddd xddd | x!1!ccc xccc xccc xccc x!2!ddd xddd | x!4!!s2!e!s2!e!s2!e x!s2!e!s2!e!s2!e x!s2!e!s2!e!s2!e x!s2!e!s2!e!s2!e x!s2!e!s2!e!s2!e x!s2!e!s2!e!s2!e | x!s2!e!s2!e!s2!e x!s2!e!s2!e!s2!e x!s2!e!s2!e!s2!e x!s2!e!s2!e!s2!e x!2!!s2!f!s2!f!s2!f x!s2!f!s2!f!s2!f |
[V:A] x4 !1!E4 !3!!s3!c4 E4 !3!!s3!B4 !1!E4 | x4 !2!E4 !3!A4 E4 !3!!s3!B4 !1!E4 | x4 !1!E4 !3!!s3!c4 E4 !s3!c4 E4 | x4 E4 !s3!c4 E4 !3!!s3!d4 !1!!s4!G4 |
[V:B] A,24 | A,24 | A,24 | A,24 |
[V:M] x!1!ggg xggg xggg xggg x!2!!s2!f!s2!f!s2!f x!s2!f!s2!f!s2!f | x!4!!s2!e!s2!e!s2!e x!s2!e!s2!e!s2!e x!s2!e!s2!e!s2!e x!s2!e!s2!e!s2!e x!2!!s2!f!s2!f!s2!f x!s2!f!s2!f!s2!f | x!1!ggg xggg xggg xggg xggg xggg | xggg xggg xggg xggg xggg xggg |
[V:A] x4 !3!!s4!G4 !4!!s2!e4 !s4!G4 !3!!s3!d4 !1!!s4!G4 | x4 !2!!s4!G4 !3!!s3!c4 !s4!G4 !3!!s3!d4 !1!!s4!G4 | x4 !3!!s4!G4 !4!!s2!e4 !s4!G4 !s2!e4 !s4!G4 | x4 !s4!G4 !s2!e4 !s4!G4 !s2!e4 !s4!G4 |
[V:B] !1!C24 | C24 | C24 | C24 |
[V:M] x!1!c'c'c' xc'c'c' xc'c'c' xc'c'c' x!1!bbb xbbb | x!3!aaa xaaa xaaa xaaa x!3!bbb xbbb | x!2!aaa xa(3(a!4!ba) x!2!^ggg xggg xggg xggg | x^ggg xggg xggg xggg xggg xggg |
[V:A] x4 !3!!s4!c4 !4!!s2!a4 !s4!c4 !2!!s2!g4 !4!!s4!c4 | x4 !2!!s3!c4 !4!!s2!f4 !3!!s3!c4 x4 !2!!s2!f4 | x4 !1!!s3!B4 !3!!s2!e4 !1!!s3!B4 !s2!e4 !s3!B4 | x4 !4!!s3!d4 !2!!s2!e4 !s3!d4 !s2!e4 !s3!d4 |
[V:B] !1!!s5!F24 | F16 D8 | E,24 | E,24 |
[V:M] x!3!_bbb xbbb xbbb xbbb x!1!aaa xaaa | x!2!ggg xggg xggg xggg x!1!aaa xaaa | x!1!ggg xg(3(g!4!ag) x!1!fff xfff xfff xfff | xfff xfff xfff xfff xfff xfff |
[V:A] x4 !2!!s3!^c4 !1!!s2!e4 !s3!c4 !s2!e4 !s3!c4 | x4 !1!A4 !4!!s2!e4 A4 !4!!s2!f4 !3!!s4!A4 | x4 !3!!s2!e4 !4!d4 !2!A4 d4 A4 | x4 A4 d4 A4 d4 A4 |
[V:B] A,24 | !3!^C24 | D24 | D24 |
[V:M] x!4!!s2!e!s2!e!s2!e x!s2!e!s2!e!s2!e x!s2!e!s2!e!s2!e x!s2!e!s2!e!s2!e x!2!ddd xddd | x!1!ccc xccc xccc xccc x!4!ddd xddd | x!1!ccc xc(3(c!4!dc) x!s2!BBB xBBB xBBB xBBB | xBBB xBBB xBBB xBBB xBBB xBBB | [K:A]
[V:A] x4 !1!A4 !3!!s3!B4 A4 !s3!B4 A4 | x4 !1!^D4 !2!A4 D4 A4 D4 | x4 !2!E4 !1!^G4 !2!E4 G4 E4 | x4 E4 ^G4 E4 G4 E4 | [K:A]
[V:B] D24 | !1!F,24 | E,24 | E,24 | [K:A]
[V:M] xeee xeee xeee xeee x!2!ddd xddd | x!1!ccc xccc xccc xccc xddd x!2!ddd | xeee xeee xeee xeee xeee xeee | xeee xeee xeee xeee xeee xeee |
[V:A] x4 !1!E4 !2!c4 E4 !3!!s3!B4 E4 | x4 !1!E4 !1!A4 E4 !3!!s3!B4 E4 | x4 E4 c4 E4 c4 E4 | x4 E4 c4 E4 c4 E4 |
[V:B] A,24 | A,24 | A,24 | A,24 |
[V:M] x!2!fff xfff xfff xfff xfff xfff | x!1!d'd'd' xd'd'd' xd'd'd' xd'd'd' xfff xfff | xfff xf(3(f!4!gf) xeee xeee xeee xeee | xeee xeee xeee xeee xeee xeee |
[V:A] x4 !3!F4 !2!d4 F4 d4 F4 | x4 !2!!s4!d4 !3!!s2!b4 !s4!d4 d4 F4 | x4 d4 c4 E4 c4 E4 | x4 E4 c4 E4 c4 E4 |
[V:B] A,24 | A,24 | A,24 | A,24 |
[V:M] x!4!aaa xaaa xaaa xaaa xaaa xaaa | x!1!ggg xggg xggg xggg x^ddd xddd | x!4!!s2!f!s2!f!s2!f x!s2!f!s2!f!s2!f x!2!!s2!e!s2!e!s2!e x!s2!e!s2!e!s2!e x!s2!e!s2!e!s2!e x!s2!e!s2!e!s2!e | x!s2!e!s2!e!s2!e x!s2!e!s2!e!s2!e x!s2!e!s2!e!s2!e x!s2!e!s2!e!s2!e x!s2!e!s2!e!s2!e x!s2!e!s2!e!s2!e |
[V:A] x4 !3!F4 !1!A4 !1!c4 A4 F4 | x4 !3!!s4!G4 !2!!s3!^B4 !1!^d4 !s3!B4 !s4!G4 | x4 !3!!s4!G4 !2!!s3!c4 !s4!G4 !s3!c4 !s4!G4 | x4 !s4!G4 !s3!c4 !s4!G4 !s3!c4 !s4!G4 |
[V:B] !1!F,24 | !1!G,24 | !1!C24 | C24 |
[V:M] x!4!ddd xddd xddd xddd xddd xddd | x!2!ccc xccc xccc xccc xBBB xBBB | xBBB xB(3(B!2!cB) x!1!!s3!A!s3!A!s3!A x!s3!A!s3!A!s3!A x!s3!A!s3!A!s3!A x!s3!A!s3!A!s3!A |
[V:A] x4 !3!=F4 F4 D4 !2!E4 !3!F4 | x4 !1!E4 E4 E4 E,4 D4 | x4 E4 E4 E4 !3!F4 !4!!s4!G4 |
[V:B] !1!B,24 | E,24 | A,24 |
[V:M] x!2!AAA xAAA xAAA xAAA xAAA xAAA | xAAA xAAA xAAA xAAA xAAA xAAA | xBBB xBBB x!1!=ccc xccc x!4!ddd xddd | xeee xeee xeee xeee xeee xeee |
[V:A] x4 !1!E4 E4 E4 E4 E4 | x4 !3!=F4 F4 F4 F4 F4 | x4 !3!=F4 !2!A4 F4 A4 F4 | x4 E4 c4 E4 c4 E4 |
[V:B] A,24 | A,24 | A,24 | A,24 |
[V:M] xeee xeee xeee xeee xeee xeee | xeee xeee xeee xeee xeee xeee | x!2!ddd xddd x!1!ccc xccc xBBB xBBB | x!1!AAA xAAA xAAA xAAA xAAA xAAA |
[V:A] x4 E4 c4 E4 c4 E4 | x4 !1!G4 G4 G4 G4 G4 | x4 !3!F4 !1!E4 E4 x4 D4 | x4 E4 E4 !2!^E4 !3!F4 E4 |
[V:B] A,24 | E,24 | E,16 E,8 | A,24 |
[V:M] xAAA xAAA xAAA xAAA xAAA xAAA | xAAA xAAA xAAA xAAA xAAA xAAA | xBBB xBBB x=ccc xccc xddd xddd | xeee xeee xeee xeee xeee xeee |
[V:A] x4 E4 E4 E4 E4 E4 | x4 =F4 F4 F4 F4 F4 | x4 =F4 A4 F4 A4 F4 | x4 E4 c4 E4 c4 E4 |
[V:B] A,24 | A,24 | A,24 | A,24 |
[V:M] xeee xeee xeee xeee xeee xeee | x!3!ggg xggg xggg xggg xggg xggg | x!3!fff xfff xeee xeee x!2!ddd xddd | x!1!ccc xccc xccc xccc xccc xccc |
[V:A] x4 E4 c4 E4 c4 E4 | x4 !1!E4 !4!!s2!e4 E4 !s2!e4 E4 | x4 !1!E4 !2!c4 E4 !3!!s3!B4 E4 | x4 E4 A4 E4 !3!F4 A4 |
[V:B] A,24 | E,24 | E,24 | A,24 |
[V:M] xccc xccc xccc xccc xccc xccc | xccc xccc xccc xccc xccc xccc | x4 !3!E4 !2!A4 !1!c4 !1!!s2!e4 !1!!s1!a4 | [!2!!s2!a!4!!s1!e']24 | [!1!E!1!A]24 |]
[V:A] x4 E4 A4 E,4 !3!^B,4 !4!C4 | x4 E4 A4 E,4 ^B,4 C4 | x24 | x24 | x24 |]
[V:B] A,24 | A,24 | A,24 | [!s5!A,!3!!s4!c]24 | [!4!!s6!A,!3!C]24 |]
`
  });

  // Nothing of library.js: its marches all stand above, written for this instrument.
  BF.library.share('guitar', []);
})(typeof window !== 'undefined' ? window : globalThis);

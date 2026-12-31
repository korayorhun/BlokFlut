/*
 * Nota Akışı — pieces for the classical guitar: the melody in the voice M and the bass in B, written an octave above the sound; !s1! to !s6!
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
% Düzenleme: Nota Akışı için yazıldı; bas ve ara sesler yenidir, başka bir düzenlemeden alınmadı.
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
    tip: 'Bütün baslar boş tellerdir: Re, La ve kalın Mi; sol elin yalnız ezgiyi düşünür. Girişteki onaltılıklarda sağ elinin işaret ve orta parmağını sırayla kullan, bası yalnız vuruş başlarında çal.',
    abc: String.raw`X:1
T:Sivastopol Marşı
C:Rıfat Bey (1820–1888) · Kırım Savaşı, 1854-55 · gitar düzenlemesi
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
% Telif: Rıfat Bey 1888'de öldü. Ezgi serbest.
% Düzenleme: Nota Akışı için yazıldı; bas ve ara sesler yenidir, başka bir düzenlemeden alınmadı.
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
    tip: 'İlk iki ölçüde sol elin la minör akorunu tutar; ezgi susunca başparmağın 4. vuruşu tek başına çalar. Basların çoğu boş 5, 6 ve 4. teldir, onları elinle durdurma.',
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
% Düzenleme: Nota Akışı için yazıldı; bas ve ara sesler yenidir, başka bir düzenlemeden alınmadı.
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
% Düzenleme: Nota Akışı için yazıldı; bas ve ara sesler yenidir, başka bir düzenlemeden alınmadı.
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
% Düzenleme: Nota Akışı için yazıldı; bas ve ara sesler yenidir, başka bir düzenlemeden alınmadı.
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
% Düzenleme: Nota Akışı için yazıldı; bas ve ara sesler yenidir, başka bir düzenlemeden alınmadı.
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
% Düzenleme: Nota Akışı için yazıldı; bas ve ara sesler yenidir, başka bir düzenlemeden alınmadı.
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
% Düzenleme: Nota Akışı için yazıldı; bas ve ara sesler yenidir, başka bir düzenlemeden alınmadı.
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
% Düzenleme: Nota Akışı için yazıldı; bas ve ara sesler yenidir, başka bir düzenlemeden alınmadı.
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
% Düzenleme: Nota Akışı için yazıldı; bas ve ara sesler yenidir, başka bir düzenlemeden alınmadı.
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
    tip: 'Marşın başında bir vuruşa sık sık üç nota düşer, bas o sırada tek nota çalar: üçlemeyi işaret ve orta parmakla sırayla çal, başparmağı yalnız vuruşun başına koy. Re boş 4. tel, La boş 5. teldir.',
    abc: String.raw`X:1
T:Cihad-ı Ekber Marşı (Mehter Marşı)
C:Muallim İsmail Hakkı Bey (1865–1927) · gitar düzenlemesi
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
% Düzenleme: Nota Akışı için yazıldı; bas ve ara sesler yenidir, başka bir düzenlemeden alınmadı.
% Ton: kitaplıkta fa majör, burada re majör; yazılan nota kitaplıktakinden 3 yarım ses pes. Gitar, yazılandan bir oktav pes
% duyulur.
% Hız kitaplıkta 96 (kaynakta yazmıyor); iki sesli çalış için burada 80.
% Denetim: ezgi, tekrar işaretleriyle birlikte, kitaplıktakiyle nota nota karşılaştırıldı (136 nota, hepsi aynı). Eşlik, tel,
% perde ve parmak olarak bir betikle baştan sona denendi: bir telde tek ses, en çok dört perde açıklık, her ses yazıldığı süre
% boyunca tutulabiliyor.
[V:M] d>A d>A d>e f2 | (3gfe (3dcB (3BcB A2 | d>A d>A d>e f2 | (3gfe (3dcB (3ABc d2 |
[V:B] D2 A,2 D2 A,2 | G,2 B,2 E,2 A,2 | F,2 A,2 D2 A,2 | G,2 E,2 A,2 D2 |
[V:M] |: (3AGA (3BAG (3GFG (3AGF |1 (3FEF (3GFE D>B A2 :|2 (3FEF (3GFE D>D D2 |
[V:B] |: F,2 G,2 A,2 F,2 |1 F,2 A,2 B,2 D2 :|2 F,2 A,2 A,2 D2 |
[V:M] |: A2 B>c d4 | A2 B>c d4 | d2 c>d B4 | A>B c>B B4 |
[V:B] |: F,2 A,2 D2 A,2 | F,2 A,2 D2 A,2 | B,2 A,2 G,2 D2 | A,2 F,2 B,2 F,2 |
[V:M] d2 c>B A4 | B>A G>F E2 A2 | A2 G>A F3 D | E2 F>E D4 :|
[V:B] G,2 A,2 F,2 D2 | G,2 E,2 A,2 A,2 | F,2 A,2 B,2 B,2 | G,2 A,2 D2 A,2 :|
[V:M] |: A2 B>c d4 | e2 ^df e4 | d2 c>d B4 | A>B c>B B4 |
[V:B] |: F,2 A,2 D2 A,2 | E,2 B,2 E,2 B,2 | B,2 A,2 G,2 D2 | A,2 F,2 B,2 F,2 |
[V:M] d2 c>B A4 | B>A G>F E2 A2 | A2 G>A F3 D | E2 F>E D4 :|
[V:B] G,2 A,2 F,2 D2 | G,2 E,2 A,2 A,2 | F,2 A,2 B,2 B,2 | G,2 A,2 D4 :|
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
% Düzenleme: Nota Akışı için yazıldı; bas ve ara sesler yenidir, başka bir düzenlemeden alınmadı.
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
[V:B] F,4 D4 G,4 A,4 | E,4 A,4 B,4 F,4 | G,4 E,4 A,4 A,2z2 | D4 A,4 D8 :|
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
% Düzenleme: Nota Akışı için yazıldı; bas ve ara sesler yenidir, başka bir düzenlemeden alınmadı.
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
[V:B] E,4 G,4 | F,4 E,4 | B,4 C4 | D4 D4 :|
`
  });

  add({
    id: 'gitar-mars-estergon-kalasi',
    group: 'Marşlar',
    title: 'Estergon Kal\'ası',
    tip: 'Ölçü 2+2+2+3 sayılır: son vuruş bir sekizlik uzundur. Önce yalnız basları çalarak bu sayımı oturt, sonra inen onaltılıkları ekle; orada bas Do-Si-La diye 5. telde iner.',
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
% Düzenleme: Nota Akışı için yazıldı; bas ve ara sesler yenidir, başka bir düzenlemeden alınmadı.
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
    title: 'Âmâlimiz Efkârımız',
    tip: 'Bas çoğu yerde boş 6. ve 5. teldir. Baştaki Mi–Sol♯–Si çıkışını ve Si–La–Sol♯–Fa inişini 1. pozisyonda, parmakların yerini değiştirmeden çal; hızlı son bölümü yarı hızda öğren.',
    abc: String.raw`X:1
T:Âmâlimiz Efkârımız
C:Rıfat Bey (1820–1888) · gitar düzenlemesi
M:4/4
L:1/16
Q:1/4=60
%%score (M A B)
V:M clef=treble stem=up
V:A clef=treble stem=down
V:B clef=treble stem=down
K:E phr
% Kaynak: ezgi, uygulamanın kitaplığındaki "Âmâlimiz Efkârımız" (amalimiz-efkarimiz) ile aynıdır. Onun kaynağı: Rıfat Bey'in 1. si
% bemol trompet (kornet) partisi, Millî Savunma Bakanlığı Müzik Arşivi (MSBMA 55); E. Demirtaş ve S. Okçu, "Türk Askerî
% Marşlarında Makamsal Öğeler", Yegah Musicology Journal IX/1 (2026), Nota 4.
% Telif: Rıfat Bey 1888'de öldü. Ezgi serbest.
% Düzenleme: Nota Akışı için yazıldı; bas ve ara sesler yenidir, başka bir düzenlemeden alınmadı.
% Ton: kitaplıkta karar re, burada karar mi (Hicaz); donanım boş, değişen sesler notanın önünde; yazılan nota kitaplıktakinden 2
% yarım ses tiz. Gitar, yazılandan bir oktav pes duyulur.
% Hız kitaplıkta 70; iki sesli çalış için burada 60. Hızlı son bölüm kitaplıktaki gibi yarı sürelerle yazılıdır.
% Denetim: ezgi, tekrar işaretleriyle birlikte, kitaplıktakiyle nota nota karşılaştırıldı (440 nota, hepsi aynı). Eşlik, tel,
% perde ve parmak olarak bir betikle baştan sona denendi: bir telde tek ses, en çok dört perde açıklık, her ses yazıldığı süre
% boyunca tutulabiliyor.
[V:M] E3^G BAGF E3G BAGF | E2{^d}e2 E2{^d}e2 E2z2 ^d4 |
[V:A] x16 | x16 |
[V:B] E,4 E,4 E,4 E,4 | E,4 E,4 E,4 B,4 |
% 1. bölüm
[V:M] e7 ^d e4 B4 | c7 B A4 ^G4 | A4 B4 c4 ^d4 | e4 ^d3f e2z2 E4 |
[V:A] x2[^GB]2 x4 x8 | x16 | x16 | x16 |
[V:B] E,4 B,4 E,4 B,4 | A,4 E,4 F,4 E,4 | A,4 ^G,4 A,4 B,4 | E,4 B,4 E,4 E,4 |
% 2. bölüm
[V:M] |: e4 d3B c4 A4 | B7 ^G E4 E4 | e7 B A3^G F3G | E4 E3E E4 E4 :|
[V:A] |: x16 | x16 | x16 | x16 :|
[V:B] |: A,4 ^G,4 A,4 E,4 | E,4 B,4 E,4 B,4 | C4 E,4 F,4 B,4 | E,4 B,4 E,4 B,4 :|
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
[V:B] |: A,4 ^G,4 A,4 E,4 | E,4 B,4 E,4 B,4 | C4 E,4 F,4 B,4 | E,4 B,4 E,4 B,4 :|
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
[V:B] E,4 E,4 E,4 E,4 | E,4 E,4 E,4 B,4 |
% 1. bölüm
[V:M] e7 ^d e4 B4 | c7 B A4 ^G4 | A4 B4 c4 ^d4 | e4 ^d3f e2z2 E4 |
[V:A] x2[^GB]2 x4 x8 | x16 | x16 | x16 |
[V:B] E,4 B,4 E,4 B,4 | A,4 E,4 F,4 E,4 | A,4 ^G,4 A,4 B,4 | E,4 B,4 E,4 E,4 |
% 2. bölüm
[V:M] |: e4 d3B c4 A4 | B7 ^G E4 E4 | e7 B A3^G F3G | E4 E3E E4 E4 :|
[V:A] |: x16 | x16 | x16 | x16 :|
[V:B] |: A,4 ^G,4 A,4 E,4 | E,4 B,4 E,4 B,4 | C4 E,4 F,4 B,4 | E,4 B,4 E,4 B,4 :|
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
[V:B] |: A,4 ^G,4 A,4 E,4 | E,4 B,4 E,4 B,4 | C4 E,4 F,4 B,4 | E,4 B,4 E,4 B,4 :|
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
% Düzenleme: Nota Akışı için yazıldı; bas ve ara sesler yenidir, başka bir düzenlemeden alınmadı.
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
% Düzenleme: Nota Akışı için yazıldı; bas ve ara sesler yenidir, başka bir düzenlemeden alınmadı.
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
[V:B] A,4 E,4 | A,4 D4 | A,4 E,4 | A,4 E,4 |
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
[V:B] A,4 E,4 | A,4 D4 | A,4 E,4 | A,4 E,4 |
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
% Düzenleme: Nota Akışı için yazıldı; bas ve ara sesler yenidir, başka bir düzenlemeden alınmadı.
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
% Düzenleme: Nota Akışı için yazıldı; bas ve ara sesler yenidir, başka bir düzenlemeden alınmadı.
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
% Düzenleme: Nota Akışı için yazıldı; bas ve ara sesler yenidir, başka bir düzenlemeden alınmadı.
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
% Düzenleme: Nota Akışı için yazıldı; bas ve ara sesler yenidir, başka bir düzenlemeden alınmadı.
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
    tip: 'Girişte ezgi trompet çağrısıdır, başparmağın altında boş 6. teli davul gibi vurur. 1. bölümün onaltılıklarını dört dört, çok yavaş çalış; bas her vuruşta tek notadır.',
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
% Düzenleme: Nota Akışı için yazıldı; bas ve ara sesler yenidir, başka bir düzenlemeden alınmadı.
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
[V:B] A,4 E,4 | E,4 E,4 | E,4 B,4 | A,4 B,4 |
[V:M] E4 GFGA | GFE4 ^DE | F3G A^GAc | B^AB4 AB |
[V:A] x8 | x8 | x8 | x8 |
[V:B] E,4 B,4 | E,4 B,4 | B,4 F,4 | E,4 B,4 |
[V:M] c3B c2Bc | ^def4 ed | fe^dc BAGF | E2{F}E^D E2(3Bc^d |
[V:A] x8 | x8 | x8 | x8 |
[V:B] A,4 E,4 | B,4 F,4 | B,4 B,4 | E,2B,2 E,2z2 |
% 1. bölüm (tekrar)
[V:M] e4 gfga | gfe4 ^de | f3g A^GAc | B^AB4 AB |
[V:A] x8 | x8 | x8 | x8 |
[V:B] E,4 B,4 | E,4 B,4 | B,4 F,4 | E,4 B,4 |
[V:M] c2^dc B2^AB | ^ABG4 AG | gffe e^ddc | cBB^A B=AGF |
[V:A] x8 | x8 | x8 | x8 |
[V:B] A,4 E,4 | E,4 E,4 | E,4 B,4 | A,4 B,4 |
[V:M] E4 GFGA | GFE4 ^DE | F3G A^GAc | B^AB4 AB |
[V:A] x8 | x8 | x8 | x8 |
[V:B] E,4 B,4 | E,4 B,4 | B,4 F,4 | E,4 B,4 |
[V:M] c3B c2Bc | ^def4 ed | fe^dc BAGF |
[V:A] x8 | x8 | x8 |
[V:B] A,4 E,4 | B,4 F,4 | B,4 B,4 |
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
    id: 'gitar-sor-etut-op35-1',
    group: 'Kolay parçalar',
    title: 'Sor · Etüt, Do majör (Op. 35 No. 1)',
    tip: 'Kalın Do, Mi ve Fa bütün ölçü boyunca çınlamalı: bası basan parmağını üstteki notalar bitene kadar kaldırma. Araya sık sık giren ortadaki Sol hep boş 3. teldir, o anda elini bir sonraki notaya hazırla.',
    abc: String.raw`X:1
T:Sor · Etüt, Do majör (Op. 35 No. 1)
C:Fernando Sor (1778–1839)
M:4/4
L:1/8
Q:1/4=92
%%score (M A B)
V:M clef=treble stem=up
V:A clef=treble stem=down
V:B clef=treble stem=down
K:C
% Kaynak: Mutopia Project (Mutopia-2013/08/18-1849), dizgi Glen Larsen, CC BY-SA 4.0;
% dayandığı baskı: F. Sor, Vingt-quatre Exercices très faciles, Op. 35, 1. defter, N. Simrock, Bonn (2768); Boije 481. Baskıda "Andante".
% Parmak numaraları baskıdaki gibi (Sor’un kendi parmakları).
% Notalar kaynağın MIDI dosyasıyla ve eski baskının taramasıyla ölçü ölçü karşılaştırıldı.
[V:M] !1!c2 G2 !1!c2 e2 | !4!g2 e2 !1!c2 G2 | !2!A2 !1!f2 !4!d2 !1!c2 | B2 !4!d2 G4 |
[V:A] x8 | x8 | x8 | x8 |
[V:B] !3!C8- | C6 !2!E2 | !3!F8 | G4 z2 !3!F2 |
[V:M] !1!c2 G2 c2 e2 | g2 e2 c2 G2 | !2!A2 !4!d4 B2 | !1!c8 |
[V:A] x8 | x8 | x8 | x8 |
[V:B] !2!E8- | E6 E2 | !3!F4 G4 | !3!C2 G2 !2!E2 C2 |
[V:M] !4!d4 e4 | !4!d2 G2 G2 G2 | !4!d4 e4 | d2 G2 G2 G2 |
[V:A] x8 | x8 | x8 | x8 |
[V:B] !2!B,2 G2 !3!C2 G2 | !2!B,4 z4 | B,2 G2 C2 G2 | B,8 |
[V:M] B4 !1!c4 | !4!d4 e4 | B2 B2 !1!c2 !2!A2 | G2 G2 G2 G2 |
[V:A] x8 | x8 | x8 | x8 |
[V:B] !3!G,2 G2 A,2 G2 | !2!B,2 G2 !3!C2 G2 | D4 D4 | G,4 z4 |
[V:M] !4!g4 e4 | !1!f4 !4!d4 | e4 !1!c4 | B2 G2 G2 G2 |
[V:A] z2 G4 G2 | z2 G4 G2 | z2 G4 G2 | x8 |
[V:B] !2!E4 !3!C4 | D4 !2!B,4 | !3!C4 !2!E4 | D4 z4 |
[V:M] g4 e4 | f4 d4 | e4 !1!c4 | B4 z4 |
[V:A] z2 G4 G2 | z2 G4 G2 | z2 G4 G2 | x8 |
[V:B] E4 C4 | D4 B,4 | C4 A,4 | !3!G,2 G2 !4!F2 D2 |
[V:M] !1!c2 G2 c2 e2 | !4!g2 e2 c2 G2 | !2!A2 !1!f2 d2 c2 | B2 G2 !2!A2 B2 |
[V:A] x8 | x8 | x8 | x8 |
[V:B] !3!C8 | !2!E8 | !3!F8 | G2 z2 F4 |
[V:M] !1!c2 G2 c2 e2 | e2 !2!A2 !4!d2 !1!f2 | e2 !1!c2 !4!d2 B2 | !1!c4 z2 z2 |]
[V:A] x8 | x8 | x8 | x8 |]
[V:B] !2!E8 | !3!F8 | G4 !2!G,4 | !3!C2 [!2!EG]2 C2 z2 |]
`
  });

  add({
    id: 'gitar-santa-lucia',
    group: 'Kolay parçalar',
    title: 'Cottrau · Santa Lucia (Napoli barkarolü)',
    tip: 'Her ölçünün 1. vuruşu dolgun, sonraki ikisi hafif olsun. Noktalı sekizliği tam uzat, ardından gelen onaltılık kısa kalsın. Bas çoğunlukla Do ve Sol\'dür: 5. ve 6. telin 3. perdesi.',
    abc: String.raw`X:1
T:Cottrau · Santa Lucia (Napoli barkarolü)
C:Napoli halk ezgisi, yay. Teodoro Cottrau (1827–1879) · gitar düzenlemesi
M:3/4
L:1/8
Q:1/4=104
%%score (M A B)
V:M clef=treble stem=up
V:A clef=treble stem=down
V:B clef=treble stem=down
K:C
% Kaynak: ezgi, uygulamanın kitaplığındaki "Cottrau · Santa Lucia" ile aynıdır. Onun kaynağı: Mandoline or Violin, düz. Domenico
% Tipaldi, A. Cortada & Co., New York 1886; kamu malı (baskı 1886);
% https://archive.org/details/loc-american-sheet-mus-2024745945-funiculi-funicula-and-santa-lucia.
% Telif: Cottrau 1879'da öldü; ezgi serbest.
% Düzenleme: Nota Akışı için yazıldı; bas ve ara sesler yenidir, başka bir düzenlemeden alınmadı.
% Denetim: ezgi kitaplıktakiyle nota nota karşılaştırıldı (54 nota, hepsi aynı). Tel, perde ve parmak bir betikle baştan sona
% denendi: bir telde tek ses, elin yetişemediği yer yok. Gitar, yazılandan bir oktav pes duyulur.
% Kıta
[V:M] |: !mf!G2 G3 c | c>B B4 | F2 F3 A | A>G G4 |
[V:A] |: x2E2E2 | x2[DG]2[DG]2 | x6 | x2E2E2 |
[V:B] |: C6 | G,6 | G,4B,2 | C6 |
[V:M] E2 A3 G | G>^F =F4 | F2 E2 D2 | A2 G4 :|
[V:A] x2E2E2 | x6 | x6 | x2E2E2 :|
[V:B] C2A,4 | G,6 | G,2C2G,2 | C6 :|
% Nakarat
[V:M] |: !f!e2 d2 c2 | B>A d4 | !p!d2 c2 A2 | ^F>G c4 |
[V:A] |: x2[EG]2[EG]2 | x2[DG]2[DG]2 | x2D2D2 | x2E2E2 |
[V:B] |: C6 | G,6 | G,6 | C6 |
[V:M] ec cG GE | Fd !>!d4 |1 d2 A3 B | d2 c4 :|
[V:A] x6 | x2G2G2 |1 x2F2F2 | x2[EG]2[EG]2 :|
[V:B] C2G,2C2 | G,6 |1 G,6 | G,2C4 :|
[V:M] [2 d2 !fermata!e3 d | d2 c4 |]
[V:A] [2 x2F2F2 | x2[EG]2[EG]2 |]
[V:B] [2 G,6 | G,2C4 |]
`
  });

  add({
    id: 'gitar-nese-ye-ovgu',
    group: 'Kolay parçalar',
    title: 'Beethoven · Neşeye Övgü (9. Senfoni)',
    tip: '2. satırda bas ezgiyle birlikte yürür: Do, Re, Mi diye çıkar, Mi, Re, Do, Si diye iner. Bası başparmağınla, ezgiyi işaret ve orta parmağını sırayla kullanarak çek. Son satırda araya giren boş Sol teli hafif kalsın.',
    abc: String.raw`X:1
T:Beethoven · Neşeye Övgü (9. Senfoni)
C:Ludwig van Beethoven (1770–1827) · 9. Senfoni Op. 125 · gitar düzenlemesi
M:4/4
L:1/4
Q:1/4=88
%%score (M A B)
V:M clef=treble stem=up
V:A clef=treble stem=down
V:B clef=treble stem=down
K:C
% Kaynak: ezgi, uygulamanın kitaplığındaki "Neşeye Övgü" ile aynıdır; Mutopia Project'teki "Ode to Joy" dizgisiyle (Peter Chubb,
% Public Domain, https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=528) nota nota karşılaştırıldı.
% Telif: Beethoven 1827'de öldü; ezgi serbest.
% Not: Senfonide 13. ölçünün ilk notası bir vuruş önce başlar (senkop); burada, yaygın söyleyişteki gibi, vuruşun üstündedir.
% Düzenleme: Nota Akışı için yazıldı; bas ve ara sesler yenidir, başka bir düzenlemeden alınmadı.
% Denetim: ezgi kitaplıktakiyle nota nota karşılaştırıldı (62 nota, hepsi aynı). Tel, perde ve parmak bir betikle baştan sona
% denendi: bir telde tek ses, elin yetişemediği yer yok. Gitar, yazılandan bir oktav pes duyulur.
[V:M] e e f g | g f e d | c c d e | e3/2 d/ d2 |
[V:A] x4 | x4 | x4 | x4 |
[V:B] C2 G,2 | G,2 C2 | A,2 G,C | C G, G,2 |
[V:M] e e f g | g f e d | c c d e | d3/2 c/ c2 |
[V:A] x4 | x4 | x4 | x4 |
[V:B] C2 DE | ED CB, | A,2 B,C | G,2 C2 |
[V:M] d d e c | d e/f/ e c | d e/f/ e d | c d G2 |
[V:A] x4 | x4 | x4 | x4 |
[V:B] G,2 C2 | G,2 C2 | B,2 ^G,2 | A,^F, G,2 |
[V:M] e e f g | g f e d | c c d e | d3/2 c/ c2 |]
[V:A] xG xG | xG xG | xE xG | x2 [EG]2 |]
[V:B] C2 DE | ED CB, | A,2 B,C | G,2 C2 |]
`
  });

  add({
    id: 'gitar-carulli-vals-op241-1',
    group: 'Kolay parçalar',
    title: 'Carulli · Vals, Do majör (Op. 241 No. 1)',
    tip: 'Başparmak ölçünün ilk vuruşunda bası çalar, sonra iki parmak aynı çifti iki kez birlikte çeker. Bası basan parmağını ölçü bitene kadar kaldırma.',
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
    id: 'gitar-sessiz-gece',
    group: 'Kolay parçalar',
    title: 'Gruber · Sessiz Gece (Stille Nacht)',
    tip: 'Ezginin altında ikinci bir ses var: iki notayı aynı anda çek, üsttekini biraz daha duyur. Sol elin açık Do akorunun çevresinde kalır; La basları boş 5. teldir. Son ölçüde Do uzarken akorun öbür sesleri tek tek eklenir.',
    abc: String.raw`X:1
T:Gruber · Sessiz Gece (Stille Nacht)
C:Franz Xaver Gruber (1787–1863) · 1818 · gitar düzenlemesi
M:6/8
L:1/8
Q:3/8=44
%%score (M A B)
V:M clef=treble stem=up
V:A clef=treble stem=down
V:B clef=treble stem=down
K:C
% Kaynak: ezgi, uygulamanın kitaplığındaki "Gruber · Sessiz Gece" ile aynıdır. Onun kaynağı: belirtilmemiş; dizen Steve Dunlop,
% lisans: CC0 1.0; https://www.mutopiaproject.org/ftp/GruberFX/stille_nacht/.
% Telif: Gruber 1863'te öldü; ezgi serbest.
% Düzenleme: Nota Akışı için yazıldı; bas ve ara sesler yenidir, başka bir düzenlemeden alınmadı.
% Denetim: ezgi kitaplıktakiyle nota nota karşılaştırıldı (46 nota, hepsi aynı). Tel, perde ve parmak bir betikle baştan sona
% denendi: bir telde tek ses, elin yetişemediği yer yok. Gitar, yazılandan bir oktav pes duyulur.
[V:M] !p!G3/2A/G E3 | G3/2A/G E3 | d2d B3 | c2c G3 |
[V:A] E3/2F/E x3 | E3/2F/E x3 | G2G D3 | E2E E3 |
[V:B] C3 C3 | C3 C3 | G,3 G,3 | C3 C3 |
[V:M] A2A c3/2B/A | G3/2A/G E3 | A2A c3/2B/A | G3/2A/G E3 |
[V:A] F2F F3 | E3/2F/E x3 | F2F F3 | E3/2F/E x3 |
[V:B] A,3 A,3 | C3 C3 | A,3 A,3 | C3 C3 |
[V:M] !mf!d2d f3/2d/B | c3 e3 | c3/2G/E G3/2F/D | !p!C6 |]
[V:A] G2G G3 | xEG xGc | x6 | xEG c3 |]
[V:B] G,3 D3 | C3 C3 | G,3 G,3 | C6 |]
`
  });

  add({
    id: 'gitar-auld-lang-syne',
    group: 'Kolay parçalar',
    title: 'İskoç halk ezgisi · Auld Lang Syne',
    tip: 'Re basları boş 4. teldir; Sol 6. telin, Do 5. telin 3. perdesindedir. Kıtada da nakaratta da ezgi bir yerde boş 1. telin Mi\'sini uzatır: orada araya giren Sol ile Do\'yu birlikte ve hafif çek.',
    abc: String.raw`X:1
T:İskoç halk ezgisi · Auld Lang Syne
C:İskoç halk ezgisi, 18. yüzyıl · gitar düzenlemesi
M:4/4
L:1/8
Q:1/4=88
%%score (M A B)
V:M clef=treble stem=up
V:A clef=treble stem=down
V:B clef=treble stem=down
K:G
% Kaynak: ezgi, uygulamanın kitaplığındaki "İskoç halk ezgisi · Auld Lang Syne" ile aynıdır. Onun kaynağı: geleneksel ezgi,
% belirtilmemiş; dizen MuseScore kullanıcısı (MuseScore 5821867, PDMX arşivi), lisans: CC0 1.0;
% https://zenodo.org/records/15571083.
% Telif: 18. yüzyıldan geleneksel ezgi; ezgi serbest.
% Düzenleme: Nota Akışı için yazıldı; bas ve ara sesler yenidir, başka bir düzenlemeden alınmadı.
% Denetim: ezgi kitaplıktakiyle nota nota karşılaştırıldı (59 nota, hepsi aynı). Tel, perde ve parmak bir betikle baştan sona
% denendi: bir telde tek ses, elin yetişemediği yer yok. Gitar, yazılandan bir oktav pes duyulur.
[V:M] !mf!D2 |
[V:A] x2 |
[V:B] z2 |
% Kıta
[V:M] G3 F G2 B2 | A3 G A2 BA | G3 G B2 d2 | e6 e2 |
[V:A] x8 | x8 | x8 | x2[Gc]2 x2[Gc]2 |
[V:B] G,4 B,4 | D4 D4 | G,4 B,4 | C4 C4 |
[V:M] d3 B B2 G2 | A3 G A2 BA | G3 E E2 D2 | G6 e2 |
[V:A] x2G2 x4 | x8 | x8 | x8 |
[V:B] G,4 B,4 | D4 D4 | C4 A,2^F,2 | G,4 B,2C2 |
% Nakarat
[V:M] !f!d3 B B2 G2 | A3 G A2 B2 | d3 B B2 d2 | e6 e2 |
[V:A] x2G2 x2D2 | x8 | x2G2 x2G2 | x2[Gc]2 x2[Gc]2 |
[V:B] G,4 B,4 | D4 D4 | G,4 B,4 | C4 C4 |
[V:M] d3 B B2 G2 | A3 G A2 BA | G3 E E2 D2 | G6 |]
[V:A] x2G2 x2D2 | x8 | x8 | x2D4 |]
[V:B] G,4 B,4 | A,4 D4 | C4 A,2^F,2 | G,6 |]
`
  });

  add({
    id: 'gitar-katibim',
    group: 'Kolay parçalar',
    title: 'Türk halk ezgisi · Kâtibim (Üsküdar\'a Gider İken)',
    tip: 'Basların çoğu boş teldir (La, Re, Mi), sol elin ezgiye kalır. Başparmağın her ölçüde vuruşu kaydırmadan çeksin. Ara nağmedeki sekizlikleri işaret ve orta parmağını sırayla kullanarak, önce yavaş çalış.',
    abc: String.raw`X:1
T:Türk halk ezgisi · Kâtibim (Üsküdar'a Gider İken)
C:Türk halk ezgisi · gitar düzenlemesi
M:4/4
L:1/8
Q:1/4=100
%%score (M A B)
V:M clef=treble stem=up
V:A clef=treble stem=down
V:B clef=treble stem=down
K:Am
% Kaynak: ezgi, uygulamanın kitaplığındaki "Türk halk ezgisi · Kâtibim" ile aynıdır. Onun kaynağı: geleneksel ezgi, belirtilmemiş;
% dizen MuseScore kullanıcısı (MuseScore 5885169, PDMX arşivi), lisans: CC0 1.0; https://zenodo.org/records/15571083.
% Telif: geleneksel ezgi; ezgi serbest.
% Not: Eşlik batı armonisiyle, sade yazıldı.
% Düzenleme: Nota Akışı için yazıldı; bas ve ara sesler yenidir, başka bir düzenlemeden alınmadı.
% Denetim: ezgi kitaplıktakiyle nota nota karşılaştırıldı (104 nota, hepsi aynı). Tel, perde ve parmak bir betikle baştan sona
% denendi: bir telde tek ses, elin yetişemediği yer yok. Gitar, yazılandan bir oktav pes duyulur.
% Ara nağme
[V:M] ef ed cB cd | ef ed cB A2 | ef ed cB cd | e8 |
[V:A] x2E2 x2E2 | x2E2 x2E2 | x2E2 x2E2 | x8 |
[V:B] A,4 A,4 | A,4 A,4 | A,4 A,4 | A,2G,2F,2E,2 |
[V:M] ef ed cB cd | ef ed cB A2 | Bd cB BA A^G | A8 |
[V:A] x2E2 x2E2 | x2E2 x2E2 | x8 | x4 E4 |
[V:B] A,4 A,4 | A,4 A,4 | D4 E,4 | A,2E,2 A,4 |
% Kıta
[V:M] |: A3 e e2 e2 | fe fg e2 e2 | d2 dd c2 d2 | e8 :|
[V:A] |: x2E2 x2[Ac]2 | x2A2 x2[Gc]2 | x2G2 x4 | x8 :|
[V:B] |: A,4 A,4 | D4 C4 | G,4 A,2B,2 | C2B,2A,2G,2 :|
% Nakarat
[V:M] A3 B c2 d2 | ef ed cB A2 | Bd cB BA ^GA | B8 |
[V:A] x2E2 x2E2 | x2E2 x2E2 | x8 | x6 ^G2 |
[V:B] A,4 A,4 | A,4 A,4 | D4 E,4 | E,2B,2 E4 |
[V:M] A3 B c2 d2 | ef ed cB A2 | Bd cB BA A^G | A8 |]
[V:A] x2E2 x2E2 | x2E2 x2E2 | x8 | x4 E4 |]
[V:B] A,4 A,4 | A,4 A,4 | D4 E,4 | A,2E,2 A,4 |]
`
  });

  add({
    id: 'gitar-giuliani-papillon-op50-1',
    group: 'Kolay parçalar',
    title: 'Giuliani · Kelebek, Do majör (Op. 50 No. 1)',
    tip: 'İlk yarıda iki ses çoğunlukla aynı anda başlar: alttaki notayı başparmağın, üsttekini öteki parmakların çalar. İkinci yarıda aynı ezgi sekizliklerle geri gelir; üstteki uzun notayı o sırada çınlamaya bırak.',
    abc: String.raw`X:1
T:Giuliani · Kelebek, Do majör (Op. 50 No. 1)
C:Mauro Giuliani (1781–1829)
M:3/4
L:1/8
Q:1/4=88
%%score (M B)
V:M clef=treble stem=up
V:B clef=treble stem=down
K:C
% Kaynak: Mutopia Project (Mutopia-2008/03/05-1329), dizgi Stephen Rhen, CC BY 4.0;
% dayandığı baskı: M. Giuliani, Le Papillon, Op. 50, H. Lemoine, Paris (V. D. et D. 523; Boije 139). Baskıda "Andantino".
% Dizginin baskıya göre düzeltilen üç yeri: 5. ölçünün üçüncü vuruşunda alt nota si (dizgide sol), 14. ölçünün üçüncü vuruşunda re ile birlikte fa (dizgide yalnız re), 30. ölçünün son sekizliği la (dizgide fa).
% Baskıda ve dizgide parmak numarası yoktur.
% Notalar kaynağın MIDI dosyasıyla ve eski baskının taramasıyla ölçü ölçü karşılaştırıldı.
[V:M] c4 c2 | d4 d2 | e2 f2 e2 | d4 z2 |
[V:B] E4 E2 | G4 G2 | c2 d2 c2 | G4 z2 |
[V:M] f4 g2 | e4 c2 | d4 B2 | c4 z2 |
[V:B] A4 B2 | c4 A2 | F4 G2 | E4 z2 |
[V:M] d4 e2 | d4 z2 | d2 f2 e2 | d4 z2 |
[V:B] G4 c2 | G4 z2 | G4 c2 | G4 z2 |
[V:M] e4 d2 | c4 d2 | c4 B2 | c4 z2 |
[V:B] c4 ^G2 | A4 F2 | G4 G2 | E4 z2 |
[V:M] c4 c2 | d4 d2 | e2 f2 e2 | d4 z2 |
[V:B] EG GG EG | B,G GG B,G | CG DG CG | B,G GG GG |
[V:M] f4 g2 | e4 c2 | d4 B2 | zc GE x2 |
[V:B] DG GG B,G | CG GG EG | FA AA DG | C4 C2 |
[V:M] d4 e2 | d4 z2 | d2 f2 e2 | dG AB cd |
[V:B] B,G GG CG | B,G GG GG | B,G DG CG | B,2 z2 z2 |
[V:M] e4 d2 | c4 d2 | c4 B2 | zE Gc x2 |]
[V:B] CG GG B,^G | A,A AA F,A | G,E EE G,D | C4 C2 |]
`
  });

  add({
    id: 'gitar-sor-etut-op35-2',
    group: 'Kolay parçalar',
    title: 'Sor · Etüt, Do majör (Op. 35 No. 2)',
    tip: 'Önce ezgiyi ve bası ayrı ayrı çal, sonra birleştir. Bağla yazılmış iki hızlı notanın yalnız ilkini sağ elinle çek; ikincisi, dördüncü parmağını telden hafifçe aşağı çekerek bıraktığında çıkar.',
    abc: String.raw`X:1
T:Sor · Etüt, Do majör (Op. 35 No. 2)
C:Fernando Sor (1778–1839)
M:3/8
L:1/16
Q:3/8=44
%%score (M B)
V:M clef=treble stem=up
V:B clef=treble stem=down
K:C
% Kaynak: Mutopia Project (Mutopia-2013/08/18-1851), dizgi Glen Larsen, CC BY-SA 4.0;
% dayandığı baskı: F. Sor, Vingt-quatre Exercices très faciles, Op. 35, 1. defter, N. Simrock, Bonn (2768); Boije 481. Baskıda "Andantino".
% Dizginin baskıya göre düzeltilen yeri: ikinci bölümün yedinci ölçüsünde sol natürel - fa diyez - mi - fa diyez (dizgide sol diyez - fa - mi - fa).
% Baskı ikinci bölümün üç ölçüsünde (4.-6.) sol notasını bir de uzun değerle ara seste gösterir; burada yalnız üst sesteki sekizlik yazıldı.
% Parmak numaraları baskıdaki gibi (Sor’un kendi parmakları).
% Notalar kaynağın MIDI dosyasıyla ve eski baskının taramasıyla ölçü ölçü karşılaştırıldı.
[V:M] |: e2 | !1!f2!4!d2B2 | !1!c2G2E2 | D2G2!4!F2 | !2!E2G2e2 |
[V:B] |: !3!C2 | D4 F2 | !2!E4 !3!C2 | !2!B,6 | !3!C4 C2 |
[V:M] (!4!g!1!f)!4!d2B2 | c2e2G2 | !2!A2!4!d2B2 | c2z2 :|
[V:B] D4 !3!F2 | !2!E4 E2 | !3!F4 G2 | C2x2 :|
[V:M] |: e2 | !4!d2G2!1!c2 | B2G2e2 | d2G2c2 | B2G2!1!c2 |
[V:B] |: C2 | !2!B,4 A,2 | !3!G,4 !3!C2 | B,4 A,2 | !3!G,4 A,2 |
[V:M] !4!d2G2!4!^d2 | e2G2[ce]2 | (!4!g!2!^f)e2!3!f2 | !4!g2z2e2 |
[V:B] !2!B,4 !2!B,2 | !3!C4 x2 | [Dc]4 [Dc]2 | [GB]2z2!3!C2 |
[V:M] f2d2B2 | c2G2E2 | D2G2F2 | E2G2e2 |
[V:B] D4 F2 | E4 C2 | B,6 | C4 C2 |
[V:M] (!4!g!1!f)!4!d2B2 | !4!g2e2!1!c2 | !4!d2!2!A2B2 | !1!c2z2 :|
[V:B] D4 !3!F2 | !2!E4 E2 | F4 G2 | C2z2 :|
`
  });

  add({
    id: 'gitar-carcassi-allegretto-op59',
    group: 'Kolay parçalar',
    title: 'Carcassi · Allegretto, Do majör (Op. 59)',
    tip: '3. ve 4. ölçüde bas do 5. telin, bas sol 6. telin 3. perdesindedir; ikisini de ölçü boyunca basılı tut, üstündeki onaltılıkları boş sol teliyle eşit çal. 24. ölçüde fa diyez ile do birlikte vurulur, ardından boş re gelir; bu ölçüyü önce ayrı çalış.',
    abc: String.raw`X:1
T:Carcassi · Allegretto, Do majör (Op. 59)
C:Matteo Carcassi (1792–1853)
M:2/4
L:1/8
Q:1/4=84
%%score (M B)
V:M clef=treble stem=up
V:B clef=treble stem=down
K:C
% Kaynak: M. Carcassi, Méthode complète pour la guitare (Gitarre-Schule), Op. 59, birinci bölüm, Do majör parçaları; B. Schott, Mainz, plaka 4556, sayfa 21 (archive.org carcassi-op.-59-guitareschule, PDF sayfa 23). Doğrudan eski baskıdan yazıldı, tamamı.
% Baskıda "Allegretto" yazar, metronom sayısı yoktur; tempo bizimdir. Baskının sağ el işaretleri (noktalar) yazılmadı; sol el parmağı baskıda da yoktur.
[V:M] |: !p!e | gfde | x/G/c/G/ ec | x/G/B/G/ fB | x/G/c/G/ ee |
[V:B] |: z | x4 | C4 | G,4 | C4 |
[V:M] gfde | x/G/c/G/ ec | x/G/B/G/ fB | c2 z :|
[V:B] x4 | C4 | G,4 | C2 z :|
[V:M] |: !f!G | BGBG | cGcG | dGdG | eGee |
[V:B] |: z | F2 F2 | E2 Ez | B,2 B,2 | C2 Cz |
[V:M] ^f2 ^f2 | [Bg]GBe | dcAB | G2 z!p!e |
[V:B] cDcD | x4 | D4 | G,2 z2 |
[V:M] gfde | x/G/c/G/ ec | x/G/B/G/ fB | x/G/c/G/ ee |
[V:B] x4 | C4 | G,4 | C4 |
[V:M] gfde | !f!x/G/c/G/ ec | x/G/B/G/ fB | c2 z :|
[V:B] x4 | C4 | G,4 | C2 z :|
`
  });

  add({
    id: 'gitar-carulli-andantino-op241-5',
    group: 'Kolay parçalar',
    title: 'Carulli · Andantino, Sol majör (Op. 241 No. 5)',
    tip: 'İlk dört ölçüde ezginin her notasının ardından boş Sol teli çalınır: önce yalnız ezgiyle bası çal, sonra aradaki solleri hafifçe ekle. İkinci bölümde bas vuruşta, öteki notalar hemen arkasında gelir.',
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
    tip: 'Çoğu ölçü iki hızlı notayla başlar, vurgu onların ardından gelen uzun notadadır: önce ritmi elinle vur, sonra çal. Kalın Re ve La basları boş teldir, sol elin ezgiye kalır.',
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
    tip: 'Her vuruşta başparmak bir bas çalar, ardından üç hızlı nota gelir: önce bu dört notayı akor gibi birden bas, elin yerini öğren, sonra tek tek çal. 2. ölçünün sonunda aynı Mi sesi bir 2. telin 5. perdesinde, bir boş ince telde çıkar.',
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
    id: 'gitar-sanz-espanoleta',
    group: 'Kolay parçalar',
    title: 'Sanz · Españoleta',
    tip: 'Baslar yalnız 4. ve 5. teldedir; bastığın parmağı ölçü bitene kadar kaldırma, üstündeki ezgi çoğu yerde 1. ve 2. telde yürür. 4. ölçüde el ikinci perdeye, 18. ölçünün sonunda dördüncü perdeye kayar. Bu iki geçişi önce yalnız sol elle dene.',
    abc: String.raw`X:1
T:Sanz · Españoleta
C:Gaspar Sanz (1640–1710)
M:3/4
L:1/4
Q:1/4=116
%%score (M B)
V:M clef=treble stem=up
V:B clef=treble stem=down
K:Dm
% Kaynak: G. Sanz, Instrucción de música sobre la guitarra española, Zaragoza 1674, Libro I, levha 5 (yeni başlayanlar için kolay havalar); 1697 baskısının taraması (archive.org instrucciondemus0000sanz, sayfa n30). Tabulaturdan kendimiz yazdık, tamamı.
% Bütün notalar baskıdaki tel ve perdelerdedir. 9. ölçüde ezgi 4. telde fa ve boş 3. telde sol ile girer; çağdaş düzenlemeler bu iki notayı bir oktav yukarı yazar.
% Noktalı ritim baskıda yalnız 2 ve 6. ölçülerde yazılıdır, öteki ölçüler düz dörtlüktür. 16. ölçünün akoru baskıda noktalı ikiliktir; ardından gelen mi aynı ölçüye sığsın diye ikilik yazıldı.
% Tabulatur notaların ne kadar tutulduğunu yazmaz; basların ölçü boyunca tutulması bizim okumamızdır. 18. ölçüde do diyezin üstündeki T (süs) alınmadı.
[V:M] z d e | f3/2 g/ f | e f e | a g a |
[V:B] x3 | D3 | C3 | F3 |
[V:M] a g a | d3/2 e/ f | e f g | [cf]3 |
[V:B] F3 | B3 | C3 | F3 |
[V:M] z F G | a g a | a g f | [ce] d c |
[V:B] x3 | F3 | F3 | C3 |
[V:M] e f g | f e d | e d ^c | [df]2 e |
[V:B] C3 | D3 | A,3 | D3 |
[V:M] f3 | [^ce]2 a | [!s3!=B!s2!e!s1!^g] a =b | a3 |
[V:B] D C B, | A,3 | x3 | A,3 |
[V:M] c =B c | =B ^c d | e d ^c | d3 |]
[V:B] [FA]3 | G3 | A,3 | D3 |]
`
  });

  add({
    id: 'gitar-mertz-andantino-la-minor',
    group: 'Kolay parçalar',
    title: 'Mertz · Andantino, La minör',
    tip: 'Ezgi ince telin 5. perdesindeki La notasından gam gibi aşağı iner: dördüncü parmağını önce oraya hazırla. Altındaki kalın La boş teldir, bütün ölçü boyunca çınlamalı.',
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
    id: 'gitar-giuliani-papillon-op50-13',
    group: 'Kolay parçalar',
    title: 'Giuliani · Kelebek, La minör (Op. 50 No. 13)',
    tip: 'Ölçünün başında akoru birden bas: notalar tek tek gelir ama sol elin neredeyse hiç kıpırdamaz. Kimi ölçülerin ikinci yarısında bas adım adım yürür, araya hep aynı nota girer; orada bası biraz daha belirgin çal.',
    abc: String.raw`X:1
T:Giuliani · Kelebek, La minör (Op. 50 No. 13)
C:Mauro Giuliani (1781–1829)
M:4/4
L:1/16
Q:1/4=80
%%score (M B)
V:M clef=treble stem=up
V:B clef=treble stem=down
K:Am
% Kaynak: Mutopia Project (Mutopia-2008/03/05-1341), dizgi Stephen Rhen, CC BY 4.0;
% dayandığı baskı: M. Giuliani, Le Papillon, Op. 50, H. Lemoine, Paris (V. D. et D. 523; Boije 139). Baskıda "Allegro".
% Baskıda ve dizgide parmak numarası yoktur.
% Kaynakta aynı anda iki seste birden yazılı notalar burada bir kez, onu uzun tutan seste yazıldı.
% Notalar kaynağın MIDI dosyasıyla ve eski baskının taramasıyla ölçü ölçü karşılaştırıldı.
[V:M] zAcA eAcA zAzA zAzA | zAdA fAdA zAzA zAzA | z^GBG eGBG zGzG zGzG | zAcA eAcA z^GdG eGdG |
[V:B] A,4 z4 A,2B,2 C2A,2 | D4 z4 D2E2 F2D2 | E4 z4 E2F2 E2D2 | C8 B,8 |
[V:M] zAcA eAcA zAzA zAzA | zAdA fAdA zAzA zAzA | zAcA eAcA zAcA eAcA | zABA eABA z^GBG eGBG |
[V:B] A,4 z4 A,2B,2 C2A,2 | D4 z4 D2E2 F2D2 | E8 E,8 | E8 E,8 |
[V:M] zAce z^Gde zAce zGBe | zAce z^Gde zAce zGBe | x16 |]
[V:B] A,4 E,4 A,4 E,4 | A,4 E,4 A,4 E,4 | A,4 z4 z8 |]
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
    id: 'gitar-greensleeves',
    group: 'Orta parçalar',
    title: 'İngiliz halk ezgisi · Greensleeves',
    tip: 'Kıtada bas ölçü boyunca çınlar, araya giren iki nota ezgiden hafif kalsın. Nakarata açık Do akorunu tutarak gir: Sol\'ü serçe parmağınla 1. telin 3. perdesinde çal. Ezgi Fa♯\'ye inerken akoru bırakma.',
    abc: String.raw`X:1
T:İngiliz halk ezgisi · Greensleeves
C:Geleneksel İngiliz ezgisi (16. yüzyıl) · gitar düzenlemesi
M:3/4
L:1/8
Q:1/4=100
%%score (M A B)
V:M clef=treble stem=up
V:A clef=treble stem=down
V:B clef=treble stem=down
K:Am
% Kaynak: ezgi, uygulamanın kitaplığındaki "Greensleeves" ile aynıdır. Onun kaynağı: geleneksel ezgi, belirtilmemiş; dizen Ralf
% Axel Gehlert, lisans: Public Domain; https://www.mutopiaproject.org/ftp/Traditional/GreensleevesAcc/.
% Telif: 16. yüzyıldan geleneksel ezgi; ezgi serbest.
% Düzenleme: Nota Akışı için yazıldı; bas ve ara sesler yenidir, başka bir düzenlemeden alınmadı.
% Denetim: ezgi kitaplıktakiyle nota nota karşılaştırıldı (72 nota, hepsi aynı). Tel, perde ve parmak bir betikle baştan sona
% denendi: bir telde tek ses, elin yetişemediği yer yok. Gitar, yazılandan bir oktav pes duyulur.
[V:M] A2 |
[V:A] x2 |
[V:B] z2 |
% Kıta
[V:M] c4 d2 | e3 f e2 | d4 B2 | G3 A B2 |
[V:A] x2E2A2 | x2E2A2 | x2D2G2 | x2B,2E2 |
[V:B] A,6 | A,6 | G,6 | E,6 |
[V:M] c4 A2 | A3 ^G A2 | B4 ^G2 | E4 A2 |
[V:A] x2E2E2 | x6 | x2E2E2 | x6 |
[V:B] A,6 | D6 | E,6 | E,2B,2E,2 |
[V:M] c4 d2 | e3 f e2 | d4 B2 | G3 A B2 |
[V:A] x2E2A2 | x2E2A2 | x2D2G2 | x2B,2E2 |
[V:B] A,6 | A,6 | G,6 | E,6 |
[V:M] c3 B A2 | ^G3 ^F G2 | A6 | A6 |
[V:A] x2F2F2 | x2B,2B,2 | x2E2E2 | x2E2x2 |
[V:B] A,6 | E,6 | A,6 | A,4B,2 |
% Nakarat
[V:M] g6 | g3 ^f e2 | d4 B2 | G3 A B2 |
[V:A] xEGcGE | xEGcGE | xDGDGD | xB,EB,EB, |
[V:B] C6 | C6 | G,6 | E,6 |
[V:M] c4 A2 | A3 ^G A2 | B4 ^G2 | E6 |
[V:A] xEAExE | x2F2F2 | xE^GExE | x6 |
[V:B] A,6 | A,6 | E,6 | E,2^G,2B,2 |
[V:M] g6 | g3 ^f e2 | d4 B2 | G3 A B2 |
[V:A] xEGcGE | xEGcGE | xDGDGD | xB,EB,EB, |
[V:B] C6 | C6 | G,6 | E,6 |
[V:M] c3 B A2 | ^G3 ^F G2 | A6 | A6 |]
[V:A] xFAFxF | x2B,2B,2 | x2E2E2 | E6 |]
[V:B] A,6 | E,6 | A,6 | A,6 |]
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
    tip: '16. ölçünün sonunda el 7., 18. ölçünün sonunda 12. perdeye kayar. Kaymadan hemen önceki mi minör akorunun bütün notaları boş teldir: elini onlar çınlarken yeni yerine götür.',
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
[V:B] z2 !1!B,2 E,2 z2 | z2 !1!B,2 E,2 x3/2!f!E,/2 | E,2 E,2 E,7/2 !p!!2!E/2 | !1!B,2 !3!G,2 E,4 |]
`
  });

  add({
    id: 'gitar-carcassi-siciliana-op59',
    group: 'Orta parçalar',
    title: 'Carcassi · Siciliana, La minör (Op. 59)',
    tip: 'Ölçüyü iki büyük vuruş say; noktalı sekizlikten sonraki onaltılık kısadır, ardından gelen sekizliğe yakın durur. Baslar çoğu yerde boş tellerdir, 10–13. ölçülerde parmakla basılır. 19. ve 23. ölçüde la ile mi 5. perdede basılır; ikili sesleri orada önce yavaş çal.',
    abc: String.raw`X:1
T:Carcassi · Siciliana, La minör (Op. 59)
C:Matteo Carcassi (1792–1853)
M:6/8
L:1/8
Q:3/8=44
%%score (M B)
V:M clef=treble stem=up
V:B clef=treble stem=down
K:Am
% Kaynak: M. Carcassi, Méthode complète pour la guitare (Gitarre-Schule), Op. 59, üçüncü bölüm, 50 parçanın 22.si ("Siciliano / Sicilienne"); B. Schott, Mainz, plaka 4556, sayfa 77 (archive.org carcassi-op.-59-guitareschule, PDF sayfa 79). Doğrudan eski baskıdan yazıldı, tamamı.
% Baskıda başa dönüş D.C. ile yazılıdır; burada açık yazıldı (baştaki eksik ölçü sayılmadan 29-48. ölçüler). Majör bölüm baskıda bir kez çalınır. Baskının "pf" yazısı burada p yazıldı; baskıda tempo ve parmak numarası yoktur, tempo bizimdir.
% La minör
[V:M] !p!e | {f}e3/2d/c c3/2B/A | f3/2e/d d3/2c/B | d3/2c/B B3/2A/^G | A3/2B/c c2 e |
[V:B] z | A,3 A,3 | D6 | E,3 E,3 | A,6 |
[V:M] {f}e3/2d/c c3/2B/A | f3/2e/d d3/2c/B | d3/2c/B B3/2A/^G | A3/2e/c A2 !f!=G |
[V:B] A,3 A,3 | D6 | E,3 E,3 | A,3- A,2 z |
[V:M] c3/2d/c B2 G | c3/2d/c B2 g | c3/2d/e f2 e | d3 !f![^GBe]2 e |
[V:B] E3 F2 z | E3 D2 z | E3 D2 C | B,3 E,2 z |
[V:M] !p!{f}e3/2d/c c3/2B/A | f3/2e/d d3/2c/B | d3/2c/B B3/2A/^G | A3/2B/c c2 e |
[V:B] A,3 A,3 | D6 | E,3 E,3 | A,6 |
[V:M] {f}e3/2d/c c3/2B/A | f3/2e/d d3/2c/B | d3/2c/B B3/2A/^G | A3/2e/c A2 !p!E | [K:A]
[V:B] A,3 A,3 | D6 | E,3 E,3 | A,4 x2 | [K:A]
% La majör (Majeur)
[V:M] [Ac]2 e [Bd]2 f | [ce]2 a [eg]2 [df] | [ce]2 [df] [Bd]2 [ce] | [Ac]2 [Bd] [GB]2 E |
[V:B] A,3 A,3 | A,3 A,3 | A,3 E,3 | A,3 E,3 |
[V:M] [Ac]2 e [Bd]2 f | [ce]2 a [eg]2 [df] | [ce]2 [Ac] [Bd]2 [GB] | Aec Az !p!e | [K:Am]
[V:B] A,3 A,3 | A,3 A,3 | A,3 E,3 | A,3- A, z z | [K:Am]
% Başa dönüş
[V:M] {f}e3/2d/c c3/2B/A | f3/2e/d d3/2c/B | d3/2c/B B3/2A/^G | A3/2B/c c2 e |
[V:B] A,3 A,3 | D6 | E,3 E,3 | A,6 |
[V:M] {f}e3/2d/c c3/2B/A | f3/2e/d d3/2c/B | d3/2c/B B3/2A/^G | A3/2e/c A2 !f!=G |
[V:B] A,3 A,3 | D6 | E,3 E,3 | A,3- A,2 z |
[V:M] c3/2d/c B2 G | c3/2d/c B2 g | c3/2d/e f2 e | d3 !f![^GBe]2 e |
[V:B] E3 F2 z | E3 D2 z | E3 D2 C | B,3 E,2 z |
[V:M] !p!{f}e3/2d/c c3/2B/A | f3/2e/d d3/2c/B | d3/2c/B B3/2A/^G | A3/2B/c c2 e |
[V:B] A,3 A,3 | D6 | E,3 E,3 | A,6 |
[V:M] {f}e3/2d/c c3/2B/A | f3/2e/d d3/2c/B | d3/2c/B B3/2A/^G | A3/2e/c A2 z |]
[V:B] A,3 A,3 | D6 | E,3 E,3 | A,4 z2 |]
`
  });

  add({
    id: 'gitar-kara-gozler',
    group: 'Orta parçalar',
    title: 'Hermann · Kara Gözler (Oçi Çornıye)',
    tip: 'Vals gibi say: 1. vuruşta tek bas, 2. ve 3. vuruşta hafif akor. Ezgi yukarıdayken Mi minör akorunun sesleri boş tellerdir, elin o sırada yer değiştirir. Çeşitlemede sekizlikler başlar: hızı baştan ona göre seç.',
    abc: String.raw`X:1
T:Hermann · Kara Gözler (Oçi Çornıye)
C:Florian Hermann (19. yüzyıl) · Rus romansı, 1884 · gitar düzenlemesi
M:3/4
L:1/8
Q:1/4=112
%%score (M A B)
V:M clef=treble stem=up
V:A clef=treble stem=down
V:B clef=treble stem=down
K:Em
% Kaynak: ezgi, uygulamanın kitaplığındaki "Hermann · Kara Gözler" ile aynıdır. Onun kaynağı: baskısı belirtilmemiş; dizen Jake
% Russell ve bir MuseScore kullanıcısı (MuseScore 1724406 ve 4839377, PDMX arşivi), lisans: kamu malı işareti (PDM);
% https://zenodo.org/records/15571083.
% Telif: eser 1884'te yayımlandı; ezgi serbest.
% Not: Florian Hermann'ın doğum ve ölüm yılları bulunamadı.
% Düzenleme: Nota Akışı için yazıldı; bas ve ara sesler yenidir, başka bir düzenlemeden alınmadı.
% Denetim: ezgi kitaplıktakiyle nota nota karşılaştırıldı (134 nota, hepsi aynı). Tel, perde ve parmak bir betikle baştan sona
% denendi: bir telde tek ses, elin yetişemediği yer yok. Gitar, yazılandan bir oktav pes duyulur.
[V:M] ^A2 B2 | c3 B B2- | B2 ^A2 B2 | c3 B B2- |
[V:A] x4 | x2A2[^DA]2 | x2^D2^D2 | x2[EG]2[EG]2 |
[V:B] z4 | B,6 | ^F,6 | E,6 |
[V:M] B2 B2 e2 | e3 ^d d2- | ^d2 f2 g2 | f3 e e2- |
[V:A] x2[EG]2[EG]2 | x2A2[^DA]2 | x2A2A2 | x2[GB]2[GB]2 |
[V:B] E,6 | B,6 | B,6 | E,6 |
[V:M] e2 g2 a2 | g3 f f2- | f2 f2 g2 | f3 e e2- |
[V:A] x2[GB]2[GB]2 | x2A2A2 | x2A2A2 | x2[GB]2[GB]2 |
[V:B] E,6 | B,6 | B,6 | E,6 |
[V:M] e2 ^A2 B2 | c3 B B2- | B2 F2 G2 | F3 E E2- |
[V:A] x2E2E2 | x2[EA]2E2 | x6 | x6 |
[V:B] E,6 | A,6 | B,4B,2 | B,4E,2 |
[V:M] E2 ^A2 B2 ||
[V:A] x6 ||
[V:B] E,6 ||
% Çeşitleme
[V:M] cB ^AB cB | ^AB cB AB | cB ^AB cB | ^AB cB ef |
[V:A] x2^D2x2 | x2^D2x2 | x2E2x2 | x2E2x2 |
[V:B] B,4^F,2 | B,4^F,2 | E,4B,2 | E,4B,2 |
[V:M] e^d =d^d ed | d^d ed fg | fe ^de fe | ^de fe ga |
[V:A] x2A2x2 | x2A2x2 | x2G2x2 | x2G2x2 |
[V:B] B,4^F,2 | B,4^F,2 | E,4B,2 | E,4B,2 |
[V:M] gf =f^f gf | =f^f gf ag | fe ^de fe | fe ^de ^AB |
[V:A] x2A2x2 | x2A2x2 | x2G2x2 | x2G2x2 |
[V:B] B,4^F,2 | B,4^F,2 | E,4B,2 | E,4B,2 |
[V:M] cB ^AB cB | ^AB !fermata!g2 f2 | e6- | e2 |]
[V:A] x2E2x2 | x6 | x2B,2E2 | x2 |]
[V:B] A,6 | B,6 | E,6 | E,2 |]
`
  });

  add({
    id: 'gitar-anonim-ispanyol-romansi',
    group: 'Orta parçalar',
    title: 'Anonim · İspanyol Romansı',
    tip: 'Üçlemelerin ilk notası ezgidir: onu yüzük parmağınla belirgin çal, ardından gelen iki nota hafif kalsın. Ezgi çoğunlukla en ince telde gezinir; elin yukarı perdelere gitmeden önce gözün oraya baksın.',
    abc: String.raw`X:1
T:Anonim · İspanyol Romansı
C:Anonim (19. yüzyıl)
M:3/4
L:1/8
Q:1/4=84
%%score (M A B)
V:M clef=treble stem=up
V:A clef=treble stem=down
V:B clef=treble stem=down
K:Em
% Kaynak: Mutopia Project (Mutopia-2006/08/03-795), dizgi Jeff Covey, CC BY-SA 4.0; dizginin kaynağı "Manuscript" (el yazması) diye verilmiş.
% İki bölüm tekrarlarıyla; sonda minör bölüm bir kez daha çalınır (bu dönüş dizgide yazılı değil, alışılmış çalınışa göre açılarak yazıldı).
% Tel ipuçları alışılmış konumlardan çıkar: 5., 7. ve 9. perdede barre; dizgide parmak numarası yoktur.
% Majör bölümün donanımı (mi majör, dört diyez) notaların önündeki işaretlerle yazıldı.
% Kaynakta aynı anda iki seste birden yazılı notalar burada bir kez, onu uzun tutan seste yazıldı.
[V:M] |: b2 b2 b2 | b2 a2 g2 | g2 f2 e2 | e2 g2 b2 |
[V:A] |: (3zBG (3zBG (3zBG | (3zBG (3zBG (3zBG | (3zBG (3zBG (3zBG | (3zBG (3zBG (3zBG |
[V:B] |: E,6 | E,6 | E,6 | E,6 |
[V:M] e'2 e'2 e'2 | e'2 d'2 c'2 | c'2 b2 a2 | a2 b2 c'2 |
[V:A] (3zBG (3zBG (3zBG | (3zBG (3zBG (3zBG | (3z!s2!e!s3!c (3z!s2!e!s3!c (3z!s2!e!s3!c | (3z!s2!e!s3!c (3z!s2!e!s3!c (3z!s2!e!s3!c |
[V:B] E,6 | E,6 | A,6 | A,6 |
[V:M] b2 c'2 b2 | ^d'2 c'2 b2 | b2 a2 g2 | g2 f2 e2 |
[V:A] (3z!s2!f!s3!^d (3z!s2!f!s3!d (3z!s2!f!s3!d | (3z!s2!f!s3!^d (3z!s2!f!s3!d (3z!s2!f!s3!d | (3zBG (3zBG (3zBG | (3zBG (3zBG (3zBG |
[V:B] !s6!B,6 | !s6!B,6 | E,6 | E,6 |
[V:M] f2 f2 f2 | f2 g2 f2 | e2 e2 e2 | e4 z2 :|
[V:A] (3zBA (3zBA (3zBA | (3zBA (3zBA (3zBA | (3zBG (3zBG (3zBG | x6 :|
[V:B] B,6 | ^D6 | E2 B,2 G,2 | E,4 x2 :|
% Majör bölüm (mi majör)
[V:M] |: ^g2 g2 g2 | ^g2 f2 e2 | e2 ^d2 d2 | ^d2 ^^c2 d2 |
[V:A] |: (3zB^G (3zBG (3zBG | (3zB^G (3zBG (3zBG | (3zAF (3zAF (3zAF | (3zAF (3zAF (3zAF |
[V:B] |: E,6 | E,6 | A,6 | A,6 |
[V:M] ^c'2 c'2 c'2 | ^c'2 ^d'2 c'2 | ^c'2 b2 b2 | b2 ^c'2 ^d'2 |
[V:A] (3z!s2!f!s3!^d (3z!s2!f!s3!d (3z!s2!f!s3!d | (3z!s2!f!s3!^d (3z!s2!f!s3!d (3z!s2!f!s3!d | (3z!s2!^g!s3!e (3z!s2!g!s3!e (3z!s2!g!s3!e | (3z!s2!^g!s3!e (3z!s2!g!s3!e (3z!s2!g!s3!e |
[V:B] !s6!B,6 | !s6!B,6 | E,6 | E,6 |
[V:M] e'2 e'2 e'2 | e'2 ^d'2 =d'2 | ^c'2 c'2 c'2 | ^c'2 b2 a2 |
[V:A] (3z!s2!^g!s3!e (3z!s2!g!s3!e (3z!s2!g!s3!e | (3z!s2!^g!s3!e (3z!s2!g!s3!e (3z!s2!g!s3!e | (3z!s2!e!s3!^c (3z!s2!e!s3!c (3z!s2!e!s3!c | (3z!s2!e!s3!^c (3z!s2!e!s3!c (3z!s2!e!s3!c |
[V:B] E,6 | E,6 | A,6 | A,6 |
[V:M] ^g2 g2 g2 | ^g2 a2 f2 | e2 e2 e2 | e4 z2 :|
[V:A] (3z^d!s3!B (3zd!s3!B (3zd!s3!B | (3z^d!s3!B (3zd!s3!B (3zd!s3!B | (3zB^G (3zBG (3zBG | x6 :|
[V:B] B,6 | B,6 | E2 B,2 ^G,2 | E,4 x2 :|
% Minör bölüm bir kez daha
[V:M] b2 b2 b2 | b2 a2 g2 | g2 f2 e2 | e2 g2 b2 |
[V:A] (3zBG (3zBG (3zBG | (3zBG (3zBG (3zBG | (3zBG (3zBG (3zBG | (3zBG (3zBG (3zBG |
[V:B] E,6 | E,6 | E,6 | E,6 |
[V:M] e'2 e'2 e'2 | e'2 d'2 c'2 | c'2 b2 a2 | a2 b2 c'2 |
[V:A] (3zBG (3zBG (3zBG | (3zBG (3zBG (3zBG | (3z!s2!e!s3!c (3z!s2!e!s3!c (3z!s2!e!s3!c | (3z!s2!e!s3!c (3z!s2!e!s3!c (3z!s2!e!s3!c |
[V:B] E,6 | E,6 | A,6 | A,6 |
[V:M] b2 c'2 b2 | ^d'2 c'2 b2 | b2 a2 g2 | g2 f2 e2 |
[V:A] (3z!s2!f!s3!^d (3z!s2!f!s3!d (3z!s2!f!s3!d | (3z!s2!f!s3!^d (3z!s2!f!s3!d (3z!s2!f!s3!d | (3zBG (3zBG (3zBG | (3zBG (3zBG (3zBG |
[V:B] !s6!B,6 | !s6!B,6 | E,6 | E,6 |
[V:M] f2 f2 f2 | f2 g2 f2 | e2 e2 e2 | e4 z2 |]
[V:A] (3zBA (3zBA (3zBA | (3zBA (3zBA (3zBA | (3zBG (3zBG (3zBG | x6 |]
[V:B] B,6 | ^D6 | E2 B,2 G,2 | E,4 x2 |]
`
  });

  add({
    id: 'gitar-tarrega-etut-mi-minor',
    group: 'Orta parçalar',
    title: 'Tárrega · Etüt, Mi minör',
    tip: 'Ezgi her üçlemenin ilk notasıdır ve hep 1. teldedir; onu öteki iki notadan biraz güçlü çal, bası ölçü boyunca tut. 3. ve 7. ölçüde ikinci perdedeki, 18. ölçüde beşinci perdedeki notaları tek parmakla, bareyle basabilirsin. 20. ölçüde 7. perdedeki si için dördüncü parmağı önceden aç.',
    abc: String.raw`X:1
T:Tárrega · Etüt, Mi minör
C:Francisco Tárrega (1852–1909)
M:3/4
L:1/8
Q:1/4=100
%%score (M B)
V:M clef=treble stem=up
V:B clef=treble stem=down
K:Em
% Kaynak: MuseScore 5647164 (PDMX arşivi), CC0 1.0; dizgide "Allegro". Tamamı.
% Son akor 12. perdede flajöledir (boş 3., 2. ve 1. tel); duyulan sesle yazıldı. Dizgideki büyüyen ve sönen ses çatalları alınmadı, kaynakta parmak numarası yoktur.
% Kontrol: ikinci bir bağımsız dizgiyle (O. Vogel, WIMA; yalnız karşılaştırma için) ölçü ölçü okundu, notalar aynı.
[V:M] |: (3eBG (3gBG (3gBG | (3gcA (3fcA (3fcA | (3a^dA (3gdA (3fdA | (3b!s2!BG (3b!s2!BG (3b!s2!BG |
[V:B] |: E,6 | A,6 | B,6 | E,6 |
[V:M] (3eBG (3gBG (3gBG | (3gcA (3fcA (3fcA | (3a^dA (3gdA (3fdA | e2 [GBe]4 :|
[V:B] E,6 | A,6 | B,6 | E,6 :|
[V:M] |: (3eBG (3gBG (3bBG | (3b!s2!e!s3!c (3a!s2!e!s3!c (3c'!s2!e!s3!c | (3fcA (3gcA (3ad!s3!c | (3aBG (3gBG (3bBG |
[V:B] |: E,6 | A,6 | D6 | G,6 |
[V:M] (3eBG (3gBG (3gBG | (3gcA (3fcA (3fcA | (3a^dA (3gdA (3fdA | e2 [!s3!g!s2!b!s1!e']4 :|
[V:B] E,6 | A,6 | B,6 | E,6 :|
`
  });

  add({
    id: 'gitar-carcassi-etut-op60-1',
    group: 'Orta parçalar',
    title: 'Carcassi · Etüt, Do majör (Op. 60 No. 1)',
    tip: 'Gamlarda sağ elinin işaret ve orta parmağını sırayla değiştir, aynı parmağı üst üste kullanma. 29. ölçüde kırık akorlar başlar: her yarım ölçüde sol elini akoru birden basacakmış gibi yerleştir, sonra notaları tek tek çal.',
    abc: String.raw`X:1
T:Carcassi · Etüt, Do majör (Op. 60 No. 1)
C:Matteo Carcassi (1792–1853)
M:4/4
L:1/8
Q:1/4=126
%%score (M B)
V:M clef=treble stem=up
V:B clef=treble stem=down
K:C
% Kaynak: Mutopia Project (Mutopia-2015/08/18-13), dizgi Jeff Covey, CC0;
% karşılaştırılan eski baskı: M. Carcassi, 25 Études, Op. 60, B. Schott’s Söhne, Mainz (Boije 94). Baskıda "Allegro, Staccato". Tamamı.
% Dizginin baskıya göre düzeltilen yeri: 26. ölçünün bası re (dizgide mi).
% Parmak numaraları, gürlükler ve pozisyonlardan gelen tel işaretleri baskıdan eklendi. Yazılmayanlar: sağ el parmaklarının nokta işaretleri ve 17. ile 29. ölçüdeki "pf".
% Kaynakta aynı anda iki seste birden yazılı notalar burada bir kez, onu uzun tutan seste yazıldı.
% Notalar kaynağın MIDI dosyasıyla ve eski baskının taramasıyla ölçü ölçü karşılaştırıldı.
[V:M] zc BA GF ED | ze !4!dc BA GF | z!4!g !>(!fe dc BA | G^F ED CB, A,!>)!D |
[V:B] !mf!C2 x6 | C2 x6 | E2 x6 | x8 |
[V:M] zG ^FE DC B,A, | zB AG ^FE DC | z!4!d cB AG FE | DC B,A, G,!4!F ED |
[V:B] !mf!G,2 x6 | G,2 x6 | !f!B,2 x6 | x8 |
[V:M] zc !4!de fg !1!ab | c'b a!4!!s2!g !s2!f!s2!e !s3!d!s3!c | Bz z2 z4 | x8 |
[V:B] !mf!C2 x6 | x8 | z!f!E, ^F,^G, A,B, CD | E^D EF E=D CB, |
[V:M] zA Bc de ^f^g | ag fe fe dc | Bz z2 z4 | x8 |
[V:B] !mf!A,2 x6 | x8 | z!f!G, A,B, CD E^F | G^F GA G=F ED |
[V:M] zc de fe dc | Bz z2 z4 | ze ^fg ag fe | ^dz z2 z4 |
[V:B] C x3 x4 | zG, B,D GF ED | Cx x6 | zB, ^D^F BA GF |
[V:M] zG Be ^de de | zG Bf ef ef | eg fe df ed | ce dc Bd cB |
[V:B] !mf!E4 z4 | D4 z4 | !p!C4 G4 | A4 E4 |
[V:M] AB cB c^c dc | de fe dc BA | zG AB cd ef | gz z2 z4 |
[V:B] F4 z4 | D4 z4 | G,2 z2 z4 | z!f!G, B,D GF ED |
[V:M] zG ce z!s3!B dg | z!s3!e !s2!gc' z!s3!B dg | zG ce z!3!!s3!c !2!^d!4!a | z!3!!s3!c !4!!s2!e!1!g z!3!!s3!d !2!!s2!f!4!b |
[V:B] C4 !s4!G4 | !s4!c4 !s4!G4 | C4 !sfz!!1!^F4 | !2!!s4!G4 !1!!s4!G4 |
[V:M] z!s3!e !s2!gc' z!s3!B dg | zG ce z!3!E !1!^G!4!d | zE Ac z!3!F !2!A!4!d | zE Gc zD GB |
[V:B] !s4!c4 !s4!G4 | C4 !sfz!!2!B,4 | A,4 !1!F,4 | G,4 G,4 |
[V:M] zC DE !<(!FG A!<)!B | z!>(!c de fg !1!ab | z!4!c' ba !3!gf e!4!d | zc BA GF E!>)!D |
[V:B] cx x6 | C2 x6 | !1!!s3!c2 x6 | C2 x6 |
[V:M] x8 | [EGc]2 x2 [Gce]2 x2 | [EGc]4 x4 |]
[V:B] C2 z2 z4 | !f!C2 z2 C2 z2 | C4 z4 |]
`
  });

  add({
    id: 'gitar-sor-etut-op35-13',
    group: 'Orta parçalar',
    title: 'Sor · Etüt, Do majör (Op. 35 No. 13)',
    tip: 'Üstteki uzun notalar ezgidir, alttaki onaltılıklar hafif aksın. Onaltılıkların çoğunda iki notadan biri boş 3. teldeki soldur: o çalınırken sol elini bir sonraki notaya hazırla.',
    abc: String.raw`X:1
T:Sor · Etüt, Do majör (Op. 35 No. 13)
C:Fernando Sor (1778–1839)
M:2/4
L:1/16
Q:1/4=60
%%score (M A B)
V:M clef=treble stem=up
V:A clef=treble stem=down
V:B clef=treble stem=down
K:C
% Kaynak: Mutopia Project (Mutopia-2014/03/23-1945), dizgi Glen Larsen, CC BY-SA 4.0;
% dayandığı baskı: F. Sor, Vingt-quatre Exercices très faciles, Op. 35, 2. defter, N. Simrock, Bonn (2770); Boije 482. Baskıda "Andante". Tamamı.
% Dizginin baskıya göre düzeltilen yerleri: 11. ölçünün ikinci vuruşunda ara ses fa sol fa sol (dizgide mi sol do sol); 19. ölçünün son notası bir oktav yukarıdaki re; 22. ölçünün üçüncü sekizliği mi (dizgide re);
% 27. ölçünün ikinci vuruşunda ara ses fa si fa si (dizgide mi si mi si), aynı ölçünün başındaki fazla sol natürel çıkarıldı.
% 16. ve 32. ölçüde aynı telde yeniden çalınan bas, yeni vuruşa kadar uzatıldı.
% Parmak numaraları baskıdaki gibi (Sor’un kendi parmakları); dizgide eksik olanlar baskıdan eklendi.
% Kaynakta aynı anda iki seste birden yazılı notalar burada bir kez, onu uzun tutan seste yazıldı.
% Notalar kaynağın MIDI dosyasıyla ve eski baskının taramasıyla ölçü ölçü karşılaştırıldı.
[V:M] e4 c4 | !4!g4 e2c2 | !4!d4 e2d2 | !4!d4 !1!c4 |
[V:A] xG!2!EG EGEG | xGEG EGEG | xG!3!FG FGFG | xG!2!EG EGEG |
[V:B] !3!C8 | !3!C8 | !2!C8 | !3!C8 |
[V:M] e4 c4 | g4 e2c2 | B4 c2e2 | !4!d8 |
[V:A] xGEG EGEG | xGEG EGEG | xGxG xGxG | xGxG xGxG |
[V:B] C8 | C8 | D2!3!F2 E2C2 | !2!B,2!3!G,2 A,2B,2 |
[V:M] e4 c4 | g4 e2c2 | d4 e2d2 | d4 c4 |
[V:A] xGEG EGEG | xGEG EGEG | xGFG FGFG | xGEG EGEG |
[V:B] !3!C8 | C8 | C8 | C8 |
[V:M] e4 c4 | !4!g4 e2c2 | B4 c2e2 | d4 z4 |
[V:A] xGEG EGEG | xGEG EGEG | DGFG EGCG | xGDB, G,2G2 |
[V:B] C8 | C8 | x8 | B,3x3 x2 |
[V:M] !4!d4 d4 | d2c2 e2!4!g2 | !4!g2!1!f2 !1!f2!1!f2 | !1!f4 e4 |
[V:A] xG!3!FG FGFG | xG!2!EG EGEG | xBGB x!4!dGd | x!4!dGd G!1!cEG |
[V:B] !2!B,8 | !3!C8 | D4 !2!B,4 | !3!C8 |
[V:M] d4 d4 | d2c2 e2g2 | !1!f2!4!d2 e2!1!c2 | BG!2!AB !1!c!2!^c!3!d!4!^d |
[V:A] xGFG FGFG | xGEG EGEG | DG!2!B,G !3!CGA,G | x8 |
[V:B] B,8 | C8 | x8 | !3!G,4 z4 |
[V:M] e4 c4 | g4 e2c2 | !1!d4 !4!!s2!e2!1!d2 | !4!d4 !1!c4 |
[V:A] xGEG EGEG | xGEG EGEG | x!3!!s3!B!1!F!s3!B F!s3!BF!s3!B | x!3!A!2!EA EAEA |
[V:B] !3!C8 | C8 | !2!^G,8 | A,8 |
[V:M] !1!^c4 c4 | e2!4!d2 !1!f2d2 | !4!dx!1!c2 c2B2 | !1!c4 z4 |]
[V:A] x!3!_B!1!EB EBEB | x!2!A!3!FA FAFA | xG!2!EG DG!4!FG | xG!2!EG C4 |]
[V:B] !2!G,8 | !1!F,8 | !3!G,8 | !3!C4 x4 |]
`
  });

  add({
    id: 'gitar-carcassi-etut-op60-3',
    group: 'Orta parçalar',
    title: 'Carcassi · Etüt, La majör (Op. 60 No. 3)',
    tip: 'Ezgi çoğu ölçüde ikinci ve üçüncü vuruştadır: o notaları yüzük parmağınla biraz daha belirgin çal, üçlemeler altında hafif aksın. Sol elini ölçünün başında akor gibi hazırla.',
    abc: String.raw`X:1
T:Carcassi · Etüt, La majör (Op. 60 No. 3)
C:Matteo Carcassi (1792–1853)
M:4/4
L:1/8
Q:1/4=84
%%score (M A B)
V:M clef=treble stem=up
V:A clef=treble stem=down
V:B clef=treble stem=down
K:A
% Kaynak: Mutopia Project (Mutopia-2015/08/18-14), dizgi Jeff Covey, CC0;
% dayandığı baskı: M. Carcassi, 25 Études, Op. 60, B. Schott’s Söhne, Mainz (Boije 94). Baskıda "Andantino". Tamamı, iki bölümün tekrarlarıyla.
% Dizginin baskıya göre düzeltilen yeri: 22. ölçüde bas re, öteki ölçülerdeki gibi üç vuruşluk (dizgide dört).
% Dizgide olmayan parmak numaraları ve gürlük işaretleri baskıdan eklendi; tel ipuçları bu parmaklardan ve baskıdaki konumlardan (3., 5., 7., 9. perde) çıkar.
% Son ölçüde baskıda işaret yok; 20. ölçüdeki 5. perde konumu yazıldı.
% Kaynakta aynı anda iki seste birden yazılı notalar burada bir kez, onu uzun tutan seste yazıldı.
% Notalar kaynağın MIDI dosyasıyla ve eski baskının taramasıyla ölçü ölçü karşılaştırıldı.
[V:M] |: x2 f2 e2 x2 | x2 !1!f2 e2 x2 | x2 !4!a2 !3!g2 x2 | x2 !4!b2 !1!a2 x2 |
[V:A] |: (3zAc (3zAc (3zAc (3zAc | (3z!4!!s3!B!2!d (3z!s3!Bd (3z!s3!Bd (3z!s3!Bd | (3z!2!!s3!B!1!d (3z!s3!Bd (3z!s3!Bd (3z!s3!Bd | (3z!2!!s3!c!1!!s2!e (3z!s3!c!s2!e (3z!s3!c!s2!e (3z!s3!c!s2!e |
[V:B] |: A,6 A,2 | !3!G,6 G,2 | E,6 E,2 | A,6 A,2 |
[V:M] x2 !4!g2 !2!f2 x2 | x2 !4!f2 e2 x2 | x2 !4!!s2!e2 x2 !4!^d2 | x4 E2 z2 :|
[V:A] (3z!1!A!1!c (3zAc (3zAc (3zAc | (3z=G!3!c (3zGc (3zGc (3zGc | (3z!3!F!1!A (3zFA (3zFA (3zFA | (3zGB (3eGB x4 :|
[V:B] A,6 A,2 | !sfz!!1!^A,6 A,2 | !1!B,4 B,4 | !p!E,6 x2 :|
[V:M] |: x2 f2 e2 x2 | x2 g2 f2 x2 | x2 =g2 f2 x2 | x2 !4!a2 !4!g2 x2 |
[V:A] |: (3zGB (3zGB (3zGB (3zGB | (3zAc (3zAc (3zAc (3zAc | (3z^Ac (3zAc (3zAc (3zAc | (3z!3!!s3!B!2!d (3z!s3!Bd (3z!s3!Bd (3z!s3!Bd |
[V:B] |: !p!E,6 E2 | E,6 E2 | E,6 E2 | E,6 !1!E2 |
[V:M] x2 !4!a2 !4!g2 x2 | x2 !4!a2 x2 a2 | x2 !1!b2 x2 !2!^b2 | x2 !1!c'2 !3!!s3!c!4!!s3!d B=e |
[V:A] (3z!3!!s3!B!2!d (3z!s3!Bd (3z!s3!Bd (3z!s3!Bd | (3z!1!A!1!c (3zAc (3zAc (3zAc | (3z!1!!s3!d!1!!s2!f (3z!s3!d!s2!f (3z!s3!d!s2!f (3z!s3!d!s2!f | (3z!2!!s3!^e!1!!s2!g (3z!s3!e!s2!g x4 |
[V:B] !sfz!!1!^E6 E2 | !f!!3!F4 F4 | D4 D4 | !1!!s6!C6 z2 |
[V:M] x2 f2 e2 x2 | x2 a2 g2 x2 | x2 f2 e2 x2 | x2 !4!b2 !1!a2 x2 |
[V:A] (3zAc (3zAc (3zAc (3zAc | (3zBd (3zBd (3zBd (3zBd | (3zGB (3zGB (3zGB (3zGB | (3z!2!!s3!c!1!!s2!e (3z!s3!c!s2!e (3z!s3!c!s2!e (3z!s3!c!s2!e |
[V:B] !p!A,6 A,2 | A,6 A,2 | A,6 A,2 | A,6 !3!!s4!A2 |
[V:M] x2 !4!b2 !4!^a2 x2 | x2 !3!c'2 !1!b2 !4!d'2 | x2 !2!=f2 x2 e2 | x2 a2 x2 z2 :|
[V:A] (3z!3!!s3!c!2!!s2!e (3z!s3!c!s2!e (3z!s3!c!s2!e (3z!s3!c!s2!e | (3z!1!!s3!d!1!!s2!f (3z!s3!d!s2!f (3z!s3!d!s2!f (3z!s3!d!s2!f | (3z!3!AB (3zAB (3zGd (3zGd | (3z!s3!c!s2!e (3z!s3!c!s2!e x4 :|
[V:B] !1!F6 F2 | D6 x2 | !sfz!!1!^D4 E4 | !pp!A,4 A2 x2 :|
`
  });

  add({
    id: 'gitar-pachelbel-kanon',
    group: 'Orta parçalar',
    title: 'Pachelbel · Kanon (kısaltılmış)',
    tip: 'Bas çoğunlukla aynı sekiz notayı yineler: Re, La, Si, Fa♯, Sol, Re, Sol, La. 3. ölçüde araya sekizlikler girer, 9. ölçüde ezgi onaltılıklara geçer: hızını oraya göre seç. 9. ölçünün sonunda elin 7. perdeye çıkar.',
    abc: String.raw`X:1
T:Pachelbel · Kanon (kısaltılmış)
C:Johann Pachelbel (1653–1706) · Kanon, P. 37 · gitar düzenlemesi
M:4/4
L:1/16
Q:1/4=50
%%score (M A B)
V:M clef=treble stem=up
V:A clef=treble stem=down
V:B clef=treble stem=down
K:D
% Kaynak: ezgi, uygulamanın kitaplığındaki "Pachelbel · Kanon" ile aynıdır. Onun kaynağı: IMSLP'deki baskı; dizen Michael Fischer
% v. Mollard, lisans: CC BY 4.0; https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=2047.
% Yalnız 1. kemanın 3–14. ölçüleri alındı; sona bir kapanış ölçüsü eklendi.
% Kitaplıkta flüt için bir oktav tize alınan üç nota (8, 11 ve 14. ölçülerde) burada kemandaki yerindedir.
% Telif: Pachelbel 1706'da öldü; ezgi serbest.
% Düzenleme: Nota Akışı için yazıldı; bas ve ara sesler yenidir, başka bir düzenlemeden alınmadı.
% Denetim: ezgi kitaplıktakiyle nota nota karşılaştırıldı (113 nota, hepsi aynı). Tel, perde ve parmak bir betikle baştan sona
% denendi: bir telde tek ses, elin yetişemediği yer yok. Gitar, yazılandan bir oktav pes duyulur.
[V:M] !p!f4 e4 d4 c4 | B4 A4 B4 c4 | d4 c4 B4 A4 | G4 F4 G4 E4 |
[V:A] x16 | x16 | x2A2x2E2 x2F2x2D2 | x2D2x4 x2D2x4 |
[V:B] D4A,4B,4^F,4 | G,4D4G,4A,4 | D4A,4B,4^F,4 | G,4^F,4G,4A,4 |
[V:M] D2F2 A2G2 F2D2 F2E2 | D2B,2 D2A2 G2B2 A2G2 | F2D2 E2c2 d2f2 a2A2 | B2G2 A2F2 D2d2 d3c |
[V:A] x16 | x16 | x16 | x16 |
[V:B] x4A,4B,4^F,4 | G,4x4G,4A,4 | ^F,4A,4B,4^F,4 | G,4^F,4G,4A,4 |
[V:M] !mf!dcdD CAEF DdcB cfab | gfeg fedc BAGF EGFE | DEFG AEAG FBAG AGFE | DB,Bc dcBA GFEB ABAG |
[V:A] x16 | x16 | x16 | x16 |
[V:B] D3xx4B,4^F,2x2 | G,4D4G,4A,4 | x4A,4B,4^F,4 | G,4D4G,4A,4 |
[V:M] f16 |]
[V:A] [Ad]16 |]
[V:B] D16 |]
`
  });

  add({
    id: 'gitar-sor-etut-op35-22',
    group: 'Orta parçalar',
    title: 'Sor · Etüt, Si minör (Op. 35 No. 22)',
    tip: 'Ezgi üstteki uzun notalardır, altındaki sekizlikler ona eşlik eder: ezgiyi biraz daha belirgin çal, parmağını süresi dolmadan kaldırma. Baştaki si minör akoru sık sık geri gelir, onu tek harekette basmayı öğren.',
    abc: String.raw`X:1
T:Sor · Etüt, Si minör (Op. 35 No. 22)
C:Fernando Sor (1778–1839)
M:3/4
L:1/8
Q:1/4=108
%%score (M A B)
V:M clef=treble stem=up
V:A clef=treble stem=down
V:B clef=treble stem=down
K:Bm
% Kaynak: Mutopia Project (Mutopia-2013/08/18-1850), dizgi Glen Larsen, CC BY-SA 4.0;
% dayandığı baskı: F. Sor, Vingt-quatre Exercices très faciles, Op. 35, 2. defter, N. Simrock, Bonn (2770); Boije 482. Baskıda "Allegretto".
% Dizginin baskıya göre düzeltilen yeri: 18. ölçünün ikinci sekizliği do diyez (dizgide la).
% 25. ölçünün bası si yazıldı: baskıda ve dizgide do diyez durur, ama yanındaki 1. parmak ve altındaki si yedili akor si bemolsüz si ister; bağımsız bir dosya da si verir.
% Parmak numaraları baskıdaki gibi (Sor’un kendi parmakları).
% Kaynakta aynı anda iki seste birden yazılı notalar burada bir kez, onu uzun tutan seste yazıldı.
% Notalar kaynağın MIDI dosyasıyla ve eski baskının taramasıyla ölçü ölçü karşılaştırıldı.
[V:M] !2!d4 d2 | !1!f4 f2 | e4 e2 | !2!d4 d2 |
[V:A] x!4!!s3!B !3!F!s3!B x!s3!B | xd Fd xd | x!1!c xc xc | x!4!!s3!B x!s3!B x!s3!B |
[V:B] B,6- | B,6 | x2 F4 | x2 !3!F4 |
[V:M] !1!c4 c2 | !2!d4 d2 | e4 !1!^e2 | !1!f4 x2 |
[V:A] x!2!^A xA xA | x!4!!s3!B x!s3!B x!s3!B | xB xB xB | x!1!c !2!^A!1!c xA |
[V:B] x2 !3!F4 | x2 !3!F4 | x2 G4 | x4 !3!F2 |
[V:M] !2!d4 d2 | f4 f2 | e4 e2 | !1!d4 d2 |
[V:A] x!4!!s3!B !3!F!s3!B x!s3!B | xd xd xd | xc xc xc | x!2!!s3!B x!s3!B x!s3!B |
[V:B] B,4 x2 | x2 F4 | x2 F4 | x2 !3!!s4!G4 |
[V:M] e4 e2 | d4 d2 | c4 c2 | !4!!s3!B4 xz |
[V:A] xc Gc xc | x!s3!B x!s3!B x!s3!B | x^A xA xA | x!2!d x!s3!B x2 |
[V:B] x4 E2 | x2 F4 | x2 F4 | x2 !3!F2 B,2 |
[V:M] |: f4 f2 | e4 e2 | !2!d4 d2 | c4 c2 |
[V:A] |: xd xd xd | xc xc xc | x!4!!s3!B x!s3!B x!s3!B | x^A xA xA |
[V:B] |: x2 F4 | x2 F4 | x2 !3!F4 | x2 F4 |
[V:M] d4 f2 | e4 c2 | d4 d2 | c4 x2 |
[V:A] x!s3!B x!s3!B xd | xc x^A xA | x!s3!B x!s3!B x!s3!B | xf ^Ac F2 |
[V:B] x2 F4 | x2 F4 | x2 F4 | x6 |
[V:M] !4!^d4 d2 | e4 B2 | !2!c4 c2 | !2!d4 d2 |
[V:A] x!1!A !3!FA xA | xG !1!EG xG | xG !1!EG xG | xD F!1!A xA |
[V:B] !1!B,6 | E,6 | A,6 | x6 |
[V:M] !1!=c4 c2 | !4!g2 e2 !1!=c2 | B4 B2 | !2!^A4 x2 |
[V:A] xG !2!EG xG | EG EG EG | x!2!^G DG xG | x!3!C !4!F^A !1!c!1!f |
[V:B] E,6 | x6 | ^E,6 | F,6 |
[V:M] d4 d2 | f4 f2 | e4 e2 | d4 d2 |
[V:A] x!s3!B F!s3!B x!s3!B | xd xd xd | xc xc xc | x!s3!B x!s3!B x!s3!B |
[V:B] B,6 | x2 F4 | x2 F4 | x2 F4 |
[V:M] c4 c2 | d4 d2 | e4 ^e2 | f4 x2 |
[V:A] x^A xA xA | x!s3!B x!s3!B x!s3!B | xB xB xB | xF ^Ac xc |
[V:B] x2 F4 | x2 F4 | x2 G4 | x4 E2 |
[V:M] !1!f4 g2 | !1!^g4 g2 | ^a4 a2 | !4!b4 b2 |
[V:A] x!2!d !3!!s3!Bd xd | x!4!!s2!^e !1!!s3!B!s2!e x!s2!e | x!2!!s2!=e !3!!s3!c!s2!e x!s2!e | xB !3!!s3!dB xB |
[V:B] D6 | !1!C6 | (F6 | !s4!G6) |
[V:M] !2!g4 g2 | !1!f4 f2 | !1!f4- f^A | [!1!B,D!4!!s3!B]4 z2 :|
[V:A] x!1!c !3!!s3!Bc xc | x!2!d !4!!s3!Bd xd | x!1!c !2!^Ac x2 | x6 :|
[V:B] !1!E6 | !3!F6 | !1!F,4 !1!E2 | x6 :|
`
  });

  add({
    id: 'gitar-sor-etut-op35-17',
    group: 'Orta parçalar',
    title: 'Sor · Etüt, Re majör (Op. 35 No. 17)',
    tip: 'Hemen her yarım ölçüde aynı düzen var: vuruşta ezgi, ardından bas, sonra ara ses. Ezgi notasını basan parmağını alttakiler çalınırken kaldırma, sesi sürsün; bası da vurgulama.',
    abc: String.raw`X:1
T:Sor · Etüt, Re majör (Op. 35 No. 17)
C:Fernando Sor (1778–1839)
M:4/4
L:1/8
Q:1/4=88
%%score (M A B)
V:M clef=treble stem=up
V:A clef=treble stem=down
V:B clef=treble stem=down
K:D
% Kaynak: Mutopia Project (Mutopia-2014/05/24-1954), dizgi Glen Larsen, CC BY-SA 4.0;
% dayandığı baskı: F. Sor, Vingt-quatre Exercices très faciles, Op. 35, 2. defter, N. Simrock, Bonn (2770); Boije 482. Baskıda "Moderato". Tamamı.
% Dizginin baskıya göre düzeltilen yerleri (baştaki eksik ölçü sayılmadan): 10. ölçünün ikinci bası la (dizgide do diyez); 31. ve 32. ölçüde alttaki akor fa diyez - la (dizgide mi - la);
% 31. ölçünün ikinci bası ötekiler gibi vuruştan sonra gelir (dizgide yarım vuruş erken).
% 24. ölçünün do diyezi iki vuruş: baskıda yanında hem nokta hem dörtlük es durur, ikisi birlikte ölçüye sığmaz.
% Parmak numaraları baskıdaki gibi (Sor’un kendi parmakları); 9. ölçünün ikinci la notasındaki ve 18. ölçünün si notasındaki 4 ele uymadığı için yazılmadı.
% Kaynakta aynı anda iki seste birden yazılı notalar burada bir kez, onu uzun tutan seste yazıldı.
% Notalar kaynağın MIDI dosyasıyla ve eski baskının taramasıyla ölçü ölçü karşılaştırıldı.
[V:M] !1!A2 | !2!f3 f e3 e | !2!d3 !1!f !1!A3 A | B3 B e3 !2!d | !3!d3 !2!c e2 z!1!A |
[V:A] x2 | x8 | x8 | x8 | x8 |
[V:B] x2 | zD A2 zA, G2 | z!4!!s5!D F2 z!s5!D F2 | z!2!G, G2 z!3!^G, !1!E2 | zA, !1!E2 zA, E2 |
[V:M] !2!f3 f e3 e | !2!d3 d !4!^d3 d | e3 B !2!c3 e | [!2!F!3!d]2 x4 zf |
[V:A] x8 | x8 | x8 | x8 |
[V:B] zD !1!A2 zA, G2 | z!1!B, !3!F2 zA, F2 | z!2!G, [!1!EG]2 zA, [EG]2 | z!4!!s5!D !1!AF !s5!D2 x2 |
[V:M] e3 e !4!^d3 d | e3 e !2!c3 c | !2!d3 d B3 e | !4!d4 !4!c2 ze |
[V:A] x8 | x8 | x8 | x8 |
[V:B] z!3!C !1!A2 z!2!^B, A2 | z!3!C !1!A2 zA, A2 | z!1!B, !3!F2 z!2!E !1!^G2 | zE ^GE !3!A!2!E A,2 |
[V:M] e3 e !1!^e3 e | !1!f3 f B3 !2!^B | !4!c3 c !2!d3 B | !1!c2 x4 za |
[V:A] x8 | x8 | x4 x!1!E !s3!B!1!^G | x!1!A !1!E!4!C x4 |
[V:B] z!4!C !2!A2 zC A2 | zD !2!A2 z^D !3!A2 | z!2!E !3!A2 E,4 | A,2 x2 A,2 x2 |
[V:M] a3 a !1!=c3 c | B3 B f3 f | !4!g3 g _B3 B | A3 A e3 e |
[V:A] x8 | x8 | x8 | x8 |
[V:B] z!2!F A2 z!2!E !3!A2 | z^D !3!A2 zD A2 | z!2!E G2 z!3!!s5!D !s4!G2 | z!3!C !4!!s4!G2 zC G2 |
[V:M] =f3 d !2!c3 e | d3 e =f3 e | !4!d3 d e3 e | !1!c4 x2 zA |
[V:A] x8 | x8 | x8 | x8 |
[V:B] z!4!!s5!D !2!=F2 z!1!E G2 | z=F A2 zD A2 | z_B, !2!A2 z!1!B, !2!^G2 | zA, !1!A!1!E !4!CE A,2 |
[V:M] f3 f e3 e | !2!d3 !1!f !1!A3 d | B3 B e3 d | d3 c e3 A |
[V:A] x8 | x8 | x8 | x8 |
[V:B] zD A2 zA, G2 | z!4!!s5!D !3!F2 z!s5!D F2 | zG, G2 z^G, E2 | zA, E2 zA, E2 |
[V:M] !2!f3 (!4!g/2!2!f/2) e3 (!3!f/2e/2) | ^d4 e3 (!1!f/2e/2) | !2!d3 d !2!c3 c | [!3!F!2!d]4 x4 |]
[V:A] x8 | x8 | x8 | x8 |]
[V:B] zD !1!A2 z^A, G2 | z!1!B, !3!F!1!A GE, [E,!3!!s3!B]2 | zA, [!3!F!1!A]2 zA, [!1!EG]2 | z!4!!s5!D !1!A!3!F !4!!s5!D2 z2 |]
`
  });

  add({
    id: 'gitar-sor-etut-op6-8',
    group: 'Orta parçalar',
    title: 'Sor · Etüt, Do majör (Op. 6 No. 8)',
    tip: '2. ve 4. ölçüde üst ses ile bas beklerken ara ses yürür: tutan parmaklarını kaldırma. 33. ölçüden 38. ölçüye kadar ilk vuruştaki üst nota önceki ölçüden bağlıdır; onu yeniden çalma, altında değişen sesleri dinle.',
    abc: String.raw`X:1
T:Sor · Etüt, Do majör (Op. 6 No. 8)
C:Fernando Sor (1778–1839)
M:3/4
L:1/8
Q:1/4=76
%%score (M A B)
V:M clef=treble stem=up
V:A clef=treble stem=down
V:B clef=treble stem=down
K:C
% Kaynak: Mutopia Project (Mutopia-2016/08/01-2128), dizgi Glen Larsen, CC BY-SA 4.0;
% dayandığı baskı: F. Sor, 12 Études, Op. 6, N. Simrock, Berlin (9106); Boije 461. Baskıda "Andantino". Tamamı.
% Dizginin baskıya göre düzeltilen yerleri: 10. ölçünün ilk notası (sol) ve 31. ölçünün son üst notası (si) bir oktav aşağıda; 25. ölçünün son bası sol (dizgide si).
% Baskıda parmak ve tel numarası yoktur; tel işaretleri, birlikte basılan notaların zorunlu ya da bizim seçtiğimiz telleridir.
% Kaynakta aynı anda iki seste birden yazılı notalar burada bir kez, onu uzun tutan seste yazıldı.
% Notalar kaynağın MIDI dosyasıyla ve eski baskının taramasıyla ölçü ölçü karşılaştırıldı.
[V:M] [ce]2 [ce]2 [ce]2 | d4 [^ce]2 | [df]2 [df]2 [df]2 | e4 [df]2 |
[V:A] x6 | !s3!c2 !s3!B2 x2 | x6 | d2 c2 x2 |
[V:B] C2 E2 F2 | !s4!G4 FE | D2 F2 G2 | A4 GF |
[V:M] [!s2!eg]2 [ce]2 [df][ce] | [!s3!Bd]2 [ce][!s3!Bd] [Ac]2 | [!s3!Bd][Ac] [^GB]2 [Ac][=GB] | [^FA]2 [Gd]2 [Ge]2 |
[V:A] x6 | x6 | x6 | x6 |
[V:B] E2 AG F2 | !s4!GF E2 FE | D2 ED C2 | !s5!DC B,2 C2 |
[V:M] [GB]2 [Ac]2 [^FA]2 | G2 z2 z2 | z2 g2 f2 | {f}e4 d2 |
[V:A] x6 | x6 | x6 | z2 G2 ^G2 |
[V:B] D4 !s5!D2 | G,2 G2 =F2 | E4 D2 | C4 _B,2 |
[V:M] ^c2 a2 g2 | {g}f4 [Ge]2 | d2 a2 g2 | {g}[df]4 [_Be]2 |
[V:A] A4 !s2!e2 | d2 A2 x2 | xA- A2 ^c2 | x6 |
[V:B] A,4 ^C2 | D4 E2 | F4 E2 | D2 A2 !s4!G2 |
[V:M] e2 d2 c2 | B2 [Ac]2 [!s3!Bd]2 | [ce]6 | [Ac]2 [!s3!Bd]2 [ce]2 |
[V:A] x6 | x6 | x6 | x6 |
[V:B] [FA]4 [^FA]2 | G2 =F2 D2 | C2 D2 E2 | F2 z2 z2 |
[V:M] [df]6 | [!s3!Bd]2 [ce]2 [df]2 | [!s2!eg]6 | [ce]2 [df]2 [!s2!fa]2 |
[V:A] x6 | x6 | x6 | x6 |
[V:B] D2 E2 F2 | !s4!G2 z2 z2 | E2 F2 G2 | A2 F2 D2 |
[V:M] [ce]2 [df]2 [!s3!Bd]2 | c2 e2 ^f2 | g2 d2 e2 | f2 c2 d2 |
[V:A] x6 | x6 | x6 | x6 |
[V:B] G4 G,2 | C2 z2 [Dc]2 | [GB]2 z2 [C_B]2 | [FA]4 [FA]2 |
[V:M] e2 B2 ^c2 | d2 A2 [=FB]2 | [Ec]2 [Ad]2 [FB]2 | [Ec]2 z2 a2- |
[V:A] x6 | x6 | x6 | x4 !s3!c2 |
[V:B] [E^G]4 [A,=G]2 | [!s5!D^F]4 G,2 | A,2 F,2 G,2 | C2 E2 ^F2 |
[V:M] a2 g2 g2- | g2 f2 f2- | f2 e2 e2- | e2 d2 d2- |
[V:A] B4 _B2 | A4 A2 | ^G4 =G2 | ^F4 =F2 |
[V:B] G2 D2 E2 | F2 C2 D2 | E2 B,2 ^C2 | !s5!D2 A,2 B,2 |
[V:M] d2 c2 c2- | c2 {/c}BA B2 | c6 |]
[V:A] E4 ^F2 | DE =F4- | F2 {/F}ED E2 |]
[V:B] C4 A,2 | G,6 | C6 |]
`
  });

  add({
    id: 'gitar-tarrega-lagrima',
    group: 'Orta parçalar',
    title: 'Tárrega · Lágrima',
    tip: 'Ezginin her uzun notası şarkı gibi sürmeli: parmağını bir sonraki ezgi notasına kadar kaldırma. Baştaki üç adımda ezgi 1. telde, bas 4. telde birlikte yukarı yürür; araya giren Si hep boş 2. teldir.',
    abc: String.raw`X:1
T:Tárrega · Lágrima
C:Francisco Tárrega (1852–1909)
M:3/4
L:1/8
Q:1/4=60
%%score (M A B)
V:M clef=treble stem=up
V:A clef=treble stem=down
V:B clef=treble stem=down
K:E
% Kaynak: MuseScore 1946316 (PDMX arşivi, https://zenodo.org/records/15571083), CC0 1.0. Baskıda "Andante".
% Notalar iki ayrı CC0 dizgiyle (MuseScore 143182 ve 1514336), I. Alier baskısından (Madrid, 5230 A) yapılmış ikili düzenlemeyle (Mutopia-2016/01/24-2103, CC0) ve bağımsız bir MIDI dosyasıyla ölçü ölçü karşılaştırıldı.
% I. Alier baskısının kendisi de (archive.org, b33393382, kamu malı) ölçü ölçü okundu: notalarda fark yok. 9. ölçüdeki kayma çizgisi ve küçük varış notası yazılmadı.
% Kaynak dizgideki parmak numaraları alınmadı; tel ipuçları alışılmış konumlardan (4., 7. ve 9. perde) çıkar.
% İki bölüm tekrarlarıyla, ardından baştan "Fine"ye kadar dönüş (D.C.) açılarak yazıldı. Orta bölüm mi minördür; donanım değişmedi, natürel işaretleri notaların önünde yazılı.
[V:M] |: g2 a2 b2 | f6 | g2 a2 b2 | f6 |
[V:A] |: xB xB xB | xB AB xB | xB xB xB | xB AB xB |
[V:B] |: E2 F2 !s4!G2 | D4 B,2 | E2 F2 !s4!G2 | D4 B,2 |
[V:M] e'2 d'2 c'2 | b2 xe !s2!fa | g2 cf z2 | [Ge]4 z2 :|
[V:A] x!s3!e x!s3!e x!s2!f | x!s2!g x4 | x!s2!e x2 z[=Ad] | x6 :|
[V:B] !s4!c2 !s4!B2 !s4!A2 | !s4!B2 !s3!c4 | !s3!B2 ^A2 B,2 | E2 E,2 x2 :|
% Orta bölüm (mi minör)
[V:M] |: =g(=c'b)e fg | e6 | ze' z=c' z!s2!a | [!s3!d!s2!f]4 Bf |
[V:A] |: B4 [Ad]2 | x[A=c] [=GB][FA] [EG][FA] | [=GB]2 x4 | x(!s4!B !s4!=c)!s4!B x2 |
[V:B] |: E,4 B,2 | E,6 | E,2 !s4!A2 !s5!F2 | !s6!B,4 x2 |
[V:M] =g2 a2 b2 | (=d'=c')b!s2!a !s2!=g!s2!f | e2 f2 B2 | [=Ge]4 z2 :|
[V:A] xB xB xB | x6 | x[=GB] x[A=c] x[DA] | x6 :|
[V:B] E2 F2 !s4!=G2 | A,6 | x4 B,2 | E2 E,2 x2 :|
% Baştan bir kez daha (D.C. al Fine)
[V:M] g2 a2 b2 | f6 | g2 a2 b2 | f6 |
[V:A] xB xB xB | xB AB xB | xB xB xB | xB AB xB |
[V:B] E2 F2 !s4!G2 | D4 B,2 | E2 F2 !s4!G2 | D4 B,2 |
[V:M] e'2 d'2 c'2 | b2 xe !s2!fa | g2 cf z2 | [Ge]4 z2 |]
[V:A] x!s3!e x!s3!e x!s2!f | x!s2!g x4 | x!s2!e x2 z[=Ad] | x6 |]
[V:B] !s4!c2 !s4!B2 !s4!A2 | !s4!B2 !s3!c4 | !s3!B2 ^A2 B,2 | E2 E,2 x2 |]
`
  });

  add({
    id: 'gitar-milan-pavana-1',
    group: 'Orta parçalar',
    title: 'Milán · Pavana No. 1',
    tip: 'Ölçüde iki ikilik say. 4, 8 ve 12. ölçüdeki durak akorlarını sonuna kadar tut, aradaki sekizlikli yürüyüşleri ayrı çalış. 13. ve 18. ölçünün başında 1. telin 5. perdesindeki la, birinci perdedeki do ile birlikte basılır; el geniş açılır, la\'yı en son yerleştir.',
    abc: String.raw`X:1
T:Milán · Pavana No. 1
C:Luis de Milán (y. 1500 – y. 1561)
M:4/4
L:1/8
Q:1/2=50
%%score (M A B)
V:M clef=treble stem=up
V:A clef=treble stem=down
V:B clef=treble stem=down
K:Am
% Kaynak: L. de Milán, Libro de música de vihuela de mano intitulado El Maestro, Valencia 1536, birinci kitabın ilk pavanası (archive.org imslp-de-msica-de-vihuela-de-mano-miln-luis, sayfa n75 ve n76). Tabulaturdan kendimiz yazdık, tamamı.
% Vihuelanın 3. teli gitarınkinden yarım ses pestir (Fa diyez); notalar gitarın olağan akorduna göre yazıldı, hiçbir ses değişmedi. Bu yüzden baskıda boş 3. telde duran fa diyez burada 4. telin 4. perdesindedir.
% Baskının birliği burada ikilik yazıldı; baskının iki ölçüsü burada bir ölçüdür. Son akor baskıda çift birliktir.
% Baskının pavanalar için notu: biraz hızlıca çalınır ve iki ya da üç kez tekrarlanır. Tekrar işareti bunun içindir.
% Tabulatur yalnız teli, perdeyi ve vuruş anını verir; notaların ne kadar tutulduğu, seslere bölünmesi ve tempo bizim okumamızdır.
[V:M] |: A4 B2 c2 | B2 eA Bcde | d2 e2 d2 c2 | B4 B4 |
[V:A] |: E4 [E^G]2 [EA]2 | [E^G]2 x6 | [DG]2 [Gc]2 [DG]2 [EA]2 | [E^G]4 [E^G]4 |
[V:B] |: A,4 E,2 A,2 | E,8 | B,2 C2 B,2 A,2 | E,4 E,4 |
[V:M] e4 xdec | dcBA B2 d2 | c2 x2 [Be]4 | ^c4 ^c4 |
[V:A] [Gc]4 x4 | G3x [DG]2 [DG]2 | [EA]2 A2- A2 ^G2 | [EA]4 [EA]4 |
[V:B] CDE!s4!^F G2 C2 | B,4 G,2 B,2 | A,2 [!s5!D!s4!^F]2 E4 | A,4 A,4 |
[V:M] e4 xdec | dcBA B^cde | ^fg a2- a2 ^g2 | a4 a4 |
[V:A] [Gc]4 x4 | G3x [DG]4 | [Ad]3c B4 | [EA]4 [EA]4 |
[V:B] CDE!s4!^F G2 C2 | B,4 G,4 | D4 E4 | A,4 A,4 |
[V:M] a4 c2 gf | e2 g2- gf e2 | xd c4 e2 | d2 c2- c2 B2 |
[V:A] [Fc]2 x2 E4 | [Gc]4 x4 | x6 [Gc]2 | [DG]2 [EG]2 [DG]4 |
[V:B] F,2 C2 C4 | C3D E3!s4!^F | G3F ED C2 | B,2 C2 G,4 |
[V:M] c4 c4 | ag/f/ e/d/c/B/ Aa gf | [Gce]B/A/ G/F/E/D/ xe dc | B2 c2- c2 B2 |
[V:A] [EG]4 [EG]4 | c2 x4 c2 | x6 Gx | G2 [EG]2 [DG]4 |
[V:B] C4 C4 | F4 x2 ED | C4 C2 B,A, | G,D C2 G,4 |
[V:M] c4 c4 | e2 d2 e2 c2 | d2 B2 c2 d2 | c2 x2 [Be]4 |
[V:A] [EG]4 [EG]4 | [Gc]2 G2 G2 [EA]2 | [DG]2 [DG]2 [EA]2 [DG]2 | [EA]2 A2- A2 ^G2 |
[V:B] C4 C4 | C2 B,2 C2 A,2 | B,2 G,2 A,2 B,2 | A,2 [!s5!D!s4!^F]2 E4 |
[V:M] ^c4 ^c4 | e4 xdec | dcBA BcdB | cB x2 [Be]4 |
[V:A] [EA]4 [EA]4 | [Gc]4 x4 | G3x [DG]2 D2 | E2 A2- A2 ^G2 |
[V:B] A,4 A,4 | CDE!s4!^F G2 C2 | B,4 G,2 B,2 | A,2 [!s5!D!s4!^F]2 E4 |
[V:M] ^c8 :|
[V:A] [EA]8 :|
[V:B] A,8 :|
`
  });

  add({
    id: 'gitar-milan-pavana-6',
    group: 'Orta parçalar',
    title: 'Milán · Pavana No. 6',
    tip: 'Her ölçüde üç ikilik vuruş say; 8. ölçüdeki gibi tek başına duran akor üç vuruş tutulur. 4. ölçüde üst ses, 18. ölçüde bas dörtlüklerle yürür: yürüyen sesi önce tek başına çal, sonra öteki sesleri parmakların altında tutarak ekle.',
    abc: String.raw`X:1
T:Milán · Pavana No. 6
C:Luis de Milán (y. 1500 – y. 1561)
M:3/2
L:1/4
Q:1/2=84
%%score (M A B)
V:M clef=treble stem=up
V:A clef=treble stem=down
V:B clef=treble stem=down
K:D
% Kaynak: L. de Milán, Libro de música de vihuela de mano intitulado El Maestro, Valencia 1536, birinci kitabın altıncı ve son pavanası (archive.org imslp-de-msica-de-vihuela-de-mano-miln-luis, sayfa n81). Tabulaturdan kendimiz yazdık.
% Vihuelanın 3. teli gitarınkinden yarım ses pestir (Fa diyez); notalar gitarın olağan akorduna göre yazıldı, hiçbir ses değişmedi. Baskının birliği burada ikilik yazıldı.
% Baskının notu: her ölçü üç birliktir, tek başına duran çift birlik bütün ölçüyü doldurur. Bu yüzden 8, 16 ve 24. ölçüler tek akordur.
% Baskının pavanalar için notu: biraz hızlıca çalınır ve iki ya da üç kez tekrarlanır. Tekrar işareti bunun içindir.
% Tabulatur yalnız teli, perdeyi ve vuruş anını verir; notaların ne kadar tutulduğu ve seslere bölünmesi bizim okumamızdır.
[V:M] |: f2 f2 g2 | f4 g2 | f2 e2 d2 | cd cB A^G |
[V:A] |: [Ad]2 [Ad]2 [Bd]2 | [Ad]4 [Bd]2 | [Ad]2 A2 ^G2 | [EA]4 x2 |
[V:B] |: D2 D2 G,2 | D4 G,2 | D2 C2 B,2 | A,6 |
[V:M] e2 e2 dc | B4 A2 | d4 c2 | d6 |
[V:A] Ad cB F2 | [DG]4 F2 | D2 [EA]4 | A6 |
[V:B] A,4 D2 | G,A, B,=C D2 | B,2 A,4 | D6 |
[V:M] fg af g2 | fg af g2 | f2 e2 d2 | c6 |
[V:A] d4 Bc | d4 Bc | [Ad]2 G2 x2 | AE F^G A^G |
[V:B] D4 E2 | D4 E2 | D4 F2 | A,6 |
[V:M] e2 e2 dc | BA Bc d2 | a2 a4 | d6 |
[V:A] A2 A2 D2 | Gx x2 AG | d4 c2 | x6 |
[V:B] A,B, CA, B,2 | [G,D]4 D2 | F2 [A,E]4 | D6 |
[V:M] f4 g2 | f4 g2 | f2 e2 d2 | c6 |
[V:A] dc BA Bc | d4 d2 | xd cA- A^G | A^G FE F^G |
[V:B] x6 | D=C B,A, B,=C | D2 A,2 B,2 | A,6 |
[V:M] e2 e2 dc | B4 e2 | d4 c2 | d6 :|
[V:A] AB cA F2 | x4 AG | F2 [EA]4 | A6 :|
[V:B] x6 | GF ED C2 | D2 A,4 | D6 :|
`
  });

  add({
    id: 'gitar-narvaez-vacas',
    group: 'Orta parçalar',
    title: 'Narváez · Guárdame las vacas',
    tip: 'İlk dört ölçünün bası do, sol, la, mi bütün çeşitlemelerin altında yürür; önce yalnız bu dört sesi çal, sonra üstünü ekle. 17-20. ölçülerde üstteki kısa ezgi bir oktav aşağıdan cevap alır, ikisini ayrı güçte çal. 21. ölçüde el üçüncü perdeye yerleşir.',
    abc: String.raw`X:1
T:Narváez · Guárdame las vacas
C:Luys de Narváez (y. 1500 – y. 1555)
M:6/4
L:1/8
Q:1/4=104
%%score (M A B)
V:M clef=treble stem=up
V:A clef=treble stem=down
V:B clef=treble stem=down
K:Am
% Kaynak: MuseScore 5506772 (CC0, PDMX arşivi, https://zenodo.org/records/15571083), Sol akortlu vihuela için; gitarın akorduna küçük üçlü aşağı alındı, hiçbir ses eklenmedi ya da çıkarılmadı.
% Asıl baskı: L. de Narváez, Los seys libros del Delphín de música, Valladolid 1538, altıncı kitap ("Quatro diferencias sobre Guárdame las vacas"). S. Gerbode bu baskının tabulaturunu harf harf yazmıştır; dört çeşitlemenin 280 anının hepsi onunla aynıdır.
% Vihuelanın 3. teli gitarınkinden yarım ses pestir (Fa diyez); bu yüzden boş 3. teldeki fa diyez burada 4. telin 4. perdesindedir. Tel işaretleri baskının tellerini izler.
% Tabulatur yalnız teli, perdeyi ve vuruş anını verir; notaların ne kadar tutulduğu, seslere bölünmesi, 6/4 ölçü ve tempo bizim okumamızdır.
% Birinci çeşitleme
[V:M] e2 c2 A2 G2 E2 C2 | B2 d2 B2 G2 D2 G,2 | x2 c2 B2 c2 dcBA | ^G^FGA B8 |
[V:A] x12 | x12 | x2 E2 x2 E6 | x12 |
[V:B] C10 x2 | G,10 x2 | A,4 G,2 A,6 | E,6 E2 B,2 E,2 |
[V:M] e2 c2 A2 G2 E2 C2 | B2 d2 B2 G2 D2 G,2 | cdcBA^G A4 ^G2 | A12 |
[V:A] x12 | x12 | E6 x2 E4 | x12 |
[V:B] C10 x2 | G,10 x2 | A,6 A,2 E,4 | A,12 |
% İkinci çeşitleme
[V:M] e2 cded fedcBA | B^FGABA B^cdcdB | cBcded fedcBA | ^G^FGA B8 |
[V:A] x12 | x12 | x12 | x12 |
[V:B] C6 C6 | G,8 G,4 | A,6 A,6 | E,6 E2 B,2 E,2 |
[V:M] e2 cded fedcBA | B^FGABA B^cdcdB | cBcde^f ^ga ^g2 !s2!e2 | a12 |
[V:A] x12 | x12 | x12 | x12 |
[V:B] C6 C6 | G,8 G,4 | A,8 E,4 | A,12 |
% Üçüncü çeşitleme
[V:M] x2 e^f g2 x6 | x2 B^c d2 x6 | !s3!c2 ab c'2 !s3!A!s3!B [!s3!ca]2 d2 | [Be^g]2 ^GA B2 x6 |
[V:A] x12 | x12 | x12 | x12 |
[V:B] C6 E^F G2 C2 | G,6 B,^C D2 G,2 | A,8 A,4 | E,6 ^G,A, B,2 E,2 |
[V:M] x2 !s2!e!s2!fg!s2!f ag!s2!f!s2!ed!s3!c | !s3!B!s3!cd!s3!c!s3!BA !s4!GFEDCB, | x2 c2 B2 A2 B2 ^G2 | A12 |
[V:A] x12 | x12 | x2 E2 x8 | x12 |
[V:B] C6 C6 | G,12 | A,4 G,2 F,2 E,4 | A,12 |
% Dördüncü çeşitleme
[V:M] e8 GAB^c | d12 | c2 ABcd e2 ^f^gab | ^g2 E^F^GA B6 |
[V:A] x12 | x12 | x12 | x12 |
[V:B] C2 A,B,CD E6 | x2 G,A,B,^C D2 B,2 G,2 | A,12 | E,8 E2 B,2 |
[V:M] e12 | de^f^gac' b2 G2 x2 | [ce]8 [Be]4 | A8 x2 [ce]2 |
[V:A] x12 | x12 | E2 ^F^GA^G A2 A2 ^G2 | x12 |
[V:B] C2 A,B,CD E^FGAB^c | x10 G,2 | A,8 E,4 | A,B,CD E2 C2 A,2 x2 |
[V:M] [df]2 [ce]2 [Bd]2 [Ac]2 B4 | A2 x8 e2 | f2 e2 d2 c2 B4 | !fermata!A12 |]
[V:A] x10 [E^G]2 | x12 | x2 G2 B2 A2 A2 ^G2 | x12 |]
[V:B] x12 | [DF]2 [CE]2 [B,D]2 [A,C]2 [^G,B,]2 x2 | A,2 C2 G,2 A,2 [E,E]4 | A,12 |]
`
  });

  add({
    id: 'gitar-tarrega-adelita',
    group: 'Orta parçalar',
    title: 'Tárrega · Adelita (mazurka)',
    tip: 'Bağlı iki notanın yalnız ilkini sağ elinle çek; ikincisi, sol elinin parmağını telden hafifçe aşağı çekerek bıraktığında çıkar. Ardından gelen uzun nota vurguludur ve ölçü bitene kadar çınlar. Ortadaki majör bölümde akorlar dördüncü perdede barre ile başlar.',
    abc: String.raw`X:1
T:Tárrega · Adelita (mazurka)
C:Francisco Tárrega (1852–1909)
M:3/4
L:1/8
Q:1/4=80
%%score (M A B)
V:M clef=treble stem=up
V:A clef=treble stem=down
V:B clef=treble stem=down
K:Em
% Kaynak: F. Tárrega, ¡Adelita! Mazurka para guitarra, Antich y Tena, Valencia (A. y T. 361); Boije koleksiyonu no. 828. Doğrudan eski baskıdan yazıldı; baskıda "Lento".
% Parmak ve tel numaraları baskıdaki gibi (Tárrega’nın kendi parmakları); baskıda işareti olmayan yinelemelerde aynı teller yazıldı.
% Baskıdaki kayma (glissando) çizgileri ve küçük varış notaları yazılmadı: 4., 7., 11. ve 14. ölçü.
% İki bölüm tekrarlarıyla, ardından ilk bölüme dönüş (D.C.) açılarak yazıldı. Orta bölümün donanımı (mi majör) notaların önündeki işaretlerle yazıldı.
[V:M] |: !p!(!4!e'!3!^d') !>!!1!b4 | (!4!d'!2!c') !>!!1!!s2!f4 | (!3!c'!1!b) !>!!2!!s3!^d2 x2 | {fg}!>!!3!!s2!f!s2!e Be !1!g!4!b |
[V:A] |: x4 [!3!!s3!e!2!!s2!g]2 | x4 [!4!!s4!c!3!!s3!e]2 | x4 [!s4!A!s3!^d!3!!s2!g]2 | x6 |
[V:B] |: E,6 | A,6 | !s6!B,6 | E,6 |
[V:M] (e'^d') b4 | !p!(d'c') !s2!f4 | (c'b) !s3!^d2 x2 | [!s4!G!s3!B!s2!e]4 z2 :|
[V:A] x4 [!s3!e!s2!g]2 | x4 [!s4!c!s3!e]2 | x4 [!s4!A!s3!^d!3!!s2!g]2 | x6 :|
[V:B] E,6 | A,6 | !s6!B,4 x2 | x2 E,2 x2 :|
% Mi majör bölüm
[V:M] |: !f!^g3 b [!3!!s3!^c!2!!s2!e]!4!!s2!f | ^g3 b [!s3!^c!s2!e]!s2!f | [!s3!B!s2!e^g]b e'^d' {^d'e'}!>!d'^c' | {^c'^d'}!>!^c'b !s2!a!s2!f !s3!^d!3!!s4!B |
[V:A] |: x2 [!s4!^G!s3!B!s2!e]2 x2 | x2 [!s4!^G!s3!B!s2!e]2 x2 | x4 [!s5!F!s3!e]2 | [!s4!A!s3!^d]4 x2 |
[V:B] |: E,4 A,2 | E,4 A,2 | E,4 x2 | !s6!B,4 x2 |
[V:M] !1!!s4!^G3 !4!!s4!B [!2!^ce]2 | !1!^G!4!!s3!B !s3!^g!1!!s3!^d {ef}!fermata!!s3!e3/2!s4!^A/2 | !s4!B3/2[!s4!=A!s3!^c]/2 !p![!s4!^G!s3!B]2 [FA^d]2 | [^GBe]4 z2 :|
[V:A] x2 [Be]2 !1!E!4!F | x4 !f![!s6!=C!s4!^A]2 | x6 | x6 :|
[V:B] E,4 A,2 | E,4 x2 | !s6!B,x x2 B,2 | E2 E,2 x2 :|
% İlk bölüm bir kez daha (D.C.)
[V:M] !p!(e'^d') !>!b4 | (d'c') !>!!s2!f4 | (c'b) !>!!s3!^d2 x2 | {fg}!>!!s2!f!s2!e Be gb |
[V:A] x4 [!s3!e!s2!g]2 | x4 [!s4!c!s3!e]2 | x4 [!s4!A!s3!^d!s2!g]2 | x6 |
[V:B] E,6 | A,6 | !s6!B,6 | E,6 |
[V:M] (e'^d') b4 | !p!(d'c') !s2!f4 | (c'b) !s3!^d2 x2 | [!s4!G!s3!B!s2!e]4 z2 |]
[V:A] x4 [!s3!e!s2!g]2 | x4 [!s4!c!s3!e]2 | x4 [!s4!A!s3!^d!s2!g]2 | x6 |]
[V:B] E,6 | A,6 | !s6!B,4 x2 | x2 E,2 x2 |]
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
    id: 'gitar-carcassi-etut-op60-7',
    group: 'Orta parçalar',
    title: 'Carcassi · Etüt, La minör (Op. 60 No. 7)',
    tip: 'Çoğu ölçüde başparmak vuruşun ilk notasını çalar, ardından üç hızlı nota gelir: sağ elinde parmakları sırayla değiştir, aynısını üst üste kullanma. Önce yalnız bası çalıp hareketini öğren.',
    abc: String.raw`X:1
T:Carcassi · Etüt, La minör (Op. 60 No. 7)
C:Matteo Carcassi (1792–1853)
M:4/4
L:1/16
Q:1/4=100
%%score (M B)
V:M clef=treble stem=up
V:B clef=treble stem=down
K:Am
% Kaynak: Mutopia Project (Mutopia-2012/12/01-300), dizgi Jeff Covey, CC0;
% karşılaştırılan eski baskı: M. Carcassi, 25 Études, Op. 60, B. Schott’s Söhne, Mainz (Boije 94). Baskıda "Allegro". Tamamı, iki bölümün tekrarlarıyla.
% Dizginin baskıya göre düzeltilen yeri: 24. ölçünün üçüncü vuruşunda üst nota fa (dizgide mi).
% Parmak numaraları baskıdan eklendi.
% Kaynakta aynı anda iki seste birden yazılı notalar burada bir kez, onu uzun tutan seste yazıldı.
% Notalar kaynağın MIDI dosyasıyla ve eski baskının taramasıyla ölçü ölçü karşılaştırıldı.
[V:M] |: zAAA zAAA zAAA zAAA | zAfA zAeA z^GdG zAcA | z!3!ABA zABA zABA zABA | zAcA zAcA zABA z^GeG |
[V:B] |: !f!A,4 C4 F4 E4 | !>(!D4 C4 B,4 !>)!A,4 | D4 !<(!!1!^D4 !2!E4 !<)!!4!F4 | E4 E,4 !>(!E4 !>)!E,4 |
[V:M] zAAA zAAA zAAA zAAA | zAfA zAeA z^GdG zAcA | z!3!ABA zABA z!3!A!1!cA z^GBe | zAce (fe)^de a4 z4 :|
[V:B] !f!A,4 C4 F4 E4 | D4 C4 B,4 A,4 | !<(!D4 !1!^D4 !<)!!>(!!2!E4 E,4 | !>)!!p!A,8 z8 :|
[V:M] |: zccc zccc zccc zccc | z!2!A!4!dA z!2!^cec z!3!d!1!fd z!1!=c!2!^fc | zB!4!gB zGgG zG^fG zG=fG | zGeG zGdG zGcG zGeG |
[V:B] |: !f!C4 E4 A4 G4 | !3!F4 !1!E4 D4 D4 | G4 G,4 A,4 B,4 | !mf!C4 D4 E4 C4 |
[V:M] zAAA z^ccc zddd z=ccc | zBBB z^ddd zeee z=ddd | zccc zccc zBBB zAAA | z^GBe (fe)ee (!1!^ge)ee (!4!be)ee |
[V:B] F4 !>(!E4 !>)!D4 !>(!^F4 | !>)!G4 !>(!F4 !>)!E4 !>(!^G4 | !>)!A4 !<(!A,4 D4 !<)!^D4 | !mf!E4 x12 |
[V:M] (ae)ee (fe)^de zeze zeze | z^GBe (fe)ee (!1!^ge)ee (!4!be)ee | (ae)ee (fe)^de zeze zeze | z2ze zeze zeze zeze |
[V:B] E,8 =d2c2 B2A2 | E4 x12 | E,8 =d2c2 B2A2 | !<(!^G2F2 E2^D2 E2=D2 C2!<)!B,2 |
[V:M] zAAA zAAA zAAA zAAA | zAfA zAeA z^GdG zAcA | z!1!F!1!_BF zFBF zG!2!^cG zGcG | z!2!A!4!dA z!2!AeA zAfA zAeA |
[V:B] !f!A,4 C4 F4 E4 | D4 C4 B,4 A,4 | !mf!!3!!s5!D4 !s5!D4 !1!E4 E4 | !3!F4 !4!^C4 !<(!D4 E4 |
[V:M] z!4!^ddd zddd zeee z=ddd | zccc zBBB zAAA zAcA | z!3!ABA zABA zAcA z^GBe | zAce (fe)^de a4 z4 :|
[V:B] !<)!!sfz!!3!^F4 A4 ^G4 E4 | A4 !>(!E4 !>)!F4 C4 | D4 !<(!!1!^D4 E4 !<)!E,4 | !p!A,8 z8 :|
`
  });

  add({
    id: 'gitar-giuliani-etut-op100-13',
    group: 'Orta parçalar',
    title: 'Giuliani · Kapris, Mi minör (Op. 100 No. 13)',
    tip: 'Bası ölçü boyunca tut, üstündeki sekizlikleri eşit çal. Bağlı iki notadan ikincisini sağ elle değil sol elle çıkar ve daha hafif bırak. 65. ölçüde el yedinci, 76. ölçüde on ikinci perdeye çıkar; bu yer değiştirmeleri önce ayrı çalış.',
    abc: String.raw`X:1
T:Giuliani · Kapris, Mi minör (Op. 100 No. 13)
C:Mauro Giuliani (1781–1829)
M:3/4
L:1/8
Q:1/4=108
%%score (M B)
V:M clef=treble stem=up
V:B clef=treble stem=down
K:Em
% Kaynak: Mutopia Project (Mutopia-2011/12/12-1809), dizgi Glen Larsen, CC BY-SA 4.0;
% dayandığı baskı: M. Giuliani, Études instructives, Op. 100, Ant. Diabelli et Comp., Viyana (D. et C. No. 4650); Boije 146. Baskıda "Affettuoso". Tamamı.
% 3 ve 4. ölçülerin bağları baskıdan eklendi. Baskıda her bağın altında küçük bir sönme çatalı vardır (ikinci nota daha hafif); burada çizilmedi.
% Baskıda parmak ve tel numarası yoktur, yalnız konum yazıları (I, II, III, VII, XII) vardır; tel işaretleri onlara göre bizim seçimimizdir.
% Kaynakta aynı anda iki seste birden yazılı notalar burada bir kez, onu uzun tutan seste yazıldı.
% Notalar kaynağın MIDI dosyasıyla ve eski baskının taramasıyla ölçü ölçü karşılaştırıldı.
[V:M] zEGB(cB) | zEGB(cB) | z^DAB(cB) | z^DAB(cB) |
[V:B] E,6 | E,6 | F,6 | F,6 |
[V:M] zEGB(cB) | zAcf(gf) | zGBe(fe) | ^dcBAGF |
[V:B] G,6 | A,6 | B,6 | B,2 z2 z2 |
[V:M] zEGB(cB) | zEGB(cB) | zDAc(dc) | zDAc(dc) |
[V:B] E,6 | E,6 | F,6 | F,6 |
[V:M] zDGB(cB) | ABcdef | zgd!s3!Bdg | x6 |
[V:B] G,6 | D6 | !s4!G6 | G4 z2 |
[V:M] zBdd(ed) | zBdd(ed) | ^GE,B,E=GB | (e=f)edcB |
[V:B] G6 | =F6 | x6 | x6 |
[V:M] zcee(=fe) | z^cee(^fe) | ^AF,^CFAc | (fg)fed^c |
[V:B] A6 | G6 | x6 | x6 |
[V:M] z[!s3!Bd][!s3!Bd][!s3!Bd]z[!s3!Bd] | z[!s3!Bd][!s3!Bd][!s3!Bd]z[!s3!Bd] | z[!s3!Bd][!s3!Bd][!s3!Bd]z[!s3!Bd] | z[!s3!B^c][!s3!Bc][!s3!Bc]z[^Ac] |
[V:B] B,4 D2 | E4 F2 | !s4!G4 D2 | E4 F2 |
[V:M] zB^AB=cB | zBzBzB | zBzBzB | zBzBzB |
[V:B] B,6 | A2 F2 A2 | G2 ^D2 E2 | G2 F2 E2 |
[V:M] zB^ABcB | zBzBzB | zBzBzB | zBzBzB |
[V:B] B,6 | A2 F2 A2 | G2 F2 E2 | G2 F2 E2 |
[V:M] z^DFB^AB | zEGB^AB | z^DFB^AB | zEGB^AB |
[V:B] B,2 z2 z2 | B,2 z2 z2 | B,2 z2 z2 | B,2 z2 z2 |
[V:M] z^DFB^AB | z^DFB^AB | zEGB(cB) | zEGB(cB) |
[V:B] B,2 z2 z2 | B,2 z2 z2 | E,6 | E,6 |
[V:M] z^D=AB(cB) | z^DAB(cB) | zEGB(cB) | zAcf(gf) |
[V:B] F,6 | F,6 | G,6 | A,6 |
[V:M] zGBe(fe) | ^dcBAGF | zEGB(cB) | z^GBe(fe) |
[V:B] B,6 | B,2 z2 z2 | E,6 | D6 |
[V:M] zAce(=fe) | z=G^ce(^fe) | zGBe(ge) | zFA^dfd |
[V:B] C6 | ^A,6 | B,6 | B,6 |
[V:M] zEGB(cB) | z^DAB(cB) | zEGB(cB) | z^DAB(cB) |
[V:B] E,6 | F,6 | E,6 | F,6 |
[V:M] zEGB(cB) | zBde(=fe) | zAce(^fe) | zGBez^d |
[V:B] E,6 | ^G,6 | A,6 | B,4 F2 |
[V:M] z!s3!e!s2!gb(c'b) | z!s3!^d!s2!fb(c'b) | z!s3!e!s2!gb(c'b) | z!s3!^d!s2!fb(c'b) |
[V:B] E,6 | !s6!B,6 | E,6 | !s6!B,6 |
[V:M] z!s3!e!s2!gb(c'b) | zBde(=fe) | zAce(^fe) | zGBez^d |
[V:B] E,6 | ^G,6 | A,6 | B,4 F2 |
[V:M] zGBe(fe) | z!s3!B!s2!eg(ag) | z!s3!e!s2!gb(c'b) | z!s3!g!s2!be'(f'e') |
[V:B] E,6 | E,6 | E,6 | E,6 |
[V:M] z!s3!g!s2!be'(g'e') | x6 | [GBe]2 [GBe]2 [GBe]2 | [GBe]6 |]
[V:B] E,6 | E,4 z2 | !f!E2 B,2 G,2 | E,6 |]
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
[V:B] A,4 z4 F2D2 | A,4 z4 z4 | [A,E]4 z4 z4 |]
`
  });

  add({
    id: 'gitar-bach-prelud-bwv-1007',
    group: 'Zor parçalar',
    title: 'Bach · Prelüd (Çello Süiti No. 1, BWV 1007)',
    tip: 'Ölçü başlarındaki bas notalarını susturmadan tut, onaltılıklar üstünde eşit aksın. 33-36. ölçülerde ezginin çoğu 2. telde yürür, boş 1. tel aralarda çınlar. 38. ölçüde el yedinci perdeye tırmanır, sona kadar o dolayda kalır; bu çıkışı önce yalnız sol elle çalış.',
    abc: String.raw`X:1
T:Bach · Prelüd (Çello Süiti No. 1, BWV 1007)
C:Johann Sebastian Bach (1685–1750)
M:4/4
L:1/16
Q:1/4=69
%%score (M B)
V:M clef=treble stem=up
V:B clef=treble stem=down
K:D
% Kaynak: J. S. Bach, Suite No. 1 BWV 1007, Prélude; dizgi MuseScore 1031651 (PDMX arşivi), CC0 1.0. Tamamı.
% Gitara bizim uyarlamamız: çello partisi sol majörden re majöre aktarıldı (duyulan sesi beşli yukarıda), nota eklenmedi ve çıkarılmadı.
% Alttaki seste yalnız bas notaları daha uzun tutulur; çello partisinde hepsi onaltılıktır. Çellonun yay bağları yazılmadı. Tel seçimi bizimdir.
% 26. ölçünün onuncu notasında bir dizgi (Mutopia 517) bizdekinden yarım ses pes yazar; Anna Magdalena Bach’ın el yazmasında o notanın önünde bemol yoktur, el yazmasına uyuldu.
[V:M] xAfe fAfA xAfe fAfA | xBgf gBgB xBgf gBgB | xcgf gcgc xcgf gcgc | xdfe fdfd xdfe fdfc |
[V:B] D8 D8 | D8 D8 | D8 D8 | D8 D8 |
[V:M] xBfe fdcd Bdcd FA^GF | xded eded xded eded | cea^g aede cede AcBA | xFdc dFdF xFdc dFdF |
[V:B] D8 x8 | ^G8 G8 | x16 | B,8 B,8 |
[V:M] x^GAB AGFE dcBa ^gfed | cBAa eace ABce dcBA | ^dA=cB cAdA fAcB cAdA | GBef geBA GBef gecB |
[V:B] B,8 x8 | x16 | x16 | x16 |
[V:M] ^AcAc ecec AcAc ecec | dcBd cdec dcBA GFED | xGAG AGAG xGAG AGAG | xF=cB cFcF xFcB cFcF |
[V:B] x16 | x16 | C8 C8 | D8 D8 |
[V:M] xGBA BGBG xGBA BGBG | xcgf gcgc xcgf gcgc | xAfe fdcB AGFE DCB,A, | xEBc dBcd xEBc dBcd |
[V:B] D8 D8 | D8 D8 | D8 x8 | ^G,8 G,8 |
[V:M] xEAB cABc xEAB cABc | xEAc e^g!fermata!a2- aEFG ABcd | ecAB cdef gecd efga | _ba^ga a=gfg gecB AEFG |
[V:B] G,8 G,8 | G,8 x8 | x16 | x16 |
[V:M] xEAc efge fdAG FDEF | xDFA defd ^gfe=f fe^de | edcd dB^GF EGBd e^gag | aecB ceAc EA^GF EDCB, |
[V:B] A,8 x8 | A,8 x8 | x16 | x16 |
[V:M] x2gf edcB Agfe dcBA | Gfed cBAG Fedc BAGF | EdcB ceAe Bece deBe | ceAe deBe ceAe deBe |
[V:B] A,8 x8 | x16 | x16 | x16 |
[V:M] ceAe Bece !s3!de!s2!ee !s2!fe!s4!Ae | !s2!ee!s2!fe !s2!ge!s4!Ae !s2!fe!s2!ge !s2!a!s1!e!s2!fe | !s2!ge!s2!fe !s2!g!s1!e!s2!ee !s2!fe!s2!ee !s2!fe!s3!de | !s2!ee!s3!de !s2!ee!s3!ce !s3!de!s3!ce !s3!deBe |
[V:B] x16 | x16 | x16 | x16 |
[V:M] ceAB =cA^cA dA^dA eA=fA | fAgA ^gAaA _bA=bA =c'A^c'A | d'fAf d'fd'f d'fAf d'fd'f | d'!s3!eA!s3!e d'!s3!ed'!s3!e d'!s3!eA!s3!e d'!s3!ed'!s3!e |
[V:B] x16 | x16 | x16 | x16 |
[V:M] c'!s2!g!s4!A!s2!g c'!s2!gc'!s2!g c'!s2!g!s4!A!s2!g c'!s2!gc'!s2!g | !fermata![!s4!D!s2!f!s1!d']16 |]
[V:B] x16 | x16 |]
`
  });

  add({
    id: 'gitar-sanz-canarios',
    group: 'Zor parçalar',
    title: 'Sanz · Canarios',
    tip: 'Vuruş yer değiştirir: çoğu ölçü iki büyük vuruştur, 9. ölçü gibi duraklar ise üç dörtlük gibi sayılır. 37. ölçüden 49. ölçüye kadar başparmak yalnız boş telleri çalar, sol el üstteki tellerde kayar; o ölçüleri önce sol el olmadan dene.',
    abc: String.raw`X:1
T:Sanz · Canarios
C:Gaspar Sanz (1640–1710)
M:6/8
L:1/8
Q:3/8=92
%%score (M B)
V:M clef=treble stem=up
V:B clef=treble stem=down
K:D
% Kaynak: G. Sanz, Instrucción de música sobre la guitarra española, Zaragoza 1674, Libro I, levha 8; 1697 baskısının taraması (archive.org instrucciondemus0000sanz). Tabulaturdan kendimiz yazdık.
% Tabulatur yalnız teli, perdeyi ve vuruş anını verir; notaların ne kadar tutulduğu ve seslere bölünmesi bizim okumamızdır. Beş çift telli gitar için yazılmıştır, 6. tel hiç çalınmaz.
% O gitarda 4. ve 5. teller ince de takılırdı: ezginin bu tellere geçtiği 21, 22, 23, 25 ve 27. ölçülerde (baştaki eksik ölçü sayılmadan) o notalar bir oktav yukarıda, ezginin yanında yazıldı; öteki yerlerde bas olarak bugünkü sesinde.
% Baskıda 54. ölçünün ritim işaretleri ölçüyü doldurmaz: iki akor baskıdaki gibi dörtlük ve sekizlik, son nota noktalı dörtlük yazıldı. 16, 18, 26 ve 52. ölçülerin son notası, 24 ve 28. ölçülerdeki gibi dörtlüktür.
% Ezginin büyük bölümü dört gitar için başka bir düzenlemeyle (MuseScore 5843043, PDMX arşivi, CC0) karşılaştırıldı: ortak cümleler aynı.
% T işareti tril olarak yazıldı. Titretme işaretleri (yıldız), parmak noktaları ve bölümleri ayıran çift çizgiler alınmadı.
[V:M] d e | fef gfg | [df]3 edc | Bcd !trill!edc | d3 fgf |
[V:B] x2 | D3 B3 | x2D x3 | G3 A,3 | x2D D3 |
[V:M] efe ded | cdc AGA | Bcd efg | f2 d2 a2 |
[V:B] C3 B,3 | A,3 F3 | G3 A,3 | D4 xD |
[V:M] b2b c'2c' | d'2 d'2 f2 | g2g a2a | f2 d2 A2 |
[V:B] xGx xA,x | !s5!F4 xA, | xB,x xCx | D4 xF |
[V:M] !s3!B2!s3!B !s3!c2!s3!c | [!s3!d!s2!f]4 a2 | g2g e2e | d2 d2 a2 |
[V:B] x!s4!Gx x!s4!Ax | x2 D2 xA, | xB,x xCx | D4 x2 |
[V:M] (fga) (efg) | d4 d'2 | (bc'd') e3 | d2d dcB |
[V:B] D3 A,3 | x2 D2 x2 | [GB]3 (!s5!A,B,C) | D3 D3 |
[V:M] ABA GAG | fed agf | xfe ABc | d2 d2 a2 |
[V:B] x6 | x6 | G2x x3 | D4 x2 |
[V:M] dcd efe | f2 d2 e2 | f2f edc | d2 d2 d'2 |
[V:B] x6 | D4 A,2 | xGx x3 | D4 x2 |
[V:M] b2b c'2c' | d'2 d'2 A2 | G2G A2A | F3 fgf |
[V:B] xGx xA,x | !s5!F4 x2 | xB,x xCx | !s5!D2D D3 |
[V:M] efe ^gfg | aga aga | bab c'bc' | d'2d' z3 |
[V:B] C3 E3 | A,3 D3 | G3 A,3 | D3 A,DA, |
[V:M] [!s2!fd']2[!s2!fd'] [!s2!gd']2[!s2!gd'] | [!s2!fd']3 z3 | [!s2!fd']2[!s2!fd'] [!s2!ac']2[!s2!ac'] | [!s2!fd']3 z3 |
[V:B] xDx xGx | x2D A,DA, | xDx xA,x | x2D A,DA, |
[V:M] [!s2!fd']2[!s2!fd'] [!s2!ac']2[!s2!ac'] | [!s2!gb]2[!s2!gb] [!s2!fa]2[!s2!fa] | [!s2!eg]2[!s2!eg] [ca]2[ca] | [df]3 z3 |
[V:B] xDx xA,x | xGx xDx | xDx xA,x | x2D A,DA, |
[V:M] [!s3!d!s2!f]2[!s3!d!s2!f] [!s3!c!s2!e]2[!s3!c!s2!e] | [!s3!Bd]2[!s3!Bd] [Ac]2[Ac] | [GB]2[GB] [!s4!A!s3!c]2[!s4!A!s3!c] | [!s3!d!s2!f]3 z3 |
[V:B] xDx xA,x | xDx xA,x | xDx xA,x | x2D A,DA, |
[V:M] d'b=c' b!s2!a!s2!g | !s2!f2 !s3!d2 e2 | fgf edc | d4 a2 |
[V:B] x6 | x4 A,2 | D3 A,3 | x2 D2 x2 |
[V:M] dcd efg | [A,DAdf]2[A,DAdf] d'3 | bc'd' c'd'c' | d'3 z3 |
[V:B] D6 | x6 | G3 A,3 | x2D A,DA, |
[V:M] d'c'd' c'd'c' | bc'b aba | bab aga | f2d z3 |]
[V:B] D3 A,3 | G3 A,3 | G3 A,3 | D3 x3 |]
`
  });

  add({
    id: 'gitar-tarrega-marieta',
    group: 'Zor parçalar',
    title: 'Tárrega · Marieta (mazurka)',
    tip: 'Ağır bir mazurka: noktalı ritmi aceleye getirme, vurgulu uzun notaya yer aç. Ezgi önce ince, sonra kalın tellerdedir; orada üstteki akorları hafif çal. 9. ölçüdeki ince Mi (1. tel, 12. perde) ile 17. ölçüdeki ince La (4. tel, 7. perde; resimde 1. telin 5. perdesi görünür) flajöledir: parmağın tele yalnız dokunur.',
    abc: String.raw`X:1
T:Tárrega · Marieta (mazurka)
C:Francisco Tárrega (1852–1909)
M:3/4
L:1/8
Q:1/4=84
%%score (M A B)
V:M clef=treble stem=up
V:A clef=treble stem=down
V:B clef=treble stem=down
K:Am
% Kaynak: F. Tárrega, ¡Marieta! Mazurka para guitarra, Antich y Tena, Valencia (A. y T. 393); Boije koleksiyonu no. 829. Doğrudan eski baskıdan yazıldı; baskıda "Lento", orta bölümde "più mosso".
% Parmak ve tel numaraları baskıdaki gibi (Tárrega’nın kendi parmakları); baskıda işareti olmayan yinelemelerde aynı teller yazıldı.
% Flajöleler (baskıda "ar.") duyulan sesle yazıldı: 8. ölçüde mi (1. tel, 12. perde), 16. ölçüde la (4. tel, 7. perde).
% Baskıdaki kayma (glissando) çizgileri ve küçük varış notaları yazılmadı; iki nota aynı anda yazılı olduğunda bir kez, uzun tutan seste durur.
% Sondaki "à la % hasta Fin" (ilk bölüme dönüş) açılarak yazıldı. Orta bölümün donanımı (la majör) notaların önündeki işaretlerle yazıldı.
[V:M] !1!!s2!e3/2!2!!s2!f/ | !p!!>!!2!!s2!f2-f3/2!s2!e/ !s2!e3/2!1!^d/ | !>!!1!^d4 {^def}!>!!s2!e3/2!4!c'/ | !4!c'3!4!b [!3!!s3!d!2!^a]!4!b | !>!!4!e'2-e'3/2!3!!s2!a/ !3!!s2!a3/2!4!!s2!_b/ |
[V:A] x2 | z2 [!s4!A!s3!c]2 [!s4!A!s3!c]3/2x/ | z2 [!3!!s4!A!2!!s3!c]2 x2 | z2 [!1!!s3!B!2!!s2!e]2 x2 | z2 [!2!!s4!c!1!!s3!e]2 [!2!!s4!c!1!!s3!e]2 |
[V:B] x2 | A,6 | A,6 | !1!^G,4 E,2 | A,6 |
[V:M] !4!!s2!_b4 {^ga_b}!>!!2!!s2!a3/2!2!^c/ | e2-e!4!d !2!AB | !1!c(!4!d/4!1!c/4B/4!1!c/4 !4!d!1!c) BA | z/!1!E/B/e/ e'2 !3!!s5!E3/2!4!!s5!F/ |
[V:A] z2 [!3!!s4!^c!1!!s3!e]2 x2 | z2 !2!A2 x2 | x6 | x6 |
[V:B] !2!!s5!G4 x2 | !3!F4 [!1!F,D]2 | [E,!2!E]4 [!3!^F,!2!^D]2 | !3!^G,2 x4 |
[V:M] z2 [!3!!s4!A!1!!s3!c]2 [!s4!A!s3!c]2 | z2 [!3!!s4!A!1!!s3!c!4!!s2!^f]2 z2 | z2 [e!3!!s2!^g]2 [e!s2!g]2 | z2 [e!1!!s2!c']2 z2 |
[V:A] !>!!4!!s5!F7/2!2!!s5!E/ !s5!E3/2!2!!s5!^D/ | !>!!2!!s5!^D4 {^DEF}!>!!2!!s5!E3/2!4!!s4!c/ | !4!!s4!c3!2!!s4!B !1!!s4!^A!2!!s4!B | !2!!s4!e4 !2!!s4!A3/2!2!!s4!_B/ |
[V:B] !1!!s6!A,6 | !1!!s6!A,4 x2 | E,4 E,2 | A,4 x2 |
[V:M] z2 [e!1!!s2!g]2 z2 | z2 [!4!!s4!A!2!!s2!f]2 [!3!F!4!d]2 | e4 !1!^G2 | A2 a2 z2 |
[V:A] !2!!s4!_B4 {^GA_B}!2!!s4!A3/2!1!^C/ | !3!!s5!E3!1!!s5!D !2!C!1!B, | [!2!C!1!A]2 {B,CD}!2!C2 [!2!B,D]2 | [CE]2 x4 |
[V:B] !3!!s6!^C4 x2 | x6 | E,4 E,2 | !s6!A,2 A,2 x2 |
% Orta bölüm (la majör, biraz daha hızlı)
[V:M] z[!2!!s3!^c!s2!e]/!s2!e/ [!2!!s3!d!4!!s2!^f]2 {b^c'}!>![!s2!f!1!b]2 | z[!s3!^c!s2!e]/!s2!e/ [!s3!d!s2!^f]2 {d'e'}!>![!2!!s3!f!1!d']2 | (3!2!!s2!a(!4!e'e) (3!s2!^f(^c'b) (3!s2!f(!1!b!4!!s2!a) | (3!4!!s2!^g!1!b!s2!g e2 z2 |
[V:A] x4 !s4!A2 | x4 B2 | !3!!s4!^c2 !s3!d2 !s3!^d2 | !3!!s3!e2 (3z(!3!!s5!^F!1!!s5!E) (3!4!!s6!D!3!!s6!^C!1!!s6!B, |
[V:B] !f![!1!!s6!A,!3!!s5!E]4 A,2 | [!s6!A,!s5!E]4 A,2 | x6 | x6 |
[V:M] z[!2!!s3!^c!s2!e]/!s2!e/ [!2!!s3!d!4!!s2!^f]2 {b^c'}!>![!s2!f!1!b]2 | z[!s3!^c!s2!e]/a/ [!s3!d!s2!^f]2 {d'e'}(3[!s3!f!1!d']!3!e'!4!^f' | (3(!4!e'!1!^c')!2!!s2!a (3e!2!^c!1!A (3!3!^F{e}!2!d!1!^G | [EA]2 [^ca]2 z2 |
[V:A] x4 !s4!A2 | x4 !f!B2 | x6 | x6 |
[V:B] !f![!1!!s6!A,!3!!s5!E]4 A,2 | [!s6!A,!s5!E]4 D2 | E,4 !p!E,2 | [!s6!A,^C]2 [A,E]2 x2 |
[V:M] z[!2!!s3!^c!s2!e]/!s2!e/ [!2!!s3!d!4!!s2!^f]2 {b^c'}!>![!s2!f!1!b]2 | z[!s3!^c!s2!e]/!s2!e/ [!s3!d!s2!^f]2 {d'e'}!>![!2!!s3!f!1!d']2 | (3!2!!s2!a(!4!e'e) (3!s2!^f(^c'b) (3!s2!f(!1!b!4!!s2!a) | (3!4!!s2!^g!1!b!s2!g e2 z2 |
[V:A] x4 !s4!A2 | x4 B2 | !3!!s4!^c2 !s3!d2 !s3!^d2 | !3!!s3!e2 (3z(!3!!s5!^F!1!!s5!E) (3!4!!s6!D!3!!s6!^C!1!!s6!B, |
[V:B] !f![!1!!s6!A,!3!!s5!E]4 A,2 | [!s6!A,!s5!E]4 A,2 | x6 | x6 |
[V:M] z[!2!!s3!^c!s2!e]/!s2!e/ [!2!!s3!d!4!!s2!^f]2 {b^c'}!>![!s2!f!1!b]2 | z[!s3!^c!s2!e]/a/ [!s3!d!s2!^f]2 {d'e'}(3[!s3!f!1!d']!3!e'!4!^f' | (3(!4!e'!1!^c')!2!!s2!a (3e!2!^c!1!A (3!3!^F{e}!2!d!1!^G | [EA]2 z2 !1!!s2!e3/2!2!!s2!f/ |
[V:A] x4 !s4!A2 | x4 !f!B2 | x6 | x6 |
[V:B] !f![!1!!s6!A,!3!!s5!E]4 A,2 | [!s6!A,!s5!E]4 D2 | E,4 !p!E,2 | [!s6!A,^C]2 x4 |
% İlk bölüm bir kez daha, "Fin"e kadar
[V:M] !p!!>!!2!!s2!f2-f3/2!s2!e/ !s2!e3/2!1!^d/ | !>!!1!^d4 {^def}!>!!s2!e3/2!4!c'/ | !4!c'3!4!b [!3!!s3!d!2!^a]!4!b | !>!!4!e'2-e'3/2!3!!s2!a/ !3!!s2!a3/2!4!!s2!_b/ |
[V:A] z2 [!s4!A!s3!c]2 [!s4!A!s3!c]3/2x/ | z2 [!3!!s4!A!2!!s3!c]2 x2 | z2 [!1!!s3!B!2!!s2!e]2 x2 | z2 [!2!!s4!c!1!!s3!e]2 [!2!!s4!c!1!!s3!e]2 |
[V:B] A,6 | A,6 | !1!^G,4 E,2 | A,6 |
[V:M] !4!!s2!_b4 {^ga_b}!>!!2!!s2!a3/2!2!^c/ | e2-e!4!d !2!AB | !1!c(!4!d/4!1!c/4B/4!1!c/4 !4!d!1!c) BA | z/!1!E/B/e/ e'2 !3!!s5!E3/2!4!!s5!F/ |
[V:A] z2 [!3!!s4!^c!1!!s3!e]2 x2 | z2 !2!A2 x2 | x6 | x6 |
[V:B] !2!!s5!G4 x2 | !3!F4 [!1!F,D]2 | [E,!2!E]4 [!3!^F,!2!^D]2 | !3!^G,2 x4 |
[V:M] z2 [!3!!s4!A!1!!s3!c]2 [!s4!A!s3!c]2 | z2 [!3!!s4!A!1!!s3!c!4!!s2!^f]2 z2 | z2 [e!3!!s2!^g]2 [e!s2!g]2 | z2 [e!1!!s2!c']2 z2 |
[V:A] !>!!4!!s5!F7/2!2!!s5!E/ !s5!E3/2!2!!s5!^D/ | !>!!2!!s5!^D4 {^DEF}!>!!2!!s5!E3/2!4!!s4!c/ | !4!!s4!c3!2!!s4!B !1!!s4!^A!2!!s4!B | !2!!s4!e4 !2!!s4!A3/2!2!!s4!_B/ |
[V:B] !1!!s6!A,6 | !1!!s6!A,4 x2 | E,4 E,2 | A,4 x2 |
[V:M] z2 [e!1!!s2!g]2 z2 | z2 [!4!!s4!A!2!!s2!f]2 [!3!F!4!d]2 | e4 !1!^G2 | A2 a2 z2 |]
[V:A] !2!!s4!_B4 {^GA_B}!2!!s4!A3/2!1!^C/ | !3!!s5!E3!1!!s5!D !2!C!1!B, | [!2!C!1!A]2 {B,CD}!2!C2 [!2!B,D]2 | [CE]2 x4 |]
[V:B] !3!!s6!^C4 x2 | x6 | E,4 E,2 | !s6!A,2 A,2 x2 |]
`
  });

  add({
    id: 'gitar-tarrega-gran-vals',
    group: 'Zor parçalar',
    title: 'Tárrega · Büyük Vals (Gran Vals)',
    tip: 'İlk vuruşta bası çal ve ezgiyi tut, ikinci ve üçüncü vuruştaki akorları hafif çal; ezgi üstte kesilmeden sürsün. İnen sekizliklerle başlayan cümleyi tanıyacaksın: Nokia telefonlarının ünlü zil sesi bu valsten alındı. Ezgi sık sık yükseğe çıkar, elini yeni yerine ölçü başında taşı.',
    abc: String.raw`X:1
T:Tárrega · Büyük Vals (Gran Vals)
C:Francisco Tárrega (1852–1909)
M:3/4
L:1/8
Q:1/4=160
%%score (M A B)
V:M clef=treble stem=up
V:A clef=treble stem=down
V:B clef=treble stem=down
K:A
% Kaynak: F. Tárrega, Gran Vals para guitarra, Antich y Tena, Valencia (A. y T. 360); Boije koleksiyonu no. 828. Doğrudan eski baskıdan, tamamı yazıldı.
% Parmak ve tel numaraları baskıdaki gibi (Tárrega’nın kendi parmakları); baskının barre verdiği yerlerde (2., 4., 5., 7. ve 9. perde) teller ona göre yazıldı.
% 16. ölçüdeki kalın la baskıda 7. perdede flajöle istenir; burada boş 5. tel olarak yazıldı. Kayma çizgileri ve küçük varış notaları yazılmadı.
% Baştaki vals geri geldiğinde 10. ölçü: baskı 2. perde barresinden do diyeze kayar; kayma yazılmadığı için bu ölçü 7. perdede yazıldı.
% Orta bölümlerin donanımı (mi majör, si majör, mi majör) notaların önündeki işaretlerle yazıldı.
[V:M] !1!!s2!e2 | !s2!e6 | !4!!s2!f6 | f6 | g6 |
[V:A] x2 | z2 [!s4!A!s3!c]2 [!s4!A!s3!c]2 | z2 [!s4!A!s3!c]2 [!s4!A!s3!c]2 | z2 [Ac]2 [Ac]2 | z2 [Ac]2 [Ac]2 |
[V:B] x2 | A,6 | E,6 | A,6 | E,6 |
[V:M] g4 a2 | a4 g2 | {g}f6 | z6 |
[V:A] z2 [Ac]2 [Ac]2 | z2 [Ac]2 [Ac]2 | z2 [!s3!Bd]2 [!s3!Bd]2 | x6 |
[V:B] A,6 | E,6 | B,6 | !1!B,2 !3!C2 !4!!s5!D2 |
[V:M] f6 | g4 a2 | c'6 | b6 |
[V:A] z2 [!s3!Bd]2 [!s3!Bd]2 | z2 [!s3!Bd]2 [!s3!Bd]2 | z2 [!s3!d!s2!g]2 [!s3!d!s2!g]2 | z2 [!s3!d!s2!g]2 [!s3!d!s2!g]2 |
[V:B] E,6 | B,6 | E,6 | !s5!E6 |
[V:M] (!4!e'!2!d') !3!!s3!f2 !1!!s2!g2 | (c'b) !s3!d2 !s3!e2 | (ba) !s3!c2 !s2!e2 | z4 !s2!e2 |
[V:A] x6 | x6 | x6 | x6 |
[V:B] E,6 | E,6 | A,6 | !fermata!A,6 |
[V:M] !s2!e6 | !s2!f6 | f6 | g6 |
[V:A] z2 [!s4!A!s3!c]2 [!s4!A!s3!c]2 | z2 [!s4!A!s3!c]2 [!s4!A!s3!c]2 | z2 [Ac]2 [Ac]2 | z2 [Ac]2 [Ac]2 |
[V:B] A,6 | E,6 | A,6 | E,6 |
[V:M] g6 | a6 | !4!e'6 | !1!d'6 |
[V:A] z2 [Ac]2 [Ac]2 | z2 [Ac]2 [Ac]2 | z2 [!s3!f!s2!b]2 [!s3!f!s2!b]2 | z2 [!s3!f!s2!b]2 [!s3!f!s2!b]2 |
[V:B] A,6 | A,6 | D6 | D6 |
[V:M] !s2!f6 | d'6 | c'6 | !s2!e6 |
[V:A] z2 [!s4!B!s3!d]2 [!s4!B!s3!d]2 | z2 [!s3!=f!s2!a]2 [!s3!=f!s2!a]2 | z2 [!s3!e!s2!a]2 [!s3!e!s2!a]2 | z2 [!s4!A!s3!c]2 [!s4!A!s3!c]2 |
[V:B] !s6!B,6 | D6 | !s5!E6 | E,6 |
[V:M] !s2!f6 | b6 | [!s3!c!s2!ea]6- | [cea]2 (e'^d') (f'e') |
[V:A] z2 [!s4!B!s3!^d]2 [!s4!B!s3!d]2 | z2 [!s3!=d!s2!g]2 [!s3!d!s2!g]2 | x6 | x6 |
[V:B] E,6 | !s5!E6 | A,2 !s5!E2 !s6!C2 | A,2 z4 |
% İkinci bölüm (mi majör)
[V:M] |: {c'^d'}!1!c'2 [!s2!gb]2 [!s3!e!s2!gb]2 | zB (eg) (eg) | {ab}a2 [!s3!B^d]2 [!s3!Bd]2 | z2 (!4!f'!2!^d') (!3!e'!1!c') |
[V:A] |: x6 | x6 | x6 | x6 |
[V:B] |: E,6 | E,4 z2 | F6 | !s4!B4 z2 |
[V:M] e'2 [!s4!B!s2!a^d']2 [!s4!B!s2!ad']2 | z2 (^d'b) (c'!s2!a) | {c'^d'}c'2 [!s2!gb]2 [!s3!e!s2!gb]2 | z2 (e'^d') (f'e') |
[V:A] x6 | x6 | x6 | x6 |
[V:B] !s5!F6 | !s6!B,6 | E,6 | E,6 |
[V:M] {c'^d'}c'2 [!s2!gb]2 [!s3!e!s2!gb]2 | zE GB !4!!s2!e!4!!s2!b | !s2!b2 [FAc]2 [FAc]2 | z!1!F !3!!s4!G!4!!s4!A !1!!s3!B!1!!s3!c |
[V:A] x6 | x6 | x6 | x6 |
[V:B] E,6 | E,4 z2 | A,6 | A,4 z2 |
[V:M] {c^d}!s3!c2 [!s4!GBe]2 [!s4!c!s3!ee']2 | [!s4!B!s3!^d^d']2 [!s4!A!s3!cc']2 [FA^d]2 | [1 [GBe]6- | [GBe]2 (e'^d') (f'e') :|
[V:A] x6 | x6 | [1 x6 | x6 :|
[V:B] !2!!s6!B,4 z2 | x4 B,2 | [1 E2 B,2 G,2 | E,4 z2 :|
[V:M] [2 [GBe]6- | [GBe]2 z4 ||
[V:A] [2 x6 | x6 ||
[V:B] [2 E2 B,2 G,2 | E,2 z4 ||
% Üçüncü bölüm (si majör)
[V:M] |: z2 [^df]2 [df]2 | z2 [^df]2 [df]2 | z2 [cf]2 [cf]2 | c6 |
[V:A] |: F6 | !s3!B6 | ^A6 | z2 !s4!G2 F2 |
[V:B] |: B,6 | F,6 | C6 | F,6 |
[V:M] z2 [^df]2 [df]2 | z2 [^df]2 [df]2 | {^AB}^A2 ^^G2 ^A2 | z2 g2 f2 |
[V:A] F6 | !s3!B6 | x6 | !s2!e6 |
[V:B] B,6 | F,6 | C6 | F,6 |
[V:M] ^d6 | ^d6 | ^d6 | ^a4 g2 |
[V:A] z2 [F!s3!B]2 [F!s3!B]2 | z2 [!s4!^^F!s3!c]2 [!s4!^^F!s3!c]2 | z2 [!s4!G!s3!B]2 [!s4!G!s3!B]2 | z2 [!s3!c!s2!e]2 [!s3!c!s2!e]2 |
[V:B] B,6 | !s6!^A,6 | G,6 | E,6 |
[V:M] [^df]2 B2 !s2!e2 | ^d4 [^Ac]2 | [1 B6- | B2 z4 :|
[V:A] F2 !1!^D2 !s4!G2 | F2 ^E2 =E2 | [1 [!s5!^DF]2 F2 !s5!^D2 | x6 :|
[V:B] F,2 z4 | F,4 F,2 | [1 !s6!B,6- | B,2 z4 :|
[V:M] [2 B6- | B2 z2 b2 ||
[V:A] [2 [!s5!^DF]2 F2 !s5!^D2 | x6 ||
[V:B] [2 !s6!B,2 x4 | !s6!B,2 z4 ||
% Dördüncü bölüm (mi majör)
[V:M] |: b6 | b6 | b6 | z2 ^d'e' ^e'f' |
[V:A] |: z2 !s2!g2 !s2!g2 | z2 !s2!g2 !s2!g2 | z2 !s2!a2 !s2!a2 | x6 |
[V:B] |: !s3!e6 | !s4!B6 | !s3!f6 | B6 |
[V:M] (e'^d') [!s4!B!s2!a]2 [!s4!B!s2!a]2 | z2 (f^d) (!4!!s2!e!1!c) | (!4!!s2!e!3!^d) !1!G2 G2 | z4 b2 |
[V:A] x6 | x6 | x4 E2 | x6 |
[V:B] !s5!F6 | B,6 | E,4 x2 | !fermata!!4!!s6!B,4 z2 |
[V:M] b6 | b6 | b6 | z2 ^d'e' ^e'f' |
[V:A] z2 !s2!g2 !s2!g2 | z2 !s2!g2 !s2!g2 | z2 !s2!a2 !s2!a2 | x6 |
[V:B] !s3!e6 | !s4!B6 | !s3!f6 | B6 |
[V:M] (e'^d') [!s4!B!s2!a]2 [!s4!B!s2!a]2 | (c'b) [!s4!A!s3!^d]2 [!s4!A!s3!d]2 | [1 [GBe]6- | [GBe]2 z2 b2 :|
[V:A] x6 | x6 | [1 x6 | x6 :|
[V:B] !s5!F6 | !s6!B,6 | [1 E2 B,2 G,2 | E,2 z4 :|
[V:M] [2 [GBe]6- | [GBe]2 z2 !s2!e2 ||
[V:A] [2 x6 | x6 ||
[V:B] [2 E2 B,2 G,2 | E,2 z4 ||
% Baştaki vals geri gelir (la majör)
[V:M] !s2!e6 | !4!!s2!f6 | f6 | g6 |
[V:A] z2 [!s4!A!s3!c]2 [!s4!A!s3!c]2 | z2 [!s4!A!s3!c]2 [!s4!A!s3!c]2 | z2 [Ac]2 [Ac]2 | z2 [Ac]2 [Ac]2 |
[V:B] A,6 | E,6 | A,6 | E,6 |
[V:M] g4 a2 | a4 g2 | {g}f6 | z6 |
[V:A] z2 [Ac]2 [Ac]2 | z2 [Ac]2 [Ac]2 | z2 [!s3!Bd]2 [!s3!Bd]2 | x6 |
[V:B] A,6 | E,6 | B,6 | !1!B,2 !3!C2 !4!!s5!D2 |
[V:M] f6 | !s2!g4 c'2 | c'6 | b6 |
[V:A] z2 [!s3!Bd]2 [!s3!Bd]2 | z2 [!s4!B!s3!d]2 [!s4!B!s3!d]2 | z2 [!s3!d!s2!g]2 [!s3!d!s2!g]2 | z2 [!s3!d!s2!g]2 [!s3!d!s2!g]2 |
[V:B] E,6 | !s6!B,6 | E,6 | !s5!E6 |
[V:M] (!4!e'!2!d') !3!!s3!f2 !1!!s2!g2 | (c'b) !s3!d2 !s3!e2 | (ba) !s3!c2 !s2!e2 | z4 !s2!e2 |
[V:A] x6 | x6 | x6 | x6 |
[V:B] E,6 | E,6 | A,6 | !fermata!A,6 |
[V:M] !s2!e6 | !s2!f6 | f6 | g6 |
[V:A] z2 [!s4!A!s3!c]2 [!s4!A!s3!c]2 | z2 [!s4!A!s3!c]2 [!s4!A!s3!c]2 | z2 [Ac]2 [Ac]2 | z2 [Ac]2 [Ac]2 |
[V:B] A,6 | E,6 | A,6 | E,6 |
[V:M] g6 | a6 | !4!e'6 | !1!d'6 |
[V:A] z2 [Ac]2 [Ac]2 | z2 [Ac]2 [Ac]2 | z2 [!s3!f!s2!b]2 [!s3!f!s2!b]2 | z2 [!s3!f!s2!b]2 [!s3!f!s2!b]2 |
[V:B] A,6 | A,6 | D6 | D6 |
[V:M] !s2!f6 | d'6 | c'6 | !s2!e6 |
[V:A] z2 [!s4!B!s3!d]2 [!s4!B!s3!d]2 | z2 [!s3!=f!s2!a]2 [!s3!=f!s2!a]2 | z2 [!s3!e!s2!a]2 [!s3!e!s2!a]2 | z2 [!s4!A!s3!c]2 [!s4!A!s3!c]2 |
[V:B] !s6!B,6 | D6 | !s5!E6 | E,6 |
[V:M] !s2!f6 | b6 | [!s3!c!s2!ea]6- | [cea]2 z4 |]
[V:A] z2 [!s4!B!s3!^d]2 [!s4!B!s3!d]2 | z2 [!s3!=d!s2!g]2 [!s3!d!s2!g]2 | x6 | x6 |]
[V:B] E,6 | !s5!E6 | A,2 !s5!E2 !s6!C2 | A,2 z4 |]
`
  });

  add({
    id: 'gitar-tarrega-mazurka-sol',
    group: 'Zor parçalar',
    title: 'Tárrega · Mazurka, Sol majör',
    tip: 'Küçük notalar kaymadır: küçük notayı vur, parmağı telden kaldırmadan asıl notaya kaydır. 33–35. ölçülerde ezgi alt sestedir, üstteki ikili sesler hafif kalsın. 38. ve 46. ölçünün sonunda el 1. telin 11. perdesine uzanır; bu ölçüyü önce yavaş çal.',
    abc: String.raw`X:1
T:Tárrega · Mazurka, Sol majör
C:Francisco Tárrega (1852–1909)
M:3/4
L:1/8
Q:1/4=96
%%score (M A B)
V:M clef=treble stem=up
V:A clef=treble stem=down
V:B clef=treble stem=down
K:G
% Kaynak: F. Tárrega, Mazurka (Dr. Santiago Albitos’a ithaf), Orfeo Tracio, Madrid, plaka 1123; archive.org b33393606. Doğrudan eski baskıdan yazıldı, tamamı.
% Parmak ve tel numaraları baskıdaki gibi (Tárrega’nın parmakları); işareti olmayan yerlerde konum yazılarına (Ca. 2, 3, 5, 7, 8) uyan tel yazıldı. İlk bölümün dönüşü baskıda da açık yazılıdır.
% Kaymaların çizgisi yazılmadı, yalnız küçük çıkış notası yazıldı; 9, 13, 41 ve 45. ölçülerde alttaki sesin çıkış notası (9 ve 41’de la, 13 ve 45’te re) da dışarıda kaldı, dizekte üst üste biniyordu. "ritard." ve "a tempo" yazıları alınmadı; baskıda tempo yazısı yoktur.
% 8 ve 40. ölçülerdeki son re baskıda 4. telin 5. perdesinde flajöledir (iki oktav yukarıdan duyulur); burada baskıdaki gibi boş re teli olarak yazıldı.
% 20 ve 28. ölçülerde la diyez baskıda ölçü boyunca yazılıdır; aynı telde do diyez çalındığı için dörtlük yazıldı. 22 ve 30. ölçülerin son iki notası baskıda 2. teldedir (16. ve 12. perde); uygulama 15 perde bildiği için 1. telde yazıldı.
[V:M] |: [Dc]3/2[^Dc]/ [Ec]2 [!s5!=DFd]2 | [!4!!s5!E!3!!s3!c][!3!!s5!D!2!!s3!B] {Bc}[!s5!D!s3!B]3/2[!s5!^C!s3!^A]/ [!s5!D!s3!B]2 | z!s2!g c'[!2!!s3!e!1!!s2!g] [!3!!s3!d!4!!s2!f][!3!!s3!c!4!!s2!e] | [!3!!s3!c!4!!s2!e][!s3!Bd] {de}[!s3!Bd][!s3!^Ad] [!s3!Bd]2 |
[V:A] |: x6 | x6 | x!s3!e2x x2 | x2 !s4!G4 |
[V:B] |: A,4 x2 | !1!G,4 x2 | {G,}!s6!C3 x3 | G,6 |
[V:M] {^g}be [!s3!de]!1!!s2!e {e=f=g}!s2!=f!s2!e | c'3/2b/ a2 zg | !<(!f2!<)! !>(!e2 [!s3!cd]2!>)! | [^A!s2!e]2 [!s3!Bd]2 x2 |
[V:A] x2 !s4!^Gx x2 | x2 [!s3!c!s2!e]2 !s2!e2 | (A/^A/!s3!B/!s3!c/- c2) x2 | z!s5!^C !s5!D2 x2 |
[V:B] E,4 x2 | A,4 C2 | D2 DE FD | G,4 D2- |
[V:M] {c}!1!d3/2!2!^d/ [!3!!s3!c!4!!s2!e]2 [!3!!s3!c!1!f]2 | [!s3!ca][!s3!Bg] {ga}[!s3!Bdg][!1!^A!s2!f] [!s3!Bdg]2 | z[!s3!e!s2!g] [!s3!e!s2!ge'][!2!!s3!e!1!!s2!g] [!3!!s3!d!4!!s2!f][!3!!s3!c!4!!s2!e] | [!3!!s3!c!4!!s2!e][!s3!Bd] {de}[!s3!Bd][!s3!^Ad] [!s3!Bd]2 |
[V:A] !3!!s3!c3/2!3!!s3!c/ x4 | x6 | x2 !s4!c2 x2 | x2 !s4!G4 |
[V:B] D4 D2 | G,4 x2 | {G,}!s6!C3 x3 | G,4 x2 |
[V:M] {d'=f'}d'e {=f}!2!!s2!^g!4!d' [!3!!s3!e!2!c'][!s3!db] | [!s3!db][!s3!ca] {ab}[!s3!ca][!s3!B^g] [!3!!s3!c!4!a]2 | z{g}b [!s3!Bg][!s3!Bd] [^A^ce][=A=cf] | [Bg]4 x2 :|
[V:A] x2 !3!!s3!=f2 x2 | x6 | x6 | x6 :|
[V:B] E,4 x2 | A,4 !1!C2 | D4 D2 | G2 G,2 z2 :|
% Orta bölüm
[V:M] z2 [e!1!!s2!f]2 [!s3!^d!s2!f]2 | z2 [!s3!e!s2!g]2 [!s3!e!s2!g]2 | z2 [!s2!fa]z z2 | ze !s4!^ce !s3!d2 |
[V:A] !4!!s4!c3!3!!s4!B !s4!A{c}!s4!B | !s5!E!s5!F !s5!G!s4!A !s4!B!s3!e | !s3!d3{A}!3!!s4!c !2!!s4!B!1!!s4!^A | !s4!^A2 x2 B2 |
[V:B] A,4 !s6!B,2 | E,4 x2 | !s5!D6 | !s5!G4 x2 |
[V:M] g3f !s2!^ef | !s2!e!s2!^d !s2!^^c!s2!^d !4!^d'!1!b | !2!!s2!g3!s2!f [!s3!^c!s2!e]!s2!f | [G!s2!e][Fd] {de}[Fd][^E^c] [Fd]2 |
[V:A] z2 [^A^c]2 ^A2 | x6 | z2 [!s4!B!s3!d]2 !s4!G2 | x6 |
[V:B] F,6 | [B,F]6 | E,4 A,2 | !s5!D4 x2 |
[V:M] z2 [e!1!!s2!f]2 [!s3!^d!s2!f]2 | z2 [!s3!e!s2!g]2 [!s3!e!s2!g]2 | z2 [!s2!fa]z z2 | ze !s4!^ce !s3!d2 |
[V:A] !4!!s4!c3!3!!s4!B !s4!A{c}!s4!B | !s5!E!s5!F !s5!G!s4!A !s4!B!s3!e | !s3!d3{A}!3!!s4!c !2!!s4!B!1!!s4!^A | !s4!^A2 x2 B2 |
[V:B] A,4 !s6!B,2 | E,4 x2 | !s5!D4 x2 | !s5!G4 x2 |
[V:M] g3f !s2!^ef | !s2!e!s2!^d !s2!^^c!s2!^d !4!^d'!1!b | !2!!s2!g3!s2!f [!s3!^c!s2!e]!s2!f | [G!s2!e]3/2[F!s3!cd]/ [F!s3!cd]2 z2 |
[V:A] z2 [^A^c]2 ^A2 | x6 | z2 [!3!!s4!B!1!!s3!d]2 !s4!G2 | x6 |
[V:B] F,6 | [B,F]6 | E,4 A,2 | !s5!D4 D2 |
% İlk bölümün dönüşü
[V:M] [Dc]3/2[^Dc]/ [Ec]2 [Fd]2 | [!4!!s5!E!3!!s3!c][!3!!s5!D!2!!s3!B] {Bc}[!s5!D!s3!B][!s5!^C!s3!^A] [!s5!D!s3!B]2 | z!s2!g c'[!2!!s3!e!1!!s2!g] [!3!!s3!d!4!!s2!f][!3!!s3!c!4!!s2!e] | [!3!!s3!c!4!!s2!e][!s3!Bd] {de}[!s3!Bd][!s3!^Ad] [!s3!Bd]2 |
[V:A] x6 | x6 | x!s3!e2x x2 | x2 !s4!G4 |
[V:B] A,4 !s5!D2 | !1!G,4 x2 | {G,}!s6!C3 x3 | G,4 x2 |
[V:M] {^g}be [!s3!de]!1!!s2!e {e=f=g}!s2!=f!s2!e | c'3/2b/ a2 zg | f2 e2 [!s3!cd]2 | [^A!s2!e]2 [!s3!Bd]2 x2 |
[V:A] x2 !s4!^Gx x2 | x2 [!s3!c!s2!e]2 !s2!e2 | (A/^A/!s3!B/!s3!c/- c2) x2 | z!s5!^C !s5!D2 x2 |
[V:B] E,4 x2 | A,4 C2 | D2 DE FD | G,4 D2- |
[V:M] {c}!1!d!2!^d [!3!!s3!c!4!!s2!e]2 [!3!!s3!c!1!f]2 | [!s3!ca][!s3!Bg] {ga}[!s3!Bdg][!1!^A!s2!f] [!s3!Bdg]2 | z[!s3!e!s2!g] !fermata![!s3!e!s2!ge'][!2!!s3!e!1!!s2!g] [!3!!s3!d!4!!s2!f][!3!!s3!c!4!!s2!e] | [!3!!s3!c!4!!s2!e][!s3!Bd] {de}[!s3!Bd][!s3!^Ad] [!s3!Bd]2 |
[V:A] !3!!s3!c!3!!s3!c x4 | x6 | x2 !s4!c2 x2 | x2 !s4!G4 |
[V:B] D4 D2 | G,4 x2 | {G,}!s6!C3 x3 | G,6 |
[V:M] {d'=f'}d'e {=f}[!s3!=f!s2!^g]!4!d' [!3!!s3!e!2!c'][!s3!db] | [!s3!db][!s3!ca] {ab}[!s3!ca][!s3!B^g] [!3!!s3!c!4!a]2 | z{g}b [!s3!Bg][!s3!Bd] [^A^ce][=A=cf] | [Bg]4 x2 |]
[V:A] x6 | x6 | x6 | x6 |]
[V:B] E,6 | A,4 !1!C2 | D4 D2 | G2 G,2 z2 |]
`
  });

  add({
    id: 'gitar-sor-etut-op6-11',
    group: 'Zor parçalar',
    title: 'Sor · Etüt, Mi minör (Op. 6 No. 11)',
    tip: 'Ezgi çoğunlukla üçlemenin ilk notasıdır: onu belirgin çal, ardından gelen iki nota hafif ve eşit aksın. 58. ölçüde minör majöre döner; do, re ve sol artık diyezdir, elini bu yeni yerlere önce yavaş alıştır.',
    abc: String.raw`X:1
T:Sor · Etüt, Mi minör (Op. 6 No. 11)
C:Fernando Sor (1778–1839)
M:4/4
L:1/8
Q:1/4=88
%%score (M A B)
V:M clef=treble stem=up
V:A clef=treble stem=down
V:B clef=treble stem=down
K:Em
% Kaynak: Mutopia Project (Mutopia-2016/09/17-2134), dizgi Glen Larsen, CC BY-SA 4.0;
% dayandığı baskı: F. Sor, 12 Études, Op. 6, N. Simrock, Berlin (9106); Boije 461. Baskıda "Allegro moderato". Tamamı.
% Dizginin baskıya göre düzeltilen yerleri: 21. ölçünün ikinci vuruşunda sol (dizgide re); 30. ölçünün son notası si (sol); 54. ölçünün üçlemelerinde fa diyez (mi);
% 62. ölçünün son vuruşu mi - sol diyez - si; 70. ölçünün son üç üçlemesi sol diyez ile biter (la); 72. ölçü yalnız mi ile başlar; 81. ölçünün üçüncü vuruşundaki mi bir oktav yukarıda.
% 58. ölçüde donanım baskıdaki gibi dört diyeze (mi majör) döner.
% Baskıda parmak ve tel numarası yoktur; tel işaretleri, kırık akorun notaları ayrı tellerde çınlasın diye bizim seçimimiz.
% Kaynakta aynı anda iki seste birden yazılı notalar burada bir kez, onu uzun tutan seste yazıldı.
% Notalar kaynağın MIDI dosyasıyla ve eski baskının taramasıyla ölçü ölçü karşılaştırıldı.
[V:M] x2 B2 e2 e2 | e2 B2 B2 B2 | x2 B2 e2 g2 | g4 f4 |
[V:A] (3zEG (3zEG (3zEG (3zEG | (3zGB (3zEG (3zEG (3zEG | (3zEG (3zEG (3zEG (3zEG | (3zEA (3cEA (3zEA (3cEA |
[V:B] E,8 | E,8 | E,8 | E,8 |
[V:M] x2 f2 f2 f2 | f2 B2 B2 x2 | x2 f2 g2 f2 | f4 e4 |
[V:A] (3zEA (3zEA (3zEA (3zEA | (3z^DA (3zDA (3zDA (3zDA | (3z^DA (3zDA (3zDA (3zDA | (3zEA (3BEA (3zEG (3BEG |
[V:B] E,8 | F,6 F,2 | B,8 | E,8 |
[V:M] x2 g2 g2 g2 | g2 f2 f4 | x2 a2 a2 a2 | a2 g2 g4 |
[V:A] (3zEB (3zEB (3zEc (3zE^c | (3zAd (3zAd (3zAd (3zAd | (3z!s3!cd (3z!s3!cd (3z!s3!cd (3z!s3!cd | (3z!s3!Bd (3z!s3!Bd (3z!s3!Bd (3z!s3!Bd |
[V:B] E,8 | D6 D2 | F6 F2 | !s4!G6 !s4!G2 |
[V:M] x2 b2 b2 b2 | b2 a2 a4 | x2 g2 g2 g2 | g2 f2 f4 |
[V:A] (3z!s3!Bd (3z!s3!Bd (3z!s3!Bd (3z!s3!Bd | (3z!s3!c!s2!e (3z!s3!c!s2!e (3z!s3!c!s2!e (3z!s3!c!s2!e | (3z_B!s2!e (3zB!s2!e (3zB!s2!e (3zB!s2!e | (3zAd (3zAd (3zAd (3zAd |
[V:B] G,8 | C6 C2 | ^C8 | D6 D2 |
[V:M] x2 f2 f2 f2 | f2 g2 g4 | x2 a2 a2 a2 | ^a2 b2 b4 |
[V:A] (3zAd (3zAd (3zAd (3zAd | (3zGd (3zGd (3zGd (3zGd | (3zD!s3!c (3zD!s3!c (3zD!s3!c (3zD!s3!c | (3zDB (3zDB (3zDB (3zDB |
[V:B] C8 | B,6 B,2 | F,8 | G,6 G,2 |
[V:M] x2 g2 g2 g2 | x2 a2 x2 c'2 | x2 f2 f2 f2 | f2 g2 g4 |
[V:A] (3zGB (3zGB (3zGB (3zGB | (3z!s3!c!s2!e (3z!s3!c!s2!e (3z!s3!c!s2!e (3z!s3!c!s2!e | (3zAc (3zAc (3zAc (3zAc | (3zAc (3zGB (3zGB (3zGB |
[V:B] E,6 E2 | C4 A,4 | D6 ^D2 | E6 E2 |
[V:M] x2 =f2 f2 f2 | =f2 e2 x2 a2 | a2 g2 g2 f2 | g4 x4 |
[V:A] (3z^Gd (3zGd (3zGd (3zGd | (3zAd (3zAc (3z!s3!c!s2!e (3z!s3!c!s2!e | (3z!s3!Bd (3z!s3!Bd (3zAc (3zAc | (3zGB (3zGB (3zGB (3zGB |
[V:B] B,8 | C4 A,4 | D8 | G,2 D2 B,2 D2 |
[V:M] x2 d2 b2 a2 | a4 ^g4 | x2 e2 f2 ^g2 | b4 a4 |
[V:A] x8 | (3zE!s3!B (3dE!s3!B (3zE!s3!B (3dE!s3!B | (3z!s3!Bd (3z!s3!Bd (3z!s3!Bd (3z!s3!Bd | (3z!s4!^G!s3!d (3!s2!e!s4!G!s3!d (3z!s4!A!s3!c (3!s2!e!s4!A!s3!c |
[V:B] G,2 x6 | E,8 | E,8 | A,8 |
[V:M] x2 e2 a2 g2 | g2 f2 f4 | x2 f2 e2 f2 | a4 g4 |
[V:A] (3zAc (3zAc (3zAc (3zAc | (3zAc (3zAc (3zAc (3zAc | (3zAc (3zAc (3zAc (3zAc | (3zF!s3!c (3dF!s3!c (3z!s4!G!s3!B (3d!s4!G!s3!B |
[V:B] A,8 | D6 D2 | D8 | G,8 |
[V:M] x2 g2 g2 g2 | g4 f4 | x2 f2 f2 f2 | f4 e4 |
[V:A] (3z!s3!Bd (3z!s3!Bd (3z!s3!Bd (3z!s3!Bd | (3z^DA (3BDA (3zDA (3BDA | (3z^DA (3zDA (3zDA (3zDA | (3zEG (3BEG (3zEG (3BEG |
[V:B] G,8 | B,8 | B,8 | E,8 |
[V:M] x2 g2 g2 g2 | g4 f4 | x2 f2 f2 f2 | f4 e4 |
[V:A] (3zEG (3zGB (3zGB (3zEG | (3z^DA (3BDA (3zDA (3BDA | (3z^DA (3zDA (3zDA (3zDA | (3zEG (3BEG (3zEG (3BEG |
[V:B] E,8 | B,8 | B,8 | E,8 |
[V:M] x2 e2 e2 e2 | g4 f4 | x2 f2 f2 f2 | a4 ^g4 |
[V:A] (3zGB (3zGB (3zGB (3zGB | (3zEA (3cEA (3zEA (3cEA | (3zEA (3zEA (3zEA (3zEA | (3zE!s3!B (3dE!s3!B (3zE!s3!B (3dE!s3!B |
[V:B] E,8 | E,8 | E,8 | E,8 |
[V:M] x2 ^g2 g2 g2 | b2 a2 a2 g2 | g2 f2 f2 e2 | e2 ^d2 d4 |
[V:A] (3z!s3!Bd (3z!s3!Bd (3z!s3!Bd (3z!s3!Bd | (3z!s3!c!s2!e (3z!s3!c!s2!e (3z!s3!Bd (3z!s3!Bd | (3zAc (3zAc (3zG^c (3zGc | (3zF!s3!B (3zF!s3!B (3zF!s3!B (3zF!s3!B |
[V:B] E,8 | A,8 | A,4 ^A,4 | B,6 B,2 |
[V:M] x2 e2 e2 e2 | e2 ^d2 d4 | x2 e2 e2 e2 | e2 ^d2 d4 |
[V:A] (3zG^A (3zGA (3zGA (3zGA | (3zF!s3!B (3zF!s3!B (3zF!s3!B (3zF!s3!B | (3zG^A (3zGA (3zGA (3zGA | (3zF!s3!B (3zF!s3!B (3zF!s3!B (3zF!s3!B |
[V:B] B,8 | B,6 B,2 | B,8 | B,6 B,2 |
[V:M] x2 B2 B2 B2 || [K:E] B2 g2 g4 | x2 f2 f2 f2 | f2 e2 e4 |
[V:A] x8 || [K:E] (3zEG (3zEG (3zEG (3zEG | (3zAd (3zAd (3zAd (3zAd | (3zAd (3zGc (3zGc (3zGc |
[V:B] !fermata!B,2 x6 || [K:E] E,6 E,2 | B,8 | C6 C2 |
[V:M] x2 e2 d2 c2 | c2 B2 B4 | x2 d2 d2 d2 | d2 e2 e4 |
[V:A] (3zAc (3zAc (3zE!s3!B (3zEA | (3zEA (3zEG (3zEG (3EGB | (3zFA (3zFA (3zFA (3zFA | (3zFA (3zEG (3zEG (3BEG |
[V:B] A,8 | B,4 x4 | B,8 | E,8 |
[V:M] x2 B2 B2 B2 | B2 g2 g4 | x2 f2 f2 f2 | f2 e2 e4 |
[V:A] (3zEG (3zEG (3zEG (3zEG | (3zEG (3zEG (3zEG (3zEG | (3zAd (3zAd (3zAd (3zAd | (3zAd (3zGc (3zGc (3zGc |
[V:B] E,8 | E,6 E,2 | B,4 ^B,4 | C6 C2 |
[V:M] x2 e2 d2 c2 | c2 B2 B4 | x2 d2 d2 d2 | e2 g2 f2 e2 |
[V:A] (3zAc (3zEc (3zE!s3!B (3zEA | (3zEA (3zEG (3zEG (3zEG | (3zFA (3zFA (3zFA (3zFA | (3zEG (3zEG (3zEG (3zEG |
[V:B] A,8 | B,6 B,2 | B,8 | E,8 |
[V:M] f2 e2 d2 c2 | c2 B2 B4 | x2 d2 d2 d2 | e2 x6 |
[V:A] (3zEd (3zEc (3zE!s3!B (3zEA | (3zEG (3zEG (3zEG (3zEG | (3zFA (3zFA (3zFA (3zFA | (3zGB (3EGB (3EGB (3EGB |
[V:B] A,8 | B,6 B,2 | B,8 | E,8 |
[V:M] x2 B2 e2 d2 | x2 B2 f2 e2 | x2 B2 g2 f2 | x2 B2 f2 e2 |
[V:A] (3zFA (3zFA (3zFA (3zFA | (3zEG (3zEG (3zEG (3zEG | (3zDA (3zDA (3zDA (3zDA | (3zEG (3zEG (3zEG (3zEG |
[V:B] E,8 | E,8 | E,8 | E,8 |
[V:M] x2 B2 e2 d2 | x2 B2 f2 e2 | x2 B2 g2 f2 | x2 B2 e4 |
[V:A] (3zDA (3zDA (3zDA (3zDA | (3zEG (3zEG (3zEG (3zEG | (3zDA (3zDA (3zDA (3zDA | (3zEG (3zEG (3zEG (3zEG |
[V:B] E,8 | E,8 | E,8 | E,6 B,2 |
[V:M] x2 B2 e4 | x2 B2 e2 B2 | e4 x4 |]
[V:A] (3zEG (3zEG (3zEG (3zEG | (3zEG (3zEG (3zEG (3zEG | x8 |]
[V:B] E,6 B,2 | E,4 E,4 | E,4 x4 |]
`
  });

  add({
    id: 'gitar-albeniz-asturias',
    group: 'Zor parçalar',
    title: 'Albéniz · Asturias (Leyenda), ana tema',
    tip: 'Ezgi başparmağın çaldığı kalın notalardadır; araya giren boş si teli hep aynı hafiflikte kalsın. 17. ölçüde el yedinci konuma çıkar ve boş siye 1. telin 7. perdesindeki si eklenir. Önce yalnız ezgiyi çal, sonra siyi araya kat.',
    abc: String.raw`X:1
T:Albéniz · Asturias (Leyenda), ana tema
C:Isaac Albéniz (1860–1909)
M:3/4
L:1/8
Q:1/4=108
%%score (M B)
V:M clef=treble stem=up
V:B clef=treble stem=down
K:Em
% Kaynak: I. Albéniz, Cantos de España, Op. 232 No. 1, Prélude (Suite española, Op. 47 içindeki Asturias ile aynı parça), piyano için; Unión Musical Española, Madrid (archive.org 31761034227918).
% Gitara bizim uyarlamamız: baş bölümü (62 ölçü) piyano baskısından yazıldı, sol minörden mi minöre aktarıldı; hiçbir gitar yayını kullanılmadı.
% Piyanodan ayrılan yerler: 25-49. ölçülerdeki oktavlı büyük akorlar dört sese indi; 37-40, 42 ve 44. ölçülerde yinelenen oktavdan yalnız üst nota kaldı; 53-58. ölçüler
% ile 59. ölçünün ilk notası bir oktav yukarıda, 60. ölçü bir oktav aşağıda ve son notasız; son akor altı tele dağıtıldı. "sf" burada sfz.
% Baskı 62. ölçüde durur ve orta bölüme geçer. Tel işaretleri bizim seçimimizdir; baskıdaki piyano parmakları, "cresc." yazıları ve çatallar alınmadı.
% Kontrol: ezgi ve yinelenen nota, baskıdan okunduktan sonra bağımsız bir piyano dizgisiyle (MuseScore 6098445, PDMX, CC0) nota nota karşılaştırıldı.
[V:M] !pp!!>!E/B/!s3!B/B/ !s3!c/B/A/B/ !s3!B/B/G/B/ | !>!E/B/!s3!B/B/ !s3!c/B/A/B/ !s3!B/B/G/B/ | !>!E/B/!s3!B/B/ !s3!c/B/A/B/ !s3!B/B/G/B/ | A/B/F/B/ G/B/A/B/ F/B/G/B/ |
[V:B] x6 | x6 | x6 | x6 |
[V:M] !>!E/B/!s3!B/B/ !s3!c/B/A/B/ !s3!B/B/G/B/ | !>!E/B/!s3!B/B/ !s3!c/B/A/B/ !s3!B/B/G/B/ | E/B/!s3!B/B/ !s3!c/B/A/B/ !s3!B/B/G/B/ | A/B/F/B/ G/B/E/B/ D/B/C/B/ |
[V:B] x6 | x6 | x6 | x6 |
[V:M] !pp!!>!B,/B/!s3!B/B/ !s3!c/B/A/B/ !s3!B/B/F/B/ | !>!B,/B/!s3!B/B/ !s3!c/B/A/B/ !s3!B/B/F/B/ | !>!B,/B/F/B/ A/B/!s3!B/B/ !s3!c/B/!s3!d/!s2!B/ | !s3!B/B/!s3!c/B/ A/B/!s3!B/B/ G/B/F/B/ |
[V:B] x6 | x6 | x6 | x6 |
[V:M] !pp!!>!B,/B/!s3!B/B/ !s3!c/B/A/B/ !s3!B/B/F/B/ | !>!B,/B/!s3!B/B/ !s3!c/B/A/B/ !s3!B/B/F/B/ | !>!B,/B/A/B/ !s3!B/B/!s3!c/B/ !s3!d/!s2!B/!s3!B/!s2!B/ | !s3!c/B/A/B/ !s3!B/B/G/B/ A/B/F/B/ |
[V:B] x6 | x6 | x6 | x6 |
[V:M] !>!!s5!E/[Bb]/!s4!B/[Bb]/ !s4!c/[Bb]/!s4!A/[Bb]/ !s4!B/[Bb]/G/[Bb]/ | !>!!s5!E/[Bb]/!s4!B/[Bb]/ !s4!c/[Bb]/!s4!A/[Bb]/ !s4!B/[Bb]/G/[Bb]/ | !>!!s5!E/[Bb]/!s4!B/[Bb]/ !s4!c/[Bb]/!s4!A/[Bb]/ !s4!B/[Bb]/G/[Bb]/ | !s4!A/[Bb]/!s5!F/[Bb]/ G/[Bb]/!s4!A/[Bb]/ !s5!F/[Bb]/G/[Bb]/ |
[V:B] x6 | x6 | x6 | x6 |
[V:M] !>!!s5!E/[Bb]/!s4!B/[Bb]/ !s4!c/[Bb]/!s4!A/[Bb]/ !s4!B/[Bb]/G/[Bb]/ | !>!!s5!E/[Bb]/!s4!B/[Bb]/ !s4!c/[Bb]/!s4!A/[Bb]/ !s4!B/[Bb]/G/[Bb]/ | !>!!s5!E/[Bb]/!s4!B/[Bb]/ !s4!c/[Bb]/!s4!A/[Bb]/ !s4!B/[Bb]/G/[Bb]/ | !s4!A/[Bb]/!s5!F/[Bb]/ G/[Bb]/!s5!E/[Bb]/ D/[Bb]/!s6!C/[Bb]/ |
[V:B] x6 | x6 | x6 | x6 |
[V:M] !sfz!!>![!s3!^d!s2!fb]/[Bb]/!s4!B/[Bb]/ !s4!c/[Bb]/!s4!A/[Bb]/ !s4!B/[Bb]/!s5!F/[Bb]/ | !sfz!!>![!s3!^d!s2!fb]/[Bb]/!s4!B/[Bb]/ !s4!c/[Bb]/!s4!A/[Bb]/ !s4!B/[Bb]/!s5!F/[Bb]/ | !sfz!!>![!s3!^d!s2!fb]/[Bb]/!s5!F/[Bb]/ !s4!A/[Bb]/!s4!B/[Bb]/ !s4!c/[Bb]/!s3!=d/[Bb]/ | !s4!B/[Bb]/!s4!c/[Bb]/ !s4!A/[Bb]/!s4!B/[Bb]/ G/[Bb]/!s5!F/[Bb]/ |
[V:B] !s6!B,x x4 | !s6!B,x x4 | !s6!B,x x4 | x6 |
[V:M] !sfz!!>![!s3!^d!s2!fb]/[Bb]/!s4!B/[Bb]/ !s4!c/[Bb]/!s4!A/[Bb]/ !s4!B/[Bb]/!s5!F/[Bb]/ | !sfz!!>![!s3!^d!s2!fb]/[Bb]/!s4!B/[Bb]/ !s4!c/[Bb]/!s4!A/[Bb]/ !s4!B/[Bb]/!s5!F/[Bb]/ | !sfz!!>![!s3!^d!s2!fb]/[Bb]/!s5!F/[Bb]/ !s4!A/[Bb]/!s4!B/[Bb]/ !s4!c/[Bb]/!s3!=d/[Bb]/ | !s4!B/[Bb]/!s4!c/[Bb]/ !s4!A/[Bb]/!s4!B/[Bb]/ G/[Bb]/!s4!B/[Bb]/ |
[V:B] !s6!B,x x4 | !s6!B,x x4 | !s6!B,x x4 | x6 |
[V:M] !fff!!>![!s3!e!s2!gb]/[Bb]/!s4!B/[Bb]/ !s4!c/[Bb]/!s4!A/[Bb]/ !s4!B/[Bb]/G/[Bb]/ | !>![!s3!e!s2!gb]/[Bb]/!s4!B/[Bb]/ !s4!c/[Bb]/!s4!A/[Bb]/ !s4!B/[Bb]/G/[Bb]/ | !fff!!>![!s3!e!s2!gb]/[Bb]/!s4!B/[Bb]/ !s4!c/[Bb]/!s4!A/[Bb]/ !s4!B/[Bb]/G/[Bb]/ | !s4!A/[Bb]/!s5!F/[Bb]/ G/[Bb]/!s4!A/[Bb]/ !s5!F/[Bb]/G/[Bb]/ |
[V:B] E,x x4 | E,x x4 | E,x x4 | x6 |
[V:M] !fff!!>![!s3!e!s2!gc']/c'/!s4!c/c'/ !s3!d/c'/!s4!B/c'/ !s4!c/c'/G/c'/ | !>![!s3!e!s2!gc']/c'/!s4!c/c'/ !s3!d/c'/!s4!B/c'/ !s4!c/c'/G/c'/ | !fff!!>![!s3!e!s2!gc']/c'/!s4!c/c'/ !s3!d/c'/!s4!B/c'/ !s4!c/c'/G/c'/ | !s4!A/c'/!s5!F/c'/ G/c'/!s4!A/c'/ !s5!E/c'/!s5!F/c'/ |
[V:B] ^A,x x4 | ^A,x x4 | ^A,x x4 | x6 |
[V:M] !fff!!>![!s3!^d!s2!fb]/[Bb]/!s4!B/[Bb]/ !s4!c/[Bb]/!s4!^A/[Bb]/ !s4!B/[Bb]/!s5!F/[Bb]/ | !ff!!>![!s3!e!s2!gc']/c'/!s4!c/c'/ !s3!d/c'/!s4!B/c'/ !s4!c/c'/G/c'/ | !>![!s3!^d!s2!fb]/[Bb]/!s4!B/[Bb]/ !s4!c/[Bb]/!s4!^A/[Bb]/ !s4!B/[Bb]/!s5!F/[Bb]/ | !>![!s3!e!s2!gc']/c'/!s4!c/c'/ !s3!d/c'/!s4!B/c'/ !s4!c/c'/G/c'/ |
[V:B] !s6!B,x x4 | ^A,x x4 | !s6!B,x x4 | ^A,x x4 |
[V:M] !ff!!>![!s3!^d!s2!fb]/[Bb]/!s4!B/[Bb]/ !s4!c/[Bb]/!s4!A/[Bb]/ !s4!B/[Bb]/G/[Bb]/ | !s4!A/[Bb]/!s5!F/[Bb]/ G/[Bb]/!s4!A/[Bb]/ !s5!F/[Bb]/G/[Bb]/ | !s5!E/[Bb]/!s5!F/[Bb]/ G/[Bb]/!s4!A/[Bb]/ !s5!F/[Bb]/G/[Bb]/ | !s5!E/[Bb]/!s5!F/[Bb]/ G/[Bb]/!s5!E/[Bb]/ D/[Bb]/!s6!C/[Bb]/ |
[V:B] !s6!B,x x4 | x6 | x6 | x6 |
[V:M] !mf!!>![Bb]/B/!s4!B/B/ !s4!c/B/!s4!A/B/ !s4!B/!s2!B/G/B/ | !pp!A/B/F/B/ G/B/A/B/ F/B/G/B/ | E/B/F/B/ G/B/A/B/ F/B/G/B/ | E/B/F/B/ G/B/E/B/ D/B/C/B/ |
[V:B] !s6!B,x x4 | x6 | x6 | x6 |
[V:M] x/[!s3!^d!s2!f]/!s5!F/[!s3!d!s2!f]/ !s4!B/[!s3!d!s2!f]/!s4!c/[!s3!d!s2!f]/ !s4!^A/[!s3!d!s2!f]/!s4!B/[!s3!d!s2!f]/ | x/[!s3!e!s2!g]/!s5!F/[!s3!e!s2!g]/ !s4!c/[!s3!e!s2!g]/!s4!d/[!s3!e!s2!g]/ !s4!B/[!s3!e!s2!g]/!s4!c/[!s3!e!s2!g]/ | x/[!s3!^d!s2!f]/!s5!F/[!s3!d!s2!f]/ !s4!B/[!s3!d!s2!f]/!s4!c/[!s3!d!s2!f]/ !s4!^A/[!s3!d!s2!f]/!s4!B/[!s3!d!s2!f]/ | x/[!s3!e!s2!g]/!s5!F/[!s3!e!s2!g]/ !s4!c/[!s3!e!s2!g]/!s4!d/[!s3!e!s2!g]/ !s4!B/[!s3!e!s2!g]/!s4!c/[!s3!e!s2!g]/ |
[V:B] !s6!B,6 | !s6!B,6 | !pp!!s6!B,6 | !s6!B,6 |
[V:M] x/[!s3!^d!s2!f]/!s5!F/[!s3!d!s2!f]/ !s4!B/[!s3!d!s2!f]/!s4!c/[!s3!d!s2!f]/ !s4!^A/[!s3!d!s2!f]/!s4!c/[!s3!d!s2!f]/ | !s4!B/[!s3!^d!s2!f]/!s4!c/[!s3!d!s2!f]/ !s4!^A/[!s3!d!s2!f]/!s4!c/[!s3!d!s2!f]/ !s4!B/[!s3!d!s2!f]/!s5!F/[!s3!d!s2!f]/ | !s6!B,/!s5!^D/!s5!D/!s5!F/ !s5!F/!s4!B/!s4!B/!s3!^d/ !s3!d/!s2!f/!s2!f/b/ | !s4!B/!s3!^d/!s3!d/!s2!f/ !s2!f/b/b/^d'/ d'/f'/f'/z/ |
[V:B] !s6!B,6- | B,6 | x6 | x6 |
[V:M] !arpeggio!!fermata![!s6!B,!s5!F!s4!B!s3!^d!s2!fb]6- | [B,FB^dfb]2 z4 |]
[V:B] x6 | x6 |]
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

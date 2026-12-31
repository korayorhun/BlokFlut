/*
 * Nota Akışı — pieces for the piano: two hands, the right one in the voices RH, RH2 …, the left one in LH, LH2 ….
 *
 * Only works whose composers and arrangers died in or before 1955, or old folk tunes; where the notes come from, who set
 * them and under which licence stands in each piece's "% Kaynak" lines and in songs/LICENSES.md. They are written as the
 * instrument's player reads them and are never moved to fit it. Format: see library.js.
 */
(function (root) {
  'use strict';
  const BF = root.BF;
  const add = (song) => BF.library.add(Object.assign({ instrument: 'piano' }, song));

  add({
    id: 'piyano-mars-osman-pasa',
    group: 'Marşlar',
    title: 'Osman Paşa Marşı (Plevne Marşı)',
    tip: 'Sol el çoğu ölçüde önce tek kalın ses, sonra iki kez iki ses birden çalar. Önce yalnız kalın sesleri çalıp yerlerini öğren, sonra ikilileri ekle.',
    abc: String.raw`X:1
T:Osman Paşa Marşı (Plevne Marşı)
C:Miralay Mehmet Ali Bey (1825–1895) · piyano düzenlemesi
M:3/4
L:1/16
Q:1/4=92
%%score {RH | LH}
V:RH clef=treble
V:LH clef=bass
K:E phr
% Kaynak (sağ el): Nota Akışı kitaplığındaki "Osman Paşa Marşı" ezgisi, nota nota ve tekrarlarıyla. Onun dayandığı baskı: "Plevne
% Marşı, Beste: Mehmet Ali bey, Con tristezza"; E. S. Avlar, Çukurova Üniversitesi İlahiyat Fakültesi Dergisi 21/2 (2021), s. 796,
% https://dergipark.org.tr/tr/download/article-file/1965374
% Telif: besteci 1895'te öldü, ezgi serbest. Kaynakta eşlik yok; dönemin piyano baskısı arandı, bulunamadı.
% Sol el: Düzenleme: Nota Akışı için yazıldı.
% Ton: kitaplıkta karar sesi La; burada tam dörtlü pes, karar sesi Mi. Böylece iki el de yalnız beyaz tuşlarda çalar.
% Armoni: makam kürdî olduğu için yeden (Re diyez) ve yedili akor kullanılmadı. Eşlik açık beşli ve oktavdır; bölüm sonlarında bas
% Do-Re-Mi diye çıkar, ezgi Sol-Fa-Mi diye iner.
% Belirsiz: hız kaynakta sayıyla yazmıyor, 92 varsayımdır.
% Kontrol: sağ el arac/denetle.py ile kitaplıktaki ezgiye karşı (--aktar -5), bir kez ve tekrarlarıyla: nota nota aynı.
% İki elin birlikte verdiği sesler vuruş vuruş listelenip okundu.
% Giriş
[V:RH] |: ABcB A4 e4 | d2c2 B3A G4 | A2B2 c3B A4 | G2A2 GFFE E4- | E8 z4 :|
[V:LH] |: A,,4 [E,A,]4 [E,A,]4 | G,,4 [D,G,]4 [D,G,]4 | F,,4 [C,F,]4 [C,F,]4 | C,4 D,4 [E,B,]4 | E,4 B,,4 E,,4 :|
% 1. bölüm
[V:RH] |: d2e2 e4 e4 | d2e2 f3e e4 | d2e2 f3e e2d2 | d2e2 dccB B4 :|
[V:LH] |: A,,4 [C,A,]4 [C,A,]4 | A,,4 [D,A,]4 [C,A,]4 | D,4 [A,D]4 [A,D]4 | G,,4 [D,G,]4 [E,B,]4 :|
% 2. bölüm
[V:RH] |: B2c2 A4 e4 | d2c2 B3A G4 | A2B2 c3B B2A2 | G2A2 GFFE E4 :|
[V:LH] |: A,,4 [C,A,]4 [C,A,]4 | G,,4 [D,G,]4 [D,G,]4 | F,,4 [C,F,]4 [D,A,]4 | C,4 D,4 [E,B,]4 :|
`
  });

  add({
    id: 'piyano-mars-sehzade-suleyman',
    group: 'Marşlar',
    title: 'Şehzade Sultan Süleyman Marşı',
    tip: 'Sol el her ölçüde iki dörtlük çalar, çoğu kez bir kalın ses, bir çift ses. 3. ölçünün ilk vuruşunda sağ elde üçleme vardır: üç eşit notayı sol elin tek dörtlüğüne sığdır, ikinci vuruştaki iki sekizliği de eşit çal.',
    abc: String.raw`X:1
T:Şehzade Sultan Süleyman Marşı
C:Muallim Kâzım Uz (1873–1943) · piyano düzenlemesi
M:2/4
L:1/16
Q:1/4=96
%%score {RH | LH}
V:RH clef=treble
V:LH clef=bass
K:G
% Kaynak (sağ el): Nota Akışı kitaplığındaki "Şehzade Sultan Süleyman Marşı" ezgisi, nota nota ve tekrarlarıyla. Dayandığı nota:
% "Şehzade Sultan Süleyman, Segâh - Nim Sofyan, Muallim Kazım Bey", elle yazılmış tek sesli nota; B. Usta, "Mehter Musikisi, Bestekar Mehterler ve Türk Müziğine Katkıları" (yüksek lisans tezi, Hacettepe Üniversitesi, 2020), Ek 1, s. 151
% Telif: besteci 9 Ocak 1943'te öldü; ezgi serbest.
% Sol el: Düzenleme: Nota Akışı için yazıldı.
% Ton: aktarım yok. Makam segâh, karar sesi Si; sol el Sol majörden eşlik eder, Si onun üçüncü sesidir.
% Belirsiz: hız kaynakta yazmıyor, 96 varsayımdır.
% Kontrol: sağ el arac/denetle.py ile kitaplıktaki ezgiye karşı, bir kez ve tekrarlarıyla: nota nota aynı.
% İki elin birlikte verdiği sesler vuruş vuruş listelenip okundu.
% 1. bölüm
[V:RH] B3^A B3c | d6 z2 | (3d2e2d2 c2d2 | e6 z2 |
[V:LH] G,,4 [D,B,]4 | B,,4 [D,G,]4 | G,4 F,4 | E,4 [G,B,]4 |
[V:RH] e4 e2g2 | f3e d4 | B4 c3d | B6 z2 :|
[V:LH] C,4 [G,C]4 | D,4 [F,A,]4 | G,,4 D,4 | G,,4 [D,B,]4 :|
% 2. bölüm
[V:RH] |: B3c d4 | d6 z2 | ^c3d e3d | d6 z2 |
[V:LH] |: G,,4 [D,B,]4 | B,,4 [D,G,]4 | A,,4 [G,^C]4 | D,4 [F,A,]4 |
[V:RH] d2g2 g4 | (d4 e4) | (d3e d3)c |1 B6 z2 :|
[V:LH] G,,4 [D,B,]4 | B,,4 C,4 | D,4 [F,C]4 |1 G,,4 [D,B,]4 :|
[V:RH] [2 (B4 e4) |: e3e e4 | e6 z2 | d3e (f3e) |
[V:LH] [2 G,,4 E,4 |: C,4 [G,C]4 | C,4 [G,C]4 | D,4 [A,C]4 |
[V:RH] d6 z2 | d3g g4 | (d4 e4) | (d3e d3)c |
[V:LH] D,4 [F,A,]4 | G,,4 [D,B,]4 | B,,4 C,4 | D,4 [F,C]4 |
[V:RH] [1 (B4 e4) :|2 B6 z2 |: d3c B4 | d3c B4 |
[V:LH] [1 G,,4 B,,4 :|2 G,,4 [D,B,]4 |: G,,4 [D,B,]4 | B,,4 [D,G,]4 |
[V:RH] e3d e3g | (f3e d4) | g3f (e3g) | (f3e) d2d2 |
[V:LH] C,4 [G,C]4 | D,4 [F,A,]4 | E,4 C,4 | D,4 [F,A,]4 |
[V:RH] B3B c2d2 | B6 z2 :|
[V:LH] G,,4 D,4 | G,,4 [D,B,]4 :|
`
  });

  add({
    id: 'piyano-mars-genclik',
    group: 'Marşlar',
    title: 'Gençlik Marşı (Dağ Başını Duman Almış)',
    tip: 'Kıtada sol el üçlü aralıkları yana kaydırır (Fa–La, Sol–Si♭, La–Do); önce bunları tek başına çal. Nakaratta sağ el La\'yı tutarken sol el Fa, Mi, Re, Do diye iner: o ölçüyü ayrıca çalış.',
    abc: String.raw`X:1
T:Gençlik Marşı (Dağ Başını Duman Almış)
C:Felix Körling (1864–1937) · piyano düzenlemesi
M:2/4
L:1/16
Q:1/4=126
%%score {RH | LH}
V:RH clef=treble
V:LH clef=bass
K:F
% Kaynak (sağ el): Nota Akışı kitaplığındaki "Gençlik Marşı" ezgisi, nota nota ve tekrarıyla (dayandığı kitap: MEB, Müzik Dersi 9. Sınıf
% Öğretmen Kılavuz Kitabı, s. 99-100; yalnız ezgi).
% Sol el: bestecinin kendi düzeninden uyarlandı: F. Körling, "En glad trall", erkek korosu için, 1905; yeni baskısı Levande Musikarv
% (Kungl. Musikaliska akademien, Stockholm 2017, no. 1649, "Public domain"), https://www.swedishmusicalheritage.com/composers/korling-felix/SMH-W5146-En_glad_trall
% Bas partilerinin yürüyüşü ve akorları alındı, tek ele sığacak kadar sadeleştirildi; nakaratın 5-8. ve 13-14. ölçülerinde Türkçe ezgi
% İsveç'tekinden ayrıldığı için bas Nota Akışı için yazıldı.
% Telif: Körling 8 Ocak 1937'de öldü; ezgi ve koro düzeni serbest. Türkçe söz (A. U. Elöve, ö. 1975) serbest değil, yazılmadı.
% Ton: kitaplıkta sol majör; burada bir tam ton pes, bestecinin kendi tonu fa majör.
% Koro notası büyütülmüş görüntüsünden okundu.
% Kontrol: sağ el arac/denetle.py ile kitaplıktaki ezgiye karşı (--aktar -2), bir kez ve tekrarlarıyla: nota nota aynı.
% İki elin birlikte verdiği sesler vuruş vuruş listelenip okundu.
% Kıta
[V:RH] |: f4 c3c | d4 c3=B | c8 | A4 z2 A2 |
[V:LH] |: [F,A,]4 [F,A,]4 | [F,B,]4 [F,A,]4 | F,4 C,3C, | [F,A,]4 F,4 |
[V:RH] c4 d2B2 | A4 B2G2 | F8- | F4 z2 c2 |
[V:LH] C,4 [F,B,]4 | C,4 [E,B,]4 | A,,4 C,3C, | [F,A,]4 [G,B,]4 |
[V:RH] f4 e2f2 | e4 d2e2 | d8 | c4 z2 d2 |
[V:LH] [A,C]4 [G,B,]4 | [G,B,]4 [F,A,]4 | [F,A,]4 [F,_A,]4 | [E,G,]4 [F,=A,]4 |
[V:RH] e4 d2c2 | d4 G2G2 | c8- | c4 z4 |
[V:LH] G,4 F,2E,2 | [F,A,]4 [D,=B,]4 | C,4 B,,3B,, | A,,4 G,,4 |
% Nakarat
[V:RH] F4 F3G | A6 c2 | F3E F3G | A4 z2 c2 |
[V:LH] F,,4 [C,A,]4 | F,3E, D,3C, | A,,4 [C,A,]4 | F,4 C,4 |
[V:RH] a4 g4 | f4 c4 | G3^F G3A | G4 z4 |
[V:LH] F,4 E,4 | D,4 A,,4 | C,4 [E,G,]4 | C,4 C,3C, |
[V:RH] G4 G3A | B6 d2 | G3^F G3A | B4 z2 d2 |
[V:LH] G,,4 [D,B,]4 | G,3F, E,3D, | B,,4 [D,B,]4 | G,,4 A,,4 |
[V:RH] g2f2 e2d2 | c2c2 d2e2 | f4 f3f | f4 z4 :|
[V:LH] B,,4 C,4 | E,4 [C,B,]4 | [F,A,]4 [F,A,]4 | [F,A,]4 F,,4 :|
`
  });

  add({
    id: 'piyano-mars-ceddin-deden',
    group: 'Marşlar',
    title: 'Ceddin Deden (Eski Ordu Marşı)',
    tip: 'İlk iki ölçüde iki el birlikte vurur, dördüncü vuruşta yalnız sol elin başparmağı iki kez çalar: bunu davul gibi eşit say. Sonra sol el sık sık bir kalın ses, bir çift ses çalar; önce yalnız kalın sesleri sırayla bul.',
    abc: String.raw`X:1
T:Ceddin Deden (Eski Ordu Marşı)
C:Ali Rıza Şengel (1879–1953) · piyano düzenlemesi
M:4/4
L:1/16
Q:1/4=100
%%score {RH | LH}
V:RH clef=treble
V:LH clef=bass
K:Am
% Kaynak (sağ el): Nota Akışı kitaplığındaki "Ceddin Deden" ezgisi, nota nota ve tekrarlarıyla. Dayandığı nota: "Eski Ordu Marşı, Beste:
% Ali Rıza Şengel", MEB, Müzik Dersi 9. Sınıf Öğretmen Kılavuz Kitabı, s. 24 (yalnız ezgi okundu),
% https://tymm.meb.gov.tr/assets/pdf/muzik-dersi-9sinif-ogretmen-kilavuz-kitabi_20260930_183933_988.pdf
% Telif: Ali Rıza Şengel 28 Eylül 1953'te öldü, koruma 2023 sonunda bitti; ezgi serbest. Kaynakta eşlik yok.
% Sol el: Düzenleme: Nota Akışı için yazıldı.
% Ton: aktarım yok, karar sesi La; iki el de yalnız beyaz tuşlarda çalar.
% Armoni: ezgide yeden (Sol diyez) olmadığı için eşlikte de kullanılmadı; mehterin kös vuruşları gibi açık beşli ve oktav. Bölüm sonlarında
% bas Mi'den La'ya iner.
% Belirsiz: hız kaynakta yazmıyor, 100 varsayımdır.
% Kontrol: sağ el arac/denetle.py ile kitaplıktaki ezgiye karşı, bir kez ve tekrarlarıyla: nota nota aynı.
% İki elin birlikte verdiği sesler vuruş vuruş listelenip okundu.
% Saz
[V:RH] e4 e4 e4 z4 | e4 e4 e4 z4 | e2-ee e2f2 e2d2c2e2 | d4 d4 dece d4 | A4 f3e d8 |
[V:LH] [A,,E,]4 [A,,E,]4 [A,,E,]4 E,2E,2 | [A,,E,]4 [A,,E,]4 [A,,E,]4 E,2E,2 | A,,4 [E,A,]4 A,,4 [E,A,]4 | G,,4 [D,G,]4 G,,4 [D,G,]4 | D,4 [A,D]4 D,4 [A,D]4 |
[V:RH] |: d3c e3d c3B A3B | c3d B3G A8 :|
[V:LH] |: G,4 C,4 F,4 E,4 | A,4 E,4 [A,,E,]8 :|
% Söz
[V:RH] |: A4 e3e e8 | (d3e) f3g e8 :| (f3e) d4 (e3d) c4 | f4 e3d d8 |
[V:LH] |: A,,4 [C,A,]4 A,,4 [C,A,]4 | F,4 D,4 A,,4 [C,A,]4 :| D,4 A,4 C,4 G,4 | D,4 A,,4 [D,A,]8 |
[V:RH] |: f4 e3d d8 | (e3d) c3B A4 d4 | d4 c3d B6 G2 | (A3B) c3B A8 :|
[V:LH] |: D,4 [A,D]4 D,4 [A,D]4 | C,4 A,,4 F,,4 G,,4 | G,,4 [D,G,]4 G,,4 [D,G,]4 | F,4 E,4 [A,,E,]8 :|
`
  });

  add({
    id: 'piyano-mars-ey-sanli-ordu',
    group: 'Marşlar',
    title: 'Ey Şanlı Ordu',
    tip: 'Sol elin en sık kalıbı kalın Do, ardından Sol ile Do birliktedir: el yerinde durur, serçe ile başparmak bir oktav açıktır. 4. bölümde bas Mi, Re, Do, La diye iner: orada iki eli yavaş birleştir.',
    abc: String.raw`X:1
T:Ey Şanlı Ordu
C:Muallim İsmail Hakkı Bey (1865–1927) · piyano düzenlemesi
M:2/4
L:1/16
Q:1/4=100
%%score {RH | LH}
V:RH clef=treble
V:LH clef=bass
K:C
% Kaynak (sağ el): Nota Akışı kitaplığındaki "Ey Şanlı Ordu" ezgisi, nota nota ve tekrarlarıyla. Dayandığı nota: A. Kılıç, Yegah Musicology
% Journal 7/4 (2024), s. 954, Nota 1 (tek sesli), https://dergipark.org.tr/tr/download/article-file/4358420
% Telif: Muallim İsmail Hakkı Bey 1927'de öldü; ezgi serbest. Kaynakta eşlik yok.
% Sol el: Düzenleme: Nota Akışı için yazıldı.
% Ton: aktarım yok, karar sesi Do; iki el de yalnız beyaz tuşlarda çalar.
% Armoni: makam rast. Yedili dominant akoru kullanılmadı; eşlik açık beşli, oktav ve üç ana akordur, yeden (Si) sol elde çalınmaz.
% Kontrol: sağ el arac/denetle.py ile kitaplıktaki ezgiye karşı, bir kez ve tekrarlarıyla: nota nota aynı.
% İki elin birlikte verdiği sesler vuruş vuruş listelenip okundu.
% Saz
[V:RH] |: c4 c4 | c3d e3f | g3f e3d | c3B A3G |
[V:LH] |: C,4 [G,C]4 | C,4 [G,C]4 | E,4 [G,C]4 | A,4 D,4 |
[V:RH] c4 c3c | c3d e3f | g3f e3d | c4 z4 :|
[V:LH] C,4 [G,C]4 | C,4 [G,C]4 | E,4 G,4 | C,2G,,2 [C,G,]4 :|
% 1. bölüm
[V:RH] |: c4 c3c | c4 d4 | c4 B3A | B4 G4 |
[V:LH] |: C,4 [G,C]4 | C,4 G,4 | A,4 D,4 | G,,4 [D,G,]4 |
[V:RH] c4 c3d | e4 c4 | f4 e3d | e4 c4 :|
[V:LH] C,4 [G,C]4 | C,4 [G,C]4 | F,4 G,4 | C,4 [G,C]4 :|
% 2. bölüm
[V:RH] |: e4 e3e | e4 c4 | f4 f3f | f4 d4 |
[V:LH] |: C,4 [G,C]4 | A,,4 [E,A,]4 | F,4 [A,C]4 | D,4 [A,D]4 |
[V:RH] g4 g3f | (e3d) (c3d) | (e3d) g3f | e4 c4 :|
[V:LH] E,4 [G,C]4 | C,4 A,,4 | G,,4 [D,G,]4 | C,4 [G,C]4 :|
% 3. bölüm
[V:RH] |: c4 c3c | c4 d4 | c4 B3A | B4 G4 |
[V:LH] |: C,4 [G,C]4 | C,4 G,4 | A,4 D,4 | G,,4 [D,G,]4 |
[V:RH] c4 c3c | c4 d4 | c4 B3A | B4 G4 :|
[V:LH] C,4 [G,C]4 | C,4 G,4 | A,4 D,4 | G,,4 [D,G,]4 :|
% 4. bölüm
[V:RH] |: f4 f3f | f4 d4 | g4 g3a | b4 g4 |
[V:LH] |: F,4 [A,C]4 | D,4 [F,A,]4 | G,,4 [D,G,]4 | G,,4 [D,G,]4 |
[V:RH] g4 f3e | (e3d) (c3d) | (e3d) g3f | e3d c4 :|
[V:LH] E,4 D,4 | C,4 A,,4 | C,4 G,4 | G,,4 C,4 :|
% Saz
[V:RH] |: c4 c4 | c3d e3f | g3f e3d | c3B A3G |
[V:LH] |: C,4 [G,C]4 | C,4 [G,C]4 | E,4 [G,C]4 | A,4 D,4 |
[V:RH] c4 c3c | c3d e3f | g3f e3d | c4 z4 :|
[V:LH] C,4 [G,C]4 | C,4 [G,C]4 | E,4 G,4 | C,2G,,2 [C,G,]4 :|
`
  });

  add({
    id: 'piyano-mars-hos-gelisler-ola',
    group: 'Marşlar',
    title: 'Hoş Gelişler Ola',
    tip: 'Ölçü 12/8\'dir: dört geniş vuruş duy, her vuruşta üç küçük nota vardır. Sol el çoğu yerde her vuruşta bir kez basar; önce onu say, sonra sağ elin küçük notalarını arasına yerleştir.',
    abc: String.raw`X:1
T:Hoş Gelişler Ola
C:Anonim · Kars yöresi, Birinci Dünya Savaşı yıllarından karşılama marşı · piyano düzenlemesi
M:12/8
L:1/8
Q:3/8=112
%%score {RH | LH}
V:RH clef=treble
V:LH clef=bass
K:C
% Kaynak (sağ el): Nota Akışı kitaplığındaki "Hoş Gelişler Ola" ezgisi, nota nota ve tekrarlarıyla. Dayandığı nota: "Hoş Gelişler Ola,
% yöresi Kars, kimden alındığı Kars Folklor Ekibi"; B. Usta, "Mehter Musikisi, Bestekar Mehterler ve Türk Müziğine Katkıları" (yüksek lisans tezi, Hacettepe Üniversitesi, 2020),
% Ek 1, s. 159-160, https://openaccess.hacettepe.edu.tr/bitstreams/fcde70a1-a5f9-4e61-8518-0d151c36e446/download
% Telif: notada besteci adı yok, ezgi anonim sayıldı (ayrıntısı flüt sürümünde). Kaynakta eşlik yok.
% Sol el: Düzenleme: Nota Akışı için yazıldı.
% Ton: aktarım yok, karar sesi Do; iki el de yalnız beyaz tuşlarda çalar.
% Armoni: Do, Fa ve Sol; yedili akor kullanılmadı.
% Belirsiz: hız kaynakta yazmıyor, noktalı dörtlük = 112 varsayımdır.
% Kontrol: sağ el arac/denetle.py ile kitaplıktaki ezgiye karşı, bir kez ve tekrarlarıyla: nota nota aynı.
% İki elin birlikte verdiği sesler vuruş vuruş listelenip okundu.
% Giriş (saz)
[V:RH] g2f edc g2f edc | fcf zfa fag fed | e2e geg f2e edc | dcd zdf e2d d2c |
[V:LH] C,3 [G,C]3 C,3 [G,C]3 | F,3 [A,C]3 F,3 D,3 | C,3 [G,C]3 D,3 C,3 | G,,3 [D,G,]3 C,3 G,,3 |
[V:RH] ced cdB cBc dde | fcf zfa fag fed | e2e geg f2e edc | dcd zdf e2d d2c | ced cdB cBA G3 |
[V:LH] C,3 [E,G,]3 A,,3 G,,3 | F,3 [A,C]3 F,3 D,3 | C,3 [G,C]3 D,3 C,3 | G,,3 [D,G,]3 C,3 G,,3 | C,3 A,,3 F,,3 [G,,D,]3 |
% "Hoş gelişler ola"
[V:RH] |: c2c e2d cBc d3 | c2e ded cBA G3 :|
[V:LH] |: C,3 [G,C]3 A,,3 G,,2B,, | C,3 B,,3 A,,2C, [G,,D,]3 :|
[V:RH] |: c2c e2d cBc d3 | c2e ded cBA G3 :|
[V:LH] |: C,2G, C,2G, A,,2E, G,,2B,, | C,2G, B,,2G, A,,2E, G,,2B,, :|
% "Arş arş arş, ileri ileri"
[V:RH] g3 g3 g3 z3 | g2f e2z g2f e2z | f3 f2a gag fed | e3 e2g fgf edc |
[V:LH] [C,G,]3 [C,G,]3 [C,G,]3 G,,2G,, | C,3 [G,C]3 C,3 [G,C]3 | F,3 [A,C]3 E,3 D,3 | C,3 [G,C]3 D,3 C,3 |
[V:RH] d2-d d2f efe d2c | c2e dcB c3 z3 |
[V:LH] G,,3 [D,G,]3 C,3 G,,3 | C,3 G,,3 C,2G,, C,3 |
[V:RH] f3 f2a gag fed | e3 e2g efe edc | d2d d2f efe d2c | c2e dcB c3 z3 |]
[V:LH] F,3 [A,C]3 E,3 D,3 | C,3 [G,C]3 A,,3 C,3 | G,,3 [D,G,]3 C,3 G,,3 | C,3 G,,3 [C,G,]3 z3 |]
`
  });

  add({
    id: 'piyano-mars-sancak',
    group: 'Marşlar',
    title: 'Sancak Marşı',
    tip: 'Sol elin temel hareketi kalın Sol, ardından Re ile Sol\'ü birlikte basmaktır: önce bunu ezberle. 5. ve 7. ölçüde sağ elin uzun notası vuruşların arasında başlar; orada vuruşu sol elinle say.',
    abc: String.raw`X:1
T:Sancak Marşı
C:İzzettin Hümayi Elçioğlu (1876–1950) · Rast · piyano düzenlemesi
M:2/4
L:1/8
Q:1/4=96
%%score {RH | LH}
V:RH clef=treble
V:LH clef=bass
K:G
% Kaynak (sağ el): Nota Akışı kitaplığındaki "Sancak Marşı" ezgisi, nota nota ve tekrarlarıyla. Dayandığı nota: elle yazılmış tek sesli
% nota, "Rast, Sancak Marşı, Müzik: İzzettin Bey"; B. Usta, "Mehter Musikisi, Bestekar Mehterler ve Türk Müziğine Katkıları" (yüksek lisans tezi, Hacettepe Üniversitesi, 2020),
% Ek 1, s. 152, https://openaccess.hacettepe.edu.tr/bitstreams/fcde70a1-a5f9-4e61-8518-0d151c36e446/download
% Telif: İzzettin Hümayi Elçioğlu 1950'de öldü; ezgi 2021'den beri serbest. Kaynakta eşlik yok.
% Sol el: Düzenleme: Nota Akışı için yazıldı.
% Ton: aktarım yok, karar sesi Sol.
% Armoni: ezgide Fa doğal olduğunda eşlik Re minördür (Re–La); öteki yerlerde Sol, Do ve Re.
% Kontrol: sağ el arac/denetle.py ile kitaplıktaki ezgiye karşı, bir kez ve tekrarlarıyla: nota nota aynı.
% İki elin birlikte verdiği sesler vuruş vuruş listelenip okundu.
% Giriş (saz)
[V:RH] GB GB | GG G2 | GB GB | G/A/B/c/ d2 |
[V:LH] G,,2 D,2 | G,,2 D,2 | G,,2 D,2 | G,,2 B,,2 |
[V:RH] d g2 f | ed cB | A =f2 e | dc BA |
[V:LH] G,,2 D,2 | C,2 G,,2 | D,2 A,,2 | B,,2 D,2 |
[V:RH] B/c/B/A/ Bc | dd/c/ B/A/G | AB cB/A/ | GG G2 :|
[V:LH] G,,2 [D,G,]2 | G,,2 [D,G,]2 | D,2 E,D, | G,2 G,,2 :|
[V:RH] z G2 A | B2 c2 |
[V:LH] G,,2 [D,G,]2 | G,,2 A,,2 |
[V:RH] d2 d>c | B>A G2 | g>f ef | g2- g2 |
[V:LH] B,,2 [D,G,]2 | D,2 G,,2 | E,2 C,D, | G,,D,G,D, |
[V:RH] |: d2 g2 | =f>e d2 | d2 d>c |
[V:LH] |: G,,2 [D,G,]2 | D,2 [D,A,]2 | G,,2 [D,G,]2 |
[V:RH] B>A GA | B>A AG |1 G/A/B/c/ d2 :|2 G2- G2 |
[V:LH] G,,2 C,2 | D,2 D,2 |1 G,,2 B,,2 :|2 G,,2 D,2 |
[V:RH] |: d2 d>^c | B>A G2 |
[V:LH] |: G,,2 [D,G,]2 | G,,2 [D,G,]2 |
[V:RH] d2 e2 | =f>e d2 | g>f ef | g2- g2 :|
[V:LH] G,,2 C,2 | D,2 [D,A,]2 | E,2 C,D, | G,,D,G,D, :|
[V:RH] |: d2 g2 | =f>e d2 | d2 d>c |
[V:LH] |: G,,2 [D,G,]2 | D,2 [D,A,]2 | G,,2 [D,G,]2 |
[V:RH] B>A GA | B>A AG |1 G/A/B/c/ d2 :|2 G2- !fermata!G2 |]
[V:LH] G,,2 C,2 | D,2 D,2 |1 G,,2 B,,2 :|2 G,2 !fermata!G,,2 |]
`
  });

  add({
    id: 'piyano-mars-ordunun-duasi',
    group: 'Marşlar',
    title: 'Ordunun Duası',
    tip: 'Sol el hep dörtlük basar, çoğu kez önce tek kalın ses, sonra çift ses. Baştaki tekrardan sonraki üçüncü ölçüde iki el birlikte basamak basamak iner: sağda Mi♭–Re–Do, solda Do–Si♭–La; bu ölçüyü önce iki elle çok yavaş çal.',
    abc: String.raw`X:1
T:Ordunun Duası
C:Ali Rıfat Çağatay (1867–1935) · piyano düzenlemesi
M:4/4
L:1/16
Q:1/4=96
%%score {RH | LH}
V:RH clef=treble
V:LH clef=bass
K:Gm
% Kaynak (sağ el): Nota Akışı kitaplığındaki "Ordunun Duası" ezgisi, nota nota ve tekrarlarıyla. Dayandığı nota:
% "Ordunun Duası, nihavend marş", elle çizilmiş tek sesli nota; B. Usta, "Mehter Musikisi, Bestekar Mehterler ve Türk Müziğine Katkıları" (yüksek lisans tezi, Hacettepe Üniversitesi, 2020), Ek 1, s. 163
% Telif: besteci 1935'te öldü; ezgi serbest.
% Sol el: Düzenleme: Nota Akışı için yazıldı.
% Ton: aktarım yok, sol minör.
% Belirsiz: hız kaynakta yazmıyor, 96 varsayımdır.
% Kontrol: sağ el arac/denetle.py ile kitaplıktaki ezgiye karşı, bir kez ve tekrarlarıyla: nota nota aynı.
% İki elin birlikte verdiği sesler vuruş vuruş listelenip okundu.
% Yılmam ölümden
[V:RH] G3d d2e2 d2d2 e2^f2 | (d4 e2)(^f2 g4) (f2e2) |: d3a g2a2 ^f3e d2g2 | (^f3e ef)(ed) d4 z4 :|
[V:LH] G,,4 [G,B,]4 [D,B,]4 [D,C]4 | B,,4 [D,C]4 [D,B,]4 [D,C]4 |: D,4 [D,B,]4 D,4 [D,B,]4 | D,4 [D,C]4 D,4 C,4 :|
[V:RH] f3f f2f2 f3e d2g2 | (f3e d2)e2 (g4 f2e2) | e3e e2e2 d2d2 c2c2 | (B4 A2)G2 d4 z4 |
[V:LH] B,,4 [F,B,]4 [F,B,]4 G,,4 | B,,4 [F,B,]4 E,4 D,4 | C,4 [G,C]4 B,,4 A,,4 | G,,4 C,4 D,4 [^F,A,]4 |
[V:RH] c2d2 e2f2 d2c2 B2d2 | (B3A G2)^F2 G4 z4 | g2g2 d2d2 (d4 e2^f2) | d2d2 e2^f2 g4 z4 |
[V:LH] A,,4 [F,C]4 B,,4 G,,4 | D,4 [D,C]4 G,,4 [D,B,]4 | G,,4 [G,B,]4 D,4 [D,C]4 | [D,B,]4 [D,C]4 G,,4 [D,B,]4 |
[V:RH] a2g2 (^fe)d2 e4 z4 | g2d2 e2g2 d4 z4 | (e6 dc) (c6 B2) | (d6 cB) (B6 A2) |
[V:LH] D,4 [^F,C]4 C,4 [G,C]4 | B,,4 C,4 D,4 [^F,A,]4 | C,4 [G,C]4 A,,4 [F,C]4 | B,,4 [F,B,]4 D,4 [D,^F,]4 |
[V:RH] d2B2 A2G2 d4 z4 | (e6 dc) (c6 B2) | (d6 cB) (B4 A2G2) | d2B2 A2d2 G4 z4 |]
[V:LH] G,,4 C,4 D,4 [^F,A,]4 | C,4 [G,C]4 A,,4 [F,C]4 | B,,4 [F,B,]4 D,4 D,4 | [D,B,]4 [^F,C]4 [G,B,]4 G,,4 |]
`
  });

  add({
    id: 'piyano-mars-cihadi-ekber',
    group: 'Marşlar',
    title: 'Cihad-ı Ekber Marşı (Mehter Marşı)',
    tip: 'Sağ elde bir vuruşa üç eşit nota düşen üçlemeler vardır, sol el o sırada tek dörtlük basar: önce yalnız sağ eli, üçlemeleri eşit sayarak çal. Bas Re–Do–Si♭ diye inerken ezgi de Fa–Mi–Re diye iner; o ölçüde iki eli birlikte çalış.',
    abc: String.raw`X:1
T:Cihad-ı Ekber Marşı (Mehter Marşı)
C:Muallim İsmail Hakkı Bey (1865–1927) · piyano düzenlemesi
M:4/4
L:1/8
Q:1/4=96
%%score {RH | LH}
V:RH clef=treble
V:LH clef=bass
K:F
% Kaynak (sağ el): Nota Akışı kitaplığındaki "Cihad-ı Ekber Marşı" ezgisi, nota nota ve tekrarlarıyla. Dayandığı nota:
% "Acemaşiran Cihadı Ekber Marşı", elle yazılmış tek sesli nota; B. Usta, "Mehter Musikisi, Bestekar Mehterler ve Türk Müziğine Katkıları" (yüksek lisans tezi, Hacettepe Üniversitesi, 2020), Ek 1, s. 146
% Telif: besteci 1927'de öldü; ezgi serbest.
% Sol el: Düzenleme: Nota Akışı için yazıldı.
% Ton: aktarım yok, Fa majör.
% Belirsiz: hız kaynakta yazmıyor, 96 varsayımdır.
% Kontrol: sağ el arac/denetle.py ile kitaplıktaki ezgiye karşı, bir kez ve tekrarlarıyla: nota nota aynı.
% İki elin birlikte verdiği sesler vuruş vuruş listelenip okundu.
% Giriş
[V:RH] f>c f>c f>g a2 | (3bag (3fed (3ded c2 | f>c f>c f>g a2 | (3bag (3fed (3cde f2 |
[V:LH] F,,2 [C,A,]2 F,,2 [C,A,]2 | B,,2 D,2 G,,2 [E,G,]2 | F,,2 [C,A,]2 F,,2 [C,A,]2 | B,,2 D,2 [E,B,]2 F,,2 |
% 1. bölüm
[V:RH] |: (3cBc (3dcB (3BAB (3cBA |1 (3AGA (3BAG F>d c2 :|2 (3AGA (3BAG F>F F2 |: c2 d>e f4 |
[V:LH] |: A,,2 B,,2 C,2 F,2 |1 F,2 C,2 D,2 C,2 :|2 F,2 C,2 F,2 F,,2 |: A,,2 C,2 F,2 [A,C]2 |
[V:RH] c2 d>e f4 | f2 e>f d4 | c>d e>d d4 | f2 e>d c4 |
[V:LH] A,,2 C,2 F,2 [A,C]2 | D,2 C,2 B,,2 [F,B,]2 | C,2 A,,2 D,2 [F,A,]2 | B,,2 C,2 A,,2 [F,C]2 |
[V:RH] d>c B>A G2 c2 | c2 B>c A3 F | G2 A>G F4 :: c2 d>e f4 |
[V:LH] B,,2 G,,2 C,2 [E,G,]2 | A,,2 C,2 F,2 [A,C]2 | C,2 [E,G,]2 F,2 F,,2 :: A,,2 C,2 F,2 C,2 |
[V:RH] g2 ^fa g4 | f2 e>f d4 | c>d e>d d4 | f2 e>d c4 |
[V:LH] G,,2 D,2 G,2 [B,D]2 | D,2 C,2 B,,2 [F,B,]2 | C,2 A,,2 D,2 [F,A,]2 | B,,2 C,2 A,,2 [F,C]2 |
[V:RH] d>c B>A G2 c2 | c2 B>c A3 F | G2 A>G F4 :|
[V:LH] B,,2 G,,2 C,2 [E,G,]2 | A,,2 C,2 F,2 [A,C]2 | C,2 [E,G,]2 F,2 F,,2 :|
`
  });

  add({
    id: 'piyano-mars-gafil-ne-bilir',
    group: 'Marşlar',
    title: 'Gafil Ne Bilir (Mehter Marşı)',
    tip: 'Sol el hep dörtlük basar; kalın sesler kimi yerde basamak basamak yürür, kimi yerde sıçrar: önce yalnız sol eli, vuruşları sayarak çal. Ortadaki bölümde sağ elde Mi♭ ile Fa♯ yan yanadır; orada sol el Re\'yi davul gibi tekrarlar.',
    abc: String.raw`X:1
T:Gafil Ne Bilir (Mehter Marşı)
C:Muallim İsmail Hakkı Bey (1865–1927) · piyano düzenlemesi
M:4/4
L:1/16
Q:1/4=92
%%score {RH | LH}
V:RH clef=treble
V:LH clef=bass
K:G
% Kaynak (sağ el): Nota Akışı kitaplığındaki "Gafil Ne Bilir" ezgisi, nota nota ve tekrarlarıyla. Dayandığı nota:
% "Mehterhâne-i Hâkanî Marşı, makamı mahur, usulü sofyan, Muallim İsmail Hakkı Bey", basılı tek sesli nota; B. Usta, "Mehter Musikisi, Bestekar Mehterler ve Türk Müziğine Katkıları" (yüksek lisans tezi, Hacettepe Üniversitesi, 2020), Ek 1, s. 157
% Telif: besteci 1927'de öldü; ezgi serbest.
% Sol el: Düzenleme: Nota Akışı için yazıldı.
% Ton: aktarım yok, Sol majör.
% Belirsiz: hız kaynakta yazmıyor, 92 varsayımdır.
% Kontrol: sağ el arac/denetle.py ile kitaplıktaki ezgiye karşı, bir kez ve tekrarlarıyla: nota nota aynı.
% İki elin birlikte verdiği sesler vuruş vuruş listelenip okundu.
% Giriş (ara nağme)
[V:RH] g4 d4 g4 z2ga | b3a a3g agfe f4 | a4 f4 a4 z2ab | c'3b b3a bagf g4 |
[V:LH] G,,4 [G,B,]4 G,,4 [G,B,]4 | G,,4 E,4 A,,4 D,4 | D,4 [F,A,]4 D,4 [F,A,]4 | A,,4 B,,4 D,4 G,4 |
[V:RH] d2g2 g4 d2f2 f4 | e2ed e2f2 d2d2 d4 | c2e2 e4 B2d2 d4 | A2Ac B2A2 G2G2 G4 |
[V:LH] G,,4 [D,B,]4 D,4 [A,C]4 | C,4 D,4 G,,4 [D,B,]4 | A,,4 [E,C]4 G,,4 [D,B,]4 | C,4 D,4 G,,4 [D,B,]4 |
% 1. dize
[V:RH] |: g4 g4 f2a2 g4 | f3e e2f2 d8 | b3a g2b2 a4 d2ef | g8 z8 :|
[V:LH] |: G,,4 [D,B,]4 D,4 G,4 | D,4 A,,4 D,4 [F,A,]4 | G,4 E,4 D,4 C,4 | B,,4 [D,G,]4 G,,4 [D,B,]4 :|
% 2. dize
[V:RH] |: g4 g4 a2g2 f4 | e3d d2c2 e8 | d3e =f2e2 d3c c2B2 | B8 d4 z4 |
[V:LH] |: G,4 E,4 A,,4 D,4 | C,4 B,,4 A,,4 [E,C]4 | G,,4 [D,=F,]4 G,,4 [D,G,]4 | G,,4 [D,B,]4 B,,4 [D,G,]4 |
[V:RH] d4 d4 edcB A4 | c4 B2A2 G8 | A3G A2c2 B3G A2F2 | G8 z8 :|
[V:LH] B,,4 G,,4 C,4 D,4 | A,,4 D,4 E,4 [G,B,]4 | C,4 [E,G,]4 B,,4 D,4 | G,,4 [D,B,]4 G,,4 z4 :|
% 3. ve 4. dize
[V:RH] |: d4 d4 _e2f2 d4 | f3_e e2d2 e8 | d4 d2^c2 _B3A B2^c2 | d8 z8 |
[V:LH] |: D,4 [A,D]4 D,4 [A,D]4 | D,4 [F,A,]4 C,4 [G,C]4 | D,4 A,,4 G,,4 A,,4 | D,4 [F,A,]4 D,4 C,4 |
[V:RH] d4 d4 e2f2 d4 | e3d e2f2 g8 | b3a g2b2 a4 d2ef | g8 z8 :|
[V:LH] B,,4 G,,4 C,4 B,,4 | C,4 D,4 E,4 [G,B,]4 | G,4 E,4 D,4 C,4 | B,,4 [D,G,]4 G,,4 [D,B,]4 :|
% 5. ve 6. dize
[V:RH] |: g4 g4 a2g2 f4 | e3d d2c2 e8 | d3e =f2e2 d3c c3B | B8 d4 z4 |
[V:LH] |: G,4 E,4 A,,4 D,4 | C,4 B,,4 A,,4 [E,C]4 | G,,4 [D,=F,]4 G,,4 [D,G,]4 | G,,4 [D,B,]4 B,,4 [D,G,]4 |
[V:RH] d4 d4 edcB A4 | c4 B2A2 G8 | A3G A2c2 B3G A2F2 | G8 z8 :|
[V:LH] B,,4 G,,4 C,4 D,4 | A,,4 D,4 E,4 [G,B,]4 | C,4 [E,G,]4 B,,4 D,4 | G,,4 [D,B,]4 G,,4 z4 :|
`
  });

  add({
    id: 'piyano-mars-genc-osman',
    group: 'Marşlar',
    title: 'Genç Osman (Mehter Marşı)',
    tip: 'Ara nağmede sol el hep aynı kalıbı çalar: bir kalın ses, sonra iki kısa çift ses. Onu ezberleyip sağ eli üstüne koy; sağ elde yalnız Mi♭ ile Sol♯ siyah tuştur.',
    abc: String.raw`X:1
T:Genç Osman (Mehter Marşı)
C:Anonim · mehter marşı · piyano düzenlemesi
M:2/4
L:1/16
Q:1/4=92
%%score {RH | LH}
V:RH clef=treble
V:LH clef=bass
K:Am
% Kaynak (sağ el): Nota Akışı kitaplığındaki "Genç Osman" ezgisi, nota nota ve tekrarlarıyla. Dayandığı nota: "Genç Osman, müstear,
% nim sofyan, anonim", el yazısı; B. Usta, "Mehter Musikisi, Bestekar Mehterler ve Türk Müziğine Katkıları" (yüksek lisans tezi, Hacettepe Üniversitesi, 2020),
% Ek 1, s. 158, https://openaccess.hacettepe.edu.tr/bitstreams/fcde70a1-a5f9-4e61-8518-0d151c36e446/download
% Telif: ezgi kaynakta "anonim"; başka bir besteci adı bulunamadı. Kaynakta eşlik yok.
% Sol el: Düzenleme: Nota Akışı için yazıldı.
% Ton: kitaplıkta karar sesi Re; burada tam dörtlü pes, karar sesi La. Böylece ellerin çoğu notası beyaz tuşlardadır.
% Armoni: La minör, Re minör ve Fa majör; ezgide Mi bemol geldiğinde eşlik Do–Sol açık beşlisidir.
% Belirsiz: hız kaynakta yazmıyor, 92 varsayımdır.
% Kontrol: sağ el arac/denetle.py ile kitaplıktaki ezgiye karşı (--aktar -5), bir kez ve tekrarlarıyla: nota nota aynı.
% İki elin birlikte verdiği sesler vuruş vuruş listelenip okundu.
% Aranağme (saz)
[V:RH] |: cBc2 cBc2 | cBc2 cBA2 | cBc2 cBc2 | cBc2 cBA2 |
[V:LH] |: A,,4 [C,A,]2[C,A,]2 | A,,4 [C,A,]2[C,A,]2 | A,,4 [C,A,]2[C,A,]2 | A,,4 [C,A,]2[C,A,]2 |
[V:RH] Bcd_e dccB | c3B cBA2 | Bcd_e dccB | c3B cBA2 :|
[V:LH] D,4 [D,A,]2[D,A,]2 | A,,4 [C,A,]2[C,A,]2 | D,4 [D,A,]2[D,A,]2 | A,,4 [C,A,]2[C,A,]2 :|
% Birinci dize
[V:RH] B2c6- | c8 | B2c2 c2c2 | c2c2 c2d2 | _edcB cBA2 |
[V:LH] A,,4 [C,A,]4 | A,,2A,,2 [C,A,]4 | A,,4 [C,A,]4 | F,,4 [C,F,]4 | C,4 A,,4 |
[V:RH] c3c c2c2 | c2c2 c2c2 | Bcd2 cBA2 | B4 A^GA2 |
[V:LH] A,,4 [C,A,]4 | F,,4 [C,F,]4 | D,4 A,,4 | E,4 A,,4 |
% Aranağme (saz)
[V:RH] |: cBc2 cBc2 | cBc2 cBA2 | cBc2 cBc2 | cBc2 cBA2 |
[V:LH] |: A,,4 [C,A,]2[C,A,]2 | A,,4 [C,A,]2[C,A,]2 | A,,4 [C,A,]2[C,A,]2 | A,,4 [C,A,]2[C,A,]2 |
[V:RH] Bcd_e dccB | c3B cBA2 | Bcd_e dccB | c3B cBA2 :|
[V:LH] D,4 [D,A,]2[D,A,]2 | A,,4 [C,A,]2[C,A,]2 | D,4 [D,A,]2[D,A,]2 | A,,4 [C,A,]2[C,A,]2 :|
% İkinci dize
[V:RH] B2c6- | c8 | B3c c2c2 | c2c2 c2d2 | _edcB cBA2 |
[V:LH] A,,4 [C,A,]4 | A,,2A,,2 [C,A,]4 | A,,4 [C,A,]4 | F,,4 [C,F,]4 | C,4 A,,4 |
[V:RH] f3f f2f_e | _e2ed edc2 | Bcd2 cBA2 | B4 A^GA2 |]
[V:LH] D,4 [F,A,]2[F,A,]2 | C,4 [C,G,]4 | D,4 A,,4 | E,4 [A,,A,]4 |]
`
  });

  add({
    id: 'piyano-mars-izmir',
    group: 'Marşlar',
    title: 'İzmir Marşı',
    tip: 'Sol elin kalıbı çoğu yerde aynıdır: önce tek kalın ses, sonra iki ses birden, hepsi eşit sekizlik; önce yalnız onu çalış. f ile p\'nin art arda değiştiği bölümün son üç ölçüsünde bas Re\'den Fa♯\'e basamak basamak iner: orada iki eli çok yavaş birleştir.',
    abc: String.raw`X:1
T:İzmir Marşı
C:Mehmet Ali Bey (1825–1895) · piyano düzenlemesi
M:2/4
L:1/16
Q:1/4=114
%%score {RH | LH}
V:RH clef=treble
V:LH clef=bass
K:Gm
% Kaynak (sağ el): Nota Akışı kitaplığındaki "İzmir Marşı" ezgisi, nota nota ve tekrarlarıyla. Dayandığı nota: Mehmet Ali Bey'in el yazması 1. si
% bemol klarnet partisi (MSBMA 40); E. Demirtaş ve S. Okçu, "Türk Askerî Marşlarında Makamsal Öğeler", Yegah Musicology Journal 9/1 (2026),
% s. 85-108, Nota 2.
% Telif: Mehmet Ali Bey 1895'te öldü; ezgi serbest.
% Sol el: Düzenleme: Nota Akışı için yazıldı (bandonun eşliği alınmadı). Ezginin sustuğu ölçülerde eşlik sürer.
% Ton: aktarım yok, sol minör.
% Kontrol: sağ el arac/denetle.py ile kitaplıktaki ezgiye karşı, bir kez ve tekrarlarıyla: nota nota aynı.
% İki elin birlikte verdiği sesler vuruş vuruş listelenip okundu.
% Giriş
[V:RH] !f!{de^f}g4 ^f3e | d6 de | (ed)(dc) (cB)(BA) | G2 z2 !>!^f4 |
[V:LH] G,4 ^F,3E, | D,6 D,E, | E,2D,2 C,2B,,2 | G,,2z2 !>![D,A,C]4 |
[V:RH] !>!g2 z2 z4 | z8 |: G4- G(AB^c | d8) |
[V:LH] !>![G,B,D]2z2 D,2z2 | G,,2z2 D,2z2 |: G,,2[G,B,]2 D,2[G,B,]2 | G,,2[G,B,]2 D,2[G,B,]2 |
[V:RH] (ed^cB) (=cBAG) | G6 (3GAG | ^F6 G2 | (A6 c2) |
[V:LH] G,,2[G,B,]2 C,2[E,G,]2 | D,2[G,B,]2 G,,2[G,B,]2 | D,2[A,C]2 A,,2[A,C]2 | D,2[^F,C]2 A,,2[^F,C]2 |
[V:RH] (c3B) (B3A) | A4- A(d^FA) | G6 (3BcB | A6 d2 |
[V:LH] D,2[^F,C]2 G,,2[G,B,]2 | D,2[^F,A,]2 D,2[^F,A,]2 | G,,2[G,B,]2 D,2[G,B,]2 | D,2[^F,A,]2 D,2[^F,A,]2 |
[V:RH] (d3^c) (=cBAG) | A4 A4 | (A3c B3A) | (G^F)GA (BA)BG |
[V:LH] G,,2[G,B,]2 C,2[E,G,]2 | D,2[^F,A,]2 D,2z2 | D,2[^F,C]2 G,,2[G,B,]2 | G,,2[G,B,]2 D,2[G,B,]2 |
[V:RH] A2 d2 !>!^F3A | G2 G2 G2 z2 :: (B3A) (B3A) | G6 (3GAG |
[V:LH] D,2[A,C]2 D,2[^F,C]2 | G,,2[G,B,]2 G,,2z2 :: G,,2[G,B,]2 D,2[G,B,]2 | E,2[G,B,]2 E,2[G,B,]2 |
[V:RH] (^F3G) (A3c) | (B3A) G2 z2 | (d3c) (cdcB) | A6 AB |
[V:LH] D,2[A,C]2 D,2[^F,C]2 | G,,2[G,B,]2 G,,2A,,2 | B,,2[F,B,]2 C,2[F,A,]2 | F,2[A,C]2 C,2[A,C]2 |
[V:RH] c2 d2 !>!^F3A | G2 G2 G2 z2 :| z8 | z8 |
[V:LH] D,2[A,C]2 D,2[^F,C]2 | G,,2[G,B,]2 G,,2z2 :| G,,2[G,B,]2 D,2[G,B,]2 | G,,2[G,B,]2 D,2[G,B,]2 |
% Trio
[V:RH] |: !p!{^f}g8 | {^f}g4 {^f}g4 | (gaga g3)d | (gaga g3)d |
[V:LH] |: G,,2[G,B,]2 D,2[G,B,]2 | G,,2[G,B,]2 D,2[G,B,]2 | G,,2[G,B,]2 D,2[G,B,]2 | G,,2[G,B,]2 D,2[G,B,]2 |
[V:RH] ^f4 ^f4 | ^f4 ^f4 | (^fa)(ag) (g^f)(^fe) | (eg)(g^f) (^fe)(ed) |
[V:LH] D,2[A,C]2 A,,2[A,C]2 | D,2[A,C]2 A,,2[A,C]2 | D,2[A,C]2 A,,2[A,C]2 | C,2[E,G,]2 D,2[^F,A,]2 |
[V:RH] !>!e4 !>!e4 | !>!e4 !>!e4 | (de^fg ag^fe) | (^fed^c d4) |
[V:LH] C,2[G,C]2 E,2[G,C]2 | C,2[G,C]2 C,2[G,C]2 | D,2[A,C]2 D,2[A,C]2 | D,2[^F,A,]2 D,2C,2 |
[V:RH] (de)(ed) (d3c) | (cd)(dc) (c3B) | (AB)ce (dc)BA | G2 G2 G2 z2 :|
[V:LH] B,,2[G,B,]2 B,,2[G,B,]2 | C,2[G,C]2 E,2[G,C]2 | D,2[^F,C]2 A,,2[^F,C]2 | G,,2[G,B,]2 G,,2z2 :|
% D bölümü (bando arası)
[V:RH] !f!b4 b4 | !p!(c'b)(ba) (ag)(g^f) | !f!b4 b4 | !p!(c'b)(ba) (ag)(g^f) |
[V:LH] [G,,G,]4 [G,,G,]4 | G,,2[G,B,]2 D,2[A,C]2 | [G,,G,]4 [G,,G,]4 | G,,2[G,B,]2 D,2[A,C]2 |
[V:RH] (^fe)(ed) (dcBc) | (d6 ^f2) | (^fe)(ed) (dcBc) | d6 z2 |
[V:LH] D,2[^F,A,]2 G,,2[G,B,]2 | D,2[^F,A,]2 D,2[A,C]2 | D,2[^F,A,]2 G,,2[G,B,]2 | D,2[^F,A,]2 D,2z2 |
[V:RH] !f!b4 b4 | !p!(c'b)(ba) (ag)(g^f) | !f!b4 b4 | !p!(c'b)(ba) (ag)(g^f) |
[V:LH] [G,,G,]4 [G,,G,]4 | G,,2[G,B,]2 D,2[A,C]2 | [G,,G,]4 [G,,G,]4 | G,,2[G,B,]2 D,2[A,C]2 |
[V:RH] a6 g2 | (^fag^f) (eg^fe) | (d^fed) (cedc) | (BdcB) (AcBA) |
[V:LH] D,2[A,C]2 D,2[A,C]2 | D,4 C,4 | B,,4 A,,4 | G,,4 ^F,,4 |
% Trio
[V:RH] !p!{^f}g8 | {^f}g4 {^f}g4 | (gaga g3)d | (gaga g3)d |
[V:LH] G,,2[G,B,]2 D,2[G,B,]2 | G,,2[G,B,]2 D,2[G,B,]2 | G,,2[G,B,]2 D,2[G,B,]2 | G,,2[G,B,]2 D,2[G,B,]2 |
[V:RH] ^f4 ^f4 | ^f4 ^f4 | (^fa)(ag) (g^f)(^fe) | (eg)(g^f) (^fe)(ed) |
[V:LH] D,2[A,C]2 A,,2[A,C]2 | D,2[A,C]2 A,,2[A,C]2 | D,2[A,C]2 A,,2[A,C]2 | C,2[E,G,]2 D,2[^F,A,]2 |
[V:RH] !>!e4 !>!e4 | !>!e4 !>!e4 | (de^fg ag^fe) | (^fed^c d4) |
[V:LH] C,2[G,C]2 E,2[G,C]2 | C,2[G,C]2 C,2[G,C]2 | D,2[A,C]2 D,2[A,C]2 | D,2[^F,A,]2 D,2C,2 |
[V:RH] (de)(ed) (d3c) | (cd)(dc) (c3B) | (AB)ce (dc)BA | G2 G2 G2 z2 |
[V:LH] B,,2[G,B,]2 B,,2[G,B,]2 | C,2[G,C]2 E,2[G,C]2 | D,2[^F,C]2 A,,2[^F,C]2 | G,,2[G,B,]2 G,,2z2 |
% Giriş (geçiş)
[V:RH] !f!{de^f}g4 ^f3e | d6 de | (ed)(dc) (cB)(BA) | G2 z2 !>!^f4 |
[V:LH] G,4 ^F,3E, | D,6 D,E, | E,2D,2 C,2B,,2 | G,,2z2 !>![D,A,C]4 |
[V:RH] !>!g2 z2 z4 | z8 |: G4- G(AB^c | d8) |
[V:LH] !>![G,B,D]2z2 D,2z2 | G,,2z2 D,2z2 |: G,,2[G,B,]2 D,2[G,B,]2 | G,,2[G,B,]2 D,2[G,B,]2 |
[V:RH] (ed^cB) (=cBAG) | G6 (3GAG | ^F6 G2 | (A6 c2) |
[V:LH] G,,2[G,B,]2 C,2[E,G,]2 | D,2[G,B,]2 G,,2[G,B,]2 | D,2[A,C]2 A,,2[A,C]2 | D,2[^F,C]2 A,,2[^F,C]2 |
[V:RH] (c3B) (B3A) | A4- A(d^FA) | G6 (3BcB | A6 d2 |
[V:LH] D,2[^F,C]2 G,,2[G,B,]2 | D,2[^F,A,]2 D,2[^F,A,]2 | G,,2[G,B,]2 D,2[G,B,]2 | D,2[^F,A,]2 D,2[^F,A,]2 |
[V:RH] (d3^c) (=cBAG) | A4 A4 | (A3c B3A) | (G^F)GA (BA)BG |
[V:LH] G,,2[G,B,]2 C,2[E,G,]2 | D,2[^F,A,]2 D,2z2 | D,2[^F,C]2 G,,2[G,B,]2 | G,,2[G,B,]2 D,2[G,B,]2 |
[V:RH] A2 d2 !>!^F3A | G2 G2 G2 z2 :: (B3A) (B3A) | G6 (3GAG |
[V:LH] D,2[A,C]2 D,2[^F,C]2 | G,,2[G,B,]2 G,,2z2 :: G,,2[G,B,]2 D,2[G,B,]2 | E,2[G,B,]2 E,2[G,B,]2 |
[V:RH] (^F3G) (A3c) | (B3A) G2 z2 | (d3c) (cdcB) | A6 AB |
[V:LH] D,2[A,C]2 D,2[^F,C]2 | G,,2[G,B,]2 G,,2A,,2 | B,,2[F,B,]2 C,2[F,A,]2 | F,2[A,C]2 C,2[A,C]2 |
[V:RH] c2 d2 !>!^F3A | G2 G2 G2 z2 :|
[V:LH] D,2[A,C]2 D,2[^F,C]2 | G,,2[G,B,]2 G,,2z2 :|
`
  });

  add({
    id: 'piyano-mars-amalimiz-efkarimiz',
    group: 'Marşlar',
    title: 'Âmâlimiz Efkârımız',
    tip: 'İlk ölçüde iki el aynı ezgiyi bir oktav arayla çalar: önce ayrı ayrı, sonra birlikte çalış. Son bölümde sağ elin noktalı notaları hızlanır, sol el sekizliklerle bir kalın ses, bir çift ses çalar; orayı yarı hızda öğren.',
    abc: String.raw`X:1
T:Âmâlimiz Efkârımız
C:Rıfat Bey (1820–1888) · piyano düzenlemesi
M:4/4
L:1/16
Q:1/4=70
%%score {RH | LH}
V:RH clef=treble
V:LH clef=bass
K:D phr
% Kaynak (sağ el): Nota Akışı kitaplığındaki "Âmâlimiz Efkârımız" ezgisi, nota nota ve tekrarlarıyla. Dayandığı nota:
% Rıfat Bey'in 1. si bemol trompet (kornet) partisi (MSBMA 55); E. Demirtaş ve S. Okçu, Yegah Musicology Journal 9/1 (2026), s. 85-108, Nota 4
% Telif: Rıfat Bey 1888'de öldü; ezgi serbest.
% Sol el: Düzenleme: Nota Akışı için yazıldı.
% Ton: aktarım yok; makam hicaz ailesinden, karar sesi Re.
% Hızlı son bölüm kitaplıktaki gibi yarı sürelerle yazılıdır. Bandonun eşliği alınmadı.
% Kontrol: sağ el arac/denetle.py ile kitaplıktaki ezgiye karşı, bir kez ve tekrarlarıyla: nota nota aynı.
% İki elin birlikte verdiği sesler vuruş vuruş listelenip okundu.
% Giriş
[V:RH] D3^F AGFE D3F AGFE | D2{^c}d2 D2{^c}d2 D2z2 ^c4 | d7^c d4 A4 | B7A G4 ^F4 |
[V:LH] D,3^F, A,G,F,E, D,3F, A,G,F,E, | D,,2D,2 D,,2D,2 D,,2z2 [A,,G,]4 | D,4 [^F,A,]4 D,4 [^F,A,]4 | G,,4 [D,B,]4 C,4 D,4 |
[V:RH] G4 A4 B4 ^c4 | d4 ^c3e d2z2 D4 |: d4 c3A B4 G4 | A7^F D4 D4 |
[V:LH] G,,4 ^F,,4 G,,4 A,,4 | D,4 A,,4 D,4 D,,4 |: G,,4 ^F,,4 G,,4 [D,B,]4 | D,4 [^F,A,]4 D,4 C,4 |
[V:RH] d7A G3^F E3F | D4 D3D D4 D4 :| A4 =B3c A4 c4 | =B3A G3^F =E4 _E4 |
[V:LH] B,,4 [G,B,]4 G,,4 A,,4 | D,4 [^F,A,]4 [^F,A,]4 D,4 :| D,4 G,,4 D,4 [^F,C]4 | G,,4 D,4 C,4 C,4 |
[V:RH] D4 D3D =E3G ^F3A | G4 G3G G4 G4 | A4 B3A G4 A4 | B3c d3A B4 A4 |
[V:LH] G,,4 =B,,4 C,4 D,4 | G,,4 [D,G,]4 [D,G,]4 G,,4 | ^F,,4 G,,4 E,4 D,4 | G,,4 ^F,4 G,4 D,4 |
[V:RH] B4 ^c4 d4 ^c3e | d4 D3D D4 D4 |: d4 c3A B4 G4 | A7^F D4 D4 |
[V:LH] G,,4 A,,4 B,,4 A,,4 | D,4 [^F,A,]4 [^F,A,]4 D,4 |: G,,4 ^F,,4 G,,4 [D,B,]4 | D,4 [^F,A,]4 D,4 C,4 |
[V:RH] d7A G3^F E3F | D4 D3D D4 D4 :| d3/2c/2B3/2A/2 G3/2A/2B2 c3/2B/2A3/2G/2 ^F3/2G/2A2 | B2A3/2G/2 ^F3/2d/2^c3/2e/2 d2d3/2d/2 d2z2 |
[V:LH] B,,4 [G,B,]4 G,,4 A,,4 | D,4 [^F,A,]4 [^F,A,]4 D,4 :| G,,2[D,B,]2 B,,2[D,G,]2 C,2[E,G,]2 D,2[^F,A,]2 | G,,2[D,G,]2 D,2A,,2 D,2[^F,A,]2 D,2z2 |
[V:RH] d3/2c/2B3/2A/2 G3/2A/2B2 c3/2B/2A3/2G/2 ^F3/2G/2A2 | B2A3/2G/2 ^F3/2A/2E3/2A/2 D2D3/2D/2 D2D2 | d3/2c/2B3/2A/2 G3/2A/2B2 c3/2B/2A3/2G/2 ^F3/2G/2A2 | B2A3/2G/2 ^F3/2d/2^c3/2e/2 d2d3/2d/2 d2z2 |
[V:LH] G,,2[D,B,]2 B,,2[D,G,]2 C,2[E,G,]2 D,2[^F,A,]2 | G,,2[D,G,]2 D,2C,2 D,2[^F,A,]2 D,2z2 | G,,2[D,B,]2 B,,2[D,G,]2 C,2[E,G,]2 D,2[^F,A,]2 | G,,2[D,G,]2 D,2A,,2 D,2[^F,A,]2 D,2z2 |
[V:RH] d3/2c/2B3/2A/2 G3/2A/2B2 c3/2B/2A3/2G/2 ^F3/2G/2A2 | B2A3/2G/2 ^F3/2A/2E3/2A/2 D2D3/2D/2 D2z2 | D3^F AGFE D3F AGFE | D2{^c}d2 D2{^c}d2 D2z2 ^c4 |
[V:LH] G,,2[D,B,]2 B,,2[D,G,]2 C,2[E,G,]2 D,2[^F,A,]2 | G,,2[D,G,]2 D,2C,2 D,2[^F,A,]2 D,2z2 | D,3^F, A,G,F,E, D,3F, A,G,F,E, | D,,2D,2 D,,2D,2 D,,2z2 [A,,G,]4 |
% 1. bölüm
[V:RH] d7^c d4 A4 | B7A G4 ^F4 | G4 A4 B4 ^c4 | d4 ^c3e d2z2 D4 |
[V:LH] D,4 [^F,A,]4 D,4 [^F,A,]4 | G,,4 [D,B,]4 C,4 D,4 | G,,4 ^F,,4 G,,4 A,,4 | D,4 A,,4 D,4 D,,4 |
% 2. bölüm
[V:RH] |: d4 c3A B4 G4 | A7^F D4 D4 | d7A G3^F E3F | D4 D3D D4 D4 :|
[V:LH] |: G,,4 ^F,,4 G,,4 [D,B,]4 | D,4 [^F,A,]4 D,4 C,4 | B,,4 [G,B,]4 G,,4 A,,4 | D,4 [^F,A,]4 [^F,A,]4 D,4 :|
% 3. bölüm
[V:RH] A4 =B3c A4 c4 | =B3A G3^F =E4 _E4 | D4 D3D =E3G ^F3A | G4 G3G G4 G4 |
[V:LH] D,4 G,,4 D,4 [^F,C]4 | G,,4 D,4 C,4 C,4 | G,,4 =B,,4 C,4 D,4 | G,,4 [D,G,]4 [D,G,]4 G,,4 |
[V:RH] A4 B3A G4 A4 | B3c d3A B4 A4 | B4 ^c4 d4 ^c3e | d4 D3D D4 D4 |
[V:LH] ^F,,4 G,,4 E,4 D,4 | G,,4 ^F,4 G,4 D,4 | G,,4 A,,4 B,,4 A,,4 | D,4 [^F,A,]4 [^F,A,]4 D,4 |
% 2. bölüm
[V:RH] |: d4 c3A B4 G4 | A7^F D4 D4 | d7A G3^F E3F | D4 D3D D4 D4 :|
[V:LH] |: G,,4 ^F,,4 G,,4 [D,B,]4 | D,4 [^F,A,]4 D,4 C,4 | B,,4 [G,B,]4 G,,4 A,,4 | D,4 [^F,A,]4 [^F,A,]4 D,4 :|
% 4. bölüm (hızlı)
[V:RH] d3/2c/2B3/2A/2 G3/2A/2B2 c3/2B/2A3/2G/2 ^F3/2G/2A2 | B2A3/2G/2 ^F3/2d/2^c3/2e/2 d2d3/2d/2 d2z2 | d3/2c/2B3/2A/2 G3/2A/2B2 c3/2B/2A3/2G/2 ^F3/2G/2A2 | B2A3/2G/2 ^F3/2A/2E3/2A/2 D2D3/2D/2 D2D2 |
[V:LH] G,,2[D,B,]2 B,,2[D,G,]2 C,2[E,G,]2 D,2[^F,A,]2 | G,,2[D,G,]2 D,2A,,2 D,2[^F,A,]2 D,2z2 | G,,2[D,B,]2 B,,2[D,G,]2 C,2[E,G,]2 D,2[^F,A,]2 | G,,2[D,G,]2 D,2C,2 D,2[^F,A,]2 D,2z2 |
[V:RH] d3/2c/2B3/2A/2 G3/2A/2B2 c3/2B/2A3/2G/2 ^F3/2G/2A2 | B2A3/2G/2 ^F3/2d/2^c3/2e/2 d2d3/2d/2 d2z2 | d3/2c/2B3/2A/2 G3/2A/2B2 c3/2B/2A3/2G/2 ^F3/2G/2A2 | B2A3/2G/2 ^F3/2A/2E3/2A/2 D2D3/2D/2 D2z2 |]
[V:LH] G,,2[D,B,]2 B,,2[D,G,]2 C,2[E,G,]2 D,2[^F,A,]2 | G,,2[D,G,]2 D,2A,,2 D,2[^F,A,]2 D,2z2 | G,,2[D,B,]2 B,,2[D,G,]2 C,2[E,G,]2 D,2[^F,A,]2 | G,,2[D,G,]2 D,2C,2 D,2[^F,A,]2 D,2z2 |]
`
  });

  add({
    id: 'piyano-mars-istiklal',
    group: 'Marşlar',
    title: 'İstiklal Marşı · ilk beste (1924)',
    tip: 'Sağ elde bir vuruşa üç eşit nota düşen üçlemeler vardır: önce yalnız onları yüksek sesle say. Sol el çoğu yerde her vuruşta tek nota basar ve ezgiyle birlikte basamak basamak yürür.',
    abc: String.raw`X:1
T:İstiklal Marşı · ilk beste (1924)
C:Ali Rıfat Çağatay (1867–1935) · piyano düzenlemesi
M:2/4
L:1/16
Q:1/4=96
%%score {RH | LH}
V:RH clef=treble
V:LH clef=bass
K:F
% Kaynak (sağ el): Nota Akışı kitaplığındaki "İstiklal Marşı · ilk beste" ezgisi, nota nota ve tekrarlarıyla. Dayandığı nota: "Müzik: Ali Rifat
% Çağatay", eski el yazısı baskı; İ. Çakıroğlu, Osmanlı Bilimi Araştırmaları 27/1 (2026), s. 226-227,
% https://dergipark.org.tr/tr/download/article-file/5142279
% Telif: Ali Rıfat Çağatay 1935'te öldü; ezgi serbest. O baskıdaki piyano eşliğini kimin yazdığı belli olmadığı için eşlik oradan alınmadı.
% Sol el: Düzenleme: Nota Akışı için yazıldı.
% Ton: aktarım yok, Fa majör. Bugünkü marş (O. Zeki Üngör) bu beste değildir.
% Belirsiz: hız kaynakta yazmıyor, 96 varsayımdır.
% Kontrol: sağ el arac/denetle.py ile kitaplıktaki ezgiye karşı, bir kez ve tekrarlarıyla: nota nota aynı.
% İki elin birlikte verdiği sesler vuruş vuruş listelenip okundu.
% Korkma, sönmez bu şafaklarda
[V:RH] f4 f4 | f4 (3c2d2e2 | f4 (3c2d2e2 | f4 a4 |
[V:LH] [F,,C,]4 [F,,C,]4 | F,4 A,,4 | D,4 C,4 | B,,4 F,4 |
[V:RH] g4 f4 | e4 (3d2e2f2 | (g3f) (e3d) | c4 (3d2e2f2 |
[V:LH] E,4 D,4 | C,4 B,,4 | E,4 G,,4 | C,4 B,,4 |
[V:RH] (g3f) (e3d) | c4 a4 | (g3f) (3e2f2g2 | f4 z4 |
[V:LH] E,4 G,,4 | C,4 F,4 | B,,4 C,4 | F,4 F,,4 |
% Ara müziği
[V:RH] c4 d3e | f3c d3e | f3c d3e | f4 z4 |
[V:LH] A,,4 B,,4 | A,,4 B,,4 | A,,4 B,,2C,2 | F,,4 [C,F,]4 |
% Sönmeden yurdumun üstünde
[V:RH] a4 a4 | b4 a4 | g4 (f3g) | (a3f) e4 |
[V:LH] F,4 [A,C]4 | G,4 F,4 | E,4 D,4 | F,4 C,4 |
[V:RH] (d3e) (f3a) | g4 f4 | e4 (3d2e2g2 | c4 z4 |
[V:LH] B,,4 D,4 | E,4 D,4 | C,4 B,,4 | C,4 [E,G,]4 |
[V:RH] (e3d) (f3e) | (g3f) (a3g) | f4 (e3g) | f4 z4 |
[V:LH] C,4 D,4 | E,4 F,4 | B,,4 C,4 | F,,4 F,4 |
% O benim milletimin yıldızıdır
[V:RH] a4 a4 | b4 a4 | g4 (f3g) | (a3f) e4 |
[V:LH] F,4 [A,C]4 | G,4 F,4 | E,4 D,4 | F,4 C,4 |
[V:RH] (d3e) (f3a) | g4 f4 | e4 (3d2e2g2 | c4 z4 |
[V:LH] B,,4 D,4 | E,4 D,4 | C,4 B,,4 | C,4 G,,2A,,2 |
% O benimdir
[V:RH] |: (3B2A2B2 d4 | c4 g4 | f4 _e4 | d4 c4 |
[V:LH] |: B,,4 [F,B,]4 | C,4 _E,4 | D,4 C,4 | B,,4 A,,4 |
[V:RH] B4 d4 | c4 B4 | A4 (G3A) | F4 z4 :|
[V:LH] G,,4 B,,4 | A,,4 G,,4 | F,,4 C,4 | F,,4 F,4 :|
`
  });

  add({
    id: 'piyano-mars-neside-i-zafer',
    group: 'Marşlar',
    title: 'Neşide-i Zafer Marşı',
    tip: 'Sol el hep dörtlük basar; zor olan sağ eldir: Re♭–Mi ve Sol♭–La gibi geniş adımlar siyah ve beyaz tuş arasında gider. İkinci yarı ilk yarının aynısıdır: ilk 76 ölçüyü öğrenince bütün marşı çalarsın.',
    abc: String.raw`X:1
T:Neşide-i Zafer Marşı
C:Leyla Saz (1850–1936) · piyano düzenlemesi
M:2/4
L:1/16
Q:1/4=83
%%score {RH | LH}
V:RH clef=treble
V:LH clef=bass
K:F
% Kaynak (sağ el): Nota Akışı kitaplığındaki "Neşide-i Zafer Marşı" ezgisi, nota nota ve tekrarlarıyla. Dayandığı nota:
% Leyla Saz'ın el yazması 1. si bemol klarnet partisi (MSBMA 53); E. Demirtaş ve S. Okçu, Yegah Musicology Journal 9/1 (2026), s. 85-108, Nota 3
% Telif: Leyla Saz 1936'da öldü; ezgi serbest.
% Sol el: Düzenleme: Nota Akışı için yazıldı.
% Ton: aktarım yok; makam hicazkâr, karar sesi Fa.
% Armoni: makamın Fa, Sol♭, La, Si♭, Do, Re♭, Mi sesleri; karara çoğu yerde Si♭ minörden, yer yer Do basından gelinir.
% Bandonun eşliği alınmadı.
% Kontrol: sağ el arac/denetle.py ile kitaplıktaki ezgiye karşı, bir kez ve tekrarlarıyla: nota nota aynı.
% İki elin birlikte verdiği sesler vuruş vuruş listelenip okundu.
% Giriş
[V:RH] !f!f4 f3f | f4 (e_dcB) | (A3_G) (GAGF) | F8 |
[V:LH] F,,4 [C,A,]4 | F,4 C,4 | F,,4 B,,4 | F,,4 [C,A,]4 |
% 1. bölüm
[V:RH] !p!f4 f4 | (fgfe) f4 | f4 g2_a2 | (gf)(fe) f4 |
[V:LH] F,,4 [C,A,]4 | A,,4 [C,F,]4 | F,,4 [C,_A,]4 | C,4 F,4 |
[V:RH] f4 g2_a2 | (g3f) (efge) | f6(e2 | fgfe f4) |
[V:LH] _D,4 C,4 | C,4 [G,B,]4 | F,4 [A,C]4 | A,,4 [C,F,]4 |
% 2. bölüm
[V:RH] f4 f4 | (fgfe) f4 | f4 (g_agf) | (efe_d) c4 |
[V:LH] F,,4 [C,A,]4 | A,,4 [C,F,]4 | F,,4 [C,_A,]4 | C,4 [E,G,]4 |
[V:RH] (c4 _d2gf) | e3_d (dedc) | c6(B2 | cBAB c4) |
[V:LH] C,4 [G,B,]4 | C,4 [E,B,]4 | F,,4 [C,A,]4 | F,4 C,4 |
% 3. bölüm
[V:RH] (e3f) f4 | (a_g)(gf) (f3e) | e3_d d2(dc) | (fe_dc) B4 |
[V:LH] F,,4 [C,A,]4 | F,4 C,4 | C,4 B,,4 | A,,4 B,,4 |
[V:RH] c4 (_dedc) | (c3B A2c2) | B6(F2 | _GFGA B4) |
[V:LH] A,,4 B,,4 | C,4 F,,4 | B,,4 F,4 | F,,4 B,,4 |
% 4. bölüm
[V:RH] c3_d _e3=d | ._e2.e2 (e3_d) | (_d3c) (c2d2) | (fe_dc) B4 |
[V:LH] A,,4 F,,4 | A,,4 [F,C]4 | B,,4 [_D,F,]4 | A,,4 B,,4 |
[V:RH] c4 (e_dcB) | (A3_G) (GAGF) | F6(f_e) | (_ed)(d^c) d4 |
[V:LH] A,,4 C,4 | F,,4 B,,4 | F,,4 [C,A,]4 | G,,4 D,4 |
% 5. bölüm
[V:RH] (^c3d) d4 | (d3_e) (e3d) | (d3^c) (c2d2) | (^cBA^G) A4 |
[V:LH] D,4 [F,A,]4 | D,4 G,,4 | D,4 A,,4 | A,,4 [E,^C]4 |
[V:RH] (A4 B2^c2) | (d2^cd) (_efed) | d6(_e2 | f_ede f4) |
[V:LH] A,,4 [E,G,]4 | D,4 G,,4 | D,4 [F,A,]4 | B,,4 F,,4 |
% 6. bölüm
[V:RH] (_e3f) .f2.f2 | (f2b2) (b3_a) | _a3g g2(gf) | (f_edc) B4 |
[V:LH] F,,4 [C,A,]4 | B,,4 [_D,F,]4 | F,,4 C,4 | D,4 B,,4 |
[V:RH] (c3d) _e2((3gfe) | (_e3d) (dedc) | c6(B2 | cBAB c4) |
[V:LH] A,,4 [F,C]4 | B,,4 [D,F,]4 | F,,4 [C,A,]4 | F,4 C,4 |
% 7. bölüm
[V:RH] (e3f) f4 | (a_g)(gf) (f3e) | (e3_d) (d2dc) | (fe_dc) B4 |
[V:LH] F,,4 [C,A,]4 | F,4 C,4 | C,4 B,,4 | A,,4 B,,4 |
[V:RH] c4 (_dedc) | (c3B A2c2) | B6(F2 | _GFGA B4) |
[V:LH] A,,4 B,,4 | C,4 F,,4 | B,,4 F,4 | F,,4 B,,4 |
% 8. bölüm
[V:RH] (c3_d) (_e3=d) | _e2e2 (e3_d) | (_d3c) (c2d2) | (fe_dc) B4 |
[V:LH] A,,4 F,,4 | A,,4 [F,C]4 | B,,4 [_D,F,]4 | A,,4 B,,4 |
[V:RH] c4 (e_dcB) | (A3_G) (GAGF) | F6(c_d) | (cBA_G) F4 |
[V:LH] A,,4 C,4 | F,,4 B,,4 | F,,4 [C,A,]4 | B,,4 F,,4 |
% 9. bölüm
[V:RH] |: z2AA A2A2 | (cB)(BA) B4 | z2cc c2c2 | (e_d)(dc) d4 |
[V:LH] |: F,,4 [C,F,]4 | F,,4 B,,4 | A,,4 [C,F,]4 | A,,4 B,,4 |
[V:RH] z2(c_d) (e2f2) | (_g2fe) (_dcB2) | z2(c_d) (cB)(BA) | (A_G)(GF) F4 :|
[V:LH] C,4 [G,B,]4 | C,4 B,,4 | A,,4 C,4 | C,4 F,,4 :|
% Giriş (baştan)
[V:RH] !f!f4 f3f | f4 (e_dcB) | (A3_G) (GAGF) | F8 |
[V:LH] F,,4 [C,A,]4 | F,4 C,4 | F,,4 B,,4 | F,,4 [C,A,]4 |
% 1. bölüm
[V:RH] !p!f4 f4 | (fgfe) f4 | f4 g2_a2 | (gf)(fe) f4 |
[V:LH] F,,4 [C,A,]4 | A,,4 [C,F,]4 | F,,4 [C,_A,]4 | C,4 F,4 |
[V:RH] f4 g2_a2 | (g3f) (efge) | f6(e2 | fgfe f4) |
[V:LH] _D,4 C,4 | C,4 [G,B,]4 | F,4 [A,C]4 | A,,4 [C,F,]4 |
% 2. bölüm
[V:RH] f4 f4 | (fgfe) f4 | f4 (g_agf) | (efe_d) c4 |
[V:LH] F,,4 [C,A,]4 | A,,4 [C,F,]4 | F,,4 [C,_A,]4 | C,4 [E,G,]4 |
[V:RH] (c4 _d2gf) | e3_d (dedc) | c6(B2 | cBAB c4) |
[V:LH] C,4 [G,B,]4 | C,4 [E,B,]4 | F,,4 [C,A,]4 | F,4 C,4 |
% 3. bölüm
[V:RH] (e3f) f4 | (a_g)(gf) (f3e) | e3_d d2(dc) | (fe_dc) B4 |
[V:LH] F,,4 [C,A,]4 | F,4 C,4 | C,4 B,,4 | A,,4 B,,4 |
[V:RH] c4 (_dedc) | (c3B A2c2) | B6(F2 | _GFGA B4) |
[V:LH] A,,4 B,,4 | C,4 F,,4 | B,,4 F,4 | F,,4 B,,4 |
% 4. bölüm
[V:RH] c3_d _e3=d | ._e2.e2 (e3_d) | (_d3c) (c2d2) | (fe_dc) B4 |
[V:LH] A,,4 F,,4 | A,,4 [F,C]4 | B,,4 [_D,F,]4 | A,,4 B,,4 |
[V:RH] c4 (e_dcB) | (A3_G) (GAGF) | F6(f_e) | (_ed)(d^c) d4 |
[V:LH] A,,4 C,4 | F,,4 B,,4 | F,,4 [C,A,]4 | G,,4 D,4 |
% 5. bölüm
[V:RH] (^c3d) d4 | (d3_e) (e3d) | (d3^c) (c2d2) | (^cBA^G) A4 |
[V:LH] D,4 [F,A,]4 | D,4 G,,4 | D,4 A,,4 | A,,4 [E,^C]4 |
[V:RH] (A4 B2^c2) | (d2^cd) (_efed) | d6(_e2 | f_ede f4) |
[V:LH] A,,4 [E,G,]4 | D,4 G,,4 | D,4 [F,A,]4 | B,,4 F,,4 |
% 6. bölüm
[V:RH] (_e3f) .f2.f2 | (f2b2) (b3_a) | _a3g g2(gf) | (f_edc) B4 |
[V:LH] F,,4 [C,A,]4 | B,,4 [_D,F,]4 | F,,4 C,4 | D,4 B,,4 |
[V:RH] (c3d) _e2((3gfe) | (_e3d) (dedc) | c6(B2 | cBAB c4) |
[V:LH] A,,4 [F,C]4 | B,,4 [D,F,]4 | F,,4 [C,A,]4 | F,4 C,4 |
% 7. bölüm
[V:RH] (e3f) f4 | (a_g)(gf) (f3e) | (e3_d) (d2dc) | (fe_dc) B4 |
[V:LH] F,,4 [C,A,]4 | F,4 C,4 | C,4 B,,4 | A,,4 B,,4 |
[V:RH] c4 (_dedc) | (c3B A2c2) | B6(F2 | _GFGA B4) |
[V:LH] A,,4 B,,4 | C,4 F,,4 | B,,4 F,4 | F,,4 B,,4 |
% 8. bölüm
[V:RH] (c3_d) (_e3=d) | _e2e2 (e3_d) | (_d3c) (c2d2) | (fe_dc) B4 |
[V:LH] A,,4 F,,4 | A,,4 [F,C]4 | B,,4 [_D,F,]4 | A,,4 B,,4 |
[V:RH] c4 (e_dcB) | (A3_G) (GAGF) | F6(c_d) | (cBA_G) F4 |
[V:LH] A,,4 C,4 | F,,4 B,,4 | F,,4 [C,A,]4 | B,,4 F,,4 |
% 9. bölüm
[V:RH] |: z2AA A2A2 | (cB)(BA) B4 | z2cc c2c2 | (e_d)(dc) d4 |
[V:LH] |: F,,4 [C,F,]4 | F,,4 B,,4 | A,,4 [C,F,]4 | A,,4 B,,4 |
[V:RH] z2(c_d) (e2f2) | (_g2fe) (_dcB2) | z2(c_d) (cB)(BA) | (A_G)(GF) F4 :|
[V:LH] C,4 [G,B,]4 | C,4 B,,4 | A,,4 C,4 | C,4 F,,4 :|
`
  });

  add({
    id: 'piyano-mars-alay',
    group: 'Marşlar',
    title: 'Alay Marşı',
    tip: 'İkinci yarısı ilk yarısının aynısıdır: ilk yarıyı öğrenince bütün marşı çalarsın. 21. ölçüde sağ el bir oktav yukarı çıkar; o geçişi elin yerini bakmadan bulana kadar ayrı çalış.',
    abc: String.raw`X:1
T:Alay Marşı
C:Rıfat Bey (1820–1888) · piyano düzenlemesi
M:2/4
L:1/16
Q:1/4=116
%%score {RH | LH}
V:RH clef=treble
V:LH clef=bass
K:F
% Kaynak (sağ el): Nota Akışı kitaplığındaki "Alay Marşı" ezgisi, nota nota ve tekrarlarıyla. Dayandığı nota: Rıfat Bey'in 1. si bemol trompet
% partisi (MSBMA 149); E. Demirtaş ve S. Okçu, "Türk Askerî Marşlarında Makamsal Öğeler", Yegah Musicology Journal 9/1 (2026), s. 85-108, Nota 5.
% Telif: Rıfat Bey 1888'de öldü; ezgi serbest.
% Sol el: Düzenleme: Nota Akışı için yazıldı (bandonun eşliği alınmadı).
% Ton: aktarım yok, Fa majör.
% Kontrol: sağ el arac/denetle.py ile kitaplıktaki ezgiye karşı, bir kez ve tekrarlarıyla: nota nota aynı.
% İki elin birlikte verdiği sesler vuruş vuruş listelenip okundu.
% Giriş
[V:RH] F4 A3d | c2A2 FGAB | c2z2 !>!e4 | f2z2 z4 ||
[V:LH] F,,4 [C,A,]4 | F,4 D,4 | C,2z2 !>![C,G,]4 | F,2C,2 F,,4 ||
% A bölümü
[V:RH] F4 F4 | ABAG A4 | c3d B4 | A3G F4 |
[V:LH] F,,4 [C,A,]4 | F,,4 [C,A,]4 | F,,4 G,,4 | C,4 F,,4 |
[V:RH] c4 c4 | d3c e3d | c3A B3G | A4 z4 |
[V:LH] A,,4 [C,F,]4 | B,,4 C,4 | F,,4 C,4 | F,4 D,2C,2 |
[V:RH] F4 F4 | ABAG A4 | c3d B4 | A3G F4 |
[V:LH] F,,4 [C,A,]4 | F,,4 [C,A,]4 | F,,4 G,,4 | C,4 F,,4 |
[V:RH] c4 c4 | d3c e3d | c3A B3G | c8 |
[V:LH] A,,4 [C,F,]4 | B,,4 C,4 | A,,4 D,4 | C,4 D,2E,2 |
% B bölümü
[V:RH] |: c'4 d'4 | b3a g4 | c'4 b4 | a3g f4 |
[V:LH] |: F,4 [B,D]4 | G,4 [B,D]4 | C,4 [E,G,]4 | F,4 [A,C]4 |
[V:RH] a3g g3f | e3d c4 | f3g a3g | f4 z4 :|
[V:LH] D,4 B,,4 | C,4 [E,G,]4 | A,,4 C,4 | F,,4 C,4 :|
% C bölümü
[V:RH] |: e4 e4 | e4 e4 | g3f e3d | c3B A4 |
[V:LH] |: C,4 [G,C]4 | C,4 [G,C]4 | C,4 G,,4 | A,,4 F,,4 |
[V:RH] d4 d4 | c3d e3d | cdcB AGAB | c8 :|
[V:LH] B,,4 [D,F,]4 | A,,4 C,4 | F,,4 F,4 | C,4 D,2E,2 :|
% B bölümü
[V:RH] |: c'4 d'4 | b3a g4 | c'4 b4 | a3g f4 |
[V:LH] |: F,4 [B,D]4 | G,4 [B,D]4 | C,4 [E,G,]4 | F,4 [A,C]4 |
[V:RH] a3g g3f | e3d c4 | f3g a3g | f4 z4 :|
[V:LH] D,4 B,,4 | C,4 [E,G,]4 | A,,4 C,4 | F,,4 C,4 :|
% D bölümü
[V:RH] e4 g4 | fgfe d4 | e4 f4 | efed c4 |
[V:LH] C,4 [G,C]4 | D,4 [D,A,]4 | A,,4 D,4 | G,,4 C,4 |
[V:RH] c4 B4 | A4 c4 | F3G A3G | F4 z4 |
[V:LH] F,4 G,,4 | F,,4 A,,4 | B,,4 C,4 | F,,4 F,4 |
[V:RH] d3c B3A | G8 | c3B A3G | F4 z4 |
[V:LH] B,,4 [F,B,]4 | C,4 B,,4 | A,,4 C,4 | F,,4 F,4 |
[V:RH] a3g g3f | e3d c4 | f3g a3g | f4 z4 ||
[V:LH] D,4 B,,4 | C,4 [E,G,]4 | A,,4 C,4 | F,,4 C,4 ||
% B bölümü (son)
[V:RH] c'4 d'4 | b3a g4 | c'4 b4 | a3g f4 |
[V:LH] F,4 [B,D]4 | G,4 [B,D]4 | C,4 [E,G,]4 | F,4 [A,C]4 |
[V:RH] a3g g3f | e3d c4 | f3g a3g | f2f2 f2z2 ||
[V:LH] D,4 B,,4 | C,4 [E,G,]4 | A,,4 C,4 | F,2C,2 F,,2z2 ||
% Giriş (baştan)
[V:RH] F4 A3d | c2A2 FGAB | c2z2 !>!e4 | f2z2 z4 ||
[V:LH] F,,4 [C,A,]4 | F,4 D,4 | C,2z2 !>![C,G,]4 | F,2C,2 F,,4 ||
% A bölümü
[V:RH] F4 F4 | ABAG A4 | c3d B4 | A3G F4 |
[V:LH] F,,4 [C,A,]4 | F,,4 [C,A,]4 | F,,4 G,,4 | C,4 F,,4 |
[V:RH] c4 c4 | d3c e3d | c3A B3G | A4 z4 |
[V:LH] A,,4 [C,F,]4 | B,,4 C,4 | F,,4 C,4 | F,4 D,2C,2 |
[V:RH] F4 F4 | ABAG A4 | c3d B4 | A3G F4 |
[V:LH] F,,4 [C,A,]4 | F,,4 [C,A,]4 | F,,4 G,,4 | C,4 F,,4 |
[V:RH] c4 c4 | d3c e3d | c3A B3G | c8 |
[V:LH] A,,4 [C,F,]4 | B,,4 C,4 | A,,4 D,4 | C,4 D,2E,2 |
% B bölümü
[V:RH] |: c'4 d'4 | b3a g4 | c'4 b4 | a3g f4 |
[V:LH] |: F,4 [B,D]4 | G,4 [B,D]4 | C,4 [E,G,]4 | F,4 [A,C]4 |
[V:RH] a3g g3f | e3d c4 | f3g a3g | f4 z4 :|
[V:LH] D,4 B,,4 | C,4 [E,G,]4 | A,,4 C,4 | F,,4 C,4 :|
% C bölümü
[V:RH] |: e4 e4 | e4 e4 | g3f e3d | c3B A4 |
[V:LH] |: C,4 [G,C]4 | C,4 [G,C]4 | C,4 G,,4 | A,,4 F,,4 |
[V:RH] d4 d4 | c3d e3d | cdcB AGAB | c8 :|
[V:LH] B,,4 [D,F,]4 | A,,4 C,4 | F,,4 F,4 | C,4 D,2E,2 :|
% B bölümü
[V:RH] |: c'4 d'4 | b3a g4 | c'4 b4 | a3g f4 |
[V:LH] |: F,4 [B,D]4 | G,4 [B,D]4 | C,4 [E,G,]4 | F,4 [A,C]4 |
[V:RH] a3g g3f | e3d c4 | f3g a3g | f4 z4 :|
[V:LH] D,4 B,,4 | C,4 [E,G,]4 | A,,4 C,4 | F,,4 C,4 :|
% D bölümü
[V:RH] e4 g4 | fgfe d4 | e4 f4 | efed c4 |
[V:LH] C,4 [G,C]4 | D,4 [D,A,]4 | A,,4 D,4 | G,,4 C,4 |
[V:RH] c4 B4 | A4 c4 | F3G A3G | F4 z4 |
[V:LH] F,4 G,,4 | F,,4 A,,4 | B,,4 C,4 | F,,4 F,4 |
[V:RH] d3c B3A | G8 | c3B A3G | F4 z4 |
[V:LH] B,,4 [F,B,]4 | C,4 B,,4 | A,,4 C,4 | F,,4 F,4 |
[V:RH] a3g g3f | e3d c4 | f3g a3g | f4 z4 ||
[V:LH] D,4 B,,4 | C,4 [E,G,]4 | A,,4 C,4 | F,,4 C,4 ||
% B bölümü (son)
[V:RH] c'4 d'4 | b3a g4 | c'4 b4 | a3g f4 |
[V:LH] F,4 [B,D]4 | G,4 [B,D]4 | C,4 [E,G,]4 | F,4 [A,C]4 |
[V:RH] a3g g3f | e3d c4 | f3g a3g | f2f2 f2z2 |]
[V:LH] D,4 B,,4 | C,4 [E,G,]4 | A,,4 C,4 | F,2C,2 F,,2z2 |]
`
  });

  add({
    id: 'piyano-mars-mahmudiye',
    group: 'Marşlar',
    title: 'Mahmudiye Marşı',
    tip: 'Sol el bir kalın ses, bir çift ses çalar: aradaki sıçramayı tuşlara bakmadan bulana kadar onu tek başına çalış. Üçüncü bölümde sağ el bir vuruşta dört nota birden iner (Sol–Fa–Mi–Re); orada sol eli hafif tut.',
    abc: String.raw`X:1
T:Mahmudiye Marşı
C:Giuseppe Donizetti Paşa (1788–1856) · piyano düzenlemesi
M:4/4
L:1/16
Q:1/4=108
%%score {RH | LH}
V:RH clef=treble
V:LH clef=bass
K:F
% Kaynak (sağ el): Nota Akışı kitaplığındaki "Mahmudiye Marşı" ezgisi, nota nota ve tekrarlarıyla. Dayandığı nota:
% "Sultan's March, composed by Donizetti", Londra, Lewis & Co., 1853, https://archive.org/details/sultansmarch00doni ; oktav yeri "Marş-ı Sultanî" baskısından, https://nationalanthems.info/ote.htm
% Telif: Donizetti 1856'da öldü, baskı 1853; ezgi serbest. Baskıların arp ve piyano eşlikleri alınmadı.
% Sol el: Düzenleme: Nota Akışı için yazıldı.
% Ton: aktarım yok, Fa majör.
% Belirsiz: hız sayı olarak yazmıyor ("Marziale"), 108 varsayımdır.
% Kontrol: sağ el arac/denetle.py ile kitaplıktaki ezgiye karşı, bir kez ve tekrarlarıyla: nota nota aynı.
% İki elin birlikte verdiği sesler vuruş vuruş listelenip okundu.
% 1. bölüm
[V:RH] |: c3c | f6ed c3=Bc3d | (c8 A3)c' b3a | b3a b4 z3d' c'3=b |
[V:LH] |: z4 | F,,4 [C,A,]4 F,,4 [C,A,]4 | A,,4 [C,F,]4 F,4 [F,C]4 | B,,4 [D,F,]4 G,,4 [D,F,]4 |
[V:RH] c'3=b c'4 z4 c3c | f6ed c3=Bc3d | (c8 A2)zf e3d | g3e c4- c3e d3=B |
[V:LH] C,4 [E,G,]4 C,4 [E,G,]4 | F,,4 [C,A,]4 F,,4 [C,A,]4 | F,,4 [F,A,]4 A,,4 =B,,4 | C,4 [E,G,]4 C,4 G,,4 |
[V:RH] c3e c3e c4 :: z4 | c4 c3c c4 c4 | _d8 c2z2 z4 |
[V:LH] C,4 [E,G,]4 C,4 :: z4 | F,,4 [C,A,]4 F,,4 [C,A,]4 | B,,4 [_D,F,]4 F,,4 [C,A,]4 |
[V:RH] c4 c3c c4 c4 | =B8 c2z2 c3c | f6ed c3=Bc3d | (c8 A2)zd c3=B |
[V:LH] F,,4 [C,A,]4 F,,4 [C,A,]4 | G,,4 [D,F,]4 C,4 [E,G,]4 | F,,4 [C,A,]4 F,,4 [C,A,]4 | A,,4 [C,F,]4 D,4 G,,4 |
[V:RH] c3f A4- A3c B3G | F3a f3a f4 :: A3B | c6dc =B2c2d2c2 |
[V:LH] C,4 [F,A,]4 C,4 [E,B,]4 | F,,4 [C,A,]4 F,,4 :: z4 | F,,4 [C,A,]4 F,,4 [C,A,]4 |
[V:RH] f6c2 A4 A3B | c2d4c2 B2c4B2 | A4 (gfed c4) A3B | c6dc =B2c2d2c2 |
[V:LH] A,,4 [C,F,]4 F,,4 [C,A,]4 | F,,4 [C,A,]4 C,4 [E,G,]4 | F,,4 [F,A,]4 F,,4 [C,A,]4 | F,,4 [C,A,]4 F,,4 [C,A,]4 |
[V:RH] a4 (gfed c4) c3d | e3fe3f e3dc3=B | A4 e3c A4 :: A3_B |
[V:LH] F,4 [A,C]4 A,,4 [C,F,]4 | A,,4 [E,C]4 E,4 [E,^G,]4 | A,,4 [C,A,]4 A,,4 :: z4 |
[V:RH] G6A2 B3cd3c | c6A2 F4 A3d | c4 B3G B4 A3F | G6AG ^F2G2A2B2 |
[V:LH] C,4 [E,B,]4 C,4 [E,B,]4 | F,,4 [F,A,]4 F,,4 [C,A,]4 | C,4 [E,G,]4 C,4 F,,4 | C,4 [E,G,]4 C,4 [E,G,]4 |
[V:RH] c6dc =B2c2d2c2 | c2z2 a4 (3a2g2f2 (3f2e2d2 | d4 c3A c4 B3G | (G8 F4) :|
[V:LH] F,,4 [C,A,]4 F,,4 [C,A,]4 | F,,4 [C,A,]4 A,,4 B,,4 | B,,4 [C,F,]4 C,4 [E,B,]4 | C,4 [E,B,]4 F,,4 :|
% Baştan, birer kez
[V:RH] c3c | f6ed c3=Bc3d | (c8 A3)c' b3a | b3a b4 z3d' c'3=b |
[V:LH] z4 | F,,4 [C,A,]4 F,,4 [C,A,]4 | A,,4 [C,F,]4 F,4 [F,C]4 | B,,4 [D,F,]4 G,,4 [D,F,]4 |
[V:RH] c'3=b c'4 z4 c3c | f6ed c3=Bc3d | (c8 A2)zf e3d | g3e c4- c3e d3=B |
[V:LH] C,4 [E,G,]4 C,4 [E,G,]4 | F,,4 [C,A,]4 F,,4 [C,A,]4 | F,,4 [F,A,]4 A,,4 =B,,4 | C,4 [E,G,]4 C,4 G,,4 |
[V:RH] c3e c3e c4 z4 | c4 c3c c4 c4 | _d8 c2z2 z4 | c4 c3c c4 c4 |
[V:LH] C,4 [E,G,]4 C,4 z4 | F,,4 [C,A,]4 F,,4 [C,A,]4 | B,,4 [_D,F,]4 F,,4 [C,A,]4 | F,,4 [C,A,]4 F,,4 [C,A,]4 |
[V:RH] =B8 c2z2 c3c | f6ed c3=Bc3d | (c8 A2)zd c3=B | c3f A4- A3c B3G |
[V:LH] G,,4 [D,F,]4 C,4 [E,G,]4 | F,,4 [C,A,]4 F,,4 [C,A,]4 | A,,4 [C,F,]4 D,4 G,,4 | C,4 [F,A,]4 C,4 [E,B,]4 |
[V:RH] F3a f3a f4 |]
[V:LH] F,,4 [C,A,]4 F,,4 |]
`
  });

  add({
    id: 'piyano-mars-sivastopol',
    group: 'Marşlar',
    title: 'Sivastopol Marşı',
    tip: 'Sol el önce tek kalın ses, sonra üçlü akor çalar; 4. ve 28. ölçülerde ise ezgiyi sağ elle birlikte oktavlarla koşar. Bu koşuyu önce yalnız serçe parmağının çaldığı alt seslerle, yavaş çalış, sonra başparmağı ekle.',
    abc: String.raw`X:1
T:Sivastopol Marşı
C:Rıfat Bey (1820–1888) · piyano düzenlemesi
M:2/4
L:1/16
Q:1/4=84
%%score {RH | LH}
V:RH clef=treble
V:LH clef=bass
K:G
% Kaynak (iki el): Şamlı Selim'in "Sivastopol Şarkısı" yaprak notası, piyano için, İstanbul, 1928 öncesi (eski harfli); fotoğrafı:
% "Beşikten Mektebe, Mektepten Sefere… Geç Dönem Osmanlı Çocuk Şarkıları", İstanbul Üniversitesi OMAR (2021), s. 90, eser 42, 2. kaynak,
% https://cdn.istanbul.edu.tr/statics/osmanlimuzigi.istanbul.edu.tr/wp-content/uploads/2022/04/Besikten_Mektebe-kapak_ve_ic_sayfalar.pdf
% Sol el, bu dönem baskısının özgün sol elidir, hiçbir sesi değiştirilmedi. Sağ el kitaplıktaki "Sivastopol Marşı" ezgisidir; baskının
% sağ eliyle 24 ölçüde de aynıdır.
% Telif: Rıfat Bey 1888'de öldü. Baskıda düzenleyenin adı yok; adsız eser, 1928'den önce yayımlanmış: serbest.
% Ton: kitaplıkta do majör; burada tam dörtlü pes, baskının kendi tonu sol majör.
% Yazılmayan: baskının 14. ölçüsünde sağ elde fazladan duran es (baskı yanlışı) ve sondaki "A.D.C." (her kıta için başa dön).
% Sol el, fotoğrafın dokuz kat büyütülmüş görüntüsünden, dizek çizgilerine göre ses ses okundu.
% Belirsiz: baskıda hız yazmıyor, 84 varsayımdır.
% Kontrol: sağ el arac/denetle.py ile kitaplıktaki ezgiye karşı (--aktar -5), bir kez ve tekrarlarıyla: nota nota aynı.
% İki elin birlikte verdiği sesler vuruş vuruş listelenip okundu.
% Giriş
[V:RH] |: cBcd cdcB | BABc BcBA | AGAB ABAG | GABc dcd2 |
[V:LH] |: C,2.[E,G,C]2 C,2.[E,G,C]2 | G,,2.[D,G,B,]2 D,2.[G,B,]2 | ([A,,A,]2[C,C]2[B,,B,]2[A,,A,]2) | [G,,G,][A,,A,][B,,B,][C,C] [D,D][C,C].[D,D]2 |
[V:RH] cBcd cdcB | BABc BcBA | AGAB ABAG | G2GG G2G2 :|
[V:LH] C,2.[E,G,C]2 C,2.[E,G,C]2 | G,,2.[D,G,B,]2 D,2.[G,B,]2 | ([A,,A,]2[C,C]2[B,,B,]2[A,,A,]2) | G,,2[G,B,][G,B,] [G,B,]2[G,B,]2 :|
% 1. dize, iki kez
[V:RH] |: z2GG G2G2 | A2GA B4 | cdcB A2c2 | B3c BAG2 |
[V:LH] |: G,2G,G, G,2G,2 | A,2G,A, !>!B,4 | C,2.[E,G,C]2 C,2.[E,G,C]2 | G,,2[G,B,][G,B,] B,2B,2 |
[V:RH] z2GG G2G2 | A2GA B4 | cdcB A2c2 | B3c BAG2 |
[V:LH] G,2G,G, G,2G,2 | A,2G,A, !>!B,4 | (C,2.[E,G,C]2) (C,2.[E,G,C]2) | ([B,,B,]3[C,C]) ([B,,B,][A,,A,].[G,,G,]2) |
% 2. dize, iki kez
[V:RH] z2cc c2B2 | AGGA B4 | G2GB AGFA | GABc dcd2 |
[V:LH] (C,2C).C C2B,2 | A,G,G,A, !>!B,4 | G,2.B,2 D,2.[G,B,]2 | [G,,G,][A,,A,][B,,B,][C,C] [D,D][C,C].[D,D]2 |
[V:RH] z2cc c2B2 | AGGA B4 | G2GB AGFA | G4 z4 :|
[V:LH] C,2CC C2B,2 | A,G,G,A, !>!B,4 | G,2.B,2 D,2(.[G,B,]2 | [G,B,]4) z4 :|
`
  });

  add({
    id: 'piyano-mars-mecidiye',
    group: 'Marşlar',
    title: 'Mecidiye Marşı',
    tip: '2. bölümün başında sol el her vuruşta iki ses birden basar: Mi♭–Do, sonra Re–Si; eli açmadan ikisi arasında kay. Ardından sağ el sekiz notayla yarım yarım tırmanır, sol el orada davul gibi Sol ile Re\'yi çalar.',
    abc: String.raw`X:1
T:Mecidiye Marşı
C:Giuseppe Donizetti Paşa (1788–1856) · piyano düzenlemesi
M:4/4
L:1/16
Q:1/4=108
%%score {RH | LH}
V:RH clef=treble
V:LH clef=bass
K:Cm
% Kaynak (sağ el): Nota Akışı kitaplığındaki "Mecidiye Marşı" ezgisi, nota nota ve tekrarlarıyla. Dayandığı nota:
% eski bir el yazması notanın tıpkıbasımı, E. Üngör, Türk Marşları, s. 86-87, https://nationalanthems.info/ote-61.htm
% Telif: Donizetti 1856'da öldü, beste 1839; ezgi serbest. Kaynaktaki eşlik alınmadı, çünkü yazanı belli değil.
% Sol el: Düzenleme: Nota Akışı için yazıldı.
% Ton: kitaplıktaki gibi do minör ve do majör (kaynakta tam beşli pes).
% Belirsiz: hız sayı olarak yazmıyor ("Tempo di Marcia"), 108 varsayımdır.
% Kontrol: sağ el arac/denetle.py ile kitaplıktaki ezgiye karşı, bir kez ve tekrarlarıyla: nota nota aynı.
% İki elin birlikte verdiği sesler vuruş vuruş listelenip okundu.
% 1. bölüm
[V:RH] |: (c3e) | g4 g3g a4 (c'3a) | g12 (g3c') | (c'4 =b3)=a (a4 g3)^f |
[V:LH] |: z4 | C,4 [E,G,]4 F,4 [A,C]4 | E,4 [G,C]4 C,4 [E,G,]4 | C,4 G,,4 D,4 E,4 |
[V:RH] (e3f) (g3e) c4 (c3e) | (g6ab) c'4 c'3c' | (b6c'd') e'4 (e3f) | g4 g3g (b3a) (f3g) |
[V:LH] C,4 [E,G,]4 C,4 [E,G,]4 | E,4 [G,B,]4 A,,4 [E,C]4 | B,,4 [F,A,]4 E,4 [G,B,]4 | E,4 [E,B,]4 D,4 B,,4 |
[V:RH] e4 e3e e4 :: g3g | g4 g3g g4 g3g | g4 g3g g4 g3g |
[V:LH] E,4 [G,B,]4 E,4 :: z4 | [E,C]4 [D,=B,]4 [E,C]4 [D,=B,]4 | [E,C]4 [D,=B,]4 [E,C]4 [D,=B,]4 |
[V:RH] (g4 f3e) (e4 d3c) | G2A2=A2B2 =B2c2^c2d2 | (e6dc) (=B6cd) | c4 c'8 c'4- |
[V:LH] E,4 D,4 C,4 =A,,4 | G,,4 D,4 G,,4 D,4 | C,4 [E,G,]4 G,,4 [D,F,]4 | C,4 [E,G,]4 C,4 [E,G,]4 |
[V:RH] c'4 (b3a) (g3f) (d3e) | c4 c'3c' c'4 :: [K:C] (c3e) | g4 g3g (g4 a3g) |
[V:LH] F,4 [F,C]4 G,4 G,,4 | C,4 [E,G,]4 C,4 :: [K:C] z4 | C,4 [E,G,]4 C,4 [E,G,]4 |
[V:RH] c'4 (e3g) c4 (a3g) | f4 (B3d) G4 (g3f | e4) G2c2 e2G2c2e2 | g4 g3g (g4 a3g) |
[V:LH] C,4 [G,C]4 C,4 [G,C]4 | G,,4 [D,F,]4 G,,4 [F,B,]4 | C,4 [E,G,]4 C,4 [E,G,]4 | C,4 [E,G,]4 C,4 [E,G,]4 |
[V:RH] [1 c'4 (e3g) c4 (c'3b) | (ab)ag (^fg)fe (de)dc (Bc)BA | G4 g3g g4 :|2 c'4 e3e e4 (f3e) |
[V:LH] [1 C,4 [G,C]4 C,4 z4 | D,4 [A,C]4 D,4 D,4 | G,,4 [D,B,]4 G,,4 :|2 C,4 [G,C]4 C,4 [G,C]4 |
[V:RH] a4 (d3e) f4 (a3b | c'2)de fgab c'4 |: e3e | e4 (f3^d e4) (f3d |
[V:LH] F,4 [A,C]4 D,4 G,,4 | C,4 G,,4 C,4 |: z4 | C,4 [G,C]4 C,4 [G,C]4 |
[V:RH] e4) e3e e4 ^f4 | g4 (_a3^f) g4 (a3f) | g4 g3g g4 (c3e) | g4 g3g g4 (a3g) |
[V:LH] C,4 [G,C]4 C,4 D,4 | G,,4 [D,B,]4 G,,4 [D,B,]4 | G,,4 [D,B,]4 G,,4 z4 | C,4 [E,G,]4 C,4 [E,G,]4 |
[V:RH] c'4 e3e e4 (f3e) | a4 (d3e) f4 (A3B) | c2de fgab c'4 :|
[V:LH] C,4 [G,C]4 C,4 [G,C]4 | F,4 [A,C]4 D,4 G,,4 | C,4 G,,4 C,4 :|
`
  });

  add({
    id: 'piyano-mars-aziziye',
    group: 'Marşlar',
    title: 'Aziziye Marşı',
    tip: 'Girişteki yarım yarım inişte sol el yalnız ilk vuruşu basar: sağ elin parmaklarını orada yavaşça yerleştir. 1. bölümde ezgi uzun notalarda bir üst sese kayar (Re–Mi♭, Fa♯–Sol); sol el altında eşit dörtlükleri sürdürür.',
    abc: String.raw`X:1
T:Aziziye Marşı
C:Callisto Guatelli Paşa (1819–1899) · piyano düzenlemesi
M:C|
L:1/16
Q:1/4=160
%%score {RH | LH}
V:RH clef=treble
V:LH clef=bass
K:Cm
% Kaynak (sağ el): Nota Akışı kitaplığındaki "Aziziye Marşı" ezgisi, nota nota ve tekrarlarıyla. Dayandığı nota:
% S. Okçu ve M. Yanar, "Callisto Guatelli'nin Sultan Abdülaziz'in Müzikal Kimliği Üzerindeki Etkileri", Yegah Musicology Journal 7/3 (2024), s. 409-411, Nota 4.
% Telif: Guatelli 1899'da öldü; ezgi serbest. Kaynaktaki eşlik alınmadı, çünkü yazanı belli değil.
% Sol el: Düzenleme: Nota Akışı için yazıldı.
% Ton: aktarım yok, do minör. Kitaplıktaki gibi giriş, 1. ve 2. bölüm (kaynakta "Fine"ye kadar).
% Belirsiz: hız sayı olarak yazmıyor ("Tempo di marcia"), 160 varsayımdır.
% Kontrol: sağ el arac/denetle.py ile kitaplıktaki ezgiye karşı, bir kez ve tekrarlarıyla: nota nota aynı.
% İki elin birlikte verdiği sesler vuruş vuruş listelenip okundu.
% Giriş
[V:RH] c4 (c2e2) a4 g4 | (^f4 g4) z8 | e4 (c2d2) e4 (d2c2) | (=B2d2) G8 z4 |
[V:LH] C,4 [E,G,]4 F,4 E,4 | [D,C]4 [D,=B,]4 G,,4 z4 | C,4 [E,G,]4 C,4 [E,G,]4 | G,,4 [D,=B,]4 [D,=B,]4 G,,4 |
[V:RH] c4 (c2e2) (a4 g4) | (=f4 a4) z8 | z2 g2^f2=f2 =e2_e2d2_d2 | c4 z4 z8 |
[V:LH] C,4 [E,G,]4 F,4 E,4 | F,4 [F,C]4 F,4 z4 | [G,,G,]4 z4 z8 | C,4 G,,4 C,,4 z4 |
% 1. bölüm
[V:RH] |: G2c2 (d8 e4) | c2e2 (^f8 g4) | a2=b2 (d'8 c'4) | (c'2g)z g8 g4 |
[V:LH] |: C,4 [E,G,]4 C,4 [G,C]4 | C,4 [E,C]4 C,4 [E,G,]4 | G,,4 [F,=B,]4 [F,=B,]4 C,4 | C,4 [E,G,]4 C,4 [E,G,]4 |
[V:RH] (f2d'2) (g8 f4) | (e2c'2) (f8 e4) | (d2=b2) (e8 d4) | (c2=B2c2d2) G4 z4 |
[V:LH] G,,4 [F,=B,]4 D,4 [F,=B,]4 | C,4 [E,G,]4 C,4 [E,G,]4 | G,,4 [F,=B,]4 G,,4 [F,=B,]4 | C,4 D,4 G,,4 z4 |
[V:RH] G2c2 (d8 e4) | c2e2 (^f8 g4) | a2=b2c'2b2 (d'2c'2)f2a2 | (a2g)z g8 g4 |
[V:LH] C,4 [E,G,]4 C,4 [G,C]4 | C,4 [E,C]4 C,4 [E,G,]4 | G,,4 [D,F,]4 F,4 [A,C]4 | C,4 [E,G,]4 C,4 [E,G,]4 |
[V:RH] (g2b2) a4- a2f2e2d2 | (^f2a2) g4- g2e2d2c2 | (g2^f2)g2a2 (g2^f2)e2d2 | (c2e2)g2c'2 c4 z4 :|
[V:LH] F,4 [A,C]4 F,4 [A,C]4 | E,4 [G,C]4 C,4 [E,G,]4 | G,,4 [D,=B,]4 G,,4 [D,=B,]4 | C,4 [E,G,]4 C,4 z4 :|
% 2. bölüm
[V:RH] |: (b6d'2) c'4 a4 | g4 c'4 b8 | (B2g2)f2=e2 f6A2 | (G2c2)B2=A2 B8 |
[V:LH] |: B,,4 [F,A,]4 D,4 [F,A,]4 | E,4 [G,B,]4 E,4 [G,B,]4 | B,,4 [A,D]4 D,4 [F,A,]4 | E,4 [G,B,]4 E,4 [G,B,]4 |
[V:RH] (b6d'2) c'4 a4 | g4 c'4 b8 | (A2c2)=B2A2 (_B6G2) | (G2e2)d2^c2 (d6G2) |
[V:LH] B,,4 [F,A,]4 D,4 [F,A,]4 | E,4 [G,B,]4 E,4 [G,B,]4 | A,,4 [E,A,]4 E,4 [G,B,]4 | G,,4 [G,=B,]4 G,,4 [G,=B,]4 |
[V:RH] (G2e2)d2^c2 (d6G2) | (G2f2)e2d2 (e6A2) | (G2g2)f2=e2 (f6G2) | (G2a2)g2^f2 g2g2g2g2 |
[V:LH] G,,4 [G,=B,]4 G,,4 [G,=B,]4 | C,4 [E,G,]4 C,4 C,4 | G,,4 [G,=B,]4 G,,4 [G,=B,]4 | G,,4 [D,=B,]4 G,,4 z4 |
[V:RH] (g2b2) a4- a2f2e2d2 | ^f2a2 g4- g2e2d2c2 | g2e2f2d2 e2c2d2=B2 | c4 e2g2 c'4 z4 :|
[V:LH] F,4 [A,C]4 F,4 [A,C]4 | E,4 [G,C]4 C,4 [E,G,]4 | E,4 D,4 C,4 G,,4 | C,4 G,,4 C,,4 z4 :|
`
  });

  add({
    id: 'piyano-mars-kacanik',
    group: 'Marşlar',
    title: 'Kaçanik Marşı (kısa)',
    tip: 'Girişte sağ el trompet çağrısını çalar, sol el altında hep Si♭ ile Fa\'yı davul gibi basar. 1. bölüm beş bemollüdür: önce sağ elin onaltılıklarını dört dört, siyah tuşların yerini bularak çalış.',
    abc: String.raw`X:1
T:Kaçanik Marşı (kısa)
C:İbrahim Mehmet Ali (1874–1936) · piyano düzenlemesi
M:2/4
L:1/16
Q:1/4=112
%%score {RH | LH}
V:RH clef=treble
V:LH clef=bass
K:Bbm
% Kaynak (sağ el): Nota Akışı kitaplığındaki "Kaçanik Marşı (kısa)" ezgisi, nota nota ve tekrarlarıyla. Dayandığı nota:
% İbrahim Mehmet Ali'nin el yazması mi bemol klarnet partisi ve trompet partisinin girişi (MSBMA 233); E. Demirtaş ve S. Okçu, Yegah Musicology Journal 9/1 (2026), s. 85-108, Nota 7 ve 8
% Telif: besteci 1936'da öldü; ezgi serbest.
% Sol el: Düzenleme: Nota Akışı için yazıldı.
% Ton: aktarım yok; si bemol minör, trio mi bemol majör.
% Kısa sürüm: giriş, 1. bölüm ve trio (kitaplıktaki gibi).
% Belirsiz: marşın kaydı bulunamadı, hız varsayımdır.
% Kontrol: sağ el arac/denetle.py ile kitaplıktaki ezgiye karşı, bir kez ve tekrarlarıyla: nota nota aynı.
% İki elin birlikte verdiği sesler vuruş vuruş listelenip okundu.
% Giriş (trompet)
[V:RH] B3F | B2F6- | F2z2 =d3B | =d2B6- |
[V:LH] z4 | [B,,F,]4 B,,4 | [B,,F,]4 B,,4 | [B,,F,]4 B,,4 |
[V:RH] B2z2 F3B | =d8- | =d2z2 F3B | =d8- |
[V:LH] [B,,F,]4 B,,4 | [B,,F,]4 B,,4 | [B,,F,]4 B,,4 | [B,,F,]4 B,,4 |
[V:RH] =d2z2 z2FF | B2=d2 B2FF | B2F2 B2FF | B2=d2 B2FF |
[V:LH] [B,,F,]4 B,,4 | [B,,F,]4 B,,4 | [B,,F,]4 B,,4 | [B,,F,]4 B,,4 |
[V:RH] B2F2 B4 | F3F B3B | F3F B3B | F2FF F2F2 |
[V:LH] [B,,F,]4 B,,4 | [B,,F,]4 B,,4 | [B,,F,]4 B,,4 | [B,,F,]4 B,,4 |
[V:RH] B4 F4 | F3F B3B | F3F B3B | F2FF F2F2 |
[V:LH] [B,,F,]4 B,,4 | [B,,F,]4 B,,4 | [B,,F,]4 B,,4 | [B,,F,]4 B,,4 |
[V:RH] B2z2 z2(3fg=a | b4 d'c'd'e' | d'c'b4=ab | c'3d' e=deg |
[V:LH] [B,,F,]4 z4 | B,,4 [F,D]4 | B,,4 [D,F,]4 | F,,4 [E,=A,]4 |
[V:RH] f=ef4ef | g2=ag f2=ef | =efd4ed | d'c'c'b b=aag |
[V:LH] B,,4 [D,F,]4 | F,,4 B,,4 | B,,4 [F,D]4 | B,,4 F,4 |
[V:RH] gff=e f_edc | B4 dcde | dcB4=AB | c3d e=deg |
[V:LH] F,,4 [E,=A,]4 | B,,4 [F,D]4 | B,,4 [D,F,]4 | F,,4 [E,=A,]4 |
[V:RH] f=ef4ef | g3f g2fg | =abc'4ba | c'b=ag fedc |
[V:LH] B,,4 [F,D]4 | E,4 [E,G,]4 | F,,4 [E,=A,]4 | F,,4 [E,=A,]4 |
[V:RH] B2{c}B=A B2(3fg=a | b4 d'c'd'e' | d'c'b4=ab | c'3d' e=deg |
[V:LH] B,,2[F,D]2 B,,2z2 | B,,4 [F,D]4 | B,,4 [D,F,]4 | F,,4 [E,=A,]4 |
[V:RH] f=ef4ef | g2=ag f2=ef | =efd4ed | d'c'c'b b=aag |
[V:LH] B,,4 [D,F,]4 | F,,4 B,,4 | B,,4 [F,D]4 | B,,4 F,4 |
[V:RH] gff=e f_edc | B4 dcde | dcB4=AB | c3d e=deg |
[V:LH] F,,4 [E,=A,]4 | B,,4 [F,D]4 | B,,4 [D,F,]4 | F,,4 [E,=A,]4 |
[V:RH] f=ef4ef | g3f g2fg | =abc'4ba | c'b=ag fedc |
[V:LH] B,,4 [F,D]4 | E,4 [E,G,]4 | F,,4 [E,=A,]4 | F,,4 [E,=A,]4 |
[V:RH] B2{c}B=A B2z2 | [K:Eb] e8 | e3d e3f | g6e2 |
[V:LH] B,,2[F,D]2 B,,2z2 | [K:Eb] E,4 [G,B,]4 | E,4 [G,B,]4 | E,4 [G,B,]4 |
[V:RH] B4 B3B | a8 | a3g f3e | g6^fg |
[V:LH] E,4 [G,B,]4 | B,,4 [F,A,]4 | B,,4 [F,A,]4 | E,4 [G,B,]4 |
[V:RH] g4 g3g | c'6b2 | b2fg a4 | (3a2e2f2 g4 |
[V:LH] E,4 [G,B,]4 | A,,4 [E,C]4 | B,,4 [F,A,]4 | B,,4 E,4 |
[V:RH] g2z^f g2za | g6f2 | f'e'c'd' f'3d' | c'8 |
[V:LH] E,4 [G,B,]4 | E,4 [G,B,]4 | B,,4 [F,B,]4 | F,4 [=A,C]4 |
[V:RH] c'4 z4 | c'3b b4 | a8 | g3b b4 |
[V:LH] F,4 B,,4 | E,4 [G,B,]4 | B,,4 [F,A,]4 | E,4 [G,B,]4 |
[V:RH] g8 | g3f f3e | e3d d3c | c3B d3c |
[V:LH] E,4 [G,B,]4 | B,,4 C,4 | G,,4 A,,4 | E,4 F,4 |
[V:RH] c3B B3c | c3B B4 | A8 | g3b b4 |
[V:LH] B,,4 [F,A,]4 | E,4 [G,B,]4 | B,,4 [D,F,]4 | E,4 [G,B,]4 |
[V:RH] g8 | g3f f3e | e3d d3c | c3B g2df |
[V:LH] E,4 [G,B,]4 | B,,4 C,4 | G,,4 A,,4 | E,4 B,,4 |
[V:RH] e2ee e2z2 |]
[V:LH] E,2[G,B,]2 E,2z2 |]
`
  });

  add({
    id: 'piyano-mars-estergon-kalasi',
    group: 'Marşlar',
    title: 'Estergon Kal\'ası',
    tip: 'Ölçü 2+2+2+3 sayılır: son vuruş bir sekizlik uzundur. Önce yalnız sol eli çalıp bu sayımı oturt. Ezgi onaltılıklarla inerken bas Sol–Fa♯–Mi–Si diye iner: o ölçüyü iki elle çok yavaş çalış.',
    abc: String.raw`X:1
T:Estergon Kal'ası
C:Anonim · Rumeli serhat türküsü · piyano düzenlemesi
M:2+2+2+3/8
L:1/16
Q:1/4=76
%%score {RH | LH}
V:RH clef=treble
V:LH clef=bass
K:Em
% Kaynak (sağ el): Nota Akışı kitaplığındaki "Estergon Kal'ası" ezgisi, nota nota ve tekrarlarıyla. Dayandığı nota:
% "Estergon Kal'ası, hicaz serhat türküsü, aksak", el yazısı tek sesli nota (yazan: "Everes"); B. Usta, "Mehter Musikisi, Bestekar Mehterler ve Türk Müziğine Katkıları" (yüksek lisans tezi, Hacettepe Üniversitesi, 2020), Ek 1, s. 153
% Telif: söz ve ezgi anonim (M. Güneş, Türkbilig 21, 2011, s. 184; F. Bayram, Avrasya Etüdleri 56, 2019, s. 205); serbest.
% Sol el: Düzenleme: Nota Akışı için yazıldı.
% Ton: aktarım yok; makam hicaz, karar sesi Si.
% Kaynakta "Davul" yazılı 4., 18. ve 29. ölçülerde ezgi susar; burada davulun yerine sol el kalın Si'yi vurur.
% Belirsiz: hız kaynakta yazmıyor, 76 varsayımdır.
% Kontrol: sağ el arac/denetle.py ile kitaplıktaki ezgiye karşı, bir kez ve tekrarlarıyla: nota nota aynı.
% İki elin birlikte verdiği sesler vuruş vuruş listelenip okundu.
% Aranağme (saz)
[V:RH] |: B4 ^G2A2 B2B2 !fermata!b6 | ba2b agga gfef e^dcB c2 | e4 e>^dcd c3B B6 | c4 z4 z4 z4 z2 |
[V:LH] |: B,,4 [F,B,]4 B,,4 [F,B,]6 | G,4 F,4 E,4 B,,6 | E,4 B,,4 A,,4 B,,6 | A,,4 B,,4 B,,2B,,2 B,,2B,,2B,,2 |
[V:RH] z4 ^G2A2 B4 b6 | ba2b agga gfef e^dcB cB | e2e2 e^dcd c3B B6 |1 B6 Bc BA^GA Bc^dB cA :|
[V:LH] B,,4 [F,B,]4 B,,4 [F,B,]6 | G,4 F,4 E,4 B,,6 | E,4 B,,4 A,,4 B,,6 |1 B,,4 [F,B,]4 B,,4 [F,B,]6 :|
[V:RH] [2 B6 fg fee^d e3B cd || e4 a2gf fee^d e6 | B4 c>^dcB BAA^G A4 z2 | ^def^g a2=gf gfed edcBA2 |
[V:LH] [2 B,,4 [F,B,]4 B,,4 E,6 || E,4 [G,B,]4 B,,4 [E,G,]6 | E,4 B,,4 E,4 A,,6 | B,,4 F,4 E,4 C,6 |
[V:RH] e8 e^dcd c4 BA | A6 Bc BA^GA Bc^dB cA |: B4 ^G2A2 B4 b6 | ba2b agga gfef e>^dcB c2 |
[V:LH] E,4 [G,B,]4 B,,4 A,,6 | A,,4 [E,A,]4 B,,4 [F,B,]6 |: B,,4 [F,B,]4 B,,4 [F,B,]6 | G,4 F,4 E,4 B,,6 |
[V:RH] [1 e4 e>^dcd c3B B6 | c4 z4 z4 z4 z2 :|2 e4 e^dcd c3B B6 | B6 fg fee^d e3B cd ||
[V:LH] [1 E,4 B,,4 A,,4 B,,6 | A,,4 B,,4 B,,2B,,2 B,,2B,,2B,,2 :|2 E,4 B,,4 A,,4 B,,6 | B,,4 [F,B,]4 B,,4 E,6 ||
% "Gönül yâr peşinde"
[V:RH] e4 a2gf fee^d e6 | B4 c2cB BAA^G A4 z2 | ^def^g a2=gf gfed edcBA2 | e8 e>^dcd c4 BA |
[V:LH] E,4 [G,B,]4 B,,4 [E,G,]6 | E,4 B,,4 E,4 A,,6 | B,,4 F,4 E,4 C,6 | E,4 [G,B,]4 B,,4 A,,6 |
[V:RH] A6 Bc BA^GA Bc^dB cA |: B4 ^G2A2 BB3 !fermata!b6 | ba2b agga gfef e^dcB c2 | e4 e>^dcd c3B B6 |
[V:LH] A,,4 [E,A,]4 B,,4 [F,B,]6 |: B,,4 [F,B,]4 B,,4 [F,B,]6 | G,4 F,4 E,4 B,,6 | E,4 B,,4 A,,4 B,,6 |
[V:RH] c4 z4 z4 z4 z2 | z4 ^G2A2 B4 b6 | ba2b agga gfef e^dcB cB | e2e2 e^dcd c3B B6 |
[V:LH] A,,4 B,,4 B,,2B,,2 B,,2B,,2B,,2 | B,,4 [F,B,]4 B,,4 [F,B,]6 | G,4 F,4 E,4 B,,6 | E,4 B,,4 A,,4 B,,6 |
[V:RH] [1 B6 Bc BA^GA Bc^dB cA :|2 B6 z12 |]
[V:LH] [1 B,,4 [F,B,]4 B,,4 [F,B,]6 :|2 B,,4 [F,B,]4 B,,4 z6 |]
`
  });

  add({
    id: 'piyano-nese-ye-ovgu',
    group: 'Kolay parçalar',
    title: 'Beethoven · Neşeye Övgü (9. Senfoni)',
    tip: 'İlk iki satırda sağ elin beş parmakla yetinir: Do 1, Sol 5. Sol el 1. satırda iki ses birden tutar, 2. satırda tek tek dörtlük çalar, 3. satırda uzun süre Sol\'den ayrılmaz. Önce satır satır yalnız sol eli çalış, sonra iki eli birleştir.',
    abc: String.raw`X:1
T:Beethoven · Neşeye Övgü (9. Senfoni)
C:Ludwig van Beethoven (1770–1827) · 9. Senfoni Op. 125 · piyano düzenlemesi
M:4/4
L:1/4
Q:1/4=96
%%score {RH | LH}
V:RH clef=treble
V:LH clef=bass
K:C
% Kaynak: ezgi, uygulamanın kitaplığındaki "Neşeye Övgü" ile aynıdır; Mutopia Project'teki "Ode to Joy" dizgisiyle (Peter Chubb,
% Public Domain, https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=528) nota nota karşılaştırıldı.
% Telif: Beethoven 1827'de öldü; ezgi serbest.
% Not: Senfonide 13. ölçünün ilk notası bir vuruş önce başlar (senkop); burada, yaygın söyleyişteki gibi, vuruşun üstündedir.
% Düzenleme: Nota Akışı için yazıldı; sol el yenidir, başka bir düzenlemeden alınmadı.
% Kontrol: sağ el arac/denetle.py ile kitaplıktaki ezgiye karşı, bir kez ve tekrarlarıyla: nota nota aynı.
% İki elin birlikte verdiği sesler vuruş vuruş listelenip okundu.
[V:RH] e e f g | g f e d | c c d e | e3/2 d/2 d2 |
[V:LH] [C,G,]4 | [G,B,]2 [C,G,]2 | [A,C]2 [G,B,] [E,C] | [G,C]2 [G,B,]2 |
[V:RH] e e f g | g f e d | c c d e | d3/2 c/2 c2 |
[V:LH] C, G, D, G, | E, G, C, G, | A,, E, B,, C, | F, G, C,2 |
[V:RH] d d e c | d e/f/ e c | d e/f/ e d | c d G2 |
[V:LH] [G,B,]2 [G,C]2 | [G,B,]2 [G,C]2 | [G,B,]2 [^G,B,]2 | [A,C] [^F,C] [G,B,]2 |
[V:RH] e e f g | g f e d | c c d e | d3/2 c/2 c2 |]
[V:LH] C, [G,C] D, [G,B,] | E, [G,B,] C, [G,B,] | A,, [E,A,] B,, C, | [F,A,] [G,B,] [C,E,G,]2 |]
`
  });

  add({
    id: 'piyano-sessiz-gece',
    group: 'Kolay parçalar',
    title: 'Gruber · Sessiz Gece (Stille Nacht)',
    tip: 'Sol elin ilk 9 ölçüde yerinden kalkmaz: Do–Sol–Mi, Si–Sol–Fa ve Do–La–Fa hep aynı konumdadır. 10. ölçüde kalın La\'ya, 11. ölçüde kalın Sol\'e iner. Ölçüyü iki geniş vuruşla say, sekizlikler hafif aksın.',
    abc: String.raw`X:1
T:Gruber · Sessiz Gece (Stille Nacht)
C:Franz Xaver Gruber (1787–1863) · 1818 · piyano düzenlemesi
M:6/8
L:1/8
Q:3/8=46
%%score {RH | LH}
V:RH clef=treble
V:LH clef=bass
K:C
% Kaynak: ezgi, uygulamanın kitaplığındaki "Gruber · Sessiz Gece" ile aynıdır. Onun kaynağı: belirtilmemiş; dizen Steve Dunlop,
% lisans: CC0 1.0; https://www.mutopiaproject.org/ftp/GruberFX/stille_nacht/.
% Telif: Gruber 1863'te öldü; ezgi serbest.
% Düzenleme: Nota Akışı için yazıldı; sol el yenidir, başka bir düzenlemeden alınmadı.
% Kontrol: sağ el arac/denetle.py ile kitaplıktaki ezgiye karşı (--aktar -7), bir kez ve tekrarlarıyla: nota nota aynı.
% İki elin birlikte verdiği sesler vuruş vuruş listelenip okundu.
[V:RH] !p!(G3/2A/G) E3 | (G3/2A/G) E3 | d2 d B3 | c2 c G3 |
[V:LH] C,G,E, C,G,E, | C,G,E, C,G,E, | B,,G,F, D,G,F, | C,G,E, C,G,E, |
[V:RH] A2 A (c3/2B/A) | (G3/2A/G) E3 | A2 A (c3/2B/A) | (G3/2A/G) E3 |
[V:LH] C,A,F, C,A,F, | C,G,E, C,G,E, | C,A,F, C,A,F, | C,G,E, C,G,E, |
[V:RH] !mf!d2 d (f3/2d/B) | c3 e3 | (c3/2G/E) (G3/2F/D) | !p!C6 |]
[V:LH] B,,G,F, D,G,F, | C,G,E, A,,E,C, | G,,E,G, G,,F,G, | C,G,E, [C,E,G,]3 |]
`
  });

  add({
    id: 'piyano-petzold-menuet-sol-major',
    group: 'Kolay parçalar',
    title: 'Petzold · Menuet, Sol majör (BWV Anh. 114)',
    tip: 'Sol elin ilk ölçüde iki ses birden tutar: Sol\'ü ölçü boyunca bırakma. Önce sol eli tek başına, yavaş çal; sonra iki eli ölçü ölçü birleştir.',
    abc: String.raw`X:1
T:Petzold · Menuet, Sol majör (BWV Anh. 114)
C:Christian Petzold (1677–1733)
M:3/4
L:1/8
Q:1/4=112
%%score {(RH RH2) | (LH LH2)}
V:RH clef=treble
V:RH2 clef=treble
V:LH clef=bass
V:LH2 clef=bass
K:G
% Kaynak: Mutopia Project, BWV Anh. 114 (Mutopia-2017/01/19-75), dizgi Allen Garvin, CC0; dayandığı baskı: Bach-Gesellschaft.
% Anna Magdalena Bach'ın nota defterinden (1725). Kaynakla nota nota karşılaştırıldı.
[V:RH] d2 GABc | d2 G2 G2 | e2 cdef | g2 G2 G2 |
[V:RH2] x6 | x6 | x6 | x6 |
[V:LH] [B,D]4 A,2 | B,6 | C6 | B,6 |
[V:LH2] G,4 x2 | x6 | x6 | x6 |
[V:RH] c2 dcBA | B2 cBAG | F2 GABG | {B}A6 |
[V:RH2] x6 | x6 | x6 | x6 |
[V:LH] A,6 | G,6 | D2 B,2 G,2 | D2 D,CB,A, |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] d2 GABc | d2 G2 G2 | e2 cdef | g2 G2 G2 |
[V:RH2] x6 | x6 | x6 | x6 |
[V:LH] B,4 A,2 | G,2 B,2 G,2 | C6 | B,2 CB,A,G, |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] c2 dcBA | B2 cBAG | A2 BAGF | G6 :|
[V:RH2] x6 | x6 | x6 | x6 :|
[V:LH] A,4 F,2 | G,4 B,2 | C2 D2 D,2 | G,4 G,,2 :|
[V:LH2] x6 | x6 | x6 | x6 :|
[V:RH] |: b2 gabg | a2 defd | g2 efgd | ^c2 Bc A2 |
[V:RH2] |: x6 | x6 | x6 | x6 |
[V:LH] |: G,6 | F,6 | E,2 G,2 E,2 | A,4 A,,2 |
[V:LH2] |: x6 | x6 | x6 | x6 |
[V:RH] AB^cdef | g2 f2 e2 | f2 A2 ^c2 | d6 |
[V:RH2] x6 | x6 | x6 | x6 |
[V:LH] A,6 | B,2 D2 ^C2 | D2 F,2 A,2 | D2 D,2 C2 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] d2 GF G2 | e2 GF G2 | d2 c2 B2 | AGFG A2 |
[V:RH2] x6 | x6 | x6 | x6 |
[V:LH] z2 D4 | z2 E4 | B,2 A,2 G,2 | D4 z2 |
[V:LH2] B,4 B,2 | C4 C2 | x6 | x6 |
[V:RH] DEFGAB | c2 B2 A2 | Bd G2 F2 | G6 :|
[V:RH2] x6 | x6 | x6 | [B,D]6 :|
[V:LH] z4 F,2 | E,2 G,2 F,2 | G,2 B,,2 D,2 | G,2 D,2 G,,2 :|
[V:LH2] D,6 | x6 | x6 | x6 :|
`
  });

  add({
    id: 'piyano-brahms-ninni',
    group: 'Kolay parçalar',
    title: 'Brahms · Ninni (Wiegenlied)',
    tip: 'Sol el vals gibi yürür: önce tek bas, ardından iki hafif akor. Akora Mi♭ girdiği iki yerde ezgi hemen ardından ince Fa\'ya çıkar; o çıkışı acele ettirme. Küçük süs notalarını vuruşun hemen önünde, hafif çal.',
    abc: String.raw`X:1
T:Brahms · Ninni (Wiegenlied)
C:Johannes Brahms (1833–1897) · Op. 49 No. 4 · kolay piyano düzenlemesi
M:3/4
L:1/8
Q:1/4=63
%%score {RH | LH}
V:RH clef=treble
V:LH clef=bass
K:F
% Kaynak: ezgi, uygulamanın kitaplığındaki "Brahms · Ninni" ile aynıdır. Onun kaynağı: Indiana Üniversitesi'ndeki eski baskı;
% dizen Mutopia Project, lisans: Public Domain; https://www.mutopiaproject.org/ftp/BrahmsJ/O49/Wiegenlied/.
% Telif: Brahms 1897'de öldü; ezgi serbest.
% Düzenleme: Nota Akışı için yazıldı; sol el yenidir, başka bir düzenlemeden alınmadı.
% Kontrol: sağ el arac/denetle.py ile kitaplıktaki ezgiye karşı, bir kez ve tekrarlarıyla: nota nota aynı.
% İki elin birlikte verdiği sesler vuruş vuruş listelenip okundu.
[V:RH] !p!AA | c3 A A2 | c2 z2 (Ac) | f2 e3 d | (d2 c2) (GA) |
[V:LH] z2 | F,2[A,C]2[A,C]2 | F,2[A,C]2[A,C]2 | F,2[G,B,]2[G,B,]2 | C,2[G,B,]2[G,B,]2 |
[V:RH] B2 G2 (GA) | B2 z2 (GB) | (ed) c2 e2 | f2 z2 FF |
[V:LH] E,2[G,B,]2[G,B,]2 | C,2[G,B,]2[G,B,]2 | C,2[G,B,]2[G,B,]2 | F,2[A,C]2[A,_E]2 |
[V:RH] f4 dB | c4 AF | B2 c2 d2 | {A}c4 FF |
[V:LH] F,2[B,D]2[B,D]2 | F,2[A,C]2[A,C]2 | C,2[G,B,]2[G,B,]2 | F,2[A,C]2[A,_E]2 |
[V:RH] f4 dB | c4 AF | (B2 {cB}A2) G2 | F4 z2 |]
[V:LH] D,2[F,B,]2[F,B,]2 | C,2[F,A,]2[F,A,]2 | C,2[F,A,]2[E,B,]2 | [F,A,C]4 z2 |]
`
  });

  add({
    id: 'piyano-auld-lang-syne',
    group: 'Kolay parçalar',
    title: 'İskoç halk ezgisi · Auld Lang Syne',
    tip: 'Kıtada sol el yarım notalarla iki ses tutar; nakaratta bas ile akoru sırayla çalar. Nakaratın sol elini önce tek başına çalış ve Fa, Mi, Fa, Mi♭, Re diye yürüyen bası duyur.',
    abc: String.raw`X:1
T:İskoç halk ezgisi · Auld Lang Syne
C:İskoç halk ezgisi, 18. yüzyıl · piyano düzenlemesi
M:4/4
L:1/8
Q:1/4=96
%%score {RH | LH}
V:RH clef=treble
V:LH clef=bass
K:F
% Kaynak: ezgi, uygulamanın kitaplığındaki "İskoç halk ezgisi · Auld Lang Syne" ile aynıdır. Onun kaynağı: geleneksel ezgi,
% belirtilmemiş; dizen MuseScore kullanıcısı (MuseScore 5821867, PDMX arşivi), lisans: CC0 1.0;
% https://zenodo.org/records/15571083.
% Telif: 18. yüzyıldan geleneksel ezgi; ezgi serbest.
% Düzenleme: Nota Akışı için yazıldı; sol el yenidir, başka bir düzenlemeden alınmadı.
% Kontrol: sağ el arac/denetle.py ile kitaplıktaki ezgiye karşı (--aktar -7), bir kez ve tekrarlarıyla: nota nota aynı.
% İki elin birlikte verdiği sesler vuruş vuruş listelenip okundu.
% Kıta
[V:RH] !mf!C2 | F3 E F2 A2 | G3 F G2 (AG) | F3 F A2 c2 | d6 d2 |
[V:LH] z2 | [F,A,]4 [F,A,]4 | [E,B,]4 [C,B,]4 | [F,A,]4 [_E,A,]4 | [D,B,]4 [B,,F,]4 |
[V:RH] c3 A (A2 F2) | G3 F G2 (AG) | F3 D (D2 C2) | F6 d2 |
[V:LH] [F,A,]4 [D,A,]4 | [G,B,]4 [C,B,]4 | [D,A,]4 [E,B,]4 | F,2C,2 F,,4 |
% Nakarat
[V:RH] !f!c3 A (A2 F2) | G3 F G2 A2 | c3 A (A2 c2) | d6 d2 |
[V:LH] F,2[A,C]2 F,2[A,C]2 | E,2[G,B,]2 C,2[G,B,]2 | F,2[A,C]2 _E,2[A,C]2 | D,2[F,B,]2 B,,2[F,B,]2 |
[V:RH] c3 A (A2 F2) | G3 F G2 (AG) | F3 D (D2 C2) | F6 |]
[V:LH] F,2[A,C]2 D,2[A,D]2 | G,2[B,D]2 C,2[E,B,]2 | B,,2[F,B,]2 C,2[E,B,]2 | F,2C,2F,,2 |]
`
  });

  add({
    id: 'piyano-mozart-menuet-fa-major',
    group: 'Kolay parçalar',
    title: 'Mozart · Menuet, Fa majör (K. 2)',
    tip: 'Ölçülerin çoğu bağlı iki sekizlikle başlar: ilkine biraz ağırlık ver, ikincisinden sonra elini kaldır. Ardından gelen dörtlükleri hafif ve ayrı çal.',
    abc: String.raw`X:1
T:Mozart · Menuet, Fa majör (K. 2)
C:Wolfgang Amadeus Mozart (1756–1791)
M:3/4
L:1/8
Q:1/4=108
%%score {RH | LH}
V:RH clef=treble
V:LH clef=bass
K:F
% Kaynak: Mutopia Project, K. 2 (Mutopia-2016/11/30-1770), dizgi Nicolas Morant, CC0; dayandığı baskı: Breitkopf & Härtel.
[V:RH] |: (fa) c2 c2 | (df) B2 B2 | (Ac) F2 E2 | (E4 F2) |
[V:LH] |: F,4 A,2 | B,4 B,2 | C4 C,2 | F,2 C,2 F,,2 |
[V:RH] (CE) G2 G2 | (CF) A2 A2 | (3(CE)G B2 A2 | (A4 G2) :|
[V:LH] C,6 | C,6 | C,2 E,2 F,2 | C2 G,2 C,2 :|
[V:RH] (c_e) A2 A2 | (Bd) G2 G2 | (Ac) ^F2 F2 | (^F4 G2) |
[V:LH] ^F,6 | G,6 | C2 D2 D,2 | G,2 D,2 G,,2 |
[V:RH] (Bd) G2 G2 | (Ac) F2 F2 | (GB) E2 E2 | (E4 F2) |
[V:LH] E,6 | F,6 | B,2 C2 C,2 | F,2 C,2 F,,2 |
[V:RH] (fa) c2 c2 | (df) B2 B2 | (Ac) F2 E2 | (E4 !fermata!F2) |
[V:LH] A,6 | B,6 | C4 C,2 | !fermata!D,6 |
[V:RH] (fa) c2 c2 | (df) B2 B2 | (Ac) F2 E2 | (E4 F2) |]
[V:LH] A,6 | B,6 | C4 C,2 | F,2 C,2 F,,2 |]
`
  });

  add({
    id: 'piyano-petzold-menuet-sol-minor',
    group: 'Kolay parçalar',
    title: 'Petzold · Menuet, Sol minör (BWV Anh. 115)',
    tip: 'Sol el ilk üç ölçüde birer uzun nota tutar, dördüncüde sağ el beklerken sekizliklerle iner. O inişi önce tek başına çalış.',
    abc: String.raw`X:1
T:Petzold · Menuet, Sol minör (BWV Anh. 115)
C:Christian Petzold (1677–1733)
M:3/4
L:1/8
Q:1/4=112
%%score {RH | LH}
V:RH clef=treble
V:LH clef=bass
K:Gm
% Kaynak: Mutopia Project, BWV Anh. 115 (Mutopia-2015/08/21-76), dizgi Allen Garvin, CC0; dayandığı baskı: Bach-Gesellschaft.
[V:RH] |: b2 a2 g2 | a2 d2 d2 | g2 GABc | d6 |
[V:LH] |: G,6 | F,6 | E,6 | D,2 DCB,A, |
[V:RH] e2 fedc | d2 edcB | c2 dcBc | !pralltriller!A6 |
[V:LH] [G,B,]4 A,2 | B,4 G,2 | A,2 ^F,2 G,2 | D,2 DCB,A, |
[V:RH] b2 !pralltriller!a2 g2 | a2 d2 d2 | g2 GABc | d6 |
[V:LH] G,6 | F,6 | E,6 | D,2 DC=B,A, |
[V:RH] !mordent!f2 gfed | e2 fedc | d2 g2 !pralltriller!c2 | [DFB]6 :|
[V:LH] [=B,D]4 G,2 | C2 A,2 F,2 | B,2 E,2 [F,A,]2 | B,2 B,,4 :|
[V:RH] |: d2 Bcd=e | f2 g2 a2 | b2 gabg | a2 ga f2 |
[V:LH] |: B,6 | A,2 G,2 F,2 | G,2 =E,2 C,2 | F,4 z2 |
[V:RH] FGABcd | e2 !mordent!d2 c2 | f2 B2 A2 | B6 |
[V:LH] A,2 G,2 F,2 | G,2 F,2 E,2 | D,2 E,2 F,2 | B,,2 D2 C2 |
[V:RH] G2 dc d2 | G2 ed e2 | Gd^FcGB | A4 z2 |
[V:LH] [=B,D]6 | C6 | B,2 A,2 G,2 | D2 A,G,^F,=E, |
[V:RH] D=E^FGAB | c2 B2 A2 | !pralltriller!Bc/d/ G2 ^F2 | [B,DG]6 :|
[V:LH] D,4 z2 | E,2 D,2 C,2 | B,,2 C,2 D,2 | G,2 G,,4 :|
`
  });

  add({
    id: 'piyano-schumann-melodi',
    group: 'Kolay parçalar',
    title: 'Schumann · Melodi (Op. 68 No. 1)',
    tip: 'Sol el hiç durmadan sekizlik çalar; onu ezgiden daha hafif tut. İki el de ince anahtarla yazılıdır, sol elin notalarını ona göre oku.',
    abc: String.raw`X:1
T:Schumann · Melodi (Op. 68 No. 1)
C:Robert Schumann (1810–1856)
M:4/4
L:1/8
Q:1/4=96
%%score {(RH RH2) | LH}
V:RH clef=treble
V:RH2 clef=treble
V:LH clef=treble
K:C
% Kaynak: Mutopia Project, Op. 68 No. 1 (Mutopia-2007/02/11-647), dizgi Philippe Hézaine, CC BY-SA 4.0; dayandığı baskı: Peters.
% İkinci kaynak: Schuberth & Co. baskısı, Leipzig 1867 (archive.org); baştan sona karşılaştırıldı, notalar aynı.
[V:RH] |: !p!!5!(e2 d2 c2 B2 | AcBd c2 G2) | !5!(g2 f2 e2 c2 | !1!B2 !2!!3![^FA]2 !1!G2) z2 :|
[V:RH2] |: x8 | x8 | x8 | x8 :|
[V:LH] |: !5!(CGFG EGCE | FDGF EFED) | !3!(EGDG CGEG | DGCD B,D G,2) :|
[V:RH] !3!(d2 c2 B2) z2 | !3!(f2 e2 d2) z2 | !>(!!5!(a2 g2 f2 !>)!e2 | dfeg f3 d) |
[V:RH2] x8 | x8 | x8 | x4 AcBd |
[V:LH] !2!(=FGEG DG^FG) | !3!(DGCG B,G^FG) | !2!(=FGEG DGCG | B,GC^C D2 G2) |
[V:RH] ([ce]2 d2 c2 B2 | AcBd c2 G2) | !5!(a2 g2 [Bf]2 [ce]2 | !3!d!5!f!1!B!3!d !2!c2) z2 |
[V:RH2] x8 | x8 | x8 | x8 |
[V:LH] !5!(CGFG EGCE | FDGF EFEC) | (FcEc DGCG | FAGF EGCE) |
[V:RH] !3!(d2 c2 B2) z2 | !3!(f2 e2 d2) z2 | !>(!!5!(a2 g2 f2 !>)!e2 | dfeg f3 d) |
[V:RH2] x8 | x8 | x8 | x4 AcBd |
[V:LH] (FGEG DG^FG) | (DGCG B,G^FG) | (=FGEG DGCG | B,GC^C D2 G2) |
[V:RH] ([ce]2 d2 c2 B2 | AcBd c2 G2) | (a2 g2 [Bf]2 [ce]2 | dfBd c2) z2 |]
[V:RH2] x8 | x8 | x8 | x8 |]
[V:LH] (CGFG EGCE | FDGF EFEC) | (FcEc DGCG | FAGF EG C2) |]
`
  });

  add({
    id: 'piyano-dvorak-largo',
    group: 'Kolay parçalar',
    title: 'Dvořák · Largo (Yeni Dünya Senfonisi)',
    tip: 'Noktalı sekizlik uzun, ardından gelen onaltılık kısa ve bağlıdır; yavaş hızda da bu farkı koru. Sol elin iki sesini aynı anda bas, akor değişene kadar bırakma. 3. satırın başında aynı sesler birbirinin ardından gelir.',
    abc: String.raw`X:1
T:Dvořák · Largo (Yeni Dünya Senfonisi)
C:Antonín Dvořák (1841–1904) · 9. Senfoni Op. 95, 2. bölüm · kolay piyano düzenlemesi
M:4/4
L:1/16
Q:1/4=52
%%score {RH | LH}
V:RH clef=treble
V:LH clef=bass
K:C
% Kaynak: ezgi, uygulamanın kitaplığındaki "Dvořák · Largo" ile aynıdır. Onun kaynağı: N. Simrock, Berlin 1894 (orkestra
% partisyonu); dizen Keith OHara, lisans: CC BY-SA 3.0; https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=1793.
% Telif: Dvořák 1904'te öldü; ezgi serbest.
% Not: Orkestranın akorları alınmadı, eşlik yenidir.
% Düzenleme: Nota Akışı için yazıldı; sol el yenidir, başka bir düzenlemeden alınmadı.
% Kontrol: sağ el arac/denetle.py ile kitaplıktaki ezgiye karşı (--aktar -7), bir kez ve tekrarlarıyla: nota nota aynı.
% İki elin birlikte verdiği sesler vuruş vuruş listelenip okundu.
[V:RH] !p!(E3G G4 E3D C4) | (D3E G3E D8) | (E3G G4 E3D C4) | (D2E2 D3C C8) |
[V:LH] [C,G,]8 [C,A,]8 | [B,,G,]8 [B,,G,]4[G,,F,]4 | [C,G,]8 [C,A,]8 | [F,A,]4[G,,F,]4 [C,E,G,]8 |
[V:RH] !<(!(A3c c4) (B2G2 A4) | (A2c2 B2G2 A8)!<)! | !<(!(A3c c4) (B2G2 A4) | (A2c2 B2G2 A8)!<)! |
[V:LH] [F,A,]8 [D,G,]4[C,A,]4 | [F,A,]4[G,B,]4 [F,C]8 | [F,A,]8 [D,G,]4[C,A,]4 | [F,A,]4[G,B,]4 [D,F,]4[G,,F,]4 |
[V:RH] !pp!(E3G G4 E2D2 C4) | (D3E G3E D8) | !<(!(E3G G4 c3d e4)!<)! | !f!(d3c d2A2 c8) |
[V:LH] C,4G,4 C,4A,4 | B,,4G,4 G,,4F,4 | [E,G,]8 [A,,E,]8 | [F,A,]8 [C,E,G,]8 |
[V:RH] !pp!(d3c d2A2 c8) | (d6c2 d4A4 | c16) |]
[V:LH] [F,A,]8 [C,E,G,]8 | [F,A,]8 [D,F,]8 | C,4G,4 [C,E,G,]8 |]
`
  });

  add({
    id: 'piyano-katibim',
    group: 'Kolay parçalar',
    title: 'Türk halk ezgisi · Kâtibim (Üsküdar\'a Gider İken)',
    tip: 'Sol elde bir kalıp durmadan yinelenir: kalın La, sonra Mi ile La birlikte. Onu tuşlara bakmadan çalana kadar tek başına tekrarla. Ara nağmede sağ el hep sekizlik çalar: yavaş başla, notalar eşitlenince hızlan.',
    abc: String.raw`X:1
T:Türk halk ezgisi · Kâtibim (Üsküdar'a Gider İken)
C:Türk halk ezgisi · piyano düzenlemesi
M:4/4
L:1/8
Q:1/4=112
%%score {RH | LH}
V:RH clef=treble
V:LH clef=bass
K:Am
% Kaynak: ezgi, uygulamanın kitaplığındaki "Türk halk ezgisi · Kâtibim" ile aynıdır. Onun kaynağı: geleneksel ezgi,
% belirtilmemiş; dizen MuseScore kullanıcısı (MuseScore 5885169, PDMX arşivi), lisans: CC0 1.0;
% https://zenodo.org/records/15571083.
% Telif: geleneksel ezgi; ezgi serbest.
% Not: Eşlik batı armonisiyle, sade yazıldı.
% Düzenleme: Nota Akışı için yazıldı; sol el yenidir, başka bir düzenlemeden alınmadı.
% Kontrol: sağ el arac/denetle.py ile kitaplıktaki ezgiye karşı, bir kez ve tekrarlarıyla: nota nota aynı.
% İki elin birlikte verdiği sesler vuruş vuruş listelenip okundu.
% Ara nağme
[V:RH] efed cBcd | efed cBA2 | efed cBcd | e8 |
[V:LH] A,,2[E,A,]2 A,,2[E,A,]2 | A,,2[E,A,]2 A,,2[E,A,]2 | A,,2[E,A,]2 A,,2[E,A,]2 | A,2G,2 F,2E,2 |
[V:RH] efed cBcd | efed cBA2 | BdcB BAA^G | A8 |
[V:LH] A,,2[E,A,]2 A,,2[E,A,]2 | A,,2[E,A,]2 A,,2[E,A,]2 | D,2[F,A,]2 E,2B,2 | A,,2E,2 A,,4 |
% Kıta
[V:RH] |: A3 e e2 e2 | fefg e2 e2 | d2 dd c2 d2 | e8 :|
[V:LH] |: A,,2[E,A,]2 A,,2[E,A,]2 | D,2[F,A,]2 C,2[G,C]2 | G,2[B,D]2 A,2B,2 | C2B,2 A,2G,2 :|
% Nakarat
[V:RH] A3 B c2 d2 | efed cBA2 | BdcB BA^GA | B8 |
[V:LH] A,,2[E,A,]2 A,,2[E,A,]2 | A,,2[E,A,]2 A,,2[E,A,]2 | D,2[F,A,]2 E,2B,2 | E,2B,2 ^G,2E,2 |
[V:RH] A3 B c2 d2 | efed cBA2 | BdcB BAA^G | A8 |]
[V:LH] A,,2[E,A,]2 A,,2[E,A,]2 | A,,2[E,A,]2 A,,2[E,A,]2 | D,2[F,A,]2 E,2E,,2 | A,,2E,2 [A,,A,]4 |]
`
  });

  add({
    id: 'piyano-schumann-mirildanma',
    group: 'Kolay parçalar',
    title: 'Schumann · Mırıldanma Şarkısı (Op. 68 No. 3)',
    tip: 'Sol elde her ikinci sekizlik neredeyse hep aynı Sol\'dür: onu çok hafif çal, aradaki kalın notalar duyulsun. Ortada iş değişir: sağ el hem ezgiyi tutar hem altındaki sekizlikleri çalar, sol el de fa anahtarına geçer. O bölümü önce ellerini ayırarak öğren.',
    abc: String.raw`X:1
T:Schumann · Mırıldanma Şarkısı (Op. 68 No. 3)
C:Robert Schumann (1810–1856)
M:4/4
L:1/8
Q:1/4=100
%%score {(RH RH2) | LH}
V:RH clef=treble
V:RH2 clef=treble
V:LH clef=treble
K:C
% Kaynak: Mutopia Project, Op. 68 No. 3 (Mutopia-2011/09/18-651), dizgi Philippe Hézaine, CC BY-SA 4.0; dayandığı baskı: Peters.
% İkinci kaynak: Schuberth & Co. baskısı, Leipzig 1867 (archive.org); baştan sona karşılaştırıldı, notalar aynı. İki p işareti o baskıdan alındı; 8. ölçünün son akorunda sol elin kaynakta ters duran iki parmağı ona göre düzeltildi.
[V:RH] (!p!!3!e2 d2 c2 d2 | e2 f2 g4) | (!4!f2 g2 e2 f2 | d2 f2 c2 d2) |
[V:RH2] x8 | x8 | x8 | x8 |
[V:LH] (!3!CG!4!B,G !5!A,GB,G | !4!CG!3!DG !2!EGEG) | (!3!DG!5!B,G !3!CG!5!A,G | !4!B,G!2!DG !5!A,G!4!B,G) |
[V:RH] (!3!e2 d2 c2 d2 | e2 f2 g4) | (!4!f2 g2 e2 f2 | d4 c2) z2 |
[V:RH2] x8 | x8 | x8 | x8 |
[V:LH] (!3!CGB,G A,GB,G | CGDG EGEG) | (DGB,G CGA,G | B,GB,F [!4!C!2!E]2) z2 |
[V:RH] (!5!B2 A2 G2 A2 | !5!B2 !4!c2 d4) | (!4!c2 d2 B2 c2 | !3!A2 !5!c2 !3!G2 A2) |
[V:RH2] BDAD GDAD | B!1!GcG dG^FG | cGdA BGcG | ADcD GDAD |
[V:LH] [K:clef=bass] (!3!G,2 ^F,2 E,2 F,2 | [K:clef=bass] G,2 A,2 B,4) | [K:clef=bass] (!4!E,2 ^F,2 G,2 E,2 | [K:clef=bass] ^F,2 A,2 E,2 F,2) |
[V:RH] (!5!B2 A2 G2 A2 | !5!B2 !3!c2 d2 e2 | c2 d2 B2 c2) | ([^FA]4 !1!G)Bcd |
[V:RH2] BDAD GDAD | BGcG dGeG | cGd!1!^F B!1!GcG | x8 |
[V:LH] [K:clef=bass] (!2!G,2 ^F,2 E,2 F,2 | [K:clef=bass] G,2 A,2 !2!B,2 C2 | [K:clef=bass] !2!A,2 B,2 !2!G,2 !4!E,2) | [K:clef=bass] ([D,C]4 [G,B,])(G,A,B,) |
[V:RH] (!p!e2 d2 c2 d2 | e2 f2 g4) | (f2 g2 e2 f2 | d2 f2 c2 d2) |
[V:RH2] x8 | x8 | x8 | x8 |
[V:LH] [K:clef=treble] (!3!CGB,G A,GB,G | CGDG EGEG) | (DGB,G CGA,G | B,GDG A,GB,G) |
[V:RH] (e2 d2 c2 d2 | e2 f2 g2 a2) | (f2 g2 e2 f2 | d4 c2) z2 |]
[V:RH2] x8 | x8 | x8 | x8 |]
[V:LH] (CGB,G A,GB,G | CGDG EGFG) | (DGB,G CGA,G | B,GG,F [CE]2) z2 |]
`
  });

  add({
    id: 'piyano-streabbog-vals',
    group: 'Kolay parçalar',
    title: 'Streabbog · Vals (Altın Yıldızlar No. 1)',
    tip: 'Sol el vals eşliğidir: ilk vuruşta kalın nota, sonra iki hafif akor. Önce sol eli ezbere çal, sonra ezgiyi ekle.',
    abc: String.raw`X:1
T:Streabbog · Vals (Altın Yıldızlar No. 1)
C:Jean Louis Gobbaerts, "Streabbog" (1835–1886)
M:3/4
L:1/8
Q:1/4=160
%%score {RH | LH}
V:RH clef=treble
V:LH clef=bass
K:C
% Kaynak: Mutopia Project, Les étoiles d'or No. 1 (Mutopia-2015/12/27-2092), dizgi Masamichi Hosoda, CC BY-SA 4.0; dayandığı baskı: G. Morosini & Co. 1882.
% Baştan tekrar (D.S. al Fine) açık yazıldı.
[V:RH] |: !3!g2 z2 z2 | g2 z2 z2 | !3!(g2 !2!^f2 !4!a2 | !3!g6) |
[V:LH] |: C,2 [E,G,]2 [E,G,]2 | C,2 [E,G,]2 [E,G,]2 | C,2 [E,G,]2 [E,G,]2 | C,2 [E,G,]2 [E,G,]2 |
[V:RH] !1!(e2 !2!^d2 !1!e2 | !5!a2) z2 .g2 | !1!d2 z2 !2!^c2 | !1!d6 |
[V:LH] C,2 [E,G,]2 [E,G,]2 | C,2 [E,G,]2 [E,G,]2 | G,,2 [F,G,]2 [F,G,]2 | G,,2 [F,G,]2 [F,G,]2 |
[V:RH] !3!g2 z2 z2 | g2 z2 z2 | (g2 ^f2 a2 | g6) |
[V:LH] C,2 [E,G,]2 [E,G,]2 | C,2 [E,G,]2 [E,G,]2 | C,2 [E,G,]2 [E,G,]2 | C,2 [E,G,]2 [E,G,]2 |
[V:RH] !1!(d2 !2!^c2 !1!d2) | !>!!5!(b4 a2) | g2 z2 !>![Bdg]2 | !>![Bdg]2 z2 z2 :|
[V:LH] D,2 [G,B,]2 [G,B,]2 | D,2 [^F,C]2 [F,C]2 | [G,B,]2 z2 !>![G,B,]2 | !>![G,B,]2 z2 z2 :|
[V:RH] |: !mf!!5!.{/g}b2 z2 !4!.{/f}a2 | !5!.{/g}b2 z2 !4!.{/f}a2 | .{/f}a2 z2 !3!.{/e}g2 | {/e}g6 |
[V:LH] |: G,,2 [F,G,]2 [F,G,]2 | G,,2 [F,G,]2 [F,G,]2 | C,2 [E,G,]2 [E,G,]2 | C,2 [E,G,]2 [E,G,]2 |
[V:RH] !1!!5!.[Ge]2 z2 .[Fd]2 | [Fd]6 | .[Fd]2 z2 .[Ec]2 | [Ec]6 |
[V:LH] G,,2 [F,G,]2 [F,G,]2 | G,,2 [F,G,]2 [F,G,]2 | C,2 [E,G,]2 [E,G,]2 | C,2 [E,G,]2 [E,G,]2 |
[V:RH] .{/g}b2 z2 !4!.{/f}a2 | .{/g}b2 z2 .{/f}a2 | .{/f}a2 z2 .{/e}g2 | {/e}g6 |
[V:LH] G,,2 [F,G,]2 [F,G,]2 | G,,2 [F,G,]2 [F,G,]2 | C,2 [E,G,]2 [E,G,]2 | C,2 [E,G,]2 [E,G,]2 |
[V:RH] .[Ge]2 z2 .[Fd]2 | [Fd]6 | !f![Ec]2 [Ec]2 [Ec]2 | [Ec]2 z2 z2 :|
[V:LH] G,,2 [F,G,]2 [F,G,]2 | G,,2 [F,G,]2 [F,G,]2 | C,2 [E,G,]2 [E,G,]2 | C,2 z2 z2 :|
[V:RH] |: [K:G] !3!B2 !2!A2 !1!G2 | !2!F2 !1!G2 e2 | d6- | d2 z2 z2 |
[V:LH] |: [K:G] G,2 [B,D]2 [B,D]2 | G,2 [B,D]2 [B,D]2 | A,2 [CD]2 [CD]2 | A,2 [CD]2 [CD]2 |
[V:RH] !3!c2 B2 A2 | !2!^G2 !1!A2 !4!f2 | !3!(e6 | d2) z2 z2 |
[V:LH] D,2 [F,C]2 [F,C]2 | D,2 [F,C]2 [F,C]2 | G,2 [B,D]2 [B,D]2 | G,2 [B,D]2 [B,D]2 |
[V:RH] !3!b2 a2 g2 | !2!f2 !1!g2 e'2 | d'6- | d'2 z2 z2 |
[V:LH] G,2 [B,D]2 [B,D]2 | G,2 [B,D]2 [B,D]2 | A,2 [CD]2 [CD]2 | A,2 [CD]2 [CD]2 |
[V:RH] !5!c'2 b2 a2 | e2 f2 a2 | g2 z2 !>![Bdg]2 | !>![Bdg]2 z2 z2 :|
[V:LH] D,2 [F,C]2 [F,C]2 | D,2 [F,C]2 [F,C]2 | [G,B,]2 z2 !>!G,,2 | !>!G,,2 z2 z2 :|
[V:RH] [K:C] !3!g2 z2 z2 | g2 z2 z2 | !3!(g2 !2!^f2 !4!a2 | !3!g6) |
[V:LH] [K:C] C,2 [E,G,]2 [E,G,]2 | C,2 [E,G,]2 [E,G,]2 | C,2 [E,G,]2 [E,G,]2 | C,2 [E,G,]2 [E,G,]2 |
[V:RH] !1!(e2 !2!^d2 !1!e2 | !5!a2) z2 .g2 | !1!d2 z2 !2!^c2 | !1!d6 |
[V:LH] C,2 [E,G,]2 [E,G,]2 | C,2 [E,G,]2 [E,G,]2 | G,,2 [F,G,]2 [F,G,]2 | G,,2 [F,G,]2 [F,G,]2 |
[V:RH] !3!g2 z2 z2 | g2 z2 z2 | (g2 ^f2 a2 | g6) |
[V:LH] C,2 [E,G,]2 [E,G,]2 | C,2 [E,G,]2 [E,G,]2 | C,2 [E,G,]2 [E,G,]2 | C,2 [E,G,]2 [E,G,]2 |
[V:RH] !1!(d2 !2!^c2 !1!d2) | !>!!5!(b4 a2) | g2 z2 !>![Bdg]2 | !>![Bdg]2 z2 z2 |
[V:LH] D,2 [G,B,]2 [G,B,]2 | D,2 [^F,C]2 [F,C]2 | [G,B,]2 z2 !>![G,B,]2 | !>![G,B,]2 z2 z2 |
[V:RH] !mf!!5!.{/g}b2 z2 !4!.{/f}a2 | !5!.{/g}b2 z2 !4!.{/f}a2 | .{/f}a2 z2 !3!.{/e}g2 | {/e}g6 |
[V:LH] G,,2 [F,G,]2 [F,G,]2 | G,,2 [F,G,]2 [F,G,]2 | C,2 [E,G,]2 [E,G,]2 | C,2 [E,G,]2 [E,G,]2 |
[V:RH] !1!!5!.[Ge]2 z2 .[Fd]2 | [Fd]6 | .[Fd]2 z2 .[Ec]2 | [Ec]6 |
[V:LH] G,,2 [F,G,]2 [F,G,]2 | G,,2 [F,G,]2 [F,G,]2 | C,2 [E,G,]2 [E,G,]2 | C,2 [E,G,]2 [E,G,]2 |
[V:RH] .{/g}b2 z2 !4!.{/f}a2 | .{/g}b2 z2 .{/f}a2 | .{/f}a2 z2 .{/e}g2 | {/e}g6 |
[V:LH] G,,2 [F,G,]2 [F,G,]2 | G,,2 [F,G,]2 [F,G,]2 | C,2 [E,G,]2 [E,G,]2 | C,2 [E,G,]2 [E,G,]2 |
[V:RH] .[Ge]2 z2 .[Fd]2 | [Fd]6 | !f![Ec]2 [Ec]2 [Ec]2 | [Ec]2 z2 z2 |]
[V:LH] G,,2 [F,G,]2 [F,G,]2 | G,,2 [F,G,]2 [F,G,]2 | C,2 [E,G,]2 [E,G,]2 | C,2 z2 z2 |]
`
  });

  add({
    id: 'piyano-bach-defteri-menuet-116',
    group: 'Kolay parçalar',
    title: 'Anna Magdalena Defteri · Menuet, Sol majör (BWV Anh. 116)',
    tip: 'Baştaki kalıbı iki el sırayla çalar: önce sağ el Sol Si Re Sol diye tırmanır, bir ölçü sonra sol el aynı notalarla karşılık verir. İki tırmanışı ayrı ayrı çalış, sonra durmadan birbirine bağla.',
    abc: String.raw`X:1
T:Anna Magdalena Defteri · Menuet, Sol majör (BWV Anh. 116)
C:Besteci bilinmiyor (yaklaşık 1725)
M:3/4
L:1/8
Q:1/4=120
%%score {RH | LH}
V:RH clef=treble
V:LH clef=bass
K:G
% Kaynak: Mutopia Project, BWV Anh. 116 (Mutopia-2013/01/06-77), dizgi Allen Garvin, CC0; dayandığı baskı: Bach-Gesellschaft.
% Anna Magdalena Bach'ın nota defterinden (1725); bestecisi bilinmiyor.
% İkinci kaynak: defterin 1906 baskısı (Callwey, Münih; archive.org), sayfa 50; bütün ölçüler okundu. Tek fark 15. ölçüde: sol elin ikinci notası orada Re, burada Do.
% Kontrol: Mutopia MIDI dosyasıyla nota nota aynı. Bağımsız bir MusicXML dizgisiyle de aynı; yalnız orada 39. ölçünün ilk vuruşu üçlemedir (La Si Do).
[V:RH] GBdgAf | g2 G2 G2 | GBdgAf | g2 G2 G2 |
[V:LH] G,4 D,2 | G,,B,,D,G,D,B,, | G,,4 D,2 | G,,B,,D,G,D,B,, |
[V:RH] e2 e2 eg | d2 d2 dg | c2 dcBc | A6 |
[V:LH] C,2 G,2 C,2 | B,,2 G,2 B,,2 | A,,2 F,2 G,2 | D,E,F,D,E,F, |
[V:RH] GBdgAf | g2 G2 G2 | GBdgAf | g2 G2 G2 |
[V:LH] G,4 D,2 | G,,B,,D,G,D,B,, | G,,4 D,2 | G,,B,,D,G,D,B,, |
[V:RH] e2 dcBA | d2 cBAG | (3(ABc) D2 F2 | G6 :|
[V:LH] C,2 E,2 G,2 | B,,2 D,2 G,2 | C,2 C,2 D,2 | G,2 D,2 G,,2 :|
[V:RH] |: GABAGF | G2 E2 E2 | gfegfe | f2 B2 B2 |
[V:LH] |: E,2 ^D,2 B,,2 | E,2 B,,2 E,,2 | E,2 G,2 B,2 | B,,^D,F,B,F,D, |
[V:RH] gfegfe | f2 B2 e2 | (3(fga) B2 ^d2 | e2 ^de f2 |
[V:LH] E,2 G,2 B,2 | B,,2 A,2 G,2 | A,2 B,2 B,,2 | E,6 |
[V:RH] g2 gfed | e2 edcB | c2 cBAG | F2 EF D2 |
[V:LH] B,,2 D,2 G,2 | C,2 D,2 E,2 | A,,2 B,,2 C,2 | D,2 A,,2 D,,2 |
[V:RH] A2 D2 D2 | B2 D2 D2 | c2 dcBc | A6 |
[V:LH] F,D,F,D,F,D, | G,D,G,D,G,D, | F,2 D,2 G,2 | D,E,F,D,E,F, |
[V:RH] GBdgAf | g2 G2 G2 | GBdgAf | g2 G2 G2 |
[V:LH] G,4 D,2 | G,,B,,D,G,D,B,, | G,,4 D,2 | G,,B,,D,G,D,B,, |
[V:RH] e2 dcBA | d2 cBAG | AB D2 F2 | G6 :|
[V:LH] C,2 E,2 G,2 | B,,2 D,2 G,2 | C,4 D,2 | G,2 D,2 G,,2 :|
`
  });

  add({
    id: 'piyano-cpe-bach-mars-re-major',
    group: 'Kolay parçalar',
    title: 'C. P. E. Bach · Marş, Re majör (BWV Anh. 122)',
    tip: 'Her ölçüyü iki geniş vuruş olarak say ve sağlam yürü. 5. ölçüden başlayarak sol el kalın Re ile bir oktav üstündeki Re arasında sıçrar: elini bir oktav açık tut. İkinci bölümde sol el susarken sağ elin sekizlikleri hızlanmasın.',
    abc: String.raw`X:1
T:C. P. E. Bach · Marş, Re majör (BWV Anh. 122)
C:Carl Philipp Emanuel Bach (1714–1788)
M:2/2
L:1/8
Q:1/2=76
%%score {RH | LH}
V:RH clef=treble
V:LH clef=bass
K:D
% Kaynak: MuseScore, "4 Pieces for Anna Magdalena Bach: 1. Marche" (MuseScore 5841493), lisans: CC0; dosya PDMX arşivinden: https://zenodo.org/records/15571083.
% Anna Magdalena Bach'ın nota defterinden (1725). Defterin 1906 baskısıyla (Callwey, Münih; archive.org, sayfa 60 ve 61) ölçü ölçü, nota nota karşılaştırıldı: aynı;
% yalnız 8. ölçüdeki trilli Si'nin uzatma noktası o baskıda görünmez, ölçü onsuz eksik kalır.
% İkinci bölümün sonundaki tekrar işareti dizgide yoktu; o baskıdaki gibi eklendi.
[V:RH] A2 | d2 A4 Bc | d2 A4 Bc | defg agfe | f2 d4 fe |
[V:LH] z2 | D,2 G,2 F,2 E,2 | D,2 G,2 F,2 E,2 | F,2 D,2 C,2 A,,2 | D,,2 D,C, D,2 D,,2 |
[V:RH] f2 d4 BA | B^G e2- edcB | A3 d {c}!trill!B3 A | A2 EA cAce | a6 :|
[V:LH] D,,2 D,C, D,2 D,,2 | D,,2 D,C, D,2 D,,2 | C,,2 F,,2 D,,2 E,,2 | A,,2 A,,A,, A,,A,,A,,A,, | A,,2 E,2 A,2 :|
[V:RH] |: e2 | a2 e4 f^g | a2 e4 f^g | a2 =gf efge | f2 d2- dAB=c |
[V:LH] |: z2 | A,2 D2 C2 B,2 | A,2 D2 C2 B,2 | A,2 B,2 C2 A,2 | D2 D,E, F,2 D,2 |
[V:RH] Bdef gB^cd | cefg acde | dgba gfed | c2 A4 dA |
[V:LH] G,2 z4 ^G,2 | A,2 z4 ^A,2 | B,2 G,2 E,2 G,2 | A,A,,A,G, F,E,F,D, |
[V:RH] BAGF GBeB | cABc defg | a2 d2 fedc | d2 Ad fdfa | d'6 :|
[V:LH] G,,2 z4 G,2 | A,2 z4 G,2 | F,2 B,2 G,2 A,2 | D,2 D,,D,, D,,D,,D,,D,, | D,,2 A,,2 D,2 :|
`
  });

  add({
    id: 'piyano-schumann-asker-marsi',
    group: 'Orta parçalar',
    title: 'Schumann · Asker Marşı (Op. 68 No. 2)',
    tip: 'İki el hep birlikte çalar: noktalı sekizlik, onaltılık, sekizlik ve es. Esleri say, notaları uzatma; sağ eldeki iki nota aynı anda insin.',
    abc: String.raw`X:1
T:Schumann · Asker Marşı (Op. 68 No. 2)
C:Robert Schumann (1810–1856)
M:2/4
L:1/8
Q:1/4=112
%%score {RH | LH}
V:RH clef=treble
V:LH clef=bass
K:G
% Kaynak: Mutopia Project, Op. 68 No. 2 (Mutopia-2007/02/11-650), dizgi Philippe Hézaine, CC BY-SA 4.0; dayandığı baskı: Peters.
% İkinci kaynak: Schuberth & Co. baskısı, Leipzig 1867 (archive.org); baştan sona karşılaştırıldı, notalar aynı.
[V:RH] !f![GB]3/2[Gc]/ [Gd] z | [Ge] z [Gd] z | [Fc] z [GB] z | [FA] z G z |
[V:LH] G,3/2A,/ B, z | C z B, z | A, z G, z | [D,C] z [G,B,] z |
[V:RH] !f![GB]3/2[Gc]/ [Gd] z | [Ge] z [Gd] z | [eg] z [df] z | [^ce] z d z |
[V:LH] G,3/2A,/ B, z | C z B, z | ^C z D z | [K:clef=treble] [A,G] z [DF] z |
[V:RH] !f![GB]3/2[Gc]/ [Gd] z | [Ge] z [Gd] z | [Fc] z [GB] z | [FA] z G z |
[V:LH] [K:clef=bass] G,3/2A,/ B, z | C z B, z | A, z G, z | [D,C] z [G,B,] z |
[V:RH] !f![GB]3/2[Gc]/ [Gd] z | [Ge] z [Gd] z | [eg] z [df] z | [^ce] z d z |
[V:LH] G,3/2A,/ B, z | C z B, z | ^C z D z | [K:clef=treble] [A,G] z [DF] z |
[V:RH] |: !f!D3/2E/ F2 | E2 D2 | [Fe] z [Gd] z | [Ac] z [GB] z |
[V:LH] |: [K:clef=bass] D,3/2E,/ F,2 | E,2 D,2 | C z B, z | [F,D] z [G,D] z |
[V:RH] !f![DFA]3/2E/ F2 | E2 D2 | [Ac] z [GB] z | [FA] z [GB] z |
[V:LH] D,3/2E,/ F,2 | E,2 D,2 | [F,D] z [G,D] z | [D,D] z [G,D] z |
[V:RH] !f![GB]3/2[Gc]/ [Gd] z | [Ge] z [Gd] z | [Fc] z [GB] z | [FA] z G z |
[V:LH] G,3/2A,/ B, z | C z B, z | A, z G, z | [D,C] z [G,B,] z |
[V:RH] C3/2D/ E2 | D2 C2 | D2 !f![Adf] z | !f![Bdg] z z2 :|
[V:LH] C,3/2D,/ E,2 | D,2 C,2 | D,2 D z | G, z z2 :|
`
  });

  add({
    id: 'piyano-greensleeves',
    group: 'Orta parçalar',
    title: 'İngiliz halk ezgisi · Greensleeves',
    tip: 'Kıtada sol el üç dörtlükle yürür, nakaratta sekizliklere geçer; geçerken vuruşun hızı değişmesin. Kıtanın başında Mi, Fa, Mi düz Fa ile, nakaratın başında Sol, Fa♯, Mi siyah tuşla çalınır: ikisini karıştırma.',
    abc: String.raw`X:1
T:İngiliz halk ezgisi · Greensleeves
C:Geleneksel İngiliz ezgisi (16. yüzyıl) · piyano düzenlemesi
M:3/4
L:1/8
Q:1/4=108
%%score {RH | LH}
V:RH clef=treble
V:LH clef=bass
K:Am
% Kaynak: ezgi, uygulamanın kitaplığındaki "Greensleeves" ile aynıdır. Onun kaynağı: geleneksel ezgi, belirtilmemiş; dizen Ralf
% Axel Gehlert, lisans: Public Domain; https://www.mutopiaproject.org/ftp/Traditional/GreensleevesAcc/.
% Telif: 16. yüzyıldan geleneksel ezgi; ezgi serbest.
% Düzenleme: Nota Akışı için yazıldı; sol el yenidir, başka bir düzenlemeden alınmadı.
% Kontrol: sağ el arac/denetle.py ile kitaplıktaki ezgiye karşı (--aktar -5), bir kez ve tekrarlarıyla: nota nota aynı.
% İki elin birlikte verdiği sesler vuruş vuruş listelenip okundu.
% Kıta
[V:RH] A2 | c4 d2 | e3 f e2 | d4 B2 | G3 A B2 |
[V:LH] z2 | A,,2E,2A,2 | C,2G,2C2 | G,,2D,2G,2 | E,2B,2G,2 |
[V:RH] c4 A2 | A3 ^G A2 | B4 ^G2 | E4 A2 |
[V:LH] A,,2E,2A,2 | D,2F,2A,2 | E,2^G,2B,2 | E,2B,2E,2 |
[V:RH] c4 d2 | e3 f e2 | d4 B2 | G3 A B2 |
[V:LH] A,,2E,2A,2 | C,2G,2C2 | G,,2D,2G,2 | E,2B,2G,2 |
[V:RH] c3 B A2 | ^G3 ^F ^G2 | A6 | A6 |
[V:LH] F,2A,2C2 | E,2B,2E,2 | A,,2E,2A,2 | A,2E,2A,,2 |
% Nakarat
[V:RH] g6 | g3 ^f e2 | d4 B2 | G3 A B2 |
[V:LH] C,G,CECG, | C,G,CECG, | G,,D,G,B,G,D, | E,G,B,EB,G, |
[V:RH] c4 A2 | A3 ^G A2 | B4 ^G2 | E6 |
[V:LH] A,,E,A,CE,C, | D,F,A,DA,F, | E,^G,B,EB,E, | E,^G,B,^G,E,D, |
[V:RH] g6 | g3 ^f e2 | d4 B2 | G3 A B2 |
[V:LH] C,G,CECG, | C,G,CECG, | G,,D,G,B,G,D, | E,G,B,EB,G, |
[V:RH] c3 B A2 | ^G3 ^F ^G2 | A6 | A6 |]
[V:LH] F,A,CA,F,A, | E,B,EB,E,B, | A,,E,A,CA,E, | A,,E,[A,C]4 |]
`
  });

  add({
    id: 'piyano-schumann-neseli-ciftci',
    group: 'Orta parçalar',
    title: 'Schumann · Neşeli Çiftçi (Op. 68 No. 10)',
    tip: 'Ezgi sol eldedir: onu öne çıkar, sağ elin kısa akorlarını hafif tut. Ortada sağ elin üst sesi de ezgiye katılır; önce sol eli ezberle.',
    abc: String.raw`X:1
T:Schumann · Neşeli Çiftçi (Op. 68 No. 10)
C:Robert Schumann (1810–1856)
M:4/4
L:1/8
Q:1/4=112
%%score {(RH RH2) | LH}
V:RH clef=treble
V:RH2 clef=treble
V:LH clef=bass
K:F
% Kaynak: Mutopia Project, Op. 68 No. 10 (Mutopia-2007/02/11-659), dizgi Philippe Hézaine, CC BY-SA 4.0; dayandığı baskı: Peters.
% İkinci kaynak: Schuberth & Co. baskısı, Leipzig 1867 (archive.org). 3. ölçüde sağ elin akoru dizgide bir oktav kalındır; baskıdaki ve 7. ölçüdeki gibi düzeltildi.
[V:RH] z | z [CFA][CFA] z z [FAc][FAc] z | z [FBd][Bd] z z [FAc][FAc] z | z [EBc] [EBc]2 z [CFA] [CFA]2 | z [CG] z [FG=B] z [EGc] [EGc]2 |
[V:RH2] x | x8 | x8 | x8 | x8 |
[V:LH] !f!(C, | F,3 A, C3 F, | B,DFD C3) (A, | B,G,C,B, A,F,C,A, | E,2 D,2 C,2) z !f!(C, |
[V:RH] z [CFA][CFA] z z [FAc][FAc] z | z [FBd][Bd] z z [FAc][FAc] z | z [EBc] [EBc]2 z [CFA] [CFA]2 | z [CG] z [FG=B] z [EGc][EGc] (C |
[V:RH2] x8 | x8 | x8 | x8 |
[V:LH] F,3 A, C3 F, | B,DFD C3) (A, | B,G,C,B, A,F,C,A, | E,2 D,2 C,2) z (C, |
[V:RH] !>!B3 A G3) (C | !>!B.A.G.F G3) !f!(C | F3) (A c3) (F | Bdfd c3) z |
[V:RH2] z [CE][CE] z z [B,C][B,C] z | z CC=B, z C!f!C z | z [A,C][A,C] z z [FA][FA] z | z [FB] z [FB] z [FA][FA] z |
[V:LH] !>!G,3 F, E,3) (C, | !>!G,.F,.E,.D, E,3) (C, | F,3) (A, C3) (F, | B,DFD C3) (A, |
[V:RH] z [EBc] [EBc]2 z [CFA][CFA][CFA] | z [DG] z [B,C] z [A,CF] ([A,CF] C | !>!B3 A G3) (C | !>!B.A.G.F G3) !f!(C |
[V:RH2] x8 | x8 | z [CE][CE] z z [B,C][B,C] z | z CC=B, z C!f!C z |
[V:LH] B,G,C,B, A,F,C,A, | [B,,G,]2 [C,E,]2 [F,F,]2) z (C, | !>!G,3 F, E,3) (C, | !>!G,.F,.E,.D, E,3) (C, |
[V:RH] F3) (A c3) (F | Bdfd c3) z | z [EBc] [EBc]2 z [CFA][CFA][CFA] | z [DG] z [B,C] z [A,CF] [A,CF] z |]
[V:RH2] z [A,C][A,C] z z [FA][FA] z | z [FB] z [FB] z [FA][FA] z | x8 | x8 |]
[V:LH] F,3) (A, C3) (F, | B,DFD C3) (A, | B,G,C,B, A,F,C,A, | [B,,G,]2 [C,E,]2 [F,F,]2) z2 |]
`
  });

  add({
    id: 'piyano-schumann-vahsi-binici',
    group: 'Orta parçalar',
    title: 'Schumann · Vahşi Binici (Op. 68 No. 8)',
    tip: 'Ezgi önce sağ elde, ortadaki Fa majör bölümde sol eldedir; öbür el kısa akorlar çalar. Notalar kısa kesilir, yalnız vurgulu (sf) olanlar bir sonrakine bağlıdır.',
    abc: String.raw`X:1
T:Schumann · Vahşi Binici (Op. 68 No. 8)
C:Robert Schumann (1810–1856)
M:6/8
L:1/8
Q:3/8=112
%%score {RH | LH}
V:RH clef=treble
V:LH clef=bass
K:C
% Kaynak: Mutopia Project, Op. 68 No. 8 (Mutopia-2007/02/11-655), dizgi Philippe Hézaine, CC BY-SA 4.0; dayandığı baskı: Peters.
% İkinci kaynak: Schuberth & Co. baskısı, Leipzig 1867 (archive.org); baştan sona karşılaştırıldı, notalar aynı.
[V:RH] |: !mf!.E | .A.E.A .c.A.c | !sfz!(ec).f .e.c.A | !sfz!(B^G).c .B.G.E | .A.E.c .B z .E |
[V:LH] |: z | [K:clef=treble] .[A,C] z z .[A,CE] z z | [A,CE]2 [A,DF] [A,CE] z z | [K:clef=bass] [E,^G,B,]2 [E,A,C] [E,G,B,] z z | .[A,C] z .[A,C] .[E,^G,B,] z z |
[V:RH] .A.E.A .c.A.c | !sfz!(ec).f .e.c.A | !sfz!(B^G).c .B.G.E | .A.E.^G .A z :|
[V:LH] [K:clef=treble] .[A,C] z z .[A,CE] z z | [A,CE]2 [A,DF] [A,CE] z z | [K:clef=bass] [E,^G,B,]2 [E,A,C] [E,G,B,] z z | .[A,C] z .[E,B,] .[A,C] z :|
[V:RH] z | .[CFA] z z .[CFA] z z | !sfz![FA]2 [FA] [FA] z z | !sfz![EGc]2 [EGc] [EGc] z z | .[FAc].A.F .[EG] z z |
[V:LH] .C, | .F,.C,.F, .A,.F,.A, | (CA,).D .C.A,.F, | (G,E,).A, .G,.E,.C, | .F,.C,.A, .[C,G,] z .C, |
[V:RH] .[CFA] z z .[CFA] z z | !sfz![FA]2 [FA] [FA] z z | [EGc]2 [EGc] [EGc] z z | .[CFA] z .[CG] .F z !mf!.E |
[V:LH] .F,.C,.F, .A,.F,.A, | (CA,).D .C.A,.F, | (G,E,).A, .G,.E,.C, | .F,.C,.E, .F, z z |
[V:RH] .A.E.A .c.A.c | !sfz!(ec).f .e.c.A | !sfz!(B^G).c .B.G.E | .A.E.c .B z .E |
[V:LH] .[A,C] z z .[A,CE] z z | [A,CE]2 [A,DF] [A,CE] z z | [E,^G,B,]2 [E,A,C] [E,G,B,] z z | .[A,C] z .[A,C] .[E,^G,B,] z z |
[V:RH] .A.E.A .c.A.c | !sfz!(ec).f .e.c.A | !sfz!(B^G).c .B.G.E | .A.E.^G .A z |]
[V:LH] [K:clef=treble] .[A,C] z z .[A,CE] z z | [A,CE]2 [A,DF] [A,CE] z z | [K:clef=bass] [E,^G,B,]2 [E,A,C] [E,G,B,] z z | .[A,C] z .[E,B,] .[A,C] z |]
`
  });

  add({
    id: 'piyano-schumann-ilk-kayip',
    group: 'Orta parçalar',
    title: 'Schumann · İlk Kayıp (Op. 68 No. 16)',
    tip: 'Sağ elin uzun bağlı cümleleri vardır: her yay bitince elini hafifçe kaldır. Sondaki vurgulu akorları iki el birlikte çalar; onları önce ayrı ayrı öğren.',
    abc: String.raw`X:1
T:Schumann · İlk Kayıp (Op. 68 No. 16)
C:Robert Schumann (1810–1856)
M:2/4
L:1/8
Q:1/4=84
%%score {(RH RH2) | (LH LH2)}
V:RH clef=treble
V:RH2 clef=treble
V:LH clef=bass
V:LH2 clef=bass
K:Em
% Kaynak: Mutopia Project, Op. 68 No. 16 (Mutopia-2007/02/11-676), dizgi Philippe Hézaine, CC BY-SA 4.0; dayandığı baskı: Peters.
% İkinci kaynak: Schuberth & Co. baskısı, Leipzig 1867 (archive.org); 27. ölçüdeki uzun Sol, o baskıdaki gibi sağ ele verildi.
[V:RH] !f!(g | !p!fe^de | B3) (e | c3) (e | B3) (B |
[V:RH2] x | x4 | x4 | x4 | x4 |
[V:LH] z | z4 | [K:clef=treble] z G- [EG]2 | z A- [EA]2 | z G- [EG]2 |
[V:LH2] x | x4 | x4 | x4 | x4 |
[V:RH] c)(cBA | G)(GFE) | (^D3 E | [^DF]3) !f!(g |
[V:RH2] x4 | x4 | x4 | x4 |
[V:LH] z (F^DF) | [K:clef=bass] z (EA,^A,) | z (^A, B,2-) | B,B,B,, z |
[V:LH2] x4 | x4 | x4 | x4 |
[V:RH] !p!fe^de | B3) (e | c3) (e | B3) (B |
[V:RH2] x4 | x4 | x4 | x4 |
[V:LH] z4 | [K:clef=treble] z G- [EG]2 | z A- [EA]2 | z G- [EG]2 |
[V:LH2] x4 | x4 | x4 | x4 |
[V:RH] c)(cBA | G)(GFE) | (^D3 F | E2) z |
[V:RH2] x4 | x4 | x4 | x3 |
[V:LH] z (F^DF) | [K:clef=bass] z (EA,^A,) | z (^A,B,=A, | [E,G,]) (E,E,,) |
[V:LH2] x4 | x4 | x4 | x3 |
[V:RH] |: (e | dcBc | A[=FB][Ec]) (e | dcB!>(!c | E[^DF]!>)![EG]) z |
[V:RH2] |: x | x4 | x4 | x4 | x4 |
[V:LH] |: z | z2 z (E | =FDC) z | z2 z (A, | CA,E,) [K:clef=treble] (G |
[V:LH2] |: x | x4 | x4 | x4 | x3 [K:clef=treble] x |
[V:RH] z2 z x | x4 | x4 | x3 (g |
[V:RH2] x3 (g | fe^de | =dcB!>(!c | BA!>)!GA) |
[V:LH] FE^DE | B,3) (G | FE^DE | =DCB,^D) |
[V:LH2] C4 | B,4 | A,4- | A,2 B,2 |
[V:RH] fe^de | B3) (e | c3) (e | B3) !f!!wedge!E |
[V:RH2] G4 | x4 | x4 | x4 |
[V:LH] x4 | z G- [EG]2 | z A- [EA]2 | z G- [EG] z |
[V:LH2] E4 | x4 | x4 | x4 |
[V:RH] !f!!>![Ed]!>![Ec] z !wedge!E | !f!!>![^Dc]!>![EB] !>(!.([CFA].[^CEG]) | [B,EG]2 !>)![A,B,^DF]2 | [G,B,E]2 z :|
[V:RH2] x4 | x4 | x4 | x3 :|
[V:LH] [K:clef=bass] !>![^G,B,]!>![A,C] z !wedge!E, | !>![F,A,]!>![G,B,] (A,,^A,,) | B,,2 B,,2- | B,, (E,E,,) :|
[V:LH2] x4 | x4 | x4 | x3 :|
`
  });

  add({
    id: 'piyano-beethoven-sonatin-sol-major',
    group: 'Orta parçalar',
    title: 'Beethoven · Sonatin, Sol majör, 1. bölüm (Anh. 5 No. 1)',
    tip: 'Küçük çarpma notaları kısa ve hafiftir; ezgiyi önce onlarsız çal, sonra ekle. Sol elin kırık akorlarını (5, 6 ve 41–47. ölçüler) ayrı çalış ve sağ elden hafif tut. 9–24. ölçüler iki kez çalınır. Bu sonatin Beethoven\'a atfedilir; onun olduğu kesin değildir.',
    abc: String.raw`X:1
T:Beethoven · Sonatin, Sol majör, 1. bölüm (Anh. 5 No. 1)
C:Ludwig van Beethoven (1770–1827)
M:4/4
L:1/8
Q:1/4=112
%%score {RH | LH}
V:RH clef=treble
V:LH clef=bass
K:G
% Kaynak: MuseScore 5907036 (PDMX arşivi, CC0), MuseScore kullanıcısı; dayandığı baskı belirtilmemiş. Parmak numaraları kaynağındır.
% Beethoven’a atfedilir; onun olduğu kesin değildir. İkinci bölüm (Romanze) alınmadı: serbest bir dizgisi bulunamadı.
% Kaynakta düzeltilen nota yok. 17. ölçüdeki "dolce" yazısının yerine, baştaki aynı ezgideki gibi p yazıldı.
% Kontrol: ikinci dizgi (PDMX 4670960) ve eski bir baskı (J. Fischer & Bro., New York 1944; archive.org) 34 ölçünün hepsinde aynı.
[V:RH] !p!!1!G4 ({/B}AGAB) | G2 (!>(!!5!g!2!d) (!4!d!2!B)(!2!B!>)!!1!G) | !3!c4 ({/c}BABc) | !1!A2 (de dBcA) |
[V:LH] [!4!G,!2!B,]4 [!5!F,!1!C]4 | [G,B,]2 z2 z4 | [!5!D,!1!A,]4 [D,G,]4 | [D,F,]2 z2 z4 |
[V:RH] !1!G4 ({/B}AGAB) | !4!c4 ({/f}!3!edef) | (!5!gd)(ec) (!3!Bd)(cA) | (A4 G2) z2 |
[V:LH] !5!G,DB,D !5!G,!1!=F!2!D!1!F | (!5!G,!1!E!2!C!1!E) (!5!G,CA,C) | B,2 C2 D2 !5!D,2 | !1!G,2 !2!D,2 !5!G,,2 z2 |
[V:RH] |: !mf!!1!A4 cBAB | !4!d!1!c!5!ag fed!2!c | !1!B4 dcBc | !4!e!1!d!5!ba gfe!2!d |
[V:LH] |: !3!F,D,F,D, G,D,G,D, | A,2 z2 z4 | !2!G,D,G,D, A,D,A,D, | B,2 z2 z4 |
[V:RH] !1!c2 !5!ag fedc | B2 gf edcB | !1!A2 !1!DE FGAB | c2 Bc dcAB |
[V:LH] [!5!D,!1!A,]2 z2 z2 [D,F,]2 | [D,G,]2 z2 z2 [D,E,]2 | [D,F,]2 z2 z4 | z8 |
[V:RH] !p!G4 ({/B}AGAB) | G2 (!>(!gd) (dB)(B!>)!G) | c4 ({/c}BABc) | A2 (de dBcA) |
[V:LH] [G,B,]4 [F,C]4 | [G,B,]2 z2 z4 | [D,A,]4 [D,G,]4 | [D,F,]2 z2 z4 |
[V:RH] G4 ({/B}AGAB) | c4 ({/f}edef) | (gd)(ec) (Bd)(cA) | (A4 G2) z2 :|
[V:LH] G,DB,D G,=FDF | (G,ECE) (G,CA,C) | B,2 C2 D2 D,2 | G,2 D,2 G,,2 z2 :|
[V:RH] !mf!!1!d4 d2 d2 | (d4 !2!g2 !4!b2) | !5!d'4 d'2 d'2 | b4 z4 |
[V:LH] !5!D,!2!A,!1!C!2!A, D,A,CA, | !5!D,!2!G,!1!B,!2!G, D,G,B,G, | !5!D,!3!F,!1!A,!3!F, D,F,A,F, | !5!D,!2!G,!1!B,!2!G, D,G,B,G, |
[V:RH] d4 d2 d2 | (d4 g2 b2) | d'2 z2 f2 z2 | !4!g2 z2 [!1!B,!5!G]2 [B,G]2 |
[V:LH] !5!D,!2!A,!1!C!2!A, D,A,CA, | !5!D,!2!G,!1!B,!2!G, D,G,B,G, | !5!D,!3!F,!1!A,!3!F, !5!D,!2!A,!1!C!2!A, | [!3!G,!1!B,]2 z2 !3!G,,2 G,,2 |
[V:RH] [B,G]4 [B,G]4 | !fermata![B,G]8 |]
[V:LH] !5!G,,2 !1!G,2 !2!D,2 !4!B,,2 | !fermata!!5!G,,8 |]
`
  });

  add({
    id: 'piyano-schumann-halk-turkusu',
    group: 'Orta parçalar',
    title: 'Schumann · Halk Türküsü (Op. 68 No. 9)',
    tip: 'Baş ve son bölüm yavaş ve ağır, orta bölüm neşelidir. Ortadaki kısa otuzikilikleri önce çok yavaş say.',
    abc: String.raw`X:1
T:Schumann · Halk Türküsü (Op. 68 No. 9)
C:Robert Schumann (1810–1856)
M:4/4
L:1/8
Q:1/4=69
%%score {(RH RH2) | (LH LH2)}
V:RH clef=treble
V:RH2 clef=treble
V:LH clef=treble
V:LH2 clef=treble
K:Dm
% Kaynak: Mutopia Project, Op. 68 No. 9 (Mutopia-2007/02/11-675), dizgi Philippe Hézaine, CC BY-SA 4.0; dayandığı baskı: Peters.
% İkinci kaynak: Schuberth & Co. baskısı, Leipzig 1867 (archive.org). 7. ölçünün ikinci vuruşunda o baskıda yalnız Sol vardır; burada, 3. ölçüdeki gibi, altında Do diyez de yazılıdır.
[V:RH] !p!(A2 d2 e4) | (f2 g2 e4) | !f!{/A}(a2 !p![^cg]2 !>(![Ge]2 !>)![Fd]2) | .([GB]2 .[DG]2) [EA]4 |
[V:RH2] x8 | x8 | x8 | x8 |
[V:LH] z2 !arpeggio![DF] z z2 !arpeggio![^CEA] z | !arpeggio![DFA] z !arpeggio![B,DG] z z2 !arpeggio![A,^CE] z | (F2 E2 [A,^C]2 [B,D]2) | .([G,D]2 .[B,D]2) [A,^C]4 |
[V:LH2] x8 | x8 | x8 | x8 |
[V:RH] (A2 d2 e4) | (f2 g2 e4) | !f!{/A}(a2 !p![^cg]2 [Ge]2 [Fd]2) | .[Bde]2 .[A^cf]2 [Ad]4 ||
[V:RH2] x8 | x8 | x8 | x8 ||
[V:LH] z2 !arpeggio![DF] z z2 !arpeggio![^CEA] z | !arpeggio![DFA] z !arpeggio![B,DG] z z2 !arpeggio![A,^CE] z | (F2 E2 [A,^C]2 [B,D]2) | .(G,2 .A,2) [DF]4 ||
[V:LH2] x8 | x8 | x8 | x8 ||
[V:RH] .{/A}a/z/4(^f/4d) d2 e4 | .{/A}a/z/4(^f/4d) d2 x4 | .d'/z/4(=b/4g) .^f/z/4(a/4d') .b/z/4(g/4e) .d/z/4(f/4a) | .g/z/4(e/4=B) d.e/.^f/ .e.^c !>!A2 |
[V:RH2] x2 d.e/.^f/ .e.^c z2 | x2 d.e/.^f/ !^!e4 | x8 | x8 |
[V:LH] z2 !arpeggio![D^FA] z z2 !arpeggio!!^![^CEA]2 | z2 !arpeggio![D^FA] z z2 !arpeggio![^CEA] z | ([G=B]2 [^FA]2) ([EG^c]2 [FA]2) | .([G,EG]2 .[^G,D^F]2) [A,^CE]4 |
[V:LH2] x8 | x8 | D4 x4 | x8 |
[V:RH] .{/A}a/z/4(^f/4d) d2 e4 | .{/A}a/z/4(^f/4d) d2 x4 | .d'/z/4(=b/4g) .^f/z/4(a/4d') .b/z/4(g/4e) .d/z/4(f/4a) | .g/z/4(e/4=B) d.e/.^f/ .e.^c !>!A2 ||
[V:RH2] x2 d.e/.^f/ .e.^c z2 | x2 d.e/.^f/ !^!e4 | x8 | x8 ||
[V:LH] z2 !arpeggio![D^FA] z z2 !arpeggio!!^![^CEA]2 | z2 !arpeggio![D^FA] z z2 !arpeggio![^CEA] z | ([G=B]2 [^FA]2) ([EG^c]2 [FA]2) | .([G,EG]2 .[^G,D^F]2) [A,^CE]4 ||
[V:LH2] x8 | x8 | D4 x4 | x8 ||
[V:RH] z2 !arpeggio!([=FAd]2 [A^c]4) | z2 !arpeggio!([Be]2 [A^c]4) | z2 (^c2 d2 f2) | .([dg]2 .[db]2) [^ca]4 |
[V:RH2] x8 | x8 | x2 A4 A2 | x8 |
[V:LH] !p!(A,2 [A,D]2 [A,E]4) | (F2 [G,G]2 [A,E]4) | !f!(A2 !p!G2 F2 D2) | .(B,2 .G,2) A,4 |
[V:LH2] x8 | x8 | x8 | x8 |
[V:RH] (A2 [FAd]2 [A^ce]4) | ([Adf]2 [Bdg]2 [A^ce]4) | !f!(a2 !p![A^cg]2 [Adf]2 [Ad]2) | .([Bde]2 .[A^cf]2) !fermata![Ad]4 |]
[V:RH2] x8 | x8 | x8 | x8 |]
[V:LH] (A,2 [A,D]2 [A,-^CE]4) | ([A,DF]2 [G,DG]2 [A,^CE]4) | (A2 [A,EG]2 [DF]2 F2) | .([G,DE]2 .[A,^CF]2) [DF]4 |]
[V:LH2] x8 | x8 | x8 | x8 |]
`
  });

  add({
    id: 'piyano-burgmuller-saf-yurek',
    group: 'Orta parçalar',
    title: 'Burgmüller · Saf Yürek (Op. 100 No. 1)',
    tip: 'Sağ elin sekizlikleri eşit ve bağlı aksın, sol el uzun akorları sonuna kadar tutsun. İkinci bölümde sol el de sekizlik çalar; orada 5. parmakla başla.',
    abc: String.raw`X:1
T:Burgmüller · Saf Yürek (Op. 100 No. 1)
C:Friedrich Burgmüller (1806–1874)
M:4/4
L:1/8
Q:1/4=126
%%score {(RH RH2) | LH}
V:RH clef=treble
V:RH2 clef=treble
V:LH clef=bass
K:C
% Kaynak: Mutopia Project, Op. 100 No. 1 (Mutopia-2013/01/12-202), dizgi Bas Wassink, CC0; dayandığı baskı: Collection Litolff, 19. yüzyıl.
% İkinci kaynak: 1903 tarihli Schirmer baskısı (archive.org); 8. ölçünün ve ilk dönüşün son notası oradaki gibi yazıldı.
[V:RH] |: !p!!5!(g!3!edc) (gedc) | !>(!!5!(c'ag!>)!f) (c'agf) | !5!(gedc !2!B!1!c!3!ef) | (gedc !2!B!1!cde) |
[V:RH2] |: x8 | x8 | x8 | x8 |
[V:LH] |: [C,E,G,]8 | [C,F,A,]8 | [C,E,G,]8- | [C,E,G,]8 |
[V:RH] (gfed) (gfed) | !4!(fedc) (fedc) | !<(!!3!(BA!4!c!<)!B dcBA | GBcd G2) z2 :|
[V:RH2] x8 | x8 | x8 | x8 :|
[V:LH] [B,,F,G,]8 | [C,E,G,]8 | [D,^F,C]8 | [G,B,]6 z2 :|
[V:RH] |: !p!!5!(fdcB fdcB | !<(!!2!!4!([ce]8) | !<)!!5!(fdcB fdcB | !<(!!2!!4![ce]8) |
[V:RH2] |: x8 | x8 | x8 | x8 |
[V:LH] |: !5!(G,B,CD) (G,B,CD) | !5!(G,A,B,C D!2!C!1!E!2!C) | !5!(G,B,CD) (G,B,CD) | !5!(G,A,B,C D!2!C!1!E!2!C) |
[V:RH] !<)!!>(!!5!g4 !>)!!>(!^f4 | !>)!!sfz!!>(!!5!(ag)!1!(c!>)!d !5!f(e)!1!GA | !p!!4!c(B)GA !4!c!1!B!5!ed |1 c6) z2 :|2
[V:RH2] z (_edc) z (edc) | x8 | x8 |1 x8 :|2
[V:LH] A,4 [A,C]4 | [G,CE]8 | [K:clef=treble] [G,F]4 [G,F]4 |1 !5!(CEFG C2) z2 :|2
[V:RH] !3!c(B!3!cd efg!1!c | !>(!!5!fdc!>)!B !>(!fdc!>)!B | !3!c(B)!1!cd efgc | !>(!!5!fdc!>)!B !>(!fdc!>)!B |
[V:RH2] x8 | x8 | x8 | x8 |
[V:LH] [CE]4 z4 | [CF_A]4 [CFA]4 | [CEG]8 | [CF_A]4 [CFA]4 |
[V:RH] c2) z2 !p!z4 | [Gce]4 z4 | !pp![Ec]8 |]
[V:RH2] x8 | x8 | x8 |]
[V:LH] [CEG]2 z2 [K:clef=bass] !5!(C,E,F,G, | C,4) (C,E,F,G,- | [C,G,]8) |]
`
  });

  add({
    id: 'piyano-burgmuller-arabesk',
    group: 'Orta parçalar',
    title: 'Burgmüller · Arabesk (Op. 100 No. 2)',
    tip: 'Sağ elin dört on altılığı bir solukta çıkar, beşinci nota kısa kesilir. Ortada aynı koşu sol ele geçer; onu ayrı ve yavaş çalış.',
    abc: String.raw`X:1
T:Burgmüller · Arabesk (Op. 100 No. 2)
C:Friedrich Burgmüller (1806–1874)
M:2/4
L:1/8
Q:1/4=126
%%score {RH | LH}
V:RH clef=treble
V:LH clef=bass
K:Am
% Kaynak: Mutopia Project, Op. 100 No. 2 (Mutopia-2013/01/12-203), dizgi Bas Wassink, CC0; dayandığı baskı: Collection Litolff, 19. yüzyıl.
[V:RH] z4 | z4 |
[V:LH] !p!.[A,CE]2 .[A,CE]2 | .[A,CE]2 .[A,CE]2 |
[V:RH] |: !1!(A/B/c/B/ .A) z | (A/B/c/d/ .e) z | !1!(d/e/f/g/ .a) z | !1!(a/b/c'/d'/ .e') z |
[V:LH] |: [A,CE]2 [A,CE]2 | [A,CE]2 [A,CE]2 | [A,DF]2 [A,DF]2 | [A,CE]2 [A,CE]2 |
[V:RH] z !3!.e(ef | .d) z !>!d2- | d(gde |1 .c) z !sfz!!5!e2 :|2
[V:LH] !1!!3!!5![G,CE]2 [G,CE]2 | [G,B,F]2 [G,B,F]2 | [G,B,F]2 [G,B,F]2 |1 [CE] z E2 :|2
[V:RH] c2 .c' z |
[V:LH] [CE]3 z |
[V:RH] |: !f!!5!(e3 B | c3) (A | e3 B | c3) (A |
[V:LH] |: !3!(^G,/A,/B,/A,/ .G,) z | !5!(A,/B,/C/D/ .E) z | !3!(^G,/A,/B,/A,/ .G,) z | !5!(A,/B,/C/D/ .E) z |
[V:RH] !>!a3 !2!e | f3 (e) | d!3!cBA | ^G2 !5!e2 |
[V:LH] !3!(^C/D/E/D/ .C) z | [K:clef=treble] !5!(D/E/F/G/ .A)(G | !1!FED^D | E=DCB, |
[V:RH] !p!!1!(A/)B/c/B/ .A) z | (A/B/c/d/ .e) z | !1!(d/e/f/g/ .a) z | !1!(a/b/c'/d'/ .e') z |
[V:LH] [K:clef=bass] [A,CE]2) [A,CE]2 | [A,CE]2 [A,CE]2 | [A,DF]2 [A,DF]2 | [A,CE]2 [A,CE]2 |
[V:RH] z !2!.B(Bc | A2 e2- | e).B(Bc |1 A4) :|2
[V:LH] !p![A,DE]2 [A,DE]2 | [A,CE]2 [A,CE]2 | [A,DE]2 [A,DE]2 |1 [A,CE]2 [A,CE]2 :|2
[V:RH] (A/B/c/B/ .A) z | !1!(d/e/f/g/ .a) z | !1!(a/b/c'/b/ .a) z | !1!(d'/e'/f'/g'/ .a') z |
[V:LH] [A,CE]2 [A,CE]2 | [A,DF]2 [A,DF]2 | [A,CE]2 [A,CE]2 | [A,DF]2 [A,DF]2 |
[V:RH] !f!(E/D/C/B,/ .A,) z | !sfz!!fermata![ca]4 |]
[V:LH] (E,/D,/C,/B,,/ .A,,) z | !fermata![A,E]4 |]
`
  });

  add({
    id: 'piyano-burgmuller-pastoral',
    group: 'Orta parçalar',
    title: 'Burgmüller · Pastoral (Op. 100 No. 3)',
    tip: '6/8\'lik: her ölçüde iki geniş vuruş duy. Sol el aynı akoru yineler; tuşları çok kaldırmadan, ezgiden hafif çal.',
    abc: String.raw`X:1
T:Burgmüller · Pastoral (Op. 100 No. 3)
C:Friedrich Burgmüller (1806–1874)
M:6/8
L:1/8
Q:3/8=60
%%score {RH | (LH LH2)}
V:RH clef=treble
V:LH clef=bass
V:LH2 clef=bass
K:G
% Kaynak: Mutopia Project, Op. 100 No. 3 (Mutopia-2013/01/12-218), dizgi Bas Wassink, CC0; dayandığı baskı: Collection Litolff, 19. yüzyıl.
[V:RH] !p!!1!(G!2!Bc d!1!B!3!e | d!5!g!3!e dB!2!c |
[V:LH] z6 | z6 |
[V:LH2] x6 | x6 |
[V:RH] |: !p!(d3) !1!B!2!d{/f}e | d3 (g)d!1!B | !2!A3 {A/B/}cAB | G3) !1!(G!2!Bc |
[V:LH] |: !5!!3!!1![G,B,D][G,B,D][G,B,D] [G,B,D]3 | [G,B,D][G,B,D][G,B,D] [G,B,D]3 | [G,CD][G,CD][G,CD] [G,CD]3 | [G,B,D][G,B,D][G,B,D] [G,B,D]3 |
[V:LH2] |: x6 | x6 | x6 | x6 |
[V:RH] d3 !1!B!2!d{/f}e | d3 (d)Bg | f3 efe | d3 d'2) z :|
[V:LH] [G,B,D][G,B,D][G,B,D] [G,B,D]3 | [G,B,D][G,B,D][G,B,D] [G,B,D]3 | [K:clef=treble] (A,A)A (GAG) | (FAF) D2 z :|
[V:LH2] x6 | x6 | x6 | x6 :|
[V:RH] !mf!(a3 !1!c!4!ed | !1!B3) (d^c!1!d | a3 !1!c!4!ed | B3) (ded |
[V:LH] [K:clef=bass] z DD D3 | z DD D3 | z DD D3 | z DD D3 |
[V:LH2] [F,C]6 | [G,B,]6 | [F,C]6 | [G,B,]6 | [K:clef=treble]
[V:RH] !2!^c6 | d)!>(!!3!_e!3!e !3!(ed!>)!c | !>(!!2!=B!1!c!>)!d !>(!!4!fe!>)!!1!c | !2!B3 !1!A)!4!d!3!d |
[V:LH] [K:clef=treble] z !>(!!2!_B!2!B !2!(B!1!A!>)!G | F6) | G3 [CE]3 | z GG F2 z |
[V:LH2] x6 | x6 | x6 | D3- D2 x |
[V:RH] !p!(d3 Bd{/f}e | d3 (g)d!1!B | !2!A3 {A/B/}cAB | G3) !1!(G!2!Bc |
[V:LH] [K:clef=bass] [G,B,D][G,B,D][G,B,D] [G,B,D]3 | [G,B,D][G,B,D][G,B,D] [G,B,D]3 | [G,CD][G,CD][G,CD] [G,CD]3 | [G,B,D][G,B,D][G,B,D] [G,B,D]3 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] !4!d3 !1!B!2!de | d3 !>(!(c)e!>)!.g | !>(!gd!>)!!1!B) (B2 A | !p!G3) {/B}(AEF |
[V:LH] [=F,G,B,D][F,G,B,D][F,G,B,D] [F,G,B,D]3 | [E,G,C][E,G,C][E,G,C] [E,G,C]3 | [D,G,B,]3 (D,DC) | [G,B,][G,B,D][G,B,D] [G,CD]3 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] G3) {/B}(AEF | !1!.G)!2!.B!3!.d !1!.g.b.d' | !pp!g'2 z z2 z |]
[V:LH] [G,B,D][G,B,D][G,B,D] [G,CD]3 | [G,B,D]2 z [G,B,D]2 z | G,,2 z z2 z |]
[V:LH2] x6 | x6 | x6 |]
`
  });

  add({
    id: 'piyano-burgmuller-masumiyet',
    group: 'Orta parçalar',
    title: 'Burgmüller · Masumiyet (Op. 100 No. 5)',
    tip: 'Sağ el onaltılıklarla basamak basamak iner; ilk ölçüde her dörtlü grup 4. parmakla başlar. Grubun ilk notasına hafifçe yaslan, gerisi eşit aksın.',
    abc: String.raw`X:1
T:Burgmüller · Masumiyet (Op. 100 No. 5)
C:Friedrich Burgmüller (1806–1874)
M:3/4
L:1/8
Q:1/4=96
%%score {RH | LH}
V:RH clef=treble
V:LH clef=bass
K:F
% Kaynak: Mutopia Project, Op. 100 No. 5 (Mutopia-2013/01/12-214), dizgi Bas Wassink, CC0; dayandığı baskı: Collection Litolff, 19. yüzyıl.
[V:RH] |: !p!!4!(a/g/f/e/) !4!(f/e/d/c/) !4!(d/c/B/A/ | !>(!!3!c!>)!B) B2 z2 | !5!(g/f/e/d/ !<(!c/d/e/!1!f/ g/a/b/!<)!c'/ | !>(!b!>)!a) a2 z2 |
[V:LH] |: [F,A,C]6 | [F,G,D]2 [F,G,D]2 [F,G,D]2 | [E,B,C]6 | !5!!3!!1![F,A,C]2 [F,A,C]2 !1![F,A,^C]2 |
[V:RH] !5!(a/g/f/e/ !3!f/e/d/!2!^c/ !1!d2) | !4!(g/f/e/d/) !4!(e/d/c/=B/) !4!(c/B/A/G/) | !>!(_AG)!>!(=AG)!>!(ed |1 c2) z2 z2 :|2
[V:LH] !5!!3!!1![F,A,D]4 [F,A,D]2 | !5!!2!!1![G,CE]4 [G,CE]2 | [G,=B,F]2 [G,B,F]2 [G,B,F]2 |1 !2!!1![CE] !1!C=B,C_B,G, :|2
[V:RH] .c (c=Bcdc) |
[V:LH] [CE] z z2 z2 |
[V:RH] |: !p!!2!.(c!1!c/d/ .e)!1!(e/f/ g2 | .f)!1!(f/g/ .a)!1!(a/b/ c'2) | !2!.c'!1!(c'/d'/ .e')!1!(e'/f'/ g'2) | .f'!1!(f'/g'/ .a')!1!(a'/b'/ c''2) |
[V:LH] |: (B,CB,CB,C | A,CA,CA,C) | (B,CB,CB,C | A,CA,CA,C) |
[V:RH] !f!!5!(c''/b'/a'/g'/ f'/!3!e'/d'/c'/ !4!b/a/g/f/ | !5!.d')(d'/c'/ .b)!3!(b/a/ .g)!5!(g/f/ | e/d/c/d/ e/!1!f/g/a/ b/!1!c'/d'/e'/ | .f') z !f![A,F]2 z2 :|
[V:LH] ([F,A,]6 | [B,D]) z z2 z2 | ([C,B,]6 | [F,A,]) z F,,2 z2 :|
`
  });

  add({
    id: 'piyano-caykovski-sabah-duasi',
    group: 'Orta parçalar',
    title: 'Çaykovski · Sabah Duası (Op. 39 No. 1)',
    tip: 'Dört ses birlikte yürür, koro gibi: en üst sesi öne çıkar, öbürlerini hafif tut. 16. ölçüden başlayarak kalın Sol hiç değişmeden yinelenir; onu yumuşak çal.',
    abc: String.raw`X:1
T:Çaykovski · Sabah Duası (Op. 39 No. 1)
C:Pyotr İlyiç Çaykovski (1840–1893)
M:3/4
L:1/8
Q:1/4=69
%%score {(RH RH2) | (LH LH2)}
V:RH clef=treble
V:RH2 clef=treble
V:LH clef=bass
V:LH2 clef=bass
K:G
% Kaynak: Mutopia Project, Op. 39 No. 1 (Mutopia-2015/07/09-2032), dizgi Rem Zolotykh, CC0; dayandığı baskı: Schirmer 1904.
[V:RH] !p!!3![GB]2 [GB]3 !1!!2![FA] | !1!!4![Gc]2 !3![GB]4 | !<(!!2!!4!([FA]2 [EG]2) [EA]2 | !<)!!2![^DB]6 |
[V:RH2] x6 | x6 | x6 | x6 |
[V:LH] !3![G,D]2 [G,D]3 [D,D] | !5!!2![E,C]2 !4![G,D]4 | ([D,D]2 !3![E,B,]2) !4!!2![C,E,]2 | [B,,F,]6 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] !>(!B2 !2!(E3 !>)!A) | !<(!A2 !2!(D3 !4!F | G2) G2 !>!!5!(e3/2!<)!A/) | !mf!!4!A6 |
[V:RH2] =D2 !1!^C4 | =C2 !1!(B,2 !1!C2) | D2 E2 !1!G2 | !3!(G2 !>(!FE !>)!F2) |
[V:LH] E,2 E,4 | D,2 !2!D,4 | !3![B,,G,]2 !5!!2![C,G,]2 !4![^C,A,]2 | !2!(A,4 D2) |
[V:LH2] !4!^G,,2 (A,,2 =G,,2) | F,,2 !5!(G,,2 A,,2) | x6 | !5!D,6 |
[V:RH] !p![GB]2 [GB]3 !1!!2![FA] | !<(!!1!!4![Gc]2 [GB]3 !2![GB] | [Gc]2 [GBd]2 !<)![Gce]2 | !f!!>!!5!(f4 !4!f2 |
[V:RH2] x6 | x6 | x6 | [F^c]6 |
[V:LH] !3![G,D]2 [G,D]3 [D,D] | !5!!2![E,C]2 !4![G,D]2 !2!(=F2 | !1!E2 D2 !1!CB, | ^A,6) |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] !3!(^d2) !>(!!5!e3 ^c | d2) !4!B2 =c2 | !>!!4!(B3/2!3!A/) !5!A2 !4!(F2 | !>)!G2) z2 !5!(g2 |
[V:RH2] B2 !2!(B2 A2) | A2 !2!G2 G2 | E4 (D!1!C | !2!B,2) x2 !f!B2 |
[V:LH] F2 E4 | !3![F,D]2 !2![G,D]2 !4![E,C]2 | !2!G,4 !1!D,2- | D,2 z2 (D,2 |
[V:LH2] !4!(=A,2 !3!^G,2 !4!=G,2) | x6 | C,4 (D,2 | G,,)G,,G,,G,,G,,G,, |
[V:RH] !>!!4!f3/2!2!c/ c2 !4!BA | !4!B2) z2 !5!(G2 | !>!F3/2C/ C2 [K:clef=bass] !4!B,A,) | !1![G,B,]2 !5![G,E]2 [G,D]2 |
[V:RH2] !2!c3/2c/ c2 !2!F2 | !1!G2 z2 !mf!B,2 | C3/2C/ C2 [K:clef=bass] !2!F,2 | x6 | [K:clef=treble]
[V:LH] !>(!!2!_E,6 | !>)!D,2) z2 (D,2 | _E,6 | (D,2) C,2 B,,2 |
[V:LH2] G,,G,,G,,G,,G,,G,, | G,,G,,G,,G,,G,,G,, | G,,G,,G,,G,,G,,G,, | G,,G,,G,,G,,G,,G,, |
[V:RH] [K:clef=treble] !2!!3![^CE]4 [=CF]2 | G4 z2 | z2 !5!G2 !2!!4![GB]2 | !pp!!tenuto![GBd]6 |]
[V:RH2] x6 | B,4 (B,2 | [B,D]4) x2 | x6 |]
[V:LH] !2!_B,,4 A,,2 | z2 (D,4 | (D,6) | D,6) |]
[V:LH2] !4!G,,G,,G,,G,,G,,G,, | (G,,6 | (G,,6) | G,,6) |]
`
  });

  add({
    id: 'piyano-caykovski-eski-fransiz-sarkisi',
    group: 'Orta parçalar',
    title: 'Çaykovski · Eski Fransız Şarkısı (Op. 39 No. 16)',
    tip: 'Sol elin 5. parmağı Sol\'ü tutarken öbür parmaklar ortadaki sesi çalar: önce yalnız sol eli çalış. Orta bölümde sol el kısa, ayrı sekizliklere geçer.',
    abc: String.raw`X:1
T:Çaykovski · Eski Fransız Şarkısı (Op. 39 No. 16)
C:Pyotr İlyiç Çaykovski (1840–1893)
M:2/4
L:1/8
Q:1/4=76
%%score {(RH RH2) | (LH LH2)}
V:RH clef=treble
V:RH2 clef=treble
V:LH clef=bass
V:LH2 clef=bass
K:Gm
% Kaynak: Mutopia Project, Op. 39 No. 16 (Mutopia-2015/11/27-2080), dizgi David McNamara, CC0; dayandığı baskı: Schirmer 1904.
[V:RH] !p!(D | GABc | d3) (d | cdec | d3) (d |
[V:RH2] x | x4 | x4 | x4 | x4 |
[V:LH] x | (B,CDC | B,4) | (E2 C2 | B,2) (G,2 |
[V:LH2] x | G,4- | G,2 G,2- | G,4- | G,2 G,2- |
[V:RH] cdec | de/d/ cB | A7/2 G/ | G3) !pp!(D |
[V:RH2] x4 | x4 | x4 | x4 |
[V:LH] E2 C2 | B,2 G,2) | C4 | B,2 x2 |
[V:LH2] G,4- | G,2 G,2 | ^F,2 D,2 | G,2 .G,,2 |
[V:RH] GABc | d3) (d | cdec | d3) (d |
[V:RH2] x4 | x4 | x4 | x4 |
[V:LH] (B,CDC | B,4) | (E2 C2 | B,2) (G,2 |
[V:LH2] G,4- | G,2 G,2- | G,4- | G,2 G,2- |
[V:RH] cdec | de/d/ cB | A7/2 G/ | G4) |
[V:RH2] x4 | x4 | x4 | x4 |
[V:LH] E2 C2 | B,2 G,2) | C4 | B,4 |
[V:LH2] G,4- | G,2 G,2 | ^F,2 D,2 | G,4 |
[V:RH] !p!(G2 GA | B3) (B | c2) (c2 | !<(!A3) (A |
[V:RH2] x4 | x4 | x4 | x4 |
[V:LH] .C,.G,.C.E | .G,,.G,.C.E | .C,.G,.C.E | .D,.A,.C.^F |
[V:LH2] x4 | x4 | x4 | x4 |
[V:RH] d3 !<)!d | !mf!ef/e/ dc | B2 !>(!AG | [^FA]3) !>)!!p!(D |
[V:RH2] x4 | x4 | x4 | x4 |
[V:LH] ([G,B,]D G) z | ([CEG]4 | [DG]2) z2 | (D2 D,2) |
[V:LH2] x4 | x4 | x4 | x4 |
[V:RH] GABc | d3) (d | cdec | d3) (d |
[V:RH2] x4 | x4 | x4 | x4 |
[V:LH] (B,CDC | B,4) | (E2 C2 | B,2) (G,2 |
[V:LH2] G,4- | G,2 G,2- | G,4- | G,2 G,2- |
[V:RH] cdec | de/d/ cB | A7/2 G/ | G4) |]
[V:RH2] x4 | x4 | E2 D2 | B,4 |]
[V:LH] E2 C2 | B,2 G,2) | G,2 ^F,2 | D,4 |]
[V:LH2] G,4- | G,2 G,2 | (C,2 D,2 | G,,4) |]
`
  });

  add({
    id: 'piyano-handel-sarabande',
    group: 'Orta parçalar',
    title: 'Händel · Sarabande, Re minör (HWV 437)',
    tip: 'Temada akorun bütün notalarını aynı anda, ağır bir adım gibi bas ve yarım notaları sonuna kadar tut. 33. ölçüde başlayan birinci çeşitlemede uzun notayı bırakmadan altındaki sesi çal. 65. ölçüden sonra sol el kesintisiz dörtlükler yürütür: onu önce yalnız ve eşit çalış.',
    abc: String.raw`X:1
T:Händel · Sarabande, Re minör (HWV 437)
C:Georg Friedrich Händel (1685–1759)
M:3/2
L:1/4
Q:1/4=112
%%score {(RH RH2) | (LH LH2)}
V:RH clef=treble
V:RH2 clef=treble
V:LH clef=bass
V:LH2 clef=bass
K:Dm
% Kaynak: MuseScore 94144 (PDMX arşivi, CC0), MuseScore kullanıcısı; dayandığı baskı belirtilmemiş. Tema 1-16., birinci çeşitleme 17-32., ikinci çeşitleme 33-48. ölçülerdir.
% İlk baskıyla (Suites de Pieces pour le Clavecin, Second Volume, John Walsh, Londra; archive.org) baştan sona nota nota karşılaştırıldı. 30 ve 46. ölçülerde iki notanın süresi oradan alındı.
% 13. ölçünün ikinci akorunda ilk baskıda Do yerine Re vardır; Hans von Bülow 1868 baskısı ve üç ayrı dizgi Do yazar, burada da Do bırakıldı.
% Kaynakta parmak numarası ve gürlük işareti yoktur, eklenmedi.
% Kontrol: tema ayrıca bir MusicXML dizgisiyle daha (PDMX 5873251, CC0) ölçü ölçü karşılaştırıldı.
[V:RH] |: [A,DF]2 [A,DF]2 z [EG] | [A,^CE]2 [A,CE]2 z2 | [CFA]2 [CFA]2 z [GB] | [CEG]2 [CEG]2 z [^FA] |
[V:RH2] |: x6 | x6 | x6 | x6 |
[V:LH] |: D,2 D,,2 z2 | A,,3 B,, A,, G,, | [F,,F,]2 [F,,F,]2 z2 | C,3 C, B,, A,, |
[V:LH2] |: x6 | x6 | x6 | x6 |
[V:RH] [DGB]2 [DGB]2 z [Ac] | [DFA]2 [DFA]2 z A | [Ad]2 [Gd]2 z e | [EA^c]2 [EAc]2 z2 |
[V:RH2] x6 | x6 | x6 | x6 |
[V:LH] G,,2 G,2 G,,2 | D,2 D,2 z C, | B,,2 B,2 z2 | A,2 z G, F, E, |
[V:LH2] x6 | x6 | x6 | x2 A,,2 x2 |
[V:RH] [A,DF]2 [A,DF]2 z [EG] | [A,^CE]2 [A,CE]2 z2 | [CFA]2 [CFA]2 z [GB] | [CEG]2 [CEG]2 z [^FA] |
[V:RH2] x6 | x6 | x6 | x6 |
[V:LH] D,2 D,,2 z2 | A,,3 B,, A,, G,, | [F,,F,]2 [F,,F,]2 z2 | C,3 C, B,, A,, |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] [DGB]2 [CGB]2 z c | [CFA]3 A d ^c | d e f2 e d | [FAd]2 [FAd]2 z2 :|
[V:RH2] x6 | x6 | x6 | x6 :|
[V:LH] G,, G, E, G, C, E, | F,3 D, B,2 | G,2 A,2 A,,2 | D,2 D,,2 z2 :|
[V:LH2] x6 | x6 | x6 | x6 :|
[V:RH] |: F3 A G F | E2 ^C2 z2 | A3 c B A | G2 E2 z A |
[V:RH2] |: x6 | x =B, x4 | x C F2 x2 | x D x4 |
[V:LH] |: z A, D2 z2 | x3 G, A, E, | F,2 A,2 F,2 | x3 =B, C2 |
[V:LH2] |: D,2 F,2 D,2 | A,2 A,,2 x2 | x6 | C,2 x3 ^F, |
[V:RH] B3 d c B | A2 z2 z z | d3 f e d | ^c e A c E G |
[V:RH2] x D G2 x2 | x G F E D A- | A A G2 x2 | x6 |
[V:LH] G,2 B,2 G,2 | D2 D,2 z C | B,2 B,,2 B,2 | A,3 G, F, E, |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] F3 A G F | E2 ^C2 z2 | A3 c B A | G2 E2 z A |
[V:RH2] x6 | x =B, x4 | x C F2 x2 | x D x4 |
[V:LH] z A, D2 z2 | x3 G, A, E, | F,2 A,2 F,2 | x3 =B, C2 |
[V:LH2] D,2 F,2 D,2 | A,2 A,,2 x2 | x6 | C2 C,2 x ^F, |
[V:RH] B3 d c B | A2 x A d2- | d e f2 e2 | d4 z2 :|
[V:RH2] x D G2 x2 | x G F E x F | G B A d ^c G | x B A G F E :|
[V:LH] G,2 B,2 G,2 | D2 z C B, A, | B, G, A,2 A,,2 | D,4 D,,2 :|
[V:LH2] x6 | x6 | x6 | x6 :|
[V:RH] |: [A,DF]2 [A,DF]4 | [^CE]2 [CE]4 | [CA]2 [CA]4 | [EG]2 [EG]4 |
[V:RH2] |: x6 | x6 | x6 | x6 |
[V:LH] |: D, ^C, D, E, F, G, | A, G, A, E, ^C, A,, | F, E, F, G, A, B, | C G, E, G, C, E, |
[V:LH2] |: x6 | x6 | x6 | x6 |
[V:RH] [DB]2 [GB]4 | [FA]2 [FA]4 | d2 e3 d | [EA^c]6 |
[V:RH2] x6 | x6 | A2 G4 | x6 |
[V:LH] G, F, G, A, B, C | D A, F, A, D, F, | B,, F, B, A, G, B, | A, B, A, G, F, E, |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] [A,DF]2 [A,DF]4 | [^CE]2 [CE]4 | [FA]2 [FA]4 | [EG]2 [EG]4 |
[V:RH2] x6 | x6 | x6 | x6 |
[V:LH] D, A,, F,, A,, D,, F,, | A,, E, A, G, F, E, | F, C, A,, C, F,, A,, | C, B,, C, D, E, F, |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] [DB]2 [GB]4 | A3 A d ^c | d e f2 e2 | [FAd]4 z2 :|
[V:RH2] x6 | F3 x G2 | x2 A d ^c A | x6 :|
[V:LH] G, D, B,, D, G,, B,, | D, E, D, C, B,, A,, | B,, G,, A, G, A, A,, | D A, F, A, D,2 :|
[V:LH2] x6 | x6 | x6 | x6 :|
`
  });

  add({
    id: 'piyano-caykovski-tahta-askerler',
    group: 'Orta parçalar',
    title: 'Çaykovski · Tahta Askerlerin Marşı (Op. 39 No. 5)',
    tip: 'İki el de Sol anahtarında, birbirine yakın çalar ve çok hafif başlar: tuşlara küçük, kısa dokunuşlarla bas. 2. ölçüdeki uzun kısa uzun ritmi iki elinle birlikte önce ağır çalış. 8. ölçüde sol el La\'yı arka arkaya 4, 3, 2 ve 1. parmaklarla çalar.',
    abc: String.raw`X:1
T:Çaykovski · Tahta Askerlerin Marşı (Op. 39 No. 5)
C:Pyotr İlyiç Çaykovski (1840–1893)
M:2/4
L:1/16
Q:1/4=112
%%score {RH | LH}
V:RH clef=treble
V:LH clef=treble
K:D
% Kaynak: Mutopia Project, Op. 39 No. 5 (Mutopia-2015/01/17-1806), dizgi adsız bir gönüllü, CC0; dayandığı baskı: G. Schirmer, New York 1904 (Adolf Ruthardt).
% Aynı baskının taramasından (New York Public Library, archive.org) baştan sona okundu: 43. ölçünün başındaki eksik La, ölçü çizgisini aşan beş bağ, gürlük işaretleri,
% vurgular ve parmak numaraları oradan eklendi. Büyüyüp küçülen gürlük işaretleri (çatallar) alınmadı.
% Kontrol: Mutopia MIDI dosyasıyla (eklenen La dışında) nota nota aynı; iki MusicXML dizgisiyle (PDMX 444356 ve 5329984) ölçü ölçü karşılaştırıldı.
[V:RH] !pp![!2!A!5!d]2 z2 d2 z2 | (!>!B3^A B2) z (c | [Ad]2) z2 d2 z2 | (!>!B3^A B2) z (c |
[V:LH] [!5!D!3!F]2 z6 | ([DG]3F G2) z (E | [DF]2) z6 | ([DG]3F G2) z (E |
[V:RH] [Ad]2) z2 [c!3!e]2 z2 | f2 z2 [d!3!f]2 z2 | [eg]2 z ([df] [!2!c!4!e]2) z ([Bd] | [ce]2) z6 |
[V:LH] [DF]2) z2 !2!A2 z2 | d2 z6 | [DA]2 z6 | .A2.!4!A.!3!A .!2!A2.!1!A2 |
[V:RH] [!2!A!5!d]2 z2 d2 z2 | (!>!B3^A B2) z (c | [Ad]2) z2 d2 z2 | (!>!B3^A B2) z (c |
[V:LH] [DF]2 z6 | ([DG]3F G2) z (E | [DF]2) z6 | ([DG]3F G2) z (E |
[V:RH] [Ad]2) z2 [c!3!e]2 z2 | !4!f2 z2 [df]2 z2 | [ce]2 z ([!2!B!4!d] [Ac]2) z ([!2!^G!4!B] | !3!A2) z6 |
[V:LH] [DF]2) z2 !2!A2 z2 | d2 z2 D2 z2 | (!2!E8 | .A,2).!4!A,.!3!A, .!2!A,2.!1!A,2 |
[V:RH] !p![E!3!A]2 z2 A2 z2 | (!>!_B3A B2) z (^G | A2) z2 A2 z2 | (!>!_B3A B2) z (^G |
[V:LH] [!4!A,C]2 z6 | ([!5!A,D=F]8 | [A,CE]2) z6 | ([A,D=F]8 |
[V:RH] A2) z2 B2 z2 | [!2!^G!5!c]2 z2 [!1!A!3!c]2 z2 | [!2!B!4!d]2 z (c B2) z (A | ^G2) z6 |
[V:LH] [A,CE]2) z2 [!3!E!1!^G]2 z2 | [!4!C!1!^E]2 z2 F2 z2 | [!5!B,F]2 z6 | !1!E2 z (D C2) z (B, |
[V:RH] !mf![E!3!A]2 z2 A2 z2 | (!>!_B3A B2) z (^G | A2) z2 A2 z2 | (!>!_B3A B2) z (^G |
[V:LH] [A,C]2) z6 | ([A,D=F]8 | [A,CE]2) z6 | ([A,D=F]8 |
[V:RH] A2) z2 B2 z2 | [!2!^G!5!c]2 z2 [!1!A!3!c]2 z2 | [Bd]2 z (c B2) z (c | A2) z6 |
[V:LH] [A,CE]2) z2 [!2!E!1!^G]2 z2 | [!4!C!1!^E]2 z2 !2!F2 z2 | [!5!B,!1!F]2 z2 [!2!E!1!^G]2 z2 | A,2 z (A, B,2) z (C |
[V:RH] !p![!2!A!5!d]2 z2 d2 z2 | (!>!B3^A B2) z (c | [Ad]2) z2 d2 z2 | (!>!B3^A B2) z (c |
[V:LH] [!2!DF]2) z6 | ([!5!D!2!G]3F G2) z (E | [DF]2) z6 | ([DG]3F G2) z (E |
[V:RH] [Ad]2) z2 [c!3!e]2 z2 | f2 z2 [d!3!f]2 z2 | [eg]2 z ([df] [!2!c!4!e]2) z ([Bd] | [ce]2) z6 |
[V:LH] [DF]2) z2 !2!A2 z2 | d2 z6 | [DA]2 z6 | .A2.!4!A.!3!A .!2!A2.!1!A2 |
[V:RH] !pp![!2!A!5!d]2 z2 d2 z2 | (!>!B3^A B2) z (c | [Ad]2) z2 d2 z2 | (!>!B3^A B2) z (c |
[V:LH] [DF]2 z6 | ([!5!D!2!G]3F G2) z (E | [DF]2) z6 | ([DG]3F G2) z (E |
[V:RH] [Ad]2) z2 [c!3!e]2 z2 | f2 z2 [df]2 z2 | !3!e2 z (^d e2) z (f | d2) z2 !fermata!z4 |]
[V:LH] [DF]2) z2 !2!A2 z2 | d2 z2 !2!B2 z2 | [GB]2 z2 [Ac]2 z2 | D2 z2 !fermata!z4 |]
`
  });

  add({
    id: 'piyano-bach-musette',
    group: 'Orta parçalar',
    title: 'Anna Magdalena Defteri · Musette (BWV Anh. 126)',
    tip: 'Sol el aynı Re\'yi bir kalın bir ince çalar: 5. ve 1. parmağın bir oktav açık dursun, bileğin gevşek olsun. Üçüncü ve dördüncü ölçüde iki el aynı ezgiyi bir oktav arayla çalar.',
    abc: String.raw`X:1
T:Anna Magdalena Defteri · Musette (BWV Anh. 126)
C:Anonim
M:2/4
L:1/16
Q:1/4=92
%%score {RH | LH}
V:RH clef=treble
V:LH clef=bass
K:D
% Kaynak: Mutopia Project, BWV Anh. 126 (Mutopia-2013/01/06-79), dizgi Allen Garvin, CC0; dayandığı baskı: Bach-Gesellschaft.
[V:RH] |: a4 gfed | a4 gfed | FGA2 G2F2 | E2A2F2D2 |
[V:LH] |: D,,2D,2 D,,2D,2 | D,,2D,2 D,,2D,2 | F,G,A,2 G,2F,2 | E,2A,2F,2D,2 |
[V:RH] a4 gfed | a4 gfed | FGA2 G2F2 | E2A2 D4 :|
[V:LH] D,,2D,2 D,,2D,2 | D,,2D,2 D,,2D,2 | F,G,A,2 G,2F,2 | E,2A,2 D,4 :|
[V:RH] |: cde2 cde2 | a2e2 e4 | a2e2 a2e2 | dcBA B2E2 |
[V:LH] |: A,,2A,2 A,,2A,2 | A,,2A,2 A,,2A,2 | A,,2A,2 A,,2A,2 | A,,2A,2 E,,2E,2 |
[V:RH] e2^d2E2=d2- | d2c2a2^g2 | e2^d2E2=d2- | d2c2a2^g2 |
[V:LH] E,,2E,2 E,,2E,2 | E,,2E,2 E,,2E,2 | E,,2E,2 E,,2E,2 | E,,2E,2 E,,2E,2 |
[V:RH] e^dcd edcd | e2^G2A2=d2 | cde2 A2D2 | CDE2 A,4 |
[V:LH] E,,2E,2 E,,2E,2 | E,,2D,2 C,2D,2 | E,4 A,,2D,2 | C,D,E,2 A,,4 |
[V:RH] a4 gfed | a4 gfed | FGA2 G2F2 | E2A2F2D2 |
[V:LH] D,,2D,2 D,,2D,2 | D,,2D,2 D,,2D,2 | F,G,A,2 G,2F,2 | E,2A,2F,2D,2 |
[V:RH] a4 gfed | a4 gfed | FGA2 G2F2 | E2A2 !fermata!D4 :|
[V:LH] D,,2D,2 D,,2D,2 | D,,2D,2 D,,2D,2 | F,G,A,2 G,2F,2 | E,2A,2 !fermata!D,4 :|
`
  });

  add({
    id: 'piyano-pachelbel-kanon',
    group: 'Orta parçalar',
    title: 'Pachelbel · Kanon (kısaltılmış)',
    tip: 'Sol el baştan sona aynı sekiz bası yineler: Do, Sol, La, Mi, Fa, Do, Fa, Sol. Önce onu ezberle. 9. ölçüde sağ elde onaltılıklar başlar: parçanın hızını oradaki rahat hızına göre seç.',
    abc: String.raw`X:1
T:Pachelbel · Kanon (kısaltılmış)
C:Johann Pachelbel (1653–1706) · Kanon, P. 37 · piyano düzenlemesi
M:4/4
L:1/16
Q:1/4=54
%%score {RH | LH}
V:RH clef=treble
V:LH clef=bass
K:C
% Kaynak: ezgi, uygulamanın kitaplığındaki "Pachelbel · Kanon" ile aynıdır. Onun kaynağı: IMSLP'deki baskı; dizen Michael
% Fischer v. Mollard, lisans: CC BY 4.0; https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=2047.
% Yalnız 1. kemanın 3–18. ölçüleri alındı, en hızlı bölüm (otuzikilikler) çıkarıldı; sona bir kapanış ölçüsü eklendi.
% Kitaplıkta flüt için bir oktav tize alınan üç nota (8, 11 ve 14. ölçülerde) burada kemandaki yerindedir.
% Telif: Pachelbel 1706'da öldü; ezgi serbest.
% Düzenleme: Nota Akışı için yazıldı; sol el yenidir, başka bir düzenlemeden alınmadı.
% Kontrol: sağ el arac/denetle.py ile kitaplıktaki ezgiye karşı (--aktar -5), bir kez ve tekrarlarıyla: nota nota aynı.
% İki elin birlikte verdiği sesler vuruş vuruş listelenip okundu.
[V:RH] !p!e4 d4 c4 B4 | A4 G4 A4 B4 | c4 B4 A4 G4 | F4 E4 F4 D4 |
[V:LH] C,4G,4A,4E,4 | F,4C,4F,4G,4 | C,2G,2G,2D2 A,2E,2E,2B,2 | F,2C2C,2G,2 F,2A,2G,2F,2 |
[V:RH] C2E2G2F2 E2C2E2D2 | C2A,2C2G2 F2A2G2F2 | E2C2D2B2 c2e2g2G2 | A2F2G2E2 C2c2 c3B |
[V:LH] C,4G,,4A,,4E,4 | F,4C,4F,4G,4 | C,4G,,4A,,4E,4 | F,4C,4F,4G,,4 |
[V:RH] !mf!cBcC B,GDE CcBA Bega | fedf edcB AGFE DFED | CDEF GDGF EAGF GFED | CA,AB cBAG FEDA GAGF |
[V:LH] C,4G,,4A,,4E,4 | F,4C,4F,4G,4 | C,4G,,4A,,4E,4 | F,4C,4F,4G,4 |
[V:RH] E2e2 d4 z2c2 e4 | a4 g4 a4 b4 | c'2c2 B4 z2A2 c4 | c6 c2 c2f2d2g2 | c16 |]
[V:LH] C,2G,2G,,2D,2 A,,2E,2E,2G,2 | F,2C2C,2G,2 F,2A,2G,2F,2 | C,2G,2G,,2D,2 A,,2E,2E,2G,2 | F,2C2C,2G,2 F,2A,2G,2F,2 | [C,E,G,]16 |]
`
  });

  add({
    id: 'piyano-macdowell-yaban-gulu',
    group: 'Orta parçalar',
    title: 'MacDowell · Yaban Gülüne (Op. 51 No. 1)',
    tip: 'Ezgi sağ elin üst sesindedir; altındaki uzun notayı basılı tut, ama daha hafif çal. 25–28. ölçülerde parça en gür yerine gelir ve sol el Sol anahtarıyla yazılmıştır: o dört ölçüyü önce ayrı çalış. 29. ölçüde baştaki ezgi sessizce geri döner.',
    abc: String.raw`X:1
T:MacDowell · Yaban Gülüne (Op. 51 No. 1)
C:Edward MacDowell (1860–1908)
M:2/4
L:1/8
Q:1/4=88
%%score {(RH RH2) | (LH LH2)}
V:RH clef=treble
V:RH2 clef=treble
V:LH clef=bass
V:LH2 clef=bass
K:A
% Kaynak: MuseScore 5876486 (PDMX arşivi, CC0), MuseScore kullanıcısı; dayandığı baskı belirtilmemiş. İlk baskının (P. L. Jung, New York 1896) taramasıyla (archive.org) baştan sona karşılaştırıldı.
% Kaynaktaki bütün notalar baskıyla aynıydı. Baskıya göre düzeltilenler: 14 ve 41. ölçülerde süreler, 25. ölçüde sol elin tuttuğu Mi, son bölümün uzatma bağları; yaylar ve gürlük işaretleri.
% İngilizce yazılar ("retard" gibi) alınmadı. Baskıda parmak numarası yoktur.
% Kontrol: ilk baskıyla ölçü ölçü, gözle.
[V:RH] (!p!ce e2) | (Be e2) | (!<(!ce f!<)!a) | (!>(!f2 !>)!c2) |
[V:RH2] A4 | G4 | A4 | A4 |
[V:LH] [A,E]4 | [A,DE]4 | [F,C]4 | [F,B,^D]4 |
[V:LH2] x4 | x4 | x4 | x4 |
[V:RH] (!p!FB B2) | (c2 G2) | (FB B2 | [CA]4) |
[V:RH2] D4 | E4 | D4 | x4 |
[V:LH] [E,G,]4 | [C,G,]4 | [E,G,]4 | [A,,E,]4 |
[V:LH2] x4 | x4 | x4 | x4 |
[V:RH] (!pp!ce e2) | (Be e2) | (!<(!ce fa | !<)!g2 !mp!f2) |
[V:RH2] A4 | G4 | A4 | A4 |
[V:LH] [A,E]4 | [A,DE]4 | [F,C]4 | [F,B,^D]4 |
[V:LH2] x4 | x4 | x4 | x4 |
[V:RH] (!p!a2 !>(!f2 | e2 !>)!c2) | (FB B2 | !pp![CA]4) |
[V:RH2] A4 | E4 | D4 | x4 |
[V:LH] [E,C]4 | (G,C C2) | [E,G,]4 | [A,,E,]4 |
[V:LH2] x4 | C,4 | x4 | x4 |
[V:RH] (!>(!e3 B) | (dA !>)!A2) | (cB AB | c2 e2) |
[V:RH2] G4 | D4 | D4 | E4 |
[V:LH] [B,D]4 | [F,A,]4 | [=F,G,]4 | [E,A,C]4 |
[V:LH2] x4 | x4 | x4 | x4 |
[V:RH] [Acg]4 | (gf ef) | [Acg]4 | (gf ef) |
[V:RH2] x4 | [A^B]4 | x4 | [A^B]4 |
[V:LH] (EC C2) | ^D4 | (EC C2) | ^D4 |
[V:LH2] x4 | x4 | x4 | x4 | [K:clef=treble]
[V:RH] (!f![Bdg][dfb] [dfb]2) | ([dfb][fgd'] [fgd']2) | ([gbf'][fbd'] [gbf'][fbd'] | [gbf']4) |
[V:RH2] x4 | x4 | x4 | x4 |
[V:LH] [K:clef=treble] (EG G2) | [K:clef=treble] (GB B2) | [K:clef=treble] (dB dB | [K:clef=treble] d4) |
[V:LH2] E4 | x4 | x4 | x4 | [K:clef=bass]
[V:RH] (!p!ce e2) | (Be e2) | (!<(!ce f!<)!a) | (!>(!f2 !>)!c2) |
[V:RH2] A4 | G4 | A4 | A4 |
[V:LH] [K:clef=bass] [A,E]4 | [A,DE]4 | [F,C]4 | [F,B,^D]4 |
[V:LH2] x4 | x4 | x4 | x4 |
[V:RH] (!p!FB B2) | (c2 G2) | (FB B2 | [CA]4) |
[V:RH2] D4 | E4 | D4 | x4 |
[V:LH] [E,G,]4 | [C,G,]4 | [E,G,]4 | [A,,E,]4 |
[V:LH2] x4 | x4 | x4 | x4 |
[V:RH] (!>(!e3 ^d | dA !>)!A2) | (!>(!cB AB | c2 !>)!e2-) |
[V:RH2] G4 | F4 | D4 | E4 |
[V:LH] (B,4 | A,4) | (=F,4 | x4 |
[V:LH2] [A,,-E,]4 | [A,,]4 | A,,4- | [A,,E,-]4 |
[V:RH] (!mp!e3 !>(!^d | dA A2) | (cB AB | c2 !>)!e2) |
[V:RH2] A4 | F4 | =F4 | E4 |
[V:LH] (C2) =C2 | B,2 A,2 | G,2 =F,2 | E,4) |
[V:LH2] [A,,-E,]4 | [A,,]4- | A,,4- | A,,4 |
[V:RH] (!p!c!>(!B A!>)!B | !<(![Ec]2 !<)![Ae]2) | !pp![ca]4 | [DE]4 |
[V:RH2] D4 | x4 | x4 | x4 |
[V:LH] (=F,4 | E,2) C2 | [^DF]4 | [E,G,]4 |
[V:LH2] A,,4- | A,,4 | x4 | x4 |
[V:RH] !ppp!F A3- | A4- | A2 z2 |]
[V:RH2] C4- | C4- | C2 x2 |]
[V:LH] [A,,E,]4- | [A,,E,]4- | [A,,E,]2 z2 |]
[V:LH2] x4 | x4 | x4 |]
`
  });

  add({
    id: 'piyano-satie-gymnopedie-1',
    group: 'Orta parçalar',
    title: 'Satie · Gymnopédie No. 1',
    tip: 'Sol el ölçünün başında kalın bir nota çalar, sonra yukarı sıçrayıp akoru basar: sıçramayı bakmadan yapana kadar tek başına çalış. Ezgi çok yavaş ve bağlı aksın.',
    abc: String.raw`X:1
T:Satie · Gymnopédie No. 1
C:Erik Satie (1866–1925)
M:3/4
L:1/4
Q:1/4=72
%%score {(RH RH2) | (LH LH2)}
V:RH clef=treble
V:RH2 clef=treble
V:LH clef=bass
V:LH2 clef=bass
K:Bm
% Kaynak: Mutopia Project, Gymnopédie No. 1 (Mutopia-2014/12/14-37), dizgi Evin Robertson, CC0; dayandığı baskı: 1888 baskısının Dover tıpkıbasımı.
% Üst dizekte yazılı orta akorlar sol elin olduğu için alt dizeğe alındı; yalnız iki ölçüde (37 ve 45) sağ eldedir.
[V:RH] |: z3 | z3 | z3 | z3 |
[V:RH2] |: x3 | x3 | x3 | x3 |
[V:LH] |: z [B,DF]2 | z [A,CF]2 | z [B,DF]2 | z [A,CF]2 |
[V:LH2] |: G,,3 | D,,3 | G,,3 | D,,3 |
[V:RH] x !pp!!<(!(f a | g f c | B !<)!c !>(!d | A3 |
[V:RH2] x3 | x3 | x3 | x3 |
[V:LH] z [B,DF]2 | z [A,CF]2 | z [B,DF]2 | z [A,CF]2 |
[V:LH2] G,,3 | D,,3 | G,,3 | D,,3 |
[V:RH] !>)!F3-) | F3- | F3- | F3 |
[V:RH2] x3 | x3 | x3 | x3 |
[V:LH] z !f![B,DF]2 | z [A,CF]2 | z [B,DF]2 | z [A,CF]2 |
[V:LH2] G,,3 | D,,3 | G,,3 | D,,3 |
[V:RH] x !<(!(f a | g f c | B c !<)!d | !>(!A3 |
[V:RH2] x3 | x3 | x3 | x3 |
[V:LH] z !pp![B,DF]2 | z [A,CF]2 | z [B,DF]2 | z [A,CF]2 |
[V:LH2] G,,3 | D,,3 | G,,3 | D,,3 |
[V:RH] c3 | f3 | !>)!E3-) | E3- |
[V:RH2] x3 | x3 | x3 | x3 |
[V:LH] z [A,CF]2 | z [B,DF]2 | z [G,B,]2 | z [B,DG]2 |
[V:LH2] F,,3 | B,,,3 | E,,3 | E,,3 |
[V:RH] E3 | !<(!(A B =c | e d B | d =c !<)!B |
[V:RH2] x3 | x3 | x3 | x3 |
[V:LH] z [=F,A,D]2 | z !p![A,=CE]2 | z [G,B,E]2 | z [D,G,B,E]2 |
[V:LH2] D,,3 | A,,,3 | D,,3 | D,,3 |
[V:RH] !>(!d3- | !>)!d2) !<(!(d | e =f g | a =c !<)!d |
[V:RH2] x3 | x3 | x3 | x3 |
[V:LH] z [=C,E,A,D]2 | z [=C,F,A,D]2 | z [A,=C=F]2 | z [A,=CE]2 |
[V:LH2] D,,3 | D,,3 | D,,3 | D,,3 |
[V:RH] !>(!e d B | !>)!d3- | d2) d |1 !<(!(g3 |
[V:RH2] x3 | x3 | x3 |1 x3 |
[V:LH] z [D,G,B,E]2 | z [=C,E,A,D]2 | z [=C,F,A,D]2 |1 z [B,EG]2 |
[V:LH2] D,,3 | D,,3 | D,,3 |1 E,,3 |
[V:RH] !<)!f3 | B A B | c d e | c !>(!d e |
[V:RH2] x3 | x3 | x3 | x3 |
[V:LH] z [A,CF]2 | z [B,DF]2 | z [CEA]2 | z [A,CFA]2 |
[V:LH2] F,,3 | B,,,3 | E,,3 | E,,3 |
[V:RH] F3 | !>)![=CEA=c]3) | [DFAd]3 :|2
[V:RH2] x [A,D] [B,DG] | x3 | x3 :|2
[V:LH] z B,, E, | x3 | x3 :|2
[V:LH2] E,,3 | [A,,G,]3 | [D,,A,,D,]3 :|2
[V:RH] !<(!(g3 | !<)!=f3 | B =c =f | e d =c |
[V:RH2] x3 | x3 | x3 | x3 |
[V:LH] z [B,EG]2 | z [A,D=FA]2 | z [A,=C=F]2 | z [=CEA]2 |
[V:LH2] E,,3 | E,,3 | E,,3 | E,,3 |
[V:RH] e d !>(!=c | =F3 | [=CEA=c]3 | !>)![D=FAd]3) |]
[V:RH2] x3 | x [A,D] [B,DG] | x3 | x3 |]
[V:LH] z [A,=C=FA]2 | z B,, E, | x3 | x3 |]
[V:LH2] E,,3 | E,,3 | [A,,G,]3 | [D,,A,,D,]3 |]
`
  });

  add({
    id: 'piyano-satie-gymnopedie-3',
    group: 'Orta parçalar',
    title: 'Satie · Gymnopédie No. 3',
    tip: 'Sol el önce kalın bir nota, ikinci vuruşta uzaktaki bir akoru çalar: bu sıçramayı tuşlara bakmadan bulana kadar sol eli yalnız çalış. 11 ve 13. ölçülerde sağ el uzun Re\'yi tutarken altında Fa ile La\'yı da çalar. Uzun notaları içinden sayarak bekle, acele etme.',
    abc: String.raw`X:1
T:Satie · Gymnopédie No. 3
C:Erik Satie (1866–1925)
M:3/4
L:1/4
Q:1/4=66
%%score {(RH RH2) | (LH LH2)}
V:RH clef=treble
V:RH2 clef=treble
V:LH clef=bass
V:LH2 clef=bass
K:Am
% Kaynak: Mutopia Project, Gymnopédie No. 3 (Mutopia-2012/12/23-39), dizgi Evin Robertson, CC0; dayandığı baskı: 1888 baskısının Dover tıpkıbasımı.
% Üst dizekte yazılı orta akorlar sol elin olduğu için alt dizeğe alındı; yalnız iki ölçüde (11 ve 13) Fa ile La sağ eldedir. Pedal ve "Lent et grave" yazısı alınmadı.
% Kontrol: Mutopia MIDI dosyasıyla nota nota aynı; ikinci bir MusicXML dizgisiyle (PDMX 6319493, CC0) ölçü ölçü karşılaştırıldı.
[V:RH] z3 | z3 | z3 | z3 |
[V:RH2] x3 | x3 | x3 | x3 |
[V:LH] z !p![CEA]2 | z [B,EG]2 | z [CEA]2 | z [B,EG]2 |
[V:LH2] A,,3 | D,,3 | A,,3 | D,,3 |
[V:RH] (!p!!<(!a3 | g f e | !<)!d !>(!e f | e d !>)!c |
[V:RH2] x3 | x3 | x3 | x3 |
[V:LH] z [CEA]2 | z [CEA]2 | z [_B,DG]2 | z [A,DF]2 |
[V:LH2] A,,3 | C,3 | G,,3 | D,,3 |
[V:RH] e3) | (!<(!g2 !<)!g | !>(!d3- | !>)!d3 |
[V:RH2] x3 | x3 | x [FA]2 | x3 |
[V:LH] z [A,CE]2 | z [G,B,E]2 | z [D,G,B,]2 | z [A,CF]2 |
[V:LH2] A,,3 | E,,3 | G,,3 | D,,3 |
[V:RH] d3) | z (c !<(!f | g2 a | !<)!d e f |
[V:RH2] x [FA]2 | x3 | x3 | x3 |
[V:LH] z [D,G,B,]2 | z [A,CF]2 | z [B,EG]2 | z [A,CF]2 |
[V:LH2] G,,3 | D,,3 | G,,,3 | G,,,3 |
[V:RH] !>(!B A G | A3 | !>)!D3- | D3) |
[V:RH2] x3 | x3 | x3 | x3 |
[V:LH] z [A,CE]2 | z [A,CF]2 | z [A,CF]2 | z [B,EG]2 |
[V:LH2] G,,,3 | D,,3 | G,,,3 | G,,,3 |
[V:RH] (!pp!e3 | !<(!f g !<)!f | !>(!e d e- | e3- |
[V:RH2] x3 | x3 | x3 | x3 |
[V:LH] z [CEA]2 | z [B,EG]2 | z [CEA]2 | z [B,EG]2 |
[V:LH2] C,,3 | E,,3 | C,,3 | E,,3 |
[V:RH] e d c | B c !>)!B | A3) | z3 |
[V:RH2] x3 | x3 | x3 | x3 |
[V:LH] z [CEA]2 | z [B,EG]2 | z [A,CF]2 | z !pp![B,EG]2 |
[V:LH2] C,,3 | E,,3 | A,,3 | D,,3 |
[V:RH] z3 | z3 | (!p!a3 | g !<(!f e |
[V:RH2] x3 | x3 | x3 | x3 |
[V:LH] z [CEA]2 | z [B,EG]2 | z [CEA]2 | z [CEA]2 |
[V:LH2] A,,3 | D,,3 | A,,3 | C,3 |
[V:RH] d e f | e !<)!d c | e3 | g2 g |
[V:RH2] x3 | x3 | x3 | x3 |
[V:LH] z [_B,DG]2 | z [A,DF]2 | z [A,CE]2 | z [G,B,E]2 |
[V:LH2] G,,3 | D,,3 | A,,3 | E,,3 |
[V:RH] !>(!c B A | B2 c | !>)!d3 | e3) |
[V:RH2] x3 | x3 | x3 | x3 |
[V:LH] z [A,CF]2 | z [G,B,E]2 | z [A,CF]2 | z [CEA]2 |
[V:LH2] E,,3 | E,,3 | D,,3 | D,,3 |
[V:RH] z3 | z3 | (!<(!g2 a | d e f |
[V:RH2] x3 | x3 | x3 | x3 |
[V:LH] z [A,CE]2 | z [A,CF]2 | z [B,EG]2 | z [A,CF]2 |
[V:LH2] D,,3 | D,,3 | G,,,3 | G,,,3 |
[V:RH] B A !<)!G | !>(!A3 | D3- | !>)!D3) |
[V:RH2] x3 | x3 | x3 | x3 |
[V:LH] z [A,CE]2 | z [A,CF]2 | z [A,CF]2 | z [B,EG]2 |
[V:LH2] G,,,3 | D,,3 | G,,,3 | G,,,3 |
[V:RH] (!pp!e3 | !<(!f g f | e d !<)!e- | e3- |
[V:RH2] x3 | x3 | x3 | x3 |
[V:LH] z [CEA]2 | z [B,EG]2 | z [CEA]2 | z [B,EG]2 |
[V:LH2] C,,3 | E,,3 | C,,3 | E,,3 |
[V:RH] !>(!e d c | B c B | !>)!A3) | z3 |
[V:RH2] x3 | x3 | x3 | x3 |
[V:LH] z [CEA]2 | z [B,EG]2 | z [A,CF]2 | z !pp![B,EG]2 |
[V:LH2] C,,3 | E,,3 | A,,3 | D,,3 |
[V:RH] z3 | z3 | [CEAc]3- | [CEAc]3 |]
[V:RH2] x3 | x3 | x3 | x3 |]
[V:LH] z [CEA]2 | z [B,EG]2 | x3 | x3 |]
[V:LH2] A,,3 | D,,3 | [A,,,E,,A,,]3- | [A,,,E,,A,,]3 |]
`
  });

  add({
    id: 'piyano-satie-gnossienne-1',
    group: 'Orta parçalar',
    title: 'Satie · Gnossienne No. 1',
    tip: 'Sol el hep aynı kalıbı çalar: önce kalın bir nota, sonra aynı akor iki kez. Kalın notayı pedalla uzat, akorları hafif çal. Sağ elin küçük süs notalarını ana notadan hemen önce çal. Baskıda ölçü çizgisi yoktur: buradaki çizgilere vurgu yapma, ezgi serbestçe süzülsün.',
    abc: String.raw`X:1
T:Satie · Gnossienne No. 1
C:Erik Satie (1866–1925)
M:4/4
L:1/8
Q:1/4=66
%%score {RH | (LH LH2)}
V:RH clef=treble
V:LH clef=bass
V:LH2 clef=bass
K:Fm
% Kaynak: Mutopia Project, Gnossienne No. 1 (Mutopia-2015/07/23-2035), dizgi Knute Snortum, CC BY-SA 4.0; dayandığı baskı: Salabert, Paris 1913.
% Baskıda ölçü sayısı ve ölçü çizgisi yoktur; burada okunması kolay olsun diye 4/4 yazıldı. Sol elin iki porteye dağılan akorları tek akor olarak yazıldı.
% Son: kaynakta eşlik bir ölçü daha sürüyor; üç ayrı dizgide (MuseScore 3159826 ve 6113833, CC0; Les Éditions Outremontaises 2006) son akor bir kez çalınıp tutulur, burada da öyle.
% Kaynakta olmayan p ve f işaretleri (27, 47, 55 ve 63. ölçüler) MuseScore 6113833 dizgisindendir (CC0, PDMX arşivi: https://zenodo.org/records/15571083).
% Kontrol: son iki ölçü dışında Mutopia MIDI dosyasıyla nota nota aynı; iki MusicXML dizgisiyle ölçü ölçü karşılaştırıldı.
[V:RH] z2 (!p!ce =d2 c2 | {c}=B4 {c}=B4) | z2 (ce =d2 c2 | {=e}f4 {=e}f4) | z2 (ce =d2 c2 |
[V:LH] z2 [A,CF]4 [A,CF]2 | z2 [A,CF]4 [A,CF]2 | z2 [A,CF]4 [A,CF]2 | z2 [A,CF]4 [A,CF]2 | z2 [A,CF]4 [A,CF]2 |
[V:LH2] F,,8 | F,,8 | F,,8 | F,,8 | F,,8 |
[V:RH] {c}=B4 {A}G4 | {F}G2 {F}G4- G) z | {A}!f!G2 {G}F2- F4- | F8 |
[V:LH] z2 [A,CF]4 [A,CF]2 | z2 [E,G,C]4 [E,G,C]2 | z2 [A,CF]4 [A,CF]2 | z2 [A,CF]4 [A,CF]2 |
[V:LH2] F,,8 | C,8 | F,,8 | F,,8 |
[V:RH] z2 (!p!ce =d2 c2 | {c}=B4 {c}=B4) | z2 (ce =d2 c2 | {=e}f4 {=e}f4) | z2 (ce =d2 c2 |
[V:LH] z2 [A,CF]4 [A,CF]2 | z2 [A,CF]4 [A,CF]2 | z2 [A,CF]4 [A,CF]2 | z2 [A,CF]4 [A,CF]2 | z2 [A,CF]4 [A,CF]2 |
[V:LH2] F,,8 | F,,8 | F,,8 | F,,8 | F,,8 |
[V:RH] {c}=B4 {A}G4 | {F}G2 {F}G4- G) z | {A}!f!G2 {G}F2- F4- | F8 |
[V:LH] z2 [A,CF]4 [A,CF]2 | z2 [E,G,C]4 [E,G,C]2 | z2 [A,CF]4 [A,CF]2 | z2 [A,CF]4 [A,CF]2 |
[V:LH2] F,,8 | C,8 | F,,8 | F,,8 |
[V:RH] ({A}!f!B4 {A}G4 | {A}B4 {A}G4 | {A}G2 {G}F2- F4- | F8) |
[V:LH] z2 [F,B,D]4 [F,B,D]2 | z2 [F,B,D]4 [F,B,D]2 | z2 [A,CF]4 [A,CF]2 | z2 [A,CF]4 [A,CF]2 |
[V:LH2] B,,,8 | B,,,8 | F,,8 | F,,8 |
[V:RH] ({A}!f!B4 {A}G4 | {A}B4 {A}G4 | {A}G2 {G}F2- F4- | F8) |
[V:LH] z2 [F,B,D]4 [F,B,D]2 | z2 [F,B,D]4 [F,B,D]2 | z2 [A,CF]4 [A,CF]2 | z2 [A,CF]4 [A,CF]2 |
[V:LH2] B,,,8 | B,,,8 | F,,8 | F,,8 |
[V:RH] z (!p!c =d=e fg =bg | f2 {g}f2- f4 | {g}f4 {f}=e4 |
[V:LH] z2 [A,CF]4 [A,CF]2 | z2 [A,CF]4 [A,CF]2 | z2 [A,CF]4 [A,CF]2 |
[V:LH2] F,,8 | F,,8 | F,,8 |
[V:RH] {d}c4 {c}=B4 | {A}G2 {G}F2- F4- | F8) |
[V:LH] z2 [A,CF]4 [A,CF]2 | z2 [A,CF]4 [A,CF]2 | z2 [A,CF]4 [A,CF]2 |
[V:LH2] F,,8 | F,,8 | F,,8 |
[V:RH] z (c =d=e fg =bg | f2 {g}f2- f4 | {g}f4 {f}=e4 |
[V:LH] z2 [A,CF]4 [A,CF]2 | z2 [A,CF]4 [A,CF]2 | z2 [A,CF]4 [A,CF]2 |
[V:LH2] F,,8 | F,,8 | F,,8 |
[V:RH] {d}c4 {c}=B4 | {A}G2 {G}F2- F4- | F8) |
[V:LH] z2 [A,CF]4 [A,CF]2 | z2 [A,CF]4 [A,CF]2 | z2 [A,CF]4 [A,CF]2 |
[V:LH2] F,,8 | F,,8 | F,,8 |
[V:RH] ({A}!f!B4 {A}G4 | {A}B4 {A}G4 | {A}G2 {G}F2- F4- | F8) |
[V:LH] z2 [F,B,D]4 [F,B,D]2 | z2 [F,B,D]4 [F,B,D]2 | z2 [A,CF]4 [A,CF]2 | z2 [A,CF]4 [A,CF]2 |
[V:LH2] B,,,8 | B,,,8 | F,,8 | F,,8 |
[V:RH] ({A}B4 {A}G4 | {A}B4 {A}G4 | {A}G2 {G}F2- F4- | F8) |
[V:LH] z2 [F,B,D]4 [F,B,D]2 | z2 [F,B,D]4 [F,B,D]2 | z2 [A,CF]4 [A,CF]2 | z2 [A,CF]4 [A,CF]2 |
[V:LH2] B,,,8 | B,,,8 | F,,8 | F,,8 |
[V:RH] z2 (!p!ce =d2 c2 | {c}=B8) | z2 (ce =d2 c2 | {=e}f8) |
[V:LH] z2 [A,CF]4 [A,CF]2 | z2 [A,CF]4 [A,CF]2 | z2 [A,CF]4 [A,CF]2 | z2 [A,CF]4 [A,CF]2 |
[V:LH2] F,,8 | F,,8 | F,,8 | F,,8 |
[V:RH] z2 (ce =d2 c2 | {c}=B8) | z2 (ce =d2 c2 | {=e}f8) |
[V:LH] z2 [A,CF]4 [A,CF]2 | z2 [A,CF]4 [A,CF]2 | z2 [A,CF]4 [A,CF]2 | z2 [A,CF]4 [A,CF]2 |
[V:LH2] F,,8 | F,,8 | F,,8 | F,,8 |
[V:RH] ({A}!f!B4 {A}G4 | {A}B4 {A}G4 | {A}G2 {G}F2- F4- | F8) |
[V:LH] z2 [F,B,D]4 [F,B,D]2 | z2 [F,B,D]4 [F,B,D]2 | z2 [A,CF]4 [A,CF]2 | z2 [A,CF]4 [A,CF]2 |
[V:LH2] B,,,8 | B,,,8 | F,,8 | F,,8 |
[V:RH] ({A}B4 {A}G4 | {A}B4 {A}G4 | {A}G2 {G}F2- F4- | F8) |
[V:LH] z2 [F,B,D]4 [F,B,D]2 | z2 [F,B,D]4 [F,B,D]2 | z2 [A,CF]4 [A,CF]2 | z2 [A,CF]4 [A,CF]2 |
[V:LH2] B,,,8 | B,,,8 | F,,8 | F,,8 |
[V:RH] z (!p!c =d=e fg =bg | f2 {g}f2- f4 | {g}f4 {f}=e4 |
[V:LH] z2 [A,CF]4 [A,CF]2 | z2 [A,CF]4 [A,CF]2 | z2 [A,CF]4 [A,CF]2 |
[V:LH2] F,,8 | F,,8 | F,,8 |
[V:RH] {d}c4 {c}=B4 | {A}G2 {G}F2- F4- | F8) |
[V:LH] z2 [A,CF]4 [A,CF]2 | z2 [A,CF]4 [A,CF]2 | z2 [A,CF]4 [A,CF]2 |
[V:LH2] F,,8 | F,,8 | F,,8 |
[V:RH] z (c =d=e fg =bg | f2 {g}f2- f4 | {g}f4 {f}=e4 |
[V:LH] z2 [A,CF]4 [A,CF]2 | z2 [A,CF]4 [A,CF]2 | z2 [A,CF]4 [A,CF]2 |
[V:LH2] F,,8 | F,,8 | F,,8 |
[V:RH] {d}c4 {c}=B4 | {A}G2 {G}F2- F4- | F8) |
[V:LH] z2 [A,CF]4 [A,CF]2 | z2 [A,CF]4 [A,CF]2 | z2 [A,CF]4 [A,CF]2 |
[V:LH2] F,,8 | F,,8 | F,,8 |
[V:RH] ({A}!f!B4 {A}G4 | {A}B4 {A}G4 | {A}G2 {G}F2- F4- | F8) |
[V:LH] z2 [F,B,D]4 [F,B,D]2 | z2 [F,B,D]4 [F,B,D]2 | z2 [A,CF]4 [A,CF]2 | z2 [A,CF]4 [A,CF]2 |
[V:LH2] B,,,8 | B,,,8 | F,,8 | F,,8 |
[V:RH] ({A}B4 {A}G4 | {A}B4 {A}G4 | {A}G2 {G}F6) |]
[V:LH] z2 [F,B,D]4 [F,B,D]2 | z2 [F,B,D]4 [F,B,D]2 | z2 [A,CF]6 |]
[V:LH2] B,,,8 | B,,,8 | F,,8 |]
`
  });

  add({
    id: 'piyano-satie-gnossienne-3',
    group: 'Orta parçalar',
    title: 'Satie · Gnossienne No. 3',
    tip: 'Sol el baştan sona aynı kalıbı çalar: önce kalın bir nota, sonra aynı akor iki kez. Bunu ezbere, hafifçe çalana kadar tek başına yinele. 24-27 ve 30-33. ölçülerde sağ el aralıksız sekizlikler çalar: Fa, La ve Do diyezlerin yerini önce yavaşça bul, sonra iki eli birleştir.',
    abc: String.raw`X:1
T:Satie · Gnossienne No. 3
C:Erik Satie (1866–1925)
M:4/4
L:1/8
Q:1/4=60
%%score {RH | (LH LH2)}
V:RH clef=treble
V:LH clef=bass
V:LH2 clef=bass
K:Am
% Kaynak: Mutopia Project, Gnossienne No. 3 (Mutopia-2016/08/17-2131), dizgi Frédéric Duperray, CC BY-SA 4.0 (bu .abc de aynı lisansla paylaşılır); dayandığı baskı: Rouart, Lerolle & Cie., Paris 1913.
% Baskıda ölçü sayısı ve ölçü çizgisi yoktur; burada okunması kolay olsun diye 4/4 yazıldı. Sol elin iki porteye dağılan akorları tek akor olarak yazıldı; bağlı sekizlik ve dörtlük, noktalı dörtlük oldu.
% Düzeltme: 8. ölçünün bas Re notası kaynakta bir oktav tizdi; iki ayrı dizgiye (PDMX 3138556, CC0; Les Éditions Outremontaises 2006) göre kalın Re yazıldı.
% 20-23 ve 50-53. ölçülerdeki legato yayları aynı ezginin ilk gelişine göre eklendi. Satie'nin sözlü notları ("Conseillez-vous soigneusement" gibi) alınmadı.
% Kontrol: düzeltilen nota dışında Mutopia MIDI dosyasıyla nota nota aynı; öteki iki dizgiyle ölçü ölçü karşılaştırıldı.
[V:RH] (!p!aa^dd ^f f3) | z2 (ee ^ddcc | B B3) z4 | z8 |
[V:LH] z2 [CEA]4 [CEA]2 | z2 [CEA]4 [CEA]2 | z2 [G,B,E]4 [G,B,E]2 | z2 [G,B,E]4 [G,B,E]2 |
[V:LH2] A,,8 | A,,8 | E,,8 | E,,8 |
[V:RH] (aa^dd ^f f3) | z2 (ee ^ddcc | B B3) z4 | ({/B}d2 BB c c3 |
[V:LH] z2 [CEA]4 [CEA]2 | z2 [CEA]4 [CEA]2 | z2 [G,B,E]4 [G,B,E]2 | z2 [A,DF]4 [A,DF]2 |
[V:LH2] A,,8 | A,,8 | E,,8 | D,,8 |
[V:RH] B B3) z4 | {/B}d8- | d2 (BB ddBB | ^GABd B!<(!AG!<)!A |
[V:LH] z2 [^G,B,E]4 [G,B,E]2 | z2 [A,DF]4 [A,DF]2 | z2 [A,DF]4 [A,DF]2 | z2 [A,DF]4 [A,DF]2 |
[V:LH2] E,,8 | D,,8 | D,,8 | D,,8 |
[V:RH] Bd!>(!BA ^GAB!>)!d | ffA A3) z2 | z8 | (ee^AA ^c c3) |
[V:LH] z2 [A,DF]4 [A,DF]2 | z2 [A,CE]4 [A,CE]2 | z2 [A,CE]4 [A,CE]2 | z2 [G,B,E]4 [G,B,E]2 |
[V:LH2] D,,8 | A,,,8 | A,,8 | E,,8 |
[V:RH] z2 (BB ^AAGG | ^F F3) z4 | z8 | (ee^AA ^c c3) |
[V:LH] z2 [G,B,E]4 [G,B,E]2 | z2 [^F,B,D]4 [F,B,D]2 | z2 [^F,B,D]4 [F,B,D]2 | z2 [G,B,E]4 [G,B,E]2 |
[V:LH2] E,,8 | B,,,8 | B,,,8 | E,,8 |
[V:RH] z2 (BB ^AAGG | ^F F3) z4 | {/^F}A8 | (E^FG^A B^cec |
[V:LH] z2 [G,B,E]4 [G,B,E]2 | z2 [^F,B,D]4 [F,B,D]2 | z2 [A,^C^F]4 [A,CF]2 | z2 [G,B,E]4 [G,B,E]2 |
[V:LH2] E,,8 | B,,,8 | ^F,,,8 | E,,8 |
[V:RH] !<(!B^AG^F EFGA | !<)!B^cec !>(!B^AG^F | E^FG!>)!^A B^cec | d d3) z4 |
[V:LH] z2 [G,B,E]4 [G,B,E]2 | z2 [G,B,E]4 [G,B,E]2 | z2 [G,B,E]4 [G,B,E]2 | z2 [^F,B,D]4 [F,B,D]2 |
[V:LH2] E,,8 | E,,8 | E,,8 | B,,,8 |
[V:RH] z8 | (E^FG^A B^cec | !<(!B^AG^F E!<)!FGA | B^ce!>(!c B^AG^F |
[V:LH] z2 [^F,B,D]4 [F,B,D]2 | z2 [G,B,E]4 [G,B,E]2 | z2 [G,B,E]4 [G,B,E]2 | z2 [G,B,E]4 [G,B,E]2 |
[V:LH2] B,,,8 | E,,8 | E,,8 | E,,8 |
[V:RH] E^FG^A B^c!>)!ec | d d3) z4 | {/^F}A8- | A4 z4 |
[V:LH] z2 [G,B,E]4 [G,B,E]2 | z2 [^F,B,D]4 [F,B,D]2 | z2 [A,CE]4 [A,CE]2 | z2 [A,CE]4 [A,CE]2 |
[V:LH2] E,,8 | B,,,8 | A,,,8 | A,,8 |
[V:RH] {/c}_A8- | A4 z4 | (!<(!_ABc!<)!_e !>(!dcB!>)!A | c c3) z4 |
[V:LH] z2 [_A,CF]4 [A,CF]2 | z2 [_A,CF]4 [A,CF]2 | z2 [_A,CF]4 [A,CF]2 | z2 [_A,CF]4 [A,CF]2 |
[V:LH2] F,,8 | F,,8 | F,,8 | F,,8 |
[V:RH] {/B}d8- | d4 z4 | (!<(!_ABc!<)!_e dcBA | !>(!c !>)!c3) z4 |
[V:LH] z2 [A,DF]4 [A,DF]2 | z2 [A,DF]4 [A,DF]2 | z2 [_A,CF]4 [A,CF]2 | z2 [_A,CF]4 [A,CF]2 |
[V:LH2] D,,8 | D,,8 | F,,8 | F,,8 |
[V:RH] {/B}d8 | (aa^dd ^f f3) | z2 (ee ^ddcc | B B3) z4 |
[V:LH] z2 [A,DF]4 [A,DF]2 | z2 [CEA]4 [CEA]2 | z2 [CEA]4 [CEA]2 | z2 [G,B,E]4 [G,B,E]2 |
[V:LH2] D,,8 | A,,8 | A,,8 | E,,8 |
[V:RH] z8 | (aa^dd ^f f3) | z2 (ee ^ddcc | B B3) z2 (BB |
[V:LH] z2 [G,B,E]4 [G,B,E]2 | z2 [CEA]4 [CEA]2 | z2 [CEA]4 [CEA]2 | z2 [G,B,E]4 [G,B,E]2 |
[V:LH2] E,,8 | A,,8 | A,,8 | E,,8 |
[V:RH] e e3) z4 | z8 |]
[V:LH] z2 [A,CE]4 [A,CE]2 | z2 [A,CE]4 [A,CE]2 |]
[V:LH2] A,,,8 | A,,8 |]
`
  });

  add({
    id: 'piyano-chopin-prelud-28-7',
    group: 'Orta parçalar',
    title: 'Chopin · Prelüd, La majör (Op. 28 No. 7)',
    tip: 'Bütün cümleler aynı kalıptadır: bir dörtlük, noktalı sekizlikle onaltılık, sonra yinelenen akorlar. Sol elin kalın notadan akora sıçrayışını tek başına çalış. En geniş akorda başparmak alttaki iki siyah tuşa birlikte basar, akoru aşağıdan yukarı kır.',
    abc: String.raw`X:1
T:Chopin · Prelüd, La majör (Op. 28 No. 7)
C:Frédéric Chopin (1810–1849)
M:3/4
L:1/8
Q:1/4=92
%%score {(RH RH2) | LH}
V:RH clef=treble
V:RH2 clef=treble
V:LH clef=bass
K:A
% Kaynak: Mutopia Project, Op. 28 No. 7 (Mutopia-2015/01/17-470), dizgi Magnus Lewis-Smith, CC0; dayandığı baskı: Edition Peters.
% Sondan bir önceki ölçünün üçüncü vuruşunda sol elin alttaki Mi notası kaynakta eksikti; ilk Alman baskısındaki (Breitkopf & Härtel 1839)
% ve Schirmer 1915 baskısındaki gibi eklendi. Pedal ve büyüyüp küçülen gürlük işaretleri (çatallar) alınmadı. Kaynaktaki tek parmak numarası
% (geniş akorda alttaki iki siyah tuşu birlikte alan 1. parmak) akorun tepesinde görüneceği için yazılmadı.
% Kontrol: Mutopia MIDI dosyasıyla nota nota aynı (eklenen Mi dışında); ilk Alman baskısının Humdrum dizgisiyle (Chopin Enstitüsü) ölçü ölçü karşılaştırıldı.
[V:RH] (!p!E2 | c3/2d/ [DGB]2 [DGB]2 | [DGB]4) ([df]2 | [^B^d]3/2[ce]/ [ca]2 [ca]2 | [ca]4) ([Ec]2 |
[V:RH2] x2 | x6 | x6 | x6 | x6 |
[V:LH] z2 | E,,2 [E,E]2 [E,E]2 | [E,E]4 z2 | A,,2 [A,E]2 [A,E]2 | [A,E]4 z2 |
[V:RH] [C^A]3/2B/ [Fd]2 [Fd]2 | [Fd]4) ([DG]2 | [DG]3/2[CA]/ [Cc]2 [Cc]2 | [Cc]4) x2 |
[V:RH2] x3/2 D/- D4- | D4 x2 | x6 | x4 E2- |
[V:LH] E,,2 [E,B,]2 [E,B,]2 | [E,B,]4 z2 | A,,,2 [E,A,E]2 [E,A,E]2 | [E,A,E]4 z2 |
[V:RH] (c3/2d/ [DGB]2 [DGB]2 | [DGB]4) ([df]2 | [^B^d]3/2 x/ [ac']2 [ac']2 | !arpeggio![^Ace^ac']4) ([Ac]2 |
[V:RH2] [EG]2 x4 | x6 | x3/2 [ce]/- [ce]4 | x6 |
[V:LH] E,,2 [E,E]2 [E,E]2 | [E,E]4 z2 | A,,2 [A,EA]2 [A,EA]2 | [F,CEF]4 z2 |
[V:RH] [^Ac]3/2[Bd]/ [Bf]2 [=Af]2 | [Gf]4) ([DG]2 | [DB]3/2[CA]/ [ca]2 [ca]2 | [ca]4) z2 |]
[V:RH2] x6 | x6 | x2 {/A}A4- | A4 x2 |]
[V:LH] B,,,2 [F,D]2 [F,B,D]2 | [E,B,D]4 z2 | A,,,2 [E,A,E]2 [E,A,E]2 | [A,E]4 z2 |]
`
  });

  add({
    id: 'piyano-chopin-prelud-28-4',
    group: 'Orta parçalar',
    title: 'Chopin · Prelüd, Mi minör (Op. 28 No. 4)',
    tip: 'Sol el neredeyse hep sekizlik akor çalar ve akorun çoğu kez yalnız bir sesi yarım ses iner: her değişimde hangi parmağın kımıldadığını bul, akorları çok hafif ve eşit çal. Sağ elin uzun notaları onların üstünde sönmeden sürsün.',
    abc: String.raw`X:1
T:Chopin · Prelüd, Mi minör (Op. 28 No. 4)
C:Frédéric Chopin (1810–1849)
M:2/2
L:1/8
Q:1/4=60
%%score {RH | LH}
V:RH clef=treble
V:LH clef=bass
K:Em
% Kaynak: Mutopia Project, Op. 28 No. 4 (Mutopia-2016/10/28-468), dizgi Magnus Lewis-Smith, CC0; dayandığı baskı: Peters 1879.
% Kaynakta 16. ölçüdeki (uygulamada 17.) grupettonun çift diyezi yanlışlıkla Sol notasına konmuş; Schirmer 1915 ve ilk Alman baskısındaki
% (Breitkopf & Härtel 1839) gibi Sol naturel yazıldı: grupettonun alt notası Sol çift diyezdir. Son iki ölçüde sağ el akorlarının hepsi sağ el sesindedir.
% Pedal, büyüyüp küçülen gürlük işaretleri (çatallar) ve "stretto", "smorz." yazıları alınmadı.
% Kontrol: Mutopia MIDI dosyasıyla nota nota aynı (düzeltilen Sol dışında); iki Humdrum dizgisi ve bir MusicXML dizgisiyle ölçü ölçü karşılaştırıldı.
[V:RH] (!p!B,3/2B/ | B6 c2 | B6 c2 | B6 c2 | B6 _B2 |
[V:LH] z2 | ([G,B,E][G,B,E][G,B,E][G,B,E] [G,B,E][G,B,E][G,B,E][G,B,E] | [F,A,E][F,A,E][F,A,E][F,A,E] [F,A,^D][F,A,D][F,A,D][F,A,D] | [=F,A,^D][F,A,D][F,A,D][F,A,D] [F,A,=D][F,A,D][F,^G,D][F,G,D] | [E,^G,D][E,G,D][E,G,D][E,G,D] [E,=G,D][E,G,D][E,G,^C][E,G,C] |
[V:RH] A6 =B2 | A6 B2 | A6 B3/2A/ | A6) (!>!^G2- |
[V:LH] [E,G,C][E,G,C][E,G,C][E,G,C] [E,F,C][E,F,C][E,F,C][E,F,C] | [E,F,C][E,F,C][E,F,C][E,F,C] [^D,F,C][D,F,C][D,F,C][D,F,C] | [D,F,C][D,F,C][D,F,C][D,F,C] [D,F,C][D,F,C][D,F,C][D,F,C] | [D,=F,C][D,F,C][D,F,C][D,F,C] [D,F,B,][D,F,B,][D,F,B,][D,F,B,] |
[V:RH] G2 AB dcEA | F6) (A2 | F6) ({/B}A2 | =GF!>!CB, ^DF(3=dcB |
[V:LH] [C,E,B,][C,E,B,][C,E,A,][C,E,A,] [C,E,A,][C,E,A,][C,E,A,][C,E,A,] | [B,,E,A,][B,,E,A,][B,,^D,A,][B,,D,A,] [C,E,A,][C,E,A,][C,E,A,][C,E,A,] | [B,,^D,A,][B,,D,A,][B,,D,A,][B,,D,A,] [C,E,A,][C,E,A,][C,E,A,][C,E,A,] | [B,,^D,A,]2) z2 z4 |
[V:RH] (!p!B6) c2 | B6 c2 | B6 c2 | B3/2^A/ !turn!A2 g2 f3/2e/ |
[V:LH] ([G,B,E][G,B,E][G,B,E][G,B,E] [G,B,E][G,B,E][G,B,E][G,B,E] | [F,A,E][F,A,E][F,A,E][F,A,E] [=F,A,^D][F,A,D][F,A,D][F,A,D] | [=F,^G,^D][F,G,D][F,G,=D][F,G,D] [E,G,D][E,G,D][E,G,D][E,G,D] | [E,G,D][E,G,D][E,G,^C][E,G,C] [^C,E,^A,][C,E,A,][=C,E,=A,][C,E,A,] |
[V:RH] !f!e^dc'd degB | =dc(3eEA F3 A | !p!F6) ({/B}A2 | F6- F3/2E/ |
[V:LH] [B,,,B,,])([A,CFA][A,CFA][A,CFA] [G,B,^DF][G,B,E][G,B,E][G,B,E] | [A,CE][A,CE]A,,[E,F,C] [B,,E,B,][B,,E,B,][C,E,A,][C,E,A,] | [B,,E,B,][B,,E,B,][B,,E,B,][B,,E,B,] [C,E,A,][C,E,A,][C,E,A,][C,E,A,] | [B,,E,B,][B,,E,B,][B,,E,B,][B,,E,B,] [B,,^D,B,][B,,D,B,][B,,D,A,][B,,D,A,] |
[V:RH] E6 F2 | E6 F2 | E4) !fermata!z4 | [K:clef=bass] (!pp![E,F,B,E]4 [^D,F,B,^D]4 |
[V:LH] [C,G,][C,G,][C,G,][C,G,] [C,_B,][C,B,][C,E,A,][C,E,A,] | [B,,E,A,][B,,E,A,][B,,E,^G,][B,,E,G,] [B,,E,=G,][B,,E,G,][B,,E,G,][B,,E,G,] | [_B,,C,G,]4) !fermata!z4 | ([=B,,,=B,,]4 [B,,,F,,B,,]4 |
[V:RH] [K:clef=bass] !fermata![E,G,B,E]8) |]
[V:LH] !fermata![E,,,E,,]8) |]
`
  });

  add({
    id: 'piyano-schumann-yabanci-ulkeler',
    group: 'Orta parçalar',
    title: 'Schumann · Yabancı Ülkeler ve İnsanlar (Op. 15 No. 1)',
    tip: 'Ortadaki üçlemeleri iki elin paylaşır: ilk iki nota sol elin, üçüncüsü sağ elin başparmağınındır. Önce yalnız üçlemeleri, tek el çalıyormuş gibi eşit çal, sonra üstüne ezgiyi ekle. 2. ölçüdeki kısa Mi, üçlemenin son notasından hemen sonra gelir; onu acele ettirme.',
    abc: String.raw`X:1
T:Schumann · Yabancı Ülkeler ve İnsanlar (Op. 15 No. 1)
C:Robert Schumann (1810–1856)
M:2/4
L:1/8
Q:1/4=84
%%score {(RH RH2) | (LH LH2 LH3)}
V:RH clef=treble
V:RH2 clef=treble
V:LH clef=bass
V:LH2 clef=bass
V:LH3 clef=bass
K:G
% Kaynak: Mutopia Project, Kinderszenen Op. 15 No. 1 (Mutopia-2006/01/01-354), dizgi Ying-Chun Liu, CC0; dayandığı baskı: "Leichte Stücke", 1900. Tempo Theodore Presser 1907 baskısındandır.
% Üçlemelerin ilk iki notası sol elin, üçüncüsü sağ elin başparmağınındır; baskıda tek kirişle iki dizeğe yazılır, burada her el kendi dizeğinde, sus işaretiyle tamamlandı.
% 6 ve 20. ölçülerin başındaki Sol önceki ölçüden bağlıdır, yeniden vurulmaz. 14. ölçünün üçlemesi, ikinci dizgide ve 1907 baskısında olduğu gibi tutulan Re ile başlar.
% Parmak numaraları kaynaktandır; aynı anda çalınan iki sesten alttakinin numarası çizimde karıştığı için alınmadı. "ritard." yazısı ve pedal alınmadı.
% Kontrol: Mutopia MIDI dosyasıyla nota nota aynı; ikinci bir MusicXML dizgisi (PDMX 4778176, CC0) ve 1907 baskısının taramasıyla (archive.org) ölçü ölçü karşılaştırıldı.
[V:RH] |: (!p!!2!B2 !5!g2 | f3/2!4!e/ !3!d2) | (!2!B2 g2 | f3/2!4!e/ !3!d2) |
[V:RH2] |: (3:2:2z2 G (3:2:2z2 G | (3:2:2z2 F (3:2:2z2 A | (3:2:2z2 G (3:2:2z2 G | (3:2:2z2 F (3:2:2z2 A |
[V:LH] |: (3!2!B,D z (3!2!_B,E z | (3A,D z (3CD z | (3B,D z (3_B,E z | (3A,D z (3CD z |
[V:LH2] |: G, x ^C, x | D, x F, x | G, x ^C, x | D, x F, x |
[V:LH3] |: x4 | x4 | x4 | x4 |
[V:RH] (!2!B2 g2 | e3/2!4!d/ !3!c2 | !2!A2 !>(!!5!d2 | !>)!!4!B4) :|
[V:RH2] (3:2:2z2 G (3:2:2z2 G | (3:2:2z2 G (3:2:2z2 G | (3:2:2z2 G (3:2:2z2 !2!F | (3:2:2z2 !1!G (3:2:2z2 G :|
[V:LH] (3B,D z (3G,D z | (3z E z (3G,C z | (3!2!G,C z (3F,C z | (3!2!D,B, z (3!3!G,B, z :|
[V:LH2] G, x B,, x | C, x E, x | D, x D, x | G,, x G, x :|
[V:LH3] x2 G,2- | G,2 x2 | x4 | x4 :|
[V:RH] |: (!p![!2!G!4!B]2 [Ac]2 | [!2!F!4!A]2 [GB]2) | ([!2!E!4!G]2 [EA]2 | [!3!^D!4!F]2 [!2!=D!5!G]2) |
[V:RH2] |: (3:2:2z2 E (3:2:2z2 E | (3:2:2z2 D (3:2:2z2 D | (3:2:2z2 C (3:2:2z2 C | (3:2:2z2 B, (3:2:2z2 B, |
[V:LH] |: (3E,B, z (3A,,A, z | (3D,A, z (3B,,G, z | (3C,G, z (3F,,F, z | (3B,,F, z (3G,,G, z |
[V:LH2] |: (E,2 A,,2 | D,3/2!4!C,/ B,,2) | (C,2 F,,2 | B,,3/2!4!A,,/ G,,2) |
[V:LH3] |: x4 | x4 | x4 | x4 |
[V:RH] (!2!E2 !<(!F2 | G3/2A/ !fermata!B3/2!<)!c/) | (!p!d2 g2 | f3/2e/ d2) |
[V:RH2] (3:2:2z2 C (3:2:2z2 D | (3:2:2z2 D (3:2:2z2 D | (3:2:2z2 G (3:2:2z2 G | (3:2:2z2 F (3:2:2z2 A |
[V:LH] (3C,G, z (3!4!D,A, z | (3D,G, z (3G,,A, z | (3!2!B,D z (3_B,E z | (3A,D z (3CD z |
[V:LH2] (C,2 C,2 | B,,3/2!4!A,,/ G,,2) | G, x ^C, x | D, x F, x |
[V:LH3] x4 | D,4 | x4 | x4 |
[V:RH] (!2!B2 g2 | f3/2!4!e/ !3!d2) | (!2!B2 g2 | e3/2!4!d/ !>(!!3!c2 |
[V:RH2] (3:2:2z2 G (3:2:2z2 G | (3:2:2z2 F (3:2:2z2 A | (3:2:2z2 G (3:2:2z2 G | (3:2:2z2 G (3:2:2z2 G |
[V:LH] (3!2!B,D z (3_B,E z | (3A,D z (3CD z | (3B,D z (3G,D z | (3z E z (3G,C z |
[V:LH2] G, x ^C, x | D, x F, x | G, x B,, x | C, x E, x |
[V:LH3] x4 | x4 | x2 G,2- | G,2 x2 |
[V:RH] !2!A2 !5!d2 | !>)!!4!B4) :|
[V:RH2] (3:2:2z2 G (3:2:2z2 !2!F | (3:2:2z2 !1!G (3:2:2z2 G :|
[V:LH] (3!2!G,C z (3F,C z | (3:2:2!2!D, B,2- (3B,B, z :|
[V:LH2] D, x D, x | [G,,D,]4 :|
[V:LH3] x4 | x4 :|
`
  });

  add({
    id: 'piyano-chopin-prelud-28-20',
    group: 'Orta parçalar',
    title: 'Chopin · Prelüd, Do minör (Op. 28 No. 20)',
    tip: 'Son akora kadar her ölçünün ritmi aynıdır: iki dörtlük, noktalı sekizlikle onaltılık, bir dörtlük. Akorların en üst notası ezgidir, onu öbürlerinden güçlü çal. 2, 6 ve 10. ölçülerde sağ el bir oktavdan fazla açılır: elin yetişmezse o akoru aşağıdan yukarı kır.',
    abc: String.raw`X:1
T:Chopin · Prelüd, Do minör (Op. 28 No. 20)
C:Frédéric Chopin (1810–1849)
M:4/4
L:1/8
Q:1/4=42
%%score {(RH RH2) | LH}
V:RH clef=bass
V:RH2 clef=bass
V:LH clef=bass
K:Cm
% Kaynak: Mutopia Project, Op. 28 No. 20 (Mutopia-2011/06/19-472), dizgi Magnus Lewis-Smith, CC0; dayandığı baskı: Edition Peters.
% 3. ölçünün son akoru bu baskıda minördür (Mi bemol); ilk Alman baskısında (Breitkopf & Härtel 1839) majördür (Mi naturel).
% ff, p ve pp işaretleri kaynaktandır; pedal, "cresc." ve "riten." yazıları alınmadı.
% Kontrol: Mutopia MIDI dosyasıyla nota nota aynı; iki Humdrum dizgisiyle ölçü ölçü karşılaştırıldı.
[V:RH] (!ff![G,CEG]2 [A,CEA]2 [EG]3/2[DF]/ [E,G,CE]2) | ([E,A,CE]2 [F,A,_DF]2 [CE]3/2[B,D]/ [C,E,A,C]2) | ([D,F,=B,D]2 [=E,G,_B,C=E]2 G3/2F/ [G,C_E]2 | [^F,CD]2 [G,=B,DG]2 [K:clef=treble] =B3/2=A/ [B,DG]2) |
[V:RH2] x4 [K:clef=bass] [G,=B,]2 x2 | x4 [_D,E,G,]2 x2 | x4 [A,C]2 x2 | x4 [K:clef=treble] [CD^F]2 x2 |
[V:LH] [C,,C,]2 [F,,,F,,]2 [G,,,G,,]2 [C,,G,,C,]2 | [A,,,A,,]2 [_D,,,_D,,]2 [E,,,E,,]2 [A,,,A,,]2 | [G,,,G,,]2 [C,,,C,,]2 [F,,,F,,]2 [C,,C,]2 | [D,,=A,,D,]2 [G,,,G,,]2 [D,,,D,,]2 [G,,,G,,]2 |
[V:RH] [K:clef=treble] (!p![EGe]2 [EAe]2 [Dd]2 [DGd]2 | [K:clef=treble] [CGc]2 [CD^Fd]2 [DG=B]3/2[C=A]/ [=B,DG]2 |
[V:RH2] x4 A3/2^F/ x2 | x8 |
[V:LH] ([C,,C,]2 [C,C]2 [=B,,=B,]2 [_B,,_B,]2 | [=A,,=A,]2 [_A,,_A,]2 [G,,G,]2 [F,,F,]2 |
[V:RH] [K:clef=treble] [CGc]2 [A,CA]2 [G,D]2 [G,CE]2 | [K:clef=bass] [E,A,CE]2 [F,A,_DF]2 E3/2=D/ [E,G,C]2) | [K:clef=treble] (!pp![EGe]2 [EAe]2 [Dd]2 [DGd]2 | [K:clef=treble] [CGc]2 [CD^Fd]2 [DG=B]3/2[C=A]/ [=B,DG]2 |
[V:RH2] x4 G3/2F/ x2 | [K:clef=bass] x4 [F,G,=B,]2 x2 | [K:clef=treble] x4 A3/2^F/ x2 | x8 |
[V:LH] [E,,E,]2 [F,,F,]2 [=B,,,=B,,]2 [C,,C,]2 | [A,,,A,,]2 [_D,,,_D,,]2 [G,,,G,,]2 [C,,,C,,]2) | ([C,,C,]2 [C,C]2 [=B,,=B,]2 [_B,,_B,]2 | [=A,,=A,]2 [_A,,_A,]2 [G,,G,]2 [F,,F,]2 |
[V:RH] [K:clef=treble] [CGc]2 [A,CA]2 [G,D]2 [G,CE]2 | [K:clef=bass] [E,A,CE]2 [F,A,_DF]2 E3/2=D/ [E,G,C]2) | [K:clef=treble] !>!!fermata![CEGc]8 |]
[V:RH2] x4 G3/2F/ x2 | [K:clef=bass] x4 [F,G,=B,]2 x2 | [K:clef=treble] x8 |]
[V:LH] [E,,E,]2 [F,,F,]2 [=B,,,=B,,]2 [C,,C,]2 | [A,,,A,,]2 [_D,,,_D,,]2 [G,,,G,,]2 [C,,,C,,]2) | !>!!invertedfermata![C,G,]8 |]
`
  });

  add({
    id: 'piyano-chopin-vals-la-minor',
    group: 'Orta parçalar',
    title: 'Chopin · Vals, La minör (KK IVb No. 11)',
    tip: 'Sol el her ölçüde bir kalın nota ve ardından iki akor çalar: kalın notayı duyur, akorları hafif bırak. 22. ölçüdeki koşu Mi\'den başlayıp üç oktavdan fazla tırmanır; önce onu yavaş ve eşit çalış, sonra tempoya kat.',
    abc: String.raw`X:1
T:Chopin · Vals, La minör (KK IVb No. 11)
C:Frédéric Chopin (1810–1849)
M:3/4
L:1/8
Q:1/4=126
%%score {RH | LH}
V:RH clef=treble
V:LH clef=bass
K:Am
% Kaynak: MuseScore 6237086 (PDMX arşivi, CC0), MuseScore kullanıcısı; dayandığı baskı belirtilmemiş. Eser Chopin'in ölümünden sonra 1860'ta Paris'te J. Maho tarafından yayınlandı.
% Dizgide parmak numarası ve gürlük işareti yok, eklenmedi; pedal işaretleri alınmadı. Bir oktav aşağı yazılıp 8 çizgisiyle gösterilen tiz notalar gerçek yerinde yazıldı.
% Kontrol: üç ayrı MuseScore dizgisiyle (3560366, 5551642 ve musetrainer arşivindeki) ölçü ölçü karşılaştırıldı.
[V:RH] (E2 | AB c2) c2 | (de f4) | (Bcdagf) | {ef}(e^d e4) |
[V:LH] z2 | A,,,2 [A,CE]2 [A,CE]2 | D,,2 [A,DF]2 [A,DF]2 | G,,2 [G,B,F]2 [G,B,F]2 | C,2 [G,CE]2 [G,CE]2 |
[V:RH] (AB c2) c2 | (de f4) | (BcdagB | c2) z2 (E2 |
[V:LH] A,,2 [A,CE]2 [A,CE]2 | D,,2 [A,DF]2 [A,DF]2 | G,,2 [G,B,F]2 [G,DF]2 | C,2 [G,CE]2 z2 |
[V:RH] AB c2) c2 | (de f4) | (Bcdagf) | {ef}(e^d e4) |
[V:LH] A,,,2 [A,CE]2 [A,CE]2 | D,,2 [A,DF]2 [A,DF]2 | G,,2 [G,B,F]2 [G,B,F]2 | C,2 [G,CE]2 [G,CE]2 |
[V:RH] (cd e2) e2 | (fg a4) | (g2 ^fgd'=f | e6) |
[V:LH] A,,2 [A,CE]2 [A,CE]2 | D,,2 [A,DF]2 [A,DF]2 | G,,2 [G,B,F]2 [G,B,F]2 | C,2 [G,CE]2 [G,CE]2 |
[V:RH] |: (e^f^gabc' | {bc'}baeb a2) | {ab}(a^gef e2) | {ef}(ecAB A2) |
[V:LH] |: E,,2 [E,B,D]2 [E,^G,D]2 | A,,2 [E,A,C]2 [E,A,C]2 | E,,2 [E,B,D]2 [E,B,D]2 | A,,2 [E,A,C]2 [E,A,C]2 |
[V:RH] ((3E^GB (5:4:5e/^g/b/e'/^g'/ b'>c'' | {b'c''}b'a'e'b' a'2) | {a'b'}(a'^g'e'e'' e''2 | a'4) z2 :|
[V:LH] E,,2 [E,B,D]2 [E,^G,D]2 | A,,2 [E,A,C]2 [E,A,C]2 | E,,2 [E,B,D]2 [E,B,D]2 | A,,2 [E,A,C]2 [E,A,C]2 :|
[V:RH] |: (AB c2) c2 | (de f4) | (Bcdagf) | {ef}(e^d e4) |
[V:LH] |: A,,,2 [A,CE]2 [A,CE]2 | D,,2 [A,DF]2 [A,DF]2 | G,,2 [G,B,F]2 [G,B,F]2 | C,2 [G,CE]2 [G,CE]2 |
[V:RH] (cd e2) e2 | (fg a4) | (^de ^f2) f2 | (^ga b4) |
[V:LH] A,,2 [A,CE]2 [A,CE]2 | D,,2 [A,DF]2 [A,DF]2 | B,,,2 [A,B,^D]2 [A,B,D]2 | E,,2 [E,B,=D]2 z2 |
[V:RH] (b^c'd'^f'e'd' | !pralltriller!^c'bc'^ga^f) | {e^f}(ed^G^f e2) | {e^f}(e^cA^f e2) |
[V:LH] E,,2 [E,^G,D]2 [E,G,D]2 | A,,2 [E,A,^C]2 [E,A,C]2 | E,,2 [E,B,D]2 [E,B,D]2 | A,,2 [E,A,^C]2 [E,A,C]2 |
[V:RH] (b^c'd'^f'e'd' | !pralltriller!^c'bc'^ga^f) | {e^f}(ed^G^feG | A2) z2 E2 :|
[V:LH] E,,2 [E,^G,D]2 [E,G,D]2 | A,,2 [E,A,^C]2 [E,A,C]2 | E,,2 [E,B,D]2 [E,B,D]2 | A,,2 [E,^C]2 z2 :|
[V:RH] (AB c2) c2 | (de f4) | (Bcdagf) | {ef}(e^d e4) |
[V:LH] A,,,2 [A,CE]2 [A,CE]2 | D,,2 [A,DF]2 [A,DF]2 | G,,2 [G,B,F]2 [G,B,F]2 | C,2 [G,CE]2 [G,CE]2 |
[V:RH] (AB c2) c2 | (de f4) | (BcdagB | c2) z2 (E2 |
[V:LH] A,,2 [A,CE]2 [A,CE]2 | D,,2 [A,DF]2 [A,DF]2 | G,,2 [G,B,F]2 [G,DF]2 | C,2 [G,E]2 z2 |
[V:RH] AB c2) c2 | (de f4) | z (!pralltriller!e^deb=d | c4) z2 |
[V:LH] A,,,2 [A,CE]2 [A,CE]2 | D,,2 [A,DF]2 [A,DF]2 | E,,2 [E,^G,D]2 [E,G,D]2 | A,,2 [E,A,C]2 [E,A,C]2 |
[V:RH] z (c'bagf | ed^cdef | !trill!e2 ^def^G | A4) z2 |]
[V:LH] C,2 [E,A,E]2 z2 | D,2 [A,B,F]2 z2 | E,,2 [E,C]2 [E,B,D]2 | A,,2 [E,C]2 z2 |]
`
  });

  add({
    id: 'piyano-clementi-sonatin-do-major',
    group: 'Orta parçalar',
    title: 'Clementi · Sonatin, Do majör, 1. bölüm (Op. 36 No. 1)',
    tip: 'Ezgi akorun notalarıyla başlar, gamlarla iner: başparmağın alttan geçtiği yerleri önce ayrı çalış. Sol el çoğu yerde kısa dörtlükler çalar; esleri boş bırak.',
    abc: String.raw`X:1
T:Clementi · Sonatin, Do majör, 1. bölüm (Op. 36 No. 1)
C:Muzio Clementi (1752–1832)
M:2/2
L:1/8
Q:1/2=92
%%score {RH | LH}
V:RH clef=treble
V:LH clef=bass
K:C
% Kaynak: Mutopia Project, Op. 36 No. 1, 1. bölüm (Mutopia-2016/11/30-804), dizgi Brian D. Rude, CC0; dayandığı baskı: Schirmer, Sonatina Album 1893.
[V:RH] |: c2 ec G2 G2 | c2 ec G2 g2 | fedc BcBc | dcBA G2 z2 |
[V:LH] |: C,2 z2 z4 | C,2 z2 z4 | C,2 z2 C,2 z2 | G,,2 z2 G,F,E,D, |
[V:RH] c2 ec G2 G2 | e2 ge c2 ec | dBcA BGA^F | GABc de^fg |
[V:LH] C,2 z2 z4 | C2 z2 z2 ^F,2 | G,2 C,2 D,2 D,,2 | G,,2 z2 z4 |
[V:RH] A2 a2 a2 a2 | Bcde ^fgab | c2 c'2 c'2 c'2 | dgbd' c'bag |
[V:LH] ^F,DA,D F,DA,D | G,2 z2 z4 | A,DCD A,DCD | B,2 z2 z4 |
[V:RH] ^fegf agfe | edcB dcBA | G4 z4 :|
[V:LH] C2 z2 C,2 z2 | D,2 z2 D,,2 z2 | G,,B,,D,G, G,,2 z2 :|
[V:RH] |: B2 dB G2 G2 | c2 _ec G2 g2 | f2 d2 _e2 c2 | BcdB G2 G2 |
[V:LH] |: F8 | _E8 | B,4 C4 | G,4 z4 |
[V:RH] gGgG gGgG | gGgG gGgG | d_efd fedc | [Bg]2 z2 z4 |
[V:LH] F2 G,2 D2 G,2 | _E2 G,2 C2 G,2 | B,2 z2 C2 z2 | G,2 G,,2 G,F,E,D, |
[V:RH] C2 EC G,2 G,2 | C2 EC G,2 G2 | FEDC B,CB,C | DCB,A, G,2 z2 |
[V:LH] C,2 z2 z4 | C,2 z2 z4 | C,2 z2 C,2 z2 | G,,2 z2 G,,F,,E,,D,, |
[V:RH] C2 G,C E2 E2 | E2 CE G2 c2 | [EG]2 [DF]2 [CE]2 [B,D]2 | CDEF GABc |
[V:LH] C,,2 z2 z4 | C,2 z2 z4 | G,2 z2 G,,2 z2 | C,2 z2 z4 |
[V:RH] D2 d2 d2 d2 | EFGA Bcde | F2 f2 f2 f2 | Gceg fedc |
[V:LH] B,,G,D,G, B,,G,D,G, | C,2 z2 z4 | D,G,F,G, D,G,F,G, | E,2 z2 z4 |
[V:RH] agfe dcBA | GAFG EFDE | C2 z2 z4 :|
[V:LH] F,2 z2 F,2 z2 | G,2 z2 G,,2 z2 | C,,E,,G,,C, C,,2 z2 :|
`
  });

  add({
    id: 'piyano-bach-prelud-do-major',
    group: 'Orta parçalar',
    title: 'Bach · Prelüd, Do majör (BWV 846)',
    tip: 'Hemen her ölçü iki kez kırılan tek bir akordur: önce beş sesi birden basıp ellerinin yerini öğren, sonra sırayla çal. Sol elin iki notasını sağ el çalarken basılı tut.',
    abc: String.raw`X:1
T:Bach · Prelüd, Do majör (BWV 846)
C:Johann Sebastian Bach (1685–1750) · İyi Düzenlenmiş Klavye I
M:4/4
L:1/16
Q:1/4=66
%%score {RH | (LH LH2)}
V:RH clef=treble
V:LH clef=bass
V:LH2 clef=bass
K:C
% Kaynak: Mutopia Project, BWV 846 (Mutopia-2011/09/12-5), dizgi Tobias Erbsland (nota girişi Shay Rojansky), CC0; dayandığı baskı kaynakta belirtilmemiş.
% Kontrol: Mutopia MIDI dosyasıyla iki el ayrı ayrı karşılaştırıldı, 549 notanın 549'u aynı; Bach-Gesellschaft baskısına dayanan bağımsız bir dizgiyle (Humdrum, CCARH) de aynı.
% Parmak numarası kaynakta yok. 23. ölçüden sonra sonradan eklenen "Schwencke ölçüsü" bu metinde yoktur.
[V:RH] z2 Gc eGce z2 Gc eGce | z2 Ad fAdf z2 Ad fAdf | z2 Gd fGdf z2 Gd fGdf | z2 Gc eGce z2 Gc eGce |
[V:LH] z E3- E4 z E3- E4 | z D3- D4 z D3- D4 | z D3- D4 z D3- D4 | z E3- E4 z E3- E4 |
[V:LH2] C8 C8 | C8 C8 | B,8 B,8 | C8 C8 |
[V:RH] z2 Ae aAea z2 Ae aAea | z2 ^FA dFAd z2 FA dFAd | z2 Gd gGdg z2 Gd gGdg | z2 EG cEGc z2 EG cEGc |
[V:LH] z E3- E4 z E3- E4 | z D3- D4 z D3- D4 | z D3- D4 z D3- D4 | z C3- C4 z C3- C4 |
[V:LH2] C8 C8 | C8 C8 | B,8 B,8 | B,8 B,8 |
[V:RH] z2 EG cEGc z2 EG cEGc | z2 D^F cDFc z2 DF cDFc | z2 DG BDGB z2 DG BDGB | z2 EG ^cEGc z2 EG cEGc |
[V:LH] z C3- C4 z C3- C4 | z A,3- A,4 z A,3- A,4 | z B,3- B,4 z B,3- B,4 | z _B,3- B,4 z B,3- B,4 |
[V:LH2] A,8 A,8 | D,8 D,8 | G,8 G,8 | G,8 G,8 |
[V:RH] z2 DA dDAd z2 DA dDAd | z2 DF BDFB z2 DF BDFB | z2 CG cCGc z2 CG cCGc | z2 A,C FA,CF z2 A,C FA,CF |
[V:LH] z A,3- A,4 z A,3- A,4 | z _A,3- A,4 z A,3- A,4 | z G,3- G,4 z G,3- G,4 | z F,3- F,4 z F,3- F,4 |
[V:LH2] F,8 F,8 | F,8 F,8 | E,8 E,8 | E,8 E,8 |
[V:RH] z2 A,C FA,CF z2 A,C FA,CF | z2 G,B, FG,B,F z2 G,B, FG,B,F | z2 G,C EG,CE z2 G,C EG,CE | z2 _B,C EB,CE z2 B,C EB,CE |
[V:LH] z F,3- F,4 z F,3- F,4 | z D,3- D,4 z D,3- D,4 | z E,3- E,4 z E,3- E,4 | z G,3- G,4 z G,3- G,4 |
[V:LH2] D,8 D,8 | G,,8 G,,8 | C,8 C,8 | C,8 C,8 |
[V:RH] z2 A,C EA,CE z2 A,C EA,CE | z2 A,C _EA,CE z2 A,C EA,CE | z2 B,C DB,CD z2 B,C DB,CD | z2 G,B, DG,B,D z2 G,B, DG,B,D |
[V:LH] z F,3- F,4 z F,3- F,4 | z C,3- C,4 z C,3- C,4 | z F,3- F,4 z F,3- F,4 | z F,3- F,4 z F,3- F,4 |
[V:LH2] F,,8 F,,8 | ^F,,8 F,,8 | _A,,8 A,,8 | G,,8 G,,8 |
[V:RH] z2 G,C EG,CE z2 G,C EG,CE | z2 G,C FG,CF z2 G,C FG,CF | z2 G,B, FG,B,F z2 G,B, FG,B,F | z2 A,C ^FA,CF z2 A,C FA,CF |
[V:LH] z E,3- E,4 z E,3- E,4 | z D,3- D,4 z D,3- D,4 | z D,3- D,4 z D,3- D,4 | z _E,3- E,4 z E,3- E,4 |
[V:LH2] G,,8 G,,8 | G,,8 G,,8 | G,,8 G,,8 | G,,8 G,,8 |
[V:RH] z2 G,C GG,CG z2 G,C GG,CG | z2 G,C FG,CF z2 G,C FG,CF | z2 G,B, FG,B,F z2 G,B, FG,B,F |
[V:LH] z =E,3- E,4 z E,3- E,4 | z D,3- D,4 z D,3- D,4 | z D,3- D,4 z D,3- D,4 |
[V:LH2] G,,8 G,,8 | G,,8 G,,8 | G,,8 G,,8 |
[V:RH] z2 G,_B, EG,B,E z2 G,B, EG,B,E | [K:clef=bass] z2 F,A, CFCA, CA,F,A, F,D,F,D, | [K:clef=treble] z2 GB dfdB dBGB DFED | !fermata!!arpeggio![EGc]16 |]
[V:LH] z C,3- C,4 z C,3- C,4 | z C,3- C,4- C,8 | z B,,3- B,,4- B,,8 | !arpeggio!C,16 |]
[V:LH2] C,,8 C,,8 | C,,16 | C,,16 | !arpeggio!!fermata!C,,16 |]
`
  });

  add({
    id: 'piyano-schubert-muzikal-an-3',
    group: 'Orta parçalar',
    title: 'Schubert · Müzikal An No. 3, Fa minör (D 780)',
    tip: 'Sol el baştan sona aynı işi yapar: önce kalın bir nota, ardından üstünde bir akor, hepsi kısa ve hafif. Onu tek başına, tuşlara bakmadan çalana kadar yinele. Sağ eldeki küçük notalar çarpmadır: asıl notaya yapışık, çok kısa çal. 35. ölçüdeki dolu akorlar parçanın en gür yeridir.',
    abc: String.raw`X:1
T:Schubert · Müzikal An No. 3, Fa minör (D 780)
C:Franz Schubert (1797–1828)
M:2/4
L:1/16
Q:1/4=80
%%score {(RH RH2) | LH}
V:RH clef=treble
V:RH2 clef=treble
V:LH clef=bass
K:Fm
% Kaynak: Mutopia Project, D 780 No. 3 (Mutopia-2007/08/11-1023), dizgi Claude Chaudron, CC0; dayandığı baskı: Sauer & Leidersdorf, Viyana 1827.
% Kaynakta açık yazılmış üç tekrar, G. Schirmer baskısındaki (Giuseppe Buonamici, 1897; archive.org) gibi tekrar işaretiyle yazıldı. 8. ölçünün ikinci vuruşundan 10. ölçünün
% sonuna kadar sol el kaynakta bir oktav kalındı; o baskıya, ikinci bir eski baskıya ve 32-34. ölçülere göre düzeltildi. "cresc." gibi yazılar ve çatallar alınmadı.
% Kontrol: Mutopia MIDI dosyasıyla çalındığı gibi (düzeltilen yer ve süs notaları dışında) aynı; bir MusicXML dizgisiyle (PDMX 6089660) ve 1897 baskısıyla ölçü ölçü karşılaştırıldı.
[V:RH] z8 | z8 |
[V:RH2] x8 | x8 |
[V:LH] .F,2.[CF]2.F,2.[CF]2 | .F,2.[CF]2.F,2.[CF]2 |
[V:RH] |: {B}.A2(AB) .A2.G2 | {AB}!>![Ac]4 {AB}!>![Ac]4 | {B}.A2(AB) .A2.[Gc]2 | {c}!>![Af]4 {c}!>![Af]4 |
[V:RH2] |: x8 | x8 | x8 | x8 |
[V:LH] |: F,2[CF]2F,2[C=E]2 | F,2[CF]2F,2[CF]2 | F,2[CF]2 F,2[C=E]2 | F,2[CF]2 F,2[CF]2 |
[V:RH] {_g}f2(f_g f2)f2 | (f2b) z [Af]4 | ([Ac][GB][FA][GB]) (cd)(c=e) | [Acf]4 [Acf]4 :|
[V:RH2] A2A2=A2A2 | B3 x4 x | x4 A2[GB]2 | x8 :|
[V:LH] D,2[DF]2 C,2[CEF]2 | B,,2[B,DF]2 F,2[CF]2 | C,2[CF]2 C,2[C=E]2 | F,2[CF]2 F,2[CF]2 :|
[V:RH] |: !>!c4 !>!c4 | cded d3c | {c}B2B2 (cBAB) | (B4 c4) |
[V:RH2] |: x8 | x8 | x8 | x8 |
[V:LH] |: [K:clef=treble] A,2[CEA]2 A,2[CEA]2 | [K:clef=treble] A,2[B,EG]2 A,2[B,EG]2 | [K:clef=treble] A,2[DEG]2 A,2[DEG]2 | [K:clef=treble] A,2[CEA]2 A,2[CEA]2 |
[V:RH] {e}!>![ca]4 {e}!>![ca]4 | [eg][df][c=e][df] [df]4 | (f_e) [de]4 [de]2 | [Ace]4 [Ace]4 :|
[V:RH2] x8 | x8 | [Gd]2 (GAB2)AG | x8 :|
[V:LH] [K:clef=treble] A,2[CEA]2 A,2[CEA]2 | [K:clef=bass] D,2[DF]2 D,2[DF]2 | E,2[B,DE]2 E,2[B,DE]2 | A,2[CE]2 A,2[CE]2 :|
[V:RH] |: !f!!>![GBc=e]4 !>![GBce]4 | {f}a2ag f2ed | !>![GBc]4 !>![GBc=e]4 | {f}a2ag f2ed |
[V:RH2] |: x8 | [Ac]2 [Ac]6 | x8 | [Ac]2 [Ac]6 |
[V:LH] |: C,2[C=E]2 C,2[CE]2 | C,2[CF]2 C,2[CF]2 | C,2[C=E]2 C,2[CE]2 | C,2[CF]2 F,2[CF]2 |
[V:RH] !p![Ac]4 [_Gc]4 | [Fc]ded [Fd]2([Ec][DB]) | [CA]2[CA]2 ([CA][DB][Ec][DB]) | [CA]4 [CA]4 :|
[V:RH2] x8 | x8 | x8 | x8 :|
[V:LH] A,,2[A,C]2 =A,,2[_G,C]2 | B,,2[F,B,]2 D,,2[D,F,]2 | E,,2[E,A,]2 E,,2[E,G,]2 | A,,2[E,A,]2 A,,2[E,A,]2 :|
[V:RH] {B}!pp!A2(AB) .A2.G2 | {AB}!>![Ac]4 {AB}!>![Ac]4 | {B}A2(AB) .A2.[Gc]2 | {c}!>![Af]4 {c}!>![Af]4 |
[V:RH2] x8 | x8 | x8 | x8 |
[V:LH] F,2[CF]2F,2[C=E]2 | F,2[CF]2F,2[CF]2 | F,2[CF]2 F,2[C=E]2 | F,2[CF]2 F,2[CF]2 |
[V:RH] {_g}f2(f_g f2)f2 | (f2b) z [_Af]4 | ([Ac][GB][FA][GB]) (cd)(c=e) | [Acf]4 [Acf]4 |
[V:RH2] A2A2=A2A2 | B3 x4 x | x4 A2[GB]2 | x8 |
[V:LH] D,2[DF]2 C,2[CEF]2 | B,,2[B,DF]2 F,2[A,CF]2 | C,2[CF]2 C,2[C=E]2 | F,2[CF]2 F,2[CF]2 |
[V:RH] {a}g2(ga g2)(g2 | _b2) (a4 gf) | {d}c2(cd c2=e2) | [Acf]4 [Acf]4 |
[V:RH2] =e2 e4 e2 | f6 x2 | A2 A4 [GBc]2 | x8 |
[V:LH] B,,2[B,D]2 B,,2[B,D]2 | =B,,2[=B,=D]2 B,,2[B,D]2 | C,2[CF]2 C,2[C=E]2 | F,2[CF]2 F,2[CF]2 |
[V:RH] {a}!ppp!g2(ga g2)(g2 | _b2) (a4 gf) | {=d}c2(c=d c2d2) | {=d}c2(c=d c2d2) |
[V:RH2] =e2 e4 e2 | f6 x2 | =A2 A4 B2 | =A2 A4 B2 |
[V:LH] B,,2[B,D]2 B,,2[B,D]2 | =B,,2[=B,=D]2 B,,2[B,D]2 | C,2[CF]2 C,2[C=E]2 | C,2[CF]2 C,2[C=E]2 |
[V:RH] {=d}c2(c=d c2=e2) | [=Af]4 [Af]4 | {=d}c2(c=d c2=A2) | [=EB]4 [EB]4 |
[V:RH2] =A2 (A4 B2) | x8 | =A2 A4 F2 | x8 |
[V:LH] C,2[CF]2 C,2[CG]2 | F,,2[C,F,]2 F,,2[C,F,]2 | F,,2[C,F,]2 F,,2[C,F,]2 | F,,2[C,G,]2 F,,2[C,G,]2 |
[V:RH] {c}B2(Bc B2=E2) | [=A,F]4 [A,F]4 | {=d}c2(c=d c2=A2) | [=EB]4 [EB]4 |
[V:RH2] =E2 E4 B,2 | x8 | =A2 A4 !>!_E2 | x8 |
[V:LH] F,,2[C,G,]2 F,,2[C,G,]2 | F,,2[C,F,]2 F,,2[C,F,]2 | F,,2[C,F,]2 F,,2[C,^F,]2 | F,,2[C,G,]2 F,,2[C,G,]2 |
[V:RH] {c}B2(Bc B2=E2) | [=A,F]4 [A,F]4 | [=A,F]4 [A,F]4 | !fermata![=A,F]8 |]
[V:RH2] =E2 E4 !>!B,2 | x8 | x8 | x8 |]
[V:LH] F,,2[C,G,]2 F,,2[D,G,]2 | F,,2[C,F,]2 F,,2[C,F,]2 | F,,2[C,F,]2 F,,2[C,F,]2 | !invertedfermata![F,,C,F,]8 |]
`
  });

  add({
    id: 'piyano-mendelssohn-gondol',
    group: 'Orta parçalar',
    title: 'Mendelssohn · Venedik Gondol Şarkısı (Op. 19 No. 6)',
    tip: 'Sol el kayığın sallanışını çalar: kalın bir nota, yukarıda bir akor, sonra ortada bir nota. Bu üçlüyü tek başına, hep aynı hafiflikte çalana kadar yinele. Sağ elde ezgi üsttedir, altındaki sesleri daha hafif tut. 36, 38 ve 39. ölçülerde sağ el tiz Re oktavına sıçrar; yeri önceden gözünle bul.',
    abc: String.raw`X:1
T:Mendelssohn · Venedik Gondol Şarkısı (Op. 19 No. 6)
C:Felix Mendelssohn Bartholdy (1809–1847)
M:6/8
L:1/8
Q:3/8=52
%%score {(RH RH2) | (LH LH2)}
V:RH clef=treble
V:RH2 clef=treble
V:LH clef=bass
V:LH2 clef=bass
K:Gm
% Kaynak: MuseScore 5367027 (PDMX arşivi, CC0), MuseScore kullanıcısı; dayandığı baskı belirtilmemiş. İki eski baskının taramasıyla (archive.org) baştan sona karşılaştırıldı:
% Lamborn Cock, Londra (1873) ve G. Schirmer, New York 1915 (Constantin von Sternberg); tempo ikincisindendir. Yaylar, ezginin noktaları ve gürlük işaretleri birincisinden alındı.
% Düzeltmeler: 10. ölçüde sol elde Re yerine Mi bemol (iki yerde), 26 ve 27. ölçülerde Fa yerine Fa diyez, 16. ölçünün ilk Si bemolünün süresi.
% 19, 20 ve 22. ölçülerde eşliğin ezgiyle aynı olan ilk notası bir kez yazıldı. Parmak numarası ve pedal alınmadı.
% Kontrol: ikinci bir MusicXML dizgisiyle de (PDMX 4623141, CC0) ölçü ölçü karşılaştırıldı; ayrılan yerlere baskılarla karar verildi.
[V:RH] z6 | z6 | D3 F3- | F3 E3 |
[V:RH2] x6 | x6 | x6 | x6 |
[V:LH] z (!p![G,B,]D,) z ([G,B,]D,) | z ([G,B,]D,) z ([G,A,C]E,) | z ([G,B,]D,) z ([A,C]F,) | z ([B,D]F,) z ([G,C]E,) |
[V:LH2] G,,2 x G,,2 x | G,,2 x G,,2 x | [G,,,G,,]2 x [F,,,F,,]2 x | [B,,,B,,]2 x [C,,C,]2 x |
[V:RH] !p!D3- D2 z | z6 | z2 z z2 ([Bd] | [Ac]2 [GB] [^FA]2) ([Ac] |
[V:RH2] x6 | x6 | x6 | x6 |
[V:LH] z ([G,B,]D,) z ([G,B,]D,) | z ([A,C]D,) z ([^F,A,]D,) | G,,([G,B,]D,) G,,([G,B,]D,) | G,,([A,C]D,) G,,([A,C]D,) |
[V:LH2] D,,2 x D,,2 x | D,,2 x D,,2 x | x6 | x6 |
[V:RH] [DB]2 [CA] [B,G]2) D | [CE]2 [CE] ([CE]/[DF]/)[EG][CE] | x3 z2 (!p![Bd] | [Ac]2 [GB] [^FA]2) ([Ac] |
[V:RH2] x6 | x6 | !>!D6- | D6 |
[V:LH] G,,([G,B,]D,) G,,(G,D,) | G,,(G,E,) G,,([G,C]E,) | G,,([G,B,]D,) G,,([G,B,]D,) | G,,([A,C]D,) G,,([A,C]D,) |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] [DB]2 [CA] [B,G])(GA) | (!<(!B^cd !>![cf]=e!<)!d) | (!sfz![da]2 f d2) A | (B[=E^c][Fd] !p![Af][G=e][Fd]) |
[V:RH2] x6 | x6 | x6 | x6 |
[V:LH] G,,([G,B,]D,) G,,(G,D,) | G,,([B,D]G,) G,,([B,^C]G,) | F,,([A,D]F,) F,,([A,D]F,) | G,,([B,D]G,) A,,(^CA,) |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] [Fd]3- [Fd] z d | (f2 d c2 =B) | (c2 G !>!_A2 =B) | (c2 G !>!_A2 =B) |
[V:RH2] x6 | x FG x FG | x [CE] x2 [DF] x | x [CE] x2 [DF] x |
[V:LH] D,([A,D]F,) D,([A,D]F,) | G,,([G,=B,]D,) G,,([G,B,]D,) | C,,(G,E,) C,([F,_A,]D,) | C,,(G,E,) C,([F,_A,]D,) |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] c3- c z c | !pp!e2 A e2 A | e3- e2 (d | c2 B ABG) |
[V:RH2] x EG x EG | x E^F x EF | x E[^FA] x EA | x DG x ^C x |
[V:LH] C,,([E,G,]C,) C,,([E,G,]C,) | ^F,,([E,A,]C,) F,,([E,A,]C,) | ^F,,([E,A,]C,) F,,([E,A,]C,) | G,,([D,G,]B,,) E,,([G,B,]E,) |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] !<(![D^FAd].d!<)!.d !>(!.d.d!>)!.d | (!p!.d.B.e) (d2 g) | (.d.B.e) (d2 g) | (.d.c.B) A2 A |
[V:RH2] x6 | x [DG][^Fc] x [GB][Bd] | x [DG][^Fc] x [GB][Bd] | x [DG][DG] x [EG][EG] |
[V:LH] D,,2 z z2 z | [G,,,G,,] z z z2 z | [G,,,G,,] z z z2 z | [B,,,B,,] z z [C,,C,] z z |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] d2 A c2 B | (.d.B.e) (d2 g) | (.d.B.e) d2 !sfz!g- | g(.g.e .d.e.c |
[V:RH2] x [D^F][DF] x [DA][DG] | x [DG][^Fc] x [GB][Bd] | x [DG][^Fc] x [G=B][Bd=f] | [ce] x4 x |
[V:LH] [D,,D,] z z [G,,G,] z2 | [G,,,G,,] z z z2 z | [G,,G,] z z z2 z | [C,,C,] z z z (GE |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] .B.c.A .G.A!p![CD^F]) | [B,DG] z z z2 (!mf![Bd] | [Ac]2 [GB] [^FA]2 [Ec] | [DB]2) [dd'] [dd']2 ([DB] |
[V:RH2] x GE x3 | x6 | x6 | x6 |
[V:LH] DEC D) z D, | G,,([G,B,]D,) G,,([G,B,]D,) | G,,([A,C]D,) G,,([A,C]D,) | G,,([G,B,]D,) G,,([G,B,]D,) |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] [CA]2 [B,G] [A,^F]2 [FA]) | !pp![DG]2 [dd'] [dd']2 [DB] | G2 [dd'] [dd']2 z | z2 z !pp!F3- |
[V:RH2] x6 | x6 | x6 | x6 |
[V:LH] G,,(G,D,) G,,([CD]D,) | G,,([G,B,]D,) G,,([G,B,]D,) | G,,([G,B,]D,) G,,([G,B,]D,) | G,,([G,B,]D,) z ([A,C]F,) |
[V:LH2] x6 | x6 | x6 | x3 [F,,,F,,]2 x |
[V:RH] !>(!F3 (!>)!E3 | D3- D2) z | z6 | z3 D3- |
[V:RH2] x6 | x6 | x6 | x6 |
[V:LH] z ([B,D]F,) z ([G,C]E,) | z ([G,B,]D,) z ([G,B,]D,) | z ([A,C]D,) z ([^F,A,]D,) | z ([G,B,]D,) z2 z |
[V:LH2] [B,,,B,,]2 x [C,,C,]2 x | D,,2 x D,,2 x | D,,2 x D,,2 x | G,,,2 x4 |
[V:RH] D z z D3- | D z z z2 z |]
[V:RH2] x6 | x6 |]
[V:LH] z ([G,B,]D,) z2 z | !fermata!G,,,6 |]
[V:LH2] G,,,2 x4 | x6 |]
`
  });

  add({
    id: 'piyano-burgmuller-balad',
    group: 'Orta parçalar',
    title: 'Burgmüller · Balad (Op. 100 No. 15)',
    tip: 'Baştaki ezgi sol eldedir: onaltılıkları önce yavaş ve eşit çalış, sağ elin kısa akorları onu örtmesin. Do majör orta bölümde ezgi sağ ele geçer.',
    abc: String.raw`X:1
T:Burgmüller · Balad (Op. 100 No. 15)
C:Friedrich Burgmüller (1806–1874)
M:3/8
L:1/8
Q:3/8=80
%%score {RH | LH}
V:RH clef=treble
V:LH clef=bass
K:Cm
% Kaynak: Mutopia Project, Op. 100 No. 15 (Mutopia-2013/01/12-227), dizgi Bas Wassink, CC0; dayandığı baskı: Collection Litolff, 19. yüzyıl.
[V:RH] !p!.[CEG].[CEG][CEG] | .[CEG].[CEG][CEG] | .[CEG].[CEG][CEG] | .[CEG].[CEG][CEG] |
[V:LH] z3 | z3 | !mp!(C,/=B,,/C,/G,,/=A,,/B,,/ | C,/=B,,/C,/G,,/=A,,/B,,/ |
[V:RH] .[CEG].[CEG][CEG] | .[CEG].[CEG][CEG] | .[CEG].[CEG][CEG] | .[CE^F].[CEF].[CEF] |
[V:LH] !1!.C,) z !3!.E, | .G, z .C, | !sfz!=A,3- | =A,2 .C, |
[V:RH] .[CEG].[CEG][CEG] | .[CE^F].[CEF].[CEF] | .[CEG].[CEG][CEG] | .[CEG].[CEG][CEG] |
[V:LH] =A,3- | !sfz!=A,2 z | !mp!!1!(C,/=B,,/C,/G,,/=A,,/B,,/ | C,/=B,,/C,/G,,/=A,,/B,,/ |
[V:RH] .[CEG].[CEG][CEG] | .[CEG].[CEG][CEG] | .[CEG].[CEG][CEG] | .[CE^F].[CEF].[CEF] |
[V:LH] .C,) z !3!E, | .G, z .C, | !sfz!=A,3- | =A,2 .C, |
[V:RH] .[CEG].[CEG][CEG] | .[CE^F].[CEF].[CEF] | .[CEG].[CEG] z | !1!!4!.[Gc].[Gc] z |
[V:LH] !sfz!=A,3- | =A,2 z | G,G, z | !1!!2![E,G,][E,G,] z |
[V:RH] .[G=B].[GB] z | .[Gf].[Gf] z | .[Ge].[Ge] z | !f!!5!.g!3!.e!2!.c |
[V:LH] [D,G,][D,G,] z | [=B,,G,][B,,G,] z | [C,G,][C,G,] z | z3 |
[V:RH] !1!.G!3!.E!2!.C | z3 | z3 | !^![EG]2 z |
[V:LH] z3 | !1!.G,!2!.E,!3!.C, | !5!G,,2 z | [G,C]2 z |
[V:RH] !^!G,2 z | !^![DG]2 !fermata!z ||
[V:LH] G,,2 z | [G,=B,]2 !fermata!z ||
[V:RH] |: [K:C] !1!(G3 | c3 | !1!B3 | !5!g3) |
[V:LH] |: [K:C] z [E,G,C][E,G,C] | z [E,G,C][E,G,C] | z [F,G,D][F,G,D] | z [F,G,D][F,G,D] |
[V:RH] !1!(G3 | !3!c3 | !1!B3 | a2 g) |
[V:LH] z [E,G,C][E,G,C] | z [E,G,C][E,G,C] | z [F,G,D][F,G,D] | z [F,G,D][F,G,D] |
[V:RH] !4!(g3 | f2 e | !>(!!4!g2 f | e2) !>)!!1!(d |
[V:LH] z [E,G,C][E,G,C] | z [A,^C][A,C] | z [D,F,A,][D,F,A,] | z [F,A,D][F,A,D] |
[V:RH] !2!c3 | e2 d | .c)!>(!!4!.c.B | ._B!1!.A!>)!!2!._A :|
[V:LH] z [G,CE][G,CE] | z [G,B,F][G,B,F] | [CE] z z | z3 :|
[V:RH] !>(!!3!(_A2 !>)!G) | !>(!(_A2 !>)!G) | !1!(G!4!c).B | ._B.=A!2!._A |
[V:LH] z [G,B,D][G,B,D] | z [G,B,D][G,B,D] | [CE] z z | z3 |
[V:RH] !>(!!3!(_A2 !>)!G) | !>(!(_A2 !>)!G) | !sfz!!>!!4!(_A3 | F3 |
[V:LH] z [G,B,D][G,B,D] | z [G,B,D][G,B,D] | !2!_A,3 | !3!F,3 |
[V:RH] !1!D3 | !5!G3) || [K:Cm] !pp!.[CEG].[CEG][CEG] | .[CEG].[CEG][CEG] |
[V:LH] !5!D,3 | !1!G,3 || [K:Cm] C,2 z | z3 |
[V:RH] .[CEG].[CEG][CEG] | .[CEG].[CEG][CEG] | .[CEG].[CEG][CEG] | .[CEG].[CEG][CEG] |
[V:LH] !mp!!1!(C,/=B,,/C,/G,,/=A,,/B,,/ | C,/=B,,/C,/G,,/=A,,/B,,/ | !1!.C,) z !3!.E, | .G, z .C, |
[V:RH] .[CEG].[CEG][CEG] | .[CE^F].[CEF].[CEF] | .[CEG].[CEG][CEG] | .[CE^F].[CEF].[CEF] |
[V:LH] !sfz!=A,3- | =A,2 .C, | !sfz!=A,3- | =A,2 z |
[V:RH] .[CEG].[CEG][CEG] | .[CEG].[CEG][CEG] | .[CEG].[CEG][CEG] | .[CEG].[CEG][CEG] |
[V:LH] !mp!!1!(C,/=B,,/C,/G,,/=A,,/B,,/ | C,/=B,,/C,/G,,/=A,,/B,,/ | .C,) z !3!E, | .G, z .C, |
[V:RH] .[CEG].[CEG][CEG] | .[CE^F].[CEF].[CEF] | .[CEG].[CEG][CEG] | .[CE^F].[CEF].[CEF] |
[V:LH] !sfz!=A,3- | =A,2 .C, | !sfz!=A,3- | =A,2 z |
[V:RH] .[CEG].[CEG] z | !1!!4!.[Gc].[Gc] z | .[G=B].[GB] z | .[Gf].[Gf] z |
[V:LH] G,G, z | !1!!2![E,G,][E,G,] z | [D,G,][D,G,] z | [=B,,G,][B,,G,] z |
[V:RH] .[Ge].[Ge] z | !f!!5!.g!3!.e!2!.c | !1!.G!3!.E!2!.C | z3 |
[V:LH] [C,G,][C,G,] z | z3 | z3 | !1!.G,!2!.E,!3!.C, |
[V:RH] z3 | !^![EG]2 z | !^!G,2 z | !^![DG]2 z |
[V:LH] !5!G,,2 z | [G,C]2 z | G,,2 z | [G,=B,]2 z |
[V:RH] !f!!4!(C/=B,/C/G,/=A,/B,/ | C/=B,/C/G,/=A,/B,/ | C/=B,/C/G,/=A,/B,/ | C/=B,/C/G,/=A,/B,/ |
[V:LH] C,/=B,,/C,/G,,/=A,,/B,,/ | C,/=B,,/C,/G,,/=A,,/B,,/ | C,/=B,,/C,/G,,/=A,,/B,,/ | C,/=B,,/C,/G,,/=A,,/B,,/ |
[V:RH] C2) z | !p!.[Gc].[Gc] z | .[gc'].[gc'] z | .[g'c''].[g'c''] z |
[V:LH] C,2 z | [K:clef=treble] .[CE].[CE] z | .[ce].[ce] z | .[c'e'].[c'e'] z |
[V:RH] !sfz!!>(![CE]3- | !>)![CE]2 z |]
[V:LH] [K:clef=bass] [C,G,]3- | [C,G,]2 z |]
`
  });

  add({
    id: 'piyano-fur-elise',
    group: 'Orta parçalar',
    title: 'Beethoven · Für Elise (WoO 59)',
    tip: 'Sol el üç notayı (La Mi La) bitirir bitirmez sağ el aynı hızla sürdürür: ikisini tek bir çizgi gibi, çok yavaş birleştir. Otuzikilik notalı kısa bölümü ayrı çalış ve bütün parçayı o bölümü çalabildiğin hızda tut.',
    abc: String.raw`X:1
T:Beethoven · Für Elise (WoO 59)
C:Ludwig van Beethoven (1770–1827) · La minör Bagatel, WoO 59
M:3/8
L:1/16
Q:3/8=48
%%score {RH | LH}
V:RH clef=treble
V:LH clef=bass
K:Am
% Kaynak: Mutopia Project, "Für Elise" WoO 59 (Mutopia-2015/08/18-931), dizgi Stelios Samelis, CC0; dayandığı baskı: Breitkopf & Härtel 1888.
% Pedal işaretleri ve sekizli (8va) çizgisi alınmadı; tiz notalar gerçek yüksekliğinde yazıldı. Kaynakta parmak numarası yok.
% Kontrol: Mutopia MIDI dosyasıyla iki el ayrı ayrı karşılaştırıldı, bütün notalar aynı; MuseTrainer'daki iki ayrı dizgiyle de karşılaştırıldı.
% Temanın 7. ölçüsünde sağ el bu baskıda "Mi Do Si" çalar; bazı baskılarda "Re Do Si"dir.
[V:RH] !pp!e^d | e^deB=dc | A2 z CEA | B2 z E^GB | c2 z Ee^d |
[V:LH] z2 | z6 | A,,E,A, z z2 | E,,E,^G, z z2 | A,,E,A, z z2 |
[V:RH] e^deB=dc | A2 z CEA | B2 z EcB |1 A4 :|
[V:LH] z6 | A,,E,A, z z2 | E,,E,^G, z z2 |1 A,,E,A, z :|
[V:RH] [2 A2 z Bcd |: e3 Gfe | d3 Fed | c3 Edc |
[V:LH] [2 A,,E,A, z z2 |: C,G,C z z2 | G,,G,B, z z2 | A,,E,A, z z2 |
[V:RH] B2 z Ee z | z ee' z z ^d | e2 z ^ded | e^deB=dc |
[V:LH] E,,E,E z z [K:clef=treble] (E | [K:clef=treble] e) z z ^de z | [K:clef=treble] z ^de z z2 | z6 |
[V:RH] A2 z CEA | B2 z E^GB | c2 z Ee^d | e^deB=dc |
[V:LH] [K:clef=bass] A,,E,A, z z2 | E,,E,^G, z z2 | A,,E,A, z z2 | z6 |
[V:RH] A2 z CEA | B2 z EcB |1 A2 z Bcd :|2 A2 z [Ec][Fc][EGc] ||
[V:LH] A,,E,A, z z2 | E,,E,^G, z z2 |1 A,,E,A, z z2 :|2 A,,E,A, [_B,C][A,C][G,B,C] ||
[V:RH] {FA}c4 f3/2e/ | (e2d2)_b3/2a/ | (agfedc) | _B2A2 {B}A/G/A/B/ |
[V:LH] F,A,CA,CA, | F,_B,DB,DB, | F,E[F,G,_B,]E[F,G,B,]E | F,A,CA,CA, |
[V:RH] c4 d^d | e3 efA | c4 d3/2B/ | c/g/G/g/ A/g/B/g/ c/g/d/g/ |
[V:LH] F,A,CA,CA, | E,A,CA,[D,D]F, | G,EG,EG,F | [K:clef=treble] [CE]2 z [FG][EG][DFG] |
[V:RH] e/g/c'/b/ a/g/f/e/ d/g/f/d/ | c/g/G/g/ A/g/B/g/ c/g/d/g/ | e/g/c'/b/ a/g/f/e/ d/g/f/d/ | e/f/e/^d/ e/B/e/d/ e/B/e/d/ |
[V:LH] [K:clef=treble] [CEG]2 [K:clef=bass] [F,A,]2[G,B,]2 | [K:clef=treble] C2 z [FG][EG][DFG] | [K:clef=treble] [CEG]2 [K:clef=bass] [F,A,]2[G,B,]2 | [^G,B,]2 z2 z2 |
[V:RH] e3 Be^d | e3 (Be)(^d | e) (^de) (de)(d | e)^deB=dc |
[V:LH] z6 | z6 | z6 | z6 |
[V:RH] A2 z CEA | B2 z E^GB | c2 z Ee^d | e^deB=dc |
[V:LH] A,,E,A, z z2 | E,,E,^G, z z2 | A,,E,A, z z2 | z6 |
[V:RH] A2 z CEA | B2 z EcB | A2 z Bcd | e3 Gfe |
[V:LH] A,,E,A, z z2 | E,,E,^G, z z2 | A,,E,A, z z2 | C,G,C z z2 |
[V:RH] d3 Fed | c3 Edc | B2 z (Ee) z | z (ee') z z (^d |
[V:LH] G,,G,B, z z2 | A,,E,A, z z2 | E,,E,E z z [K:clef=treble] (E | [K:clef=treble] e) z z (^de) z |
[V:RH] e) z z ^ded | e^deB=dc | A2 z CEA | B2 z E^GB |
[V:LH] [K:clef=treble] z (^de) z z2 | z6 | [K:clef=bass] A,,E,A, z z2 | E,,E,^G, z z2 |
[V:RH] c2 z Ee^d | e^deB=dc | A2 z CEA | B2 z EcB |
[V:LH] A,,E,A, z z2 | z6 | A,,E,A, z z2 | E,,E,^G, z z2 |
[V:RH] A2 z2 z2 | [EG_B^c]6 | [FAd]4 [^ce][df] | [^Gdf]4 [Gdf]2 |
[V:LH] A,,A,,A,,A,,A,,A,, | A,,A,,A,,A,,A,,A,, | A,,A,,A,,A,,A,,A,, | A,,A,,A,,A,,A,,A,, |
[V:RH] [A=ce]6 | [Fd]4 [Ec][DB] | [C^FA]4 [CA]2 | [CA]2[Ec]2[DB]2 |
[V:LH] A,,A,,A,,A,,A,,A,, | [D,,A,,][D,,A,,][D,,A,,][D,,A,,][D,,A,,][D,,A,,] | [^D,,A,,][D,,A,,][D,,A,,][D,,A,,][D,,A,,][D,,A,,] | [E,,A,,][E,,A,,][E,,A,,][E,,A,,][E,,^G,,][E,,G,,] |
[V:RH] [CA]6 | [EG_B^c]6 | [FAd]4 [^ce][df] | [df]4 [df]2 |
[V:LH] [A,,,A,,]A,,A,,A,,A,,A,, | A,,A,,A,,A,,A,,A,, | A,,A,,A,,A,,A,,A,, | A,,A,,A,,A,,A,,A,, |
[V:RH] [df]6 | [G_e]4 [Fd][_Ec] | [DF_B]4 [DFA]2 | [DF^G]4 [DFG]2 |
[V:LH] _B,,B,,B,,B,,B,,B,, | _B,,B,,B,,B,,B,,B,, | _B,,B,,B,,B,,B,,B,, | =B,,B,,B,,B,,B,,B,, |
[V:RH] [C=EA]4 z2 | [EB]2 z2 z2 | (3!pp!A,CE (3Ace (3dcB | (3Ace (3ac'e' (3d'c'b |
[V:LH] C,4 z2 | [E,^G,]2 z2 z2 | A,,,2 z2 [A,CE]2 | [A,CE]2 z2 [A,CE]2 |
[V:RH] (3ac'e' (3a'c''e'' (3d''c''b' | (3_b'a'^g' (3=g'^f'=f' (3e'^d'=d' | (3^c'=c'b (3_ba^g (3=g^f=f | e^deB=dc |
[V:LH] [A,CE]2 z2 [A,CE]2 | [A,CE]2 z2 z2 | z6 | z6 |
[V:RH] A2 z CEA | B2 z E^GB | c2 z Ee^d | e^deB=dc |
[V:LH] A,,E,A, z z2 | E,,E,^G, z z2 | A,,E,A, z z2 | z6 |
[V:RH] A2 z CEA | B2 z EcB | A2 z Bcd | e3 Gfe |
[V:LH] A,,E,A, z z2 | E,,E,^G, z z2 | A,,E,A, z z2 | C,G,C z z2 |
[V:RH] d3 Fed | c3 Edc | B2 z (Ee) z | z (ee') z z (^d |
[V:LH] G,,G,B, z z2 | A,,E,A, z z2 | E,,(E,E) z z [K:clef=treble] (E | [K:clef=treble] e) z z (^de) z |
[V:RH] e) z z ^ded | e^deB=dc | A2 z CEA | B2 z E^GB |
[V:LH] [K:clef=treble] z (^de) z z2 | z6 | [K:clef=bass] A,,E,A, z z2 | E,,E,^G, z z2 |
[V:RH] c2 z Ee^d | e^deB=dc | A2 z CEA | B2 z EcB |
[V:LH] A,,E,A, z z2 | z6 | A,,E,A, z z2 | E,,E,^G, z z2 |
[V:RH] A2 z2 |]
[V:LH] [A,,,A,,]2 z2 |]
`
  });

  add({
    id: 'piyano-beethoven-ay-isigi-1',
    group: 'Zor parçalar',
    title: 'Beethoven · Ay Işığı Sonatı, 1. bölüm (Op. 27 No. 2)',
    tip: 'Sağ el hiç durmadan üçleme çalar, üstündeki ezgiyi aynı elin 4. ve 5. parmağı tutar: önce üçlemeyi çok hafif ve eşit çal, sonra ezgiyi ekleyip biraz öne çıkar. Sol eldeki oktavları sonuna kadar tut.',
    abc: String.raw`X:1
T:Beethoven · Ay Işığı Sonatı, 1. bölüm (Op. 27 No. 2)
C:Ludwig van Beethoven (1770–1827) · Do diyez minör Sonat, Op. 27 No. 2, 1. bölüm
M:2/2
L:1/8
Q:1/4=54
%%score {(RH RH2) | (LH LH2)}
V:RH clef=treble
V:RH2 clef=treble
V:LH clef=bass
V:LH2 clef=bass
K:C#m
% Kaynak: Mutopia Project, Op. 27 No. 2, 1. bölüm (Mutopia-2007/02/11-276), dizgi Stewart Holmes, CC BY-SA 2.5; dayandığı baskı: Berners 1908 (yay. haz. A. Winterberger, 1834–1914).
[V:RH] x8 | x8 | x8 | x8 |
[V:RH2] (3!1!G,!3!C!5!E (3G,CE (3G,CE (3G,CE | (3G,CE (3G,CE (3G,CE (3G,CE | (3(!1!A,!2!C!4!E (3A,CE) (3(A,!3!=D!5!F (3A,DF) | (3(G,!2!^B,!5!F (3G,!3!C!5!E (3G,!4!C!5!D (3F,!3!B,!5!D) |
[V:LH] [!5!C,,C,]8 | [!5!B,,,B,,]8 | [!5!A,,,A,,]4 [!5!F,,,F,,]4 | [!4!G,,,G,,]4 [!5!G,,,G,,]4 |
[V:LH2] x8 | x8 | x8 | x8 |
[V:RH] x4 z2 !pp!G3/2G/ | G6 G3/2G/ | (!5!G4 !5!A4 | !4!G4 !4!F2 !5!B2) |
[V:RH2] (3(E,G,!4!C) (3(!1!G,C!4!E) (3(G,C!3!E) (3(G,CE) | (3G,DF (3G,DF (3G,DF (3G,DF | (3G,CE (3G,CE (3A,CF (3A,CF | (3G,B,E (3G,B,E (3A,B,D (3A,!1!B,!3!D |
[V:LH] [C,,G,,C,]8 | [^B,,,G,,^B,,]8 | [!4!C,,C,]4 [!5!F,,,F,,]4 | [!4!B,,,B,,]4 [!5!B,,,B,,]4 |
[V:LH2] x8 | x8 | x8 | x8 |
[V:RH] !3!E2 z2 z4 | z4 z2 =G3/2G/ | =G6 G3/2G/ | (=G6 !4!F2) |
[V:RH2] (3G,B,!4!E (3G,B,E (3G,B,E (3G,B,E | (3=G,B,E (3G,B,E (3G,B,!4!E (3G,B,!4!E | (3=G,B,=F (3G,B,F (3G,B,F (3G,B,F | (3=G,=CE (3G,B,E (3G,^C!3!E (3F,CE |
[V:LH] [!3!E,,E,]8 | [!4!E,,E,]8 | [!5!=D,,=D,]8 | [!5!=C,,=C,]2 [!5!B,,,B,,]2 [!4!^A,,,^A,,]4 |
[V:LH2] x8 | x8 | x8 | x8 |
[V:RH] (!5!F4 !5!=G2 !4!E2) | !5!F4 F4 | B,2 z2 z2 (!5!B2 | !5!=c6 !4!^A2) |
[V:RH2] (3F,B,=D (3F,B,D (3=G,B,C (3E,B,C | (3F,B,!4!=D (3F,B,D (3F,^A,!3!C (3F,A,C | (3!1!B,=DF (3B,DF (3B,^DF (3B,DF | (3B,E=G (3B,EG (3B,EG (3B,EG |
[V:LH] [B,,,B,,]4 !3!E,,2 !2!=G,,2 | !3!F,,4 [!5!F,,,F,,]4 | [!3!B,,,B,,]8- | [B,,,B,,]2 [!3!E,,E,]2 [!4!=G,,=G,]2 [!5!E,,E,]2 |
[V:LH2] x8 | x8 | x8 | x8 |
[V:RH] !5!B6 (!5!B2 | !5!=c6 !4!^A2) | (!5!B4 B4 | B4 !4!A4) |
[V:RH2] (3B,DF (3B,DF (3B,DF (3B,DF | (3B,E=G (3B,EG (3B,EG (3B,EG | (3B,DF (3B,DF (3B,=D^E (3B,DE | (3B,CG (3B,CG (3A,CF (3A,CF |
[V:LH] [!5!B,,,B,,]8- | [B,,,B,,]2 [E,,E,]2 [=G,,=G,]2 [E,,E,]2 | [!5!B,,,B,,]4 [!5!G,,,G,,]4 | [!5!^E,,,^E,,]4 [!4!F,,,F,,]4 |
[V:LH2] x8 | x8 | x8 | x8 |
[V:RH] !4!=G4 !4!F4 | !3!C4 C2 C2 | !1!F,2 z2 z2 c3/2c/ | c6 c3/2c/ |
[V:RH2] (3=G,B,!3!=D (3G,B,D (3F,A,^D (3F,A,D | (3C,!1!F,!4!A, (3!1!C,!2!F,!4!A, (3C,F,!3!G, (3C,^E,G, | (3F,!2!A,!4!C (3!1!A,!2!C!4!F (3!1!CF!3!A (3CFA | (3CGB (3CGB (3CGB (3CGB |
[V:LH] [!4!B,,,B,,]4 [!4!^B,,,^B,,]4 | !1!C,,4 !2!C,,4 | [F,,,C,,F,,]8 | [^E,,C,^E,]8 |
[V:LH2] x8 | x8 | x8 | x8 |
[V:RH] (c4 ^B2 !4!c2) | !5!d6 !5!d2 | (!5!e4 !4!d2 !4!c2) | x2 (!4!G2 !5!A2 !3!F2) |
[V:RH2] (3CF!3!A (3CFA (3^B,FA (3CFA | (3DFG (3DFG (3DFG (3D!2!F!1!G | (3EG!4!c (3EG!3!c (3DFA (3CE!4!^A | (3^B^B,D (3GB,D (3AB,D (3FB,D |
[V:LH] [!4!F,,F,]4 [!5!D,,D,]2 [!5!C,,C,]2 | [^B,,,G,,^B,,]6 [B,,,G,,B,,]2 | [!4!C,,G,,C,]4 [F,,,F,,]2 [^^F,,,^^F,,]2 | [!4!G,,,G,,]8 |
[V:LH2] x8 | x8 | x8 | x8 |
[V:RH] x2 (G,2 A,2 F,2) | x2 (!4!c2 e2 c2) | x2 (!4!C2 E2 C2) | x8 |
[V:RH2] (3z !4!^B,!5!D (3!2!G,!4!B,!5!D (3!1!A,B,D (3!2!F,B,D | (3E,!1!EG (3cEG (3eEG (3cEG | (3z E,G, (3CE,G, (3EE,G, (3CE,G, | (3(!1!D,!3!A,!2!F, (3!5!^B,!1!A,!4!D (3!1!B,!3!FD (3AF!5!^B) |
[V:LH] [!5!G,,,G,,]8 | [G,,,G,,]8 | [G,,,G,,]8 | [G,,,G,,]8 |
[V:LH2] x8 | x8 | x8 | x8 |
[V:RH] x8 | x8 | x8 | x8 |
[V:RH2] (3(!1!E,!4!C!2!G, (3!5!E!1!C!2!G (3!1!E!4!c!2!G (3!5!e!4!c!2!G) | (3(!1!C!3!^^F!2!E (3!5!^A!1!F!3!c (3!2!A!4!e!2!c (3!5!^^f!1!e!4!^a) | (3(!1!^F!3!^B!2!=A (3!5!d!1!B!3!f (3!2!d!4!a!3!f (3!5!^b!1!a!4!d') | (3(!2!^b!1!f!5!a (3!2!d!3!f!1!^B (3!4!d!1!A!5!B (3!2!F!4!A!1!D |
[V:LH] [G,,,G,,]8 | [G,,,G,,]8 | [G,,,G,,]8- | [G,,,G,,]8- |
[V:LH2] x8 | x8 | x8 | x8 |
[V:RH] x2 [K:clef=bass] x2 (3:2:2A, (D,2 C,2 | [K:clef=bass] ^B,,4) (D,2 !1!C,2 | [K:clef=bass] ^B,,4) (!2!=D,2 !2!C,2 | [K:clef=bass] ^B,,4) x4 |
[V:RH2] (3!4!F!1!^B,!4!D [K:clef=bass] (3!1!A,!5!B,!2!F,) (3!4!A,!1!D,!4!F, (3!2!C,!4!F,!5!A, | (3!1!^B,,F,G, (3A,G,F, (3!2!D,F,A, (3C,F,A, | (3!1!^B,,F,G, (3A,G,F, (3=D,F,A, (3C,F,A, | (3!1!^B,,F,G, (3A,G,F, (3!2!C,!2!E,C (3C,E,C |
[V:LH] [G,,,G,,]8 | [G,,,G,,]8 | [G,,,G,,]8 | [G,,,G,,]4 [!4!A,,,A,,]4 |
[V:LH2] x8 | x8 | x8 | x8 |
[V:RH] [K:clef=bass] x8 | [K:clef=bass] x2 [K:clef=treble] x4 !pp!G3/2G/ | G6 G3/2G/ | (!5!G4 !5!A4 |
[V:RH2] (3D,!4!A,C (3D,A,C (3D,!3!G,^B, (3D,!2!F,B, | (3E,!2!G,!4!C [K:clef=treble] (3!2!G,!4!C!5!E (3!1!G,CE (3G,CE | (3G,DF (3G,DF (3G,DF (3G,DF | (3G,CE (3G,C!3!E (3A,CF (3A,CF |
[V:LH] [F,,,F,,]4 [!4!G,,,G,,]4 | [C,,G,,C,]8 | [^B,,,G,,^B,,]8 | [!5!C,,C,]4 [!5!F,,,F,,]4 |
[V:LH2] x8 | x8 | x8 | x8 |
[V:RH] !4!G4 !4!F2 !5!B2) | !3!E2 z2 z2 B3/2B/ | B6 B3/2B/ | (!5!B4 !5!^B2 !4!c2) |
[V:RH2] (3G,B,E (3G,B,!3!E (3A,B,D (3A,B,D | (3G,B,E (3B,E!4!G (3B,EG (3B,EG | (3B,FA (3B,FA (3B,FA (3B,FA | (3B,EG (3B,E!3!G (3^B,FG (3C!1!E!2!G |
[V:LH] [!3!B,,,B,,]4 [!5!B,,,B,,]4 | [!3!E,,E,]8 | [!4!D,,D,]8 | [!5!E,,E,]4 [!4!D,,D,]2 [!5!C,,C,]2 |
[V:LH2] x8 | x8 | x8 | x8 |
[V:RH] (!5!d4 !5!e4 | !4!=d4 !4!^B4) | !5!c6 (!5!c2 | !5!=d6 !4!^B2) |
[V:RH2] (3DF!3!G (3DFG (3EG!4!c (3EG!3!c | (3=DFA (3DFA (3^B,FG (3B,FG | (3CEG (3CEG (3C^EG (3CEG | (3CFA (3CFA (3CFA (3CFA |
[V:LH] [!5!^B,,,G,,^B,,]4 [!4!C,,G,,C,]4 | [!5!F,,,F,,]4 [!4!G,,,G,,]4 | [C,,C,]8- | [C,,C,]2 [!3!F,,F,]2 [!4!A,,A,]2 [!5!F,,F,]2 |
[V:LH2] x8 | x8 | x8 | x8 |
[V:RH] !5!c6 (c2 | =d6 ^B2) | c4 c4 | =B6 B2 |
[V:RH2] (3C^EG (3CEG (3CEG (3CEG | (3CFA (3CFA (3CFA (3CFA | (3C^EG (3CEG (3CFA (3CFA | (3=B,FA (3B,FA (3B,FA (3B,=EG |
[V:LH] [!5!C,,C,]8- | [C,,C,]2 [F,,F,]2 [!4!A,,A,]2 [F,,F,]2 | [!5!C,,C,]4 [!5!F,,,F,,]4 | [!3!D,,D,]6 [!3!E,,E,]2 |
[V:LH2] x8 | x8 | x8 | x8 |
[V:RH] !4!A2 !5!A2 !4!G2 !5!G2 | (!4!F4 !5!G2 !5!A2) | !p!!4!G4 !5!G4 | !3!C2 x6 |
[V:RH2] (3A,EG (3A,D!3!F (3G,DF (3G,C!3!E | (3F,CD (3F,CD (3G,CD (3A,C!3!D | (3G,!2!C!3!E (3G,C!4!E (3F,^B,!3!D (3F,B,!4!D | (3E,G,!4!C (3!2!G,!4!C!5!E (3G,CE (3G,CE |
[V:LH] [!5!C,,C,]2 [!4!D,,D,]2 [!5!^B,,,^B,,]2 [!4!C,,C,]2 | [A,,,A,,]4 [G,,,G,,]2 [F,,,F,,]2 | [G,,,G,,]4 [G,,,G,,]4 | G,,6 !1!G,,3/2!2!G,,/ |
[V:LH2] x8 | x8 | x8 | C,,8 |
[V:RH] x8 | x8 | x4 [K:clef=bass] x2 !5!^B,2 | [K:clef=treble] x8 |
[V:RH2] (3!2!G,!4!D!5!F (3G,DF (3G,DF (3G,DF | (3(!1!G,!4!E!2!C (3!5!G!1!E!4!c (3!1!G!4!e!2!c (3!5!gec | (3!1!^B!3!d!1!A (3!5!B!2!F!4!A [K:clef=bass] (3!1!D!3!F!1!A,- (3A,!3!G,!2!F, | [K:clef=treble] (3[!1!E,!4!C])!5!E!1!C (3!3!G!2!E!5!c (3!1!G!4!e!2!c (3!5!g!4!e!2!c |
[V:LH] !1!G,,6 G,,3/2G,,/ | G,,6 G,,3/2G,,/ | G,,6 G,,3/2G,,/ | G,,6 G,,3/2G,,/ |
[V:LH2] ^B,,,8 | !3!C,,8 | !5!G,,,8 | !4!C,,8 |
[V:RH] x4 [K:clef=bass] x2 !5!^B,2 | [K:clef=bass] x8 | [K:clef=bass] x8 | [K:clef=bass] z4 !pp![E,G,C]4 |
[V:RH2] (3!1!^B!3!d!1!A (3!5!B!3!F!4!A [K:clef=bass] (3!2!D!3!F!1!A,- (3A,!3!G,!2!F, | (3[!1!E,!4!C]G,C (3ECG, (3z (E,G, (3CG,E,) | (3z (C,E, (3G,E,C,) x4 | x8 |
[V:LH] G,,6 G,,3/2G,,/ | !1!G,,4 !1!C,4 | G,,4 (3G,,C,G,, (3!4!E,,G,,E,, | !pp!C,,4 [C,,G,,C,]4 |
[V:LH2] !5!G,,,8 | C,,8- | C,,8 | x8 |
[V:RH] [K:clef=bass] !fermata![E,G,C]8 [K:clef=treble] |]
[V:RH2] x8 |]
[V:LH] !fermata![C,,G,,C,]8 |]
[V:LH2] x8 |]
`
  });

  add({
    id: 'piyano-schumann-traumerei',
    group: 'Zor parçalar',
    title: 'Schumann · Träumerei (Op. 15 No. 7)',
    tip: 'Birkaç ses birlikte yürür: önce yalnız en üst sesi çalıp cümlelerini öğren, sonra öbür sesleri daha hafif ekle. Sol el kalın Fa\'dan ortadaki akora sıçrar; Fa\'yı pedalla sürdür. Sağ elin uzun notasını, altındaki sesler başlarken bırakma.',
    abc: String.raw`X:1
T:Schumann · Träumerei (Op. 15 No. 7)
C:Robert Schumann (1810–1856) · Çocuk Sahneleri, Op. 15
M:4/4
L:1/8
Q:1/4=60
%%score {(RH RH2 RH3) | (LH LH2)}
V:RH clef=treble
V:RH2 clef=treble
V:RH3 clef=treble
V:LH clef=bass
V:LH2 clef=bass
K:F
% Kaynak: Mutopia Project, Op. 15 No. 7 (Mutopia-2005/12/27-504), dizgi Ying-Chun Liu, CC0; dayandığı baskı: Leichte Stücke, 1900.
% Sondan bir önceki ölçünün ikinci vuruşunda sol elin tuttuğu ince Do kaynakta eksikti; Presser 1907 baskısındaki (archive.org) gibi eklendi.
% İki sesin birlikte çaldığı sesler bir kez yazıldı; aynı anda üst üste gelecek parmak numaralarından yalnız üst sesinki alındı.
% Pedal, gürlük çatalları ve "ritardando" yazıları alınmadı. Parmak numaraları kaynaktandır.
% Kontrol: Mutopia MIDI dosyasıyla nota nota karşılaştırıldı; bağımsız bir dizgiyle (DCML) ve 1907 baskısının sayfa görüntüsüyle de karşılaştırıldı.
[V:RH] (!p!!2!C2 |: !5!F4- F) (!2!E!3!F!1!A | c!4!f) (!5!f4 ed | cf) (!2!G!4!A !3!Bd) (!3!F[EG] | [!2!F!3!A]c [E!3!G]4) (!2!C2 |
[V:RH2] x2 |: x2 [F,!3!C]6 | x2 F6- | F2 E4 C2- | C2 C4 x2 |
[V:RH3] x2 |: x8 | x8 | x8 | x8 |
[V:LH] z2 |: x2 [!3!C,A,]6- | [C,A,]2 (D4 !1!CB, | !1!A,2) (!2!B,!1!A, !2!G,2) (!2!F,!1!G, | !1!A,2 !1!G,4) x2 |
[V:LH2] x2 |: F,,8- | F,,2 {B,,F,}F,6 | C,2 !p!C,4 (A,,C, | F,2) (C,!2!D, C,B,, G,,A,, |
[V:RH] !5!F4- F) (!2!EF!1!A | ca) (a3 !4!g fe | !4!fa d!5!f !4!e3 !5!_e | !5!d2 e2 {/c}!4!c2) z (!2!C :|
[V:RH2] x2 [F,!3!C]6 | x2 [A-G]6 | [A]3 (_A G!3!c E^F | F4) E2 x2 :|
[V:RH3] x8 | x8 | x8 | x8 :|
[V:LH] x2 [!3!C,A,]6- | [C,A,]2 E6 | D3 [!4!F,C-] [!3!G,C]3 ([!4!A,C] | =B,G A,!2!B, C) x3 :|
[V:LH2] F,,8-) | F,,2 {^C,A,}A,6- | [D,A,]3 x4 x | G,4 (C,!2!D, !3!_B,,!4!G,, :|
[V:RH] !5!F4- F) (!2!EF!1!A | !2!c!3!_e) (!4!e4 !5!dc | !3!Bd !2!G!4!A !5!B3 !4!A | !3!G3 !3!D- D2) z (!2!F |
[V:RH2] x2 [F,!3!C]6 | x B A4 A2 | G3 _E DG B,C | x3 C B,2 x2 |
[V:RH3] x8 | x4 x ^F x2 | x8 | x8 |
[V:LH] x2 [!3!C,A,]6 | z (!1!G, !2!^F,A, D4- | [!3!G,D]3 [!4!C,!2!^F,] [!3!D,!1!G,]3 !4!_E, | !2!B,D G,)(A,- A,!1!G, G,,A,, |
[V:LH2] F,,8) | x C, D,4- D,!4!^F, | x8 | D,3 D,- D, x3 |
[V:RH] !5!B4- B) (!2!AB!1!d | f!5!b) (!4!b4 !5!ag | fa !2!d!4!e !5!f3 !4!e | !3!d3 !3!A- A2 !5!G2) |
[V:RH2] x2 [B,!3!F]6 | f2 e4 e2 | d3 (B Ad) FG | F!2!A x G F2 E2 |
[V:RH3] x8 | x4 x ^c x2 | x8 | x8 |
[V:LH] B,,,2) [!4!F,D]6 | z (!1!D !2!^CE A4- | [!3!DA]3 [!5!G,!2!^C] [!4!A,!1!D]3 !3!B, | x2 !1!D)[!3!^C!2!E] !1!D2 !1!=C x |
[V:LH2] x8 | x G, A,4- A,!4!^C | x8 | !5!A,4- A,!3!B,- B,!4!=C, |
[V:RH] {/C}!5!F4- F (!2!EF!1!A | c!4!f) (!5!f4 ed | cf) (!2!G!4!A !3!Bd) (!3!F[EG] | [!2!F!3!A]c [EG]4) (!2!C2 |
[V:RH2] x2 [F,C]6 | x2 F6- | F2 E4 C2- | C2 C4 x2 |
[V:RH3] x8 | x8 | x8 | x8 |
[V:LH] x2 [!3!C,A,]6- | [C,A,]2 (D4 !1!CB, | !1!A,2) (!2!B,A, !2!G,2) (!2!F,!1!G, | !1!A,2 !1!G,4) x2 |
[V:LH2] F,,8- | F,,2 {B,,F,}F,6 | C,2 C,4 (A,,C, | F,2) (C,!2!D, C,B,, G,,A,, |
[V:RH] F4- F) (!2!EF!1!A | ca) (!fermata!a3 !5!g f!3!d | !2!cf) (!2!G!4!A !3!Bd) (!3!G[^FA] | [!2!G!3!B]d) (!p!!3!D[C-E] !fermata![CF]4) |]
[V:RH2] x2 [F,C]6 | x2 [F-Gd]6 | [F]2 E4 D2- | D2 B,2 A,4 |]
[V:RH3] x8 | x8 | x8 | x8 |]
[V:LH] x2 [!3!C,A,]6- | [C,A,]2 !fermata![!5!G,,!4!=B,,=B,]6 | [C,A,C]2 (!2!B,!2!A, !3!G,2) ([!5!B,,!2!G,][!4!D,!1!A,] | [!2!G,!1!B,]2) [G,C,-]2 !fermata![!3!F,,C,]4 |]
[V:LH2] F,,8-) | F,,2 x6 | x2 [C,C]4 x2 | x3 C,, x4 |]
`
  });

  add({
    id: 'piyano-chopin-yagmur-damlasi',
    group: 'Zor parçalar',
    title: 'Chopin · Yağmur Damlası, Prelüd (Op. 28 No. 15)',
    tip: 'Sol elin aralıksız yinelediği La bemol yağmur damlasıdır: onu sağ elin ezgisinden belirgin biçimde hafif çal. 28. ölçüde damla sağ ele, ezgi sol ele geçer; o bölümü önce yalnız sol elle çal. 4, 23 ve 79. ölçülerdeki küçük nota kümesini sol elin iki sekizliğine eşit yay.',
    abc: String.raw`X:1
T:Chopin · Yağmur Damlası, Prelüd (Op. 28 No. 15)
C:Frédéric Chopin (1810–1849)
M:4/4
L:1/8
Q:1/4=66
%%score {(RH RH2) | (LH LH2 LH3)}
V:RH clef=treble
V:RH2 clef=treble
V:LH clef=bass
V:LH2 clef=bass
V:LH3 clef=bass
K:Db
% Kaynak: Mutopia Project, Op. 28 No. 15 (Mutopia-2015/01/16-471), dizgi Magnus Lewis-Smith, CC0; dayandığı baskı: Edition Peters.
% Üç yer 1839 tarihli iki ilk baskıya (Catelin, Paris; Breitkopf & Härtel, Leipzig) ve iki eski baskıya (Bote & Bock; G. Schirmer 1915) göre düzeltildi, hepsi sol elde:
% 8. ölçünün ikinci vuruşunda Sol bemol (kaynakta Mi bemol), 9. ölçünün ikinci vuruşunda Mi bemolün altındaki Do (kaynakta eksik), 60. ölçünün ilk akorunda Fa diyez (kaynakta Re diyez).
% Kaynakta üst porteye yazılan iç ezgi (3, 7, 22, 26 ve 78. ölçüler) sol elindir, burada alt portede durur. Aynı anda iki seste yazılan notalar bir kez, uzun olanıyla yazıldı.
% 79. ölçünün onlu grubu iki beşli olarak yazıldı, süreleri aynıdır. Pedal, "sotto voce", "smorzando" gibi yazılar, çatallar ve orta bölümde sağ elin yinelenen notalarını saran uzun yaylar alınmadı.
% Kontrol: Mutopia MIDI dosyasıyla (düzeltilen üç yer ve çarpmalar dışında) nota nota aynı; iki ilk baskının Humdrum dizgileri (NIFC), üçüncü bir Humdrum dizgisi (C. Sapp) ve bir
% MusicXML dizgisiyle ölçü ölçü karşılaştırıldı, iki eski baskının taraması baştan sona okundu.
[V:RH] (!p!f3/2d/ A4 B2 | c6 d2 | e3/2f/ g4 f2 | f3 e d2 (7:2:7({/e}efe=defg) |
[V:RH2] x8 | x8 | x8 | x8 |
[V:LH] x2 [DF]4 x2 | [EG]6 x2 | G x/ A/ B4 [DA] x | AA,GA, [DF]A,[CG]A, |
[V:LH2] D,A, x A, A,A,[DF]A, | x A,A,A, B,A,[DF]A, | C6 x2 | C4 x4 |
[V:LH3] x8 | x8 | x A,2 A, A, A,2 A, | x8 |
[V:RH] f3/2d/ A4 B2 | c6 d2 | e3/2f/ g4 f2 | f3 e d2) (!p!cd |
[V:RH2] x8 | x8 | x8 | x8 |
[V:LH] x2 [DF]6 | [EG]6 x2 | G x/ A/ B4 [DA] x | AA,GA, [DF]A,[DF]A, |
[V:LH2] D,A, x A, A,A,A,A, | x A,A,A, B,A,[DF]A, | C6 x2 | C4 x4 |
[V:LH3] x8 | x8 | x A,2 A, A, A,2 A, | x8 |
[V:RH] e2 e4 f2 | gfed f4 | e_cBA B2 {cBA}B3/2c/ | A2) (e2 d2 _f2 |
[V:RH2] x8 | x8 | x8 | x8 |
[V:LH] A,,A,[CE]A, [_CE]A,[D,CF]D | [G,B,]D[B,G]D D,A,[DF]A, | E,A,[_CE]A, E,=G,[DE]G, | A,,A,[_CE]A, [B,D]A,[D_F]A, |
[V:LH2] x8 | x8 | x8 | x8 |
[V:LH3] x8 | x8 | x8 | x8 |
[V:RH] e2 e4 f2 | gfed f4- | fdcB c2 {dcB}cd | B2) (f2 e2 g2 |
[V:RH2] x8 | x8 | x8 | x8 |
[V:LH] x2 [_CE]4 x2 | E,G,[B,G]G, B,,F,[B,DF]F, | F,,F,[B,DF]F, F,,F,[=A,EF]F, | B,,F,[DF]F, [CE]F,[EG]F, |
[V:LH2] A,,A, x A, A,A,[_CF]A, | x8 | x8 | x8 |
[V:LH3] x8 | x8 | x8 | x8 |
[V:RH] fdcB c2 {dcB}c3/2d/ | B2) (e2 f2 e2 | f6 e2 | (!p!f3/2)d/ A4 B2 |
[V:RH2] x8 | x8 | x8 | x8 |
[V:LH] [DF]F,[B,DF]F, [=A,E]F,[EF]F, | B,,F,[CE]F, [DF]F,[CE]F, | [DF]4 x G,2 x | x2 [DF]4 x2 |
[V:LH2] x8 | x8 | x F,F,F, [DF] x [CE]A, | D,A, x A, A,A,[DF]A, |
[V:LH3] x8 | x8 | x8 | x8 |
[V:RH] c6 d2 | e3/2f/ g4 f2 | f3 e d2 (7:2:7(=de=efa=g_g)) | (f3/2d/ A4 B2 |
[V:RH2] x8 | x8 | x8 | x8 |
[V:LH] [EG]4 x4 | G x/ A/ B4 [DA] x | [CA]A,[CG]A, [DF]A,[CG]A, | x2 [DF]4 x2 |
[V:LH2] x A,A,A, B,A,[DF]A, | C6 x2 | x8 | D,A, x A, A,A,A,A, |
[V:LH3] x8 | x A,2 A, A, A,2 A, | x8 | x8 |
[V:RH] c6 d2 | e3/2f/ g4 c2 | e4) z4 || [K:C#m] G,G,G,G, G,G,G,G, | G,G,G,G, G,G,G,G, |
[V:RH2] x8 | x8 | x8 || [K:C#m] x8 | x8 |
[V:LH] [EG]4 x4 | G x/ A/ B4 E x | G4 x4 || [K:C#m] ([C,,G,,]2 [D,,G,,]2 [E,,C,]2 [D,,^B,,]2 | [D,,G,,]2 [E,,G,,]2 [F,,D,]2 [E,,C,]2 |
[V:LH2] x A,A,A, B,A,[DF]A, | C6 x2 | x A,A,A, A,A,A,A, || [K:C#m] x8 | x8 |
[V:LH3] x8 | x A,2 A, A, A,2 A, | x8 || [K:C#m] x8 | x8 |
[V:RH] G,G,G,G, G,G,G,G, | G,G,G,G, G,G,G,G, | G,G,G,G, G,G,G,G, | G,G,G,G, G,G,G,G, |
[V:RH2] x8 | x8 | x8 | x8 |
[V:LH] [E,,C,]2 [G,,D,]2 [C,E,]2 [G,,D,]2 | [G,,D,]8- | [G,,D,]2 [C,E,]2 [G,,D,]2 [E,,C,]2 | [G,,D,]2 [E,,C,]2 [D,,^B,,]2 [E,,C,]2 |
[V:LH2] x8 | x8 | x8 | x8 |
[V:LH3] x8 | x8 | x8 | x8 |
[V:RH] G,G,G,G, G,G,G,G, | G,[G,G][G,G][G,G] [G,G][G,G][G,G][G,G] | [G,G][G,G][G,G][G,G] [G,G][G,G][G,G][G,G] | [G,G][G,G][G,G][G,G] [G,G][G,G][G,G][G,G] |
[V:RH2] x8 | x8 | x4 C2 ^B,2 | x4 D2 C2- |
[V:LH] [D,,^B,,]2 [E,,C,]2 [D,,D,]2 [C,,E,]2 | [G,,D,]8) | ([C,,G,,]2 [D,,G,,]2 [E,,C,]2 [D,,^B,,]2 | [D,,G,,]2 [E,,G,,]2 [F,,D,]2 [E,,C,]2 |
[V:LH2] x8 | x8 | x8 | x8 |
[V:LH3] x8 | x8 | x8 | x8 |
[V:RH] [G,G][G,G][G,G][G,G] [G,G][G,G][G,G][G,G] | [G,G][G,G][G,G][G,G] [G,G][G,G][G,G][G,G] | !ff![B,B][B,B][B,B][B,B] [B,B][B,B][B,B][B,B] | [B,B][B,B][B,B][B,B] [B,B][B,B][B,B][B,B] |
[V:RH2] C2 D2 E2 D2 | D8 | !>![EG]4 !>![DG]4 | !>![EG]4 !>![DG]4 |
[V:LH] [E,,C,]2 [G,,D,]2 [C,E,]2 [G,,D,]2 | {G,,,}[G,,D,]8) | ([E,,,E,,]4 [B,,,B,,]4 | [E,,,E,,]4 [B,,,B,,]3 [^A,,,^A,,] |
[V:LH2] x8 | x8 | x8 | x8 |
[V:LH3] x8 | x8 | x8 | x8 |
[V:RH] [B,B][B,B][B,B][B,B] [B,B][B,B][B,B][B,B] | !>![B,DGB]G,G,G, G,G,G,G, | !p!G,G,G,G, G,G,G,G, | G,G,G,G, G,G,G,G, |
[V:RH2] !>![DG]4 !>![D^^F]4 | x8 | x8 | x8 |
[V:LH] [G,,,G,,]4 [D,,D,]4 | [G,,,G,,]4) z4 | ([C,,G,,]2 [D,,G,,]2 [E,,C,]2 [D,,^B,,]2 | [D,,G,,]2 [E,,G,,]2 [F,,D,]2 [E,,C,]2 |
[V:LH2] x8 | x8 | x8 | x8 |
[V:LH3] x8 | x8 | x8 | x8 |
[V:RH] G,G,G,G, G,G,G,G, | G,G,G,G, G,G,G,G, | G,G,G,G, G,G,G,G, | G,G,G,G, G,G,G,G, |
[V:RH2] x8 | x8 | x8 | x8 |
[V:LH] [E,,C,]2 [G,,D,]2 [C,E,]2 [G,,D,]2 | [G,,D,]8- | [G,,D,]2 [C,E,]2 [G,,D,]2 [E,,C,]2 | [G,,D,]2 [E,,C,]2 [D,,^B,,]2 [E,,C,]2 |
[V:LH2] x8 | x8 | x8 | x8 |
[V:LH3] x8 | x8 | x8 | x8 |
[V:RH] G,G,G,G, G,G,G,G, | G,[G,G][G,G][G,G] [G,G][G,G][G,G][G,G] | [G,G][G,G][G,G][G,G] [G,G][G,G][G,G][G,G] | [G,G][G,G][G,G][G,G] [G,G][G,G][G,G][G,G] |
[V:RH2] x8 | x8 | x4 C2 ^B,2 | x4 D2 C2- |
[V:LH] [D,,^B,,]2 [E,,C,]2 [D,,D,]2 [C,,E,]2 | [G,,D,]8) | ([C,,G,,]2 [D,,G,,]2 [E,,C,]2 [D,,^B,,]2 | [D,,G,,]2 [E,,G,,]2 [F,,D,]2 [E,,C,]2 |
[V:LH2] x8 | x8 | x8 | x8 |
[V:LH3] x8 | x8 | x8 | x8 |
[V:RH] [G,G][G,G][G,G][G,G] [G,G][G,G][G,G][G,G] | [G,G][G,G][G,G][G,G] [G,G][G,G][G,G][G,G] | !ff![B,B][B,B][B,B][B,B] [B,B][B,B][B,B][B,B] | [B,B][B,B][B,B][B,B] [B,B][B,B][B,B][B,B] |
[V:RH2] C2 D2 E2 D2 | D8 | !>![EG]4 !>![DG]4 | !>![EG]4 !>![DG]4 |
[V:LH] [E,,C,]2 [G,,D,]2 [C,E,]2 [G,,D,]2 | {G,,,}[G,,D,]8) | ([E,,,E,,]4 [B,,,B,,]4 | [E,,,E,,]4 [B,,,B,,]3 [^A,,,^A,,] |
[V:LH2] x8 | x8 | x8 | x8 |
[V:LH3] x8 | x8 | x8 | x8 |
[V:RH] [B,B][B,B][B,B][B,B] [B,B][B,B][B,B][B,B] | !sfz!!>![B,DGB]GGG GGGG | (!p![^B,^B]4 [Cc]4 | [Dcd]6 [D^Bd]2 |
[V:RH2] !>![DG]4 !>![D^^F]4 | x8 | GGGG GGGG | GGGG GGGG |
[V:LH] [G,,,G,,]4 [D,,D,]4 | [G,,,G,,]4) z4 | ([F,,G,,F,]4 [E,,E,]2 [C,,C,]2 | [G,,,G,,]6) ([G,,G,]2 |
[V:LH2] x8 | x8 | x4 G,,4 | x8 |
[V:LH3] x8 | x8 | x8 | x8 |
[V:RH] [Ede]2 [Ece]2 [Dcd]2 [D^Bd]2 | [Cc]8 | !p![^B,DG]4 [CEG]2 [^A,CG]2 | [^B,DG]2 [CEG]2 [^A,CG]2 [CEG]2 |
[V:RH2] GGGG GGGG | GGFF GGAA | G,G,G,G, G,G,G,G, | G,G,G,G, G,G,G,G, |
[V:LH] [C,G,]4 [G,,G,]4 | [A,,A,]4 [G,,G,]2 [F,,F,]2 | G,,4) [C,,G,,]4 | [G,,,G,,]2 !>![C,,G,,]6 |
[V:LH2] x8 | x8 | x8 | x8 |
[V:LH3] x8 | x8 | x8 | x8 |
[V:RH] [CEG]2 [^B,DG]2 [DFG]2 [CEG]2 | [^B,DG]8 | !p![^B,D^B]4 [Cc]4 | [Dcd]6 [D^Bd]2 |
[V:RH2] G,G,G,G, G,G,G,G, | G,G,G,G, G,G,G,G, | GGGG GGGG | GGGG GGGG |
[V:LH] [C,,G,,]2 !>![G,,,G,,]4 [C,,G,,]2 | [G,,,G,,]8 | ([F,,F,]4 [E,,G,,E,]2 [C,,C,]2 | [G,,,G,,]8) |
[V:LH2] x8 | x8 | G,,G,,G,,G,, x4 | x8 |
[V:LH3] x8 | x8 | x8 | x8 |
[V:RH] !f![Ede]2 [Ece]2 [Dcd]2 [D^Bd]2 | [GBc]4 [GAc]2 [FAc]2 | [DFG]4 [CFG]2 [CE^A]2 | [CE^A]4 [^B,DG]2) ([CEA]2 |
[V:RH2] GGGG GGGG | CCCC CCCC | G,G,G,G, G,G,G,G, | G,G,G,G, G,G,G,G, |
[V:LH] [C,,G,,]4 [G,,G,]4 | [^E,,^E,]4 [F,,F,]4 | [^B,,,^B,,]4 [C,,C,]4 | [G,,,G,,]6 [C,,G,,]2 |
[V:LH2] x8 | x8 | x8 | x8 |
[V:LH3] x8 | x8 | x8 | x8 |
[V:RH] [CE^A]4 [^B,DG]2) ([CEA]2 | [CE^A]2 [^B,DG]2) z4 || [K:Db] (!p!f3/2d/ A4 B2 | c6 d2 |
[V:RH2] G,G,G,G, G,G,G,G, | G,G,G,G, _A,A,A,A, || [K:Db] x8 | x8 |
[V:LH] [G,,,G,,]6 [C,,G,,]2 | G,,2 G,,2 _A,=F,_G,_E, || [K:Db] x2 [DF]4 x2 | [EG]6 x2 |
[V:LH2] x8 | G,,,4 x4 || [K:Db] D,A, x A, A,A,A,A, | x A,A,A, B,A,[DF]A, |
[V:LH3] x8 | x8 || [K:Db] x8 | x8 |
[V:RH] e3/2f/ g4 f2 | f3 e d3/2=d/(5:2:5(e/f/e/d/e/(5:2:5=e/f/a/=g/_g/) | f3/2d/ A4 B2 | c2) z2 z2 (!f!!>!b2- |
[V:RH2] x8 | x8 | x8 | x8 |
[V:LH] G x/ A/ B4 [DA] x | AA,GA, [DF]A,[CG]A, | x2 [DF]4 x2 | [EG]A,(A,A, B,A,) z2 |
[V:LH2] C6 x2 | C4 x4 | D,A, x A, A,A,A,A, | x8 |
[V:LH3] x A,2 A, A, A,2 A, | x8 | x8 | x8 |
[V:RH] b2 a2 g2 c2 | f2 e2 d2 B2 | (!p![EG]8 | F8) |
[V:RH2] x8 | x8 | (B,4 C4 | D4-) DD E3/2D/ |
[V:LH] z8 | z8 | z A,A,A, A,A,A,A, | A,A,A,A, A,A,A,A, |
[V:LH2] x8 | x8 | A,,8 | D,8 |
[V:LH3] x8 | x8 | x8 | x8 |
[V:RH] [EG]8 | !pp![EG]8 | [DF]8 | !fermata![A,DF]8) |]
[V:RH2] D2 C2 B2 C2 | !>!C8 | x A,A,A, A,A,A,A, | x8 |]
[V:LH] A,A,A,A, A,A,A,A, | A,A,A,A, A,A,A,A, | A, x6 x | x8 |]
[V:LH2] A,,8 | A,,8 | (D,4 A,,4 | !fermata!D,,8) |]
[V:LH3] x8 | x8 | x8 | x8 |]
`
  });

  add({
    id: 'piyano-bach-envansiyon-1',
    group: 'Zor parçalar',
    title: 'Bach · Envansiyon No. 1, Do majör (BWV 772)',
    tip: 'İki el aynı ezgiyi sırayla söyler: sağ el Do Re Mi Fa Re Mi Do Sol diye başlar, sol el yarım ölçü sonra bir oktav kalından onu yineler. 7. ölçüde önce sol el başlar. Her eli tek başına ezbere yakın öğren, sonra ikişer vuruşluk parçalarla birleştir.',
    abc: String.raw`X:1
T:Bach · Envansiyon No. 1, Do majör (BWV 772)
C:Johann Sebastian Bach (1685–1750)
M:4/4
L:1/16
Q:1/4=66
%%score {RH | LH}
V:RH clef=treble
V:LH clef=bass
K:C
% Kaynak: Mutopia Project, BWV 772 (Mutopia-2008/06/15-40), dizgi Jeff Covey, CC BY-SA 4.0; dayandığı baskı: Bach-Gesellschaft.
% Süs işaretleri (kısa tril ve mordan) kaynaktandır. Parmak numarası ve gürlük işareti kaynakta yok, eklenmedi.
% Kontrol: Mutopia MIDI dosyasıyla nota nota aynı; bağımsız bir MusicXML dizgisiyle (PDMX 5390729) 22 ölçünün 22'si aynı.
[V:RH] z CDE FDEC G2c2!pralltriller!B2c2 | dGAB cABG d2g2!pralltriller!f2g2 |
[V:LH] z8 z C,D,E, F,D,E,C, | G,2G,,2 z4 z G,A,B, CA,B,G, |
[V:RH] eagf egfa gfed cedf | edcB AcBd cBAG ^FAGB |
[V:LH] C2B,2C2D2 E2G,2A,2B,2 | C2E,2^F,2G,2 A,2B,2 C4- |
[V:RH] A2D2 !mordent!c3d BAG^F EGFA | GBAc Bdce dB/c/dg !pralltriller!B2AG |
[V:LH] CD,E,^F, G,E,F,D, G,2B,,2C,2D,2 | E,2^F,2G,2E,2 B,,3C, D,2D,,2 |
[V:RH] G2 z2 z4 z GAB cABG | !pralltriller!^F2 z2 z4 z ABc dBcA |
[V:LH] z G,,A,,B,, C,A,,B,,G,, D,2G,2^F,2G,2 | A,D,E,^F, G,E,F,D, A,2D2C2D2 |
[V:RH] B2 z2 z4 z dcB AcBd | c2 z2 z4 z edc Bd^ce |
[V:LH] G, [K:clef=treble] GFE DFEG F2E2F2D2 | [K:clef=treble] EAGF EGFA G2F2G2E2 |
[V:RH] d2^c2d2e2 f2A2=B2c2 | d2^F2^G2A2 B2c2 d4- |
[V:LH] [K:clef=treble] F_BAG FAGB AGFE DFEG | [K:clef=treble] FEDC B,DCE DCB,A, ^G,B,A,C |
[V:RH] dE^F^G AFGE edce dcBd | ca^gb aefd ^Gfed c2BA |
[V:LH] [K:clef=bass] B,2E,2 !mordent!D3E CB,A,=G, ^F,A,^G,B, | A,CB,D CEDF E2A,2E2E,2 |
[V:RH] Aagf egfa g8- | gefg afge f8- |
[V:LH] A,2A,,2 z4 z EDC B,D^CE | D8- DA,B,C DB,CA, |
[V:RH] fgfe dfeg f8- | fdef gefd e8- |
[V:LH] B,8- B,DCB, A,CB,D | C8- CG,A,_B, CA,B,G, |
[V:RH] ecde fdec defg afge | fgab c'abg c'2g2 e2dc |
[V:LH] A,2_B,2A,2G,2 F,2D2C2B,2 | A,2F2E2D2 ED,E,F, G,E,F,D, |
[V:RH] c_BAG FAGB A=BcE DcFB | !fermata!!arpeggio![EGc]16 |]
[V:LH] E,2C,2D,2E,2 F,D,E,F, G,2G,,2 | !arpeggio!!fermata![C,,C,]16 |]
`
  });

  add({
    id: 'piyano-brahms-vals-39-15',
    group: 'Zor parçalar',
    title: 'Brahms · Vals, La bemol majör (Op. 39 No. 15)',
    tip: 'Sağ el ezgiyi iki, üç sesi birlikte basarak söyler: en üstteki notayı öne çıkar. Sol elde dalgalı çizgili akorları aşağıdan yukarıya çabucak kır; kalın notadan akora sıçrayışı tek başına, bakmadan bulana kadar çalış.',
    abc: String.raw`X:1
T:Brahms · Vals, La bemol majör (Op. 39 No. 15)
C:Johannes Brahms (1833–1897) · Valsler, Op. 39
M:3/4
L:1/8
Q:1/4=108
%%score {(RH RH2) | LH}
V:RH clef=treble
V:RH2 clef=treble
V:LH clef=bass
K:Ab
% Kaynak: Mutopia Project, Op. 39 No. 15 (Mutopia-2006/07/30-794), dizgi Brian D. Rude, CC0; dayandığı baskı: R. Joseffy (1852–1915) yayını.
% Brahms'ın kendi iki elli piyano düzenlemesi. Kaynakta yalnız notalar vardı: yaylar, kısa çalma noktaları, kırık akor işaretleri ve "p"ler özgün baskıdan
% (J. Rieter-Biedermann, Leipzig, baskı no. 524; archive.org, 31761040750861) alındı. Kaynakta açık yazılmış ilk tekrar, o baskıdaki gibi dönüşle yazıldı.
% Sondan ikinci ölçünün başında alttaki iki nota baskıda bir dörtlüktür; burada bağlı iki sekizlik olarak yazıldı (ses aynıdır). 3., 18. ve 32. basılı ölçülerdeki iki onaltılık özgün baskıda küçük süs notasıdır. Gürlük çatalları, "dolce" ve "poco cresc." alınmadı.
% Kontrol: Mutopia MIDI dosyasıyla (tekrarla birlikte) nota nota aynı; özgün baskının sayfa görüntüsüyle ölçü ölçü okundu. Parmak numarası yoktur.
[V:RH] |: (!p![Ec]3 [CA]) ([CA][Ec]) | ([Ec]3 [CA]) ([CA][Ec]) | (de/d/) (.c2 .B2) | ([EAc]3 A) (A[ce]) |
[V:RH2] |: x6 | x6 | [FA]2 [EA]2 [DA]2 | x6 |
[V:LH] |: .A,,2 !arpeggio!.[E,A,C]2 !arpeggio!.[C,E,A,]2 | .A,,,2 !arpeggio!.[E,A,C]2 !arpeggio!.[C,E,A,]2 | .A,,2 !arpeggio!.[D,F,D]2 .[F,A,]2 | .A,,,2 !arpeggio!.[E,A,C]2 !arpeggio!.[C,E,A,]2 |
[V:RH] ([Acf]3 [Ac]) ([Ac]e) | ([Acf]3 [Ac]) ([Ac]e) | (gf) (.e2 .=d2) |1 [Gce]3 [EG] ([EG]c) :|
[V:RH2] x6 | x6 | [Gc]2 [Gc]2 [F=B]2 |1 x6 :|
[V:LH] F,,2 !arpeggio![F,A,CF]2 !arpeggio![A,,E,C]2 | F,,2 !arpeggio![F,A,CF]2 !arpeggio![A,,E,C]2 | E,,2 [E,G,C]2 !arpeggio![G,,F,=B,]2 |1 C,,2 [E,G,C]2 [C,E,]2 :|
[V:RH] [2 [Gce]3 [EGc] ([EGc]e) || ([EGBde]3 [EGB]) ([EGB][de]) | ([EAce]3 [Ac]) ([Ac]e) | ([Ace_ga]3 [Ace]) ([Ace][ga]) |
[V:RH2] [2 x6 || x6 | x6 | x6 |
[V:LH] [2 C,,2 [E,G,C]2 [C,E,G,]2 || E,,2 [E,G,D]2 [E,G,]2 | A,,2 [E,A,C]2 [E,A,]2 | A,,,2 [A,C_G]2 [A,C]2 |
[V:RH] ([Adfa]3 [Adf]) ([Adf]a) | ([AB=dfb]3 [Bdf]) ([Bdf]a) | (ag) (.f2 .e2) |
[V:RH2] x6 | x6 | [Bd]2 [Ad]2 [Gd]2 |
[V:LH] D,,2 [A,DF]2 [A,D]2 | [B,,,B,,]2 [A,B,=DF]2 [F,B,D]2 | E,,2 [E,B,D]2 [E,B,E]2 |
[V:RH] (!p![Ec]3 [CA]) ([CA][Ec]) | ([Ec]3 [CA]) ([CA][Ec]) | (de/d/) (.c2 .B2) | ([EAc]3 A) (A[ce]) |
[V:RH2] x6 | x6 | [FA]2 [EA]2 [DA]2 | x6 |
[V:LH] A,,2 !arpeggio![E,A,C]2 !arpeggio![C,E,A,]2 | A,,,2 !arpeggio![E,A,C]2 !arpeggio![C,E,A,]2 | A,,2 !arpeggio![D,F,D]2 [F,A,]2 | A,,,2 !arpeggio![E,A,C]2 !arpeggio![C,E,A,]2 |
[V:RH] ([Acf]3 [Ac]) ([Ac]e) | ([Acf]3 [Ac]) ([Ac]e) | (ae) (.d2 .B2) | [CEA]2 z !p![EAc] ([EAc]e) |
[V:RH2] x6 | x6 | A2 G2 [DE]2 | x6 |
[V:LH] F,,2 !arpeggio![F,A,CF]2 !arpeggio![A,,E,C]2 | F,,2 !arpeggio![F,A,CF]2 !arpeggio![A,,E,C]2 | C,,2 E,,2 [E,G,]2 | A,,2 [E,A,]2 [E,A,C]2 |
[V:RH] ([EGBde]3 [EGB]) ([EGB][de]) | ([EAce]3 [Ac]) ([Ac]e) | ([Ace_ga]3 [Ace]) ([Ace][ga]) | ([Adfa]3 [Adf]) ([Adf]a) |
[V:RH2] x6 | x6 | x6 | x6 |
[V:LH] E,,2 [E,G,D]2 [E,G,]2 | A,,2 [E,A,C]2 [E,A,]2 | A,,,2 [A,C_G]2 [A,C]2 | D,,2 [A,DF]2 [A,D]2 |
[V:RH] ([AB=dfb]3 [Bdf]) ([Bdf]a) | (ag) (.f2 .e2) |
[V:RH2] x6 | [Bd]2 [Ad]2 [Gd]2 |
[V:LH] [B,,,B,,]2 [A,B,=DF]2 [F,B,D]2 | E,,2 [E,B,D]2 [E,B,E]2 |
[V:RH] [ec']2 (3z ([CA][Ec] (3[ca][ec'][ca]) | [ec']2 (3z ([CA][Ec] (3[ca][ec'][ca]) | (d'e'/d'/) (.c'2 .b2) | [eac']2 (3z ([CA][Ec] (3[ca][ec']([fc']-) |
[V:RH2] x6 | x6 | [fa]2 [ea]2 [da]2 | x6 |
[V:LH] .A,,,2 .[E,A,C]2 .[C,E,A,]2 | .A,,,2 .[E,A,C]2 .[C,E,A,]2 | .D,,2 .[D,A,]2 .[F,A,]2 | A,,,2 [E,A,C]2 [C,E,A,]2 |
[V:RH] [fac'f']2) (3z ([CA][Ec] (3[ca][ec']([fc']-) | [fac'f']2) (3z ([CA][Ec] (3[ca][ec']([ac']-) | [a-c'-a'][ac'e']) (.d'2 .b2) | [Aca]2 z2 z2 |]
[V:RH2] x6 | x6 | x2 [dg]2 [Bd]2 | x6 |]
[V:LH] .F,,2 !arpeggio!.[F,A,C]2 !arpeggio!.[A,,E,A,]2 | F,,2 !arpeggio![F,A,C]2 !arpeggio![A,,E,A,]2 | C,,2 E,,2 [E,G,D]2 | A,,,2 [E,A,C]2 z2 |]
`
  });

  add({
    id: 'piyano-chopin-vals-69-2',
    group: 'Zor parçalar',
    title: 'Chopin · Vals, Si minör (Op. 69 No. 2)',
    tip: 'Her cümle uzatılan bir notayla başlar: o notayı tam tut, ardından gelen sekizlikleri eşit ve bağlı indir. Sol elde bas notasını dolgun, iki akoru hafif çal; bastan akora giden sıçramayı önce tek başına çalış. Si majör bölümde noktalı ritmi keskin tut, ezgi çift sese çıkınca üst sesi öne al.',
    abc: String.raw`X:1
T:Chopin · Vals, Si minör (Op. 69 No. 2)
C:Frédéric Chopin (1810–1849)
M:3/4
L:1/8
Q:1/4=152
%%score {(RH RH2) | (LH LH2)}
V:RH clef=treble
V:RH2 clef=treble
V:LH clef=bass
V:LH2 clef=bass
K:Bm
% Kaynak: Mutopia Project, Walzer h-moll Op. 69 No. 2 (Mutopia-2013/03/23-511), dizgi Roland Goretzki, CC0; dayandığı baskı: Peters, Herrmann Scholtz (1900 dolayı). Parmak numaraları bu baskınındır.
% İlk Fransız baskısıyla (Meissonnier, Paris; NIFC Humdrum dizgisi) ve Universal Edition U.E. 341 taramasıyla baştan sona karşılaştırıldı. İki yer düzeltildi: baskıdaki 3. ve 99. ölçülerin ilk sol el akorunda
% La diyez (kaynakta Do diyez); ilk baskı, Universal Edition ve ikinci dizgi böyledir. Baskı sayısı: başlangıç vuruşu sayılmaz, ikinci dolaptan sonrası bir eksik daha okunur.
% Si minör bölümlerindeki yaylar Universal Edition gibidir. Porte üstündeki vurgulu notalarda parmak numarası çizimde notanın üstüne bindiği için yazılmadı. Çatallar, pedal ve hız yazıları alınmadı.
[V:RH] (!>!!4!f2- | !p!fgfcd!1!B | !2!^A4) (!>!!4!f2- | fgfced | B4) (!>!!2!f2- |
[V:RH2] x2 | x6 | x6 | x6 | x6 |
[V:LH] z2 | B,,2 [F,B,D]2 [F,B,D]2 | C,2 [F,CE]2 [F,CE]2 | ^A,,2 [F,^A,E]2 [F,A,E]2 | B,,2 [F,B,D]2 [F,B,D]2 |
[V:LH2] x2 | x6 | x6 | x6 | x6 |
[V:RH] fg^efbd' | !sfz!.d'2) (^e2 !>!d'2-) | d'2 (=e2 !>!c'2- | c'b^a!1!g!4!f)(!2!c |
[V:RH2] x6 | x6 | x6 | x6 |
[V:LH] B,,2 [F,B,D]2 [F,B,D]2 | B,,2 [^G,B,D]2 [G,B,D]2 | B,,2 [=G,B,E]2 [G,B,E]2 | B,,2 [F,CE]2 [F,^A,E]2 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] !p!!1!d!5!gf!2!cd!1!B | !2!^A4) (!>!!4!f2- | fgfced | B4) (!>!!1!f2- |
[V:RH2] x6 | x6 | x6 | x6 |
[V:LH] B,,2 [F,B,D]2 [F,B,D]2 | C,2 [F,CE]2 [F,CE]2 | F,,2 [F,^A,E]2 [F,CE]2 | B,,2 [F,B,D]2 [F,B,D]2 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] ff'!3!c'!4!d'!2!^a!1!b) | (!4!=ag!1!Bcd!1!e) | (!5!gf!1!B!4!dcF | !4!B)(!1!^EF!4!^A!1!Bc) |
[V:RH2] x6 | x6 | x6 | x6 |
[V:LH] D,2 [F,B,D]2 [F,B,D]2 | E,2 [B,CG]2 z2 | z2 [B,D]2 [^A,E]2 | [B,D]2 B,,2 z2 |
[V:LH2] x6 | x6 | F,6 | x6 |
[V:RH] (!p!dgf!2!cd!1!B | !2!^A4) (!>!!4!f2- | fgfced | B4) (!>!!2!f2- |
[V:RH2] x6 | x6 | x6 | x6 |
[V:LH] B,,2 [F,B,D]2 [F,B,D]2 | C,2 [F,CE]2 [F,CE]2 | ^A,,2 [F,CE]2 [F,^A,E]2 | B,,2 [F,B,D]2 [F,B,D]2 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] fg^efbd' | !sfz!.d'2) (^e2 !>!d'2-) | d'2 (=e2 !>!c'2- | c'b^a!1!g!4!f)(!2!c |
[V:RH2] x6 | x6 | x6 | x6 |
[V:LH] B,,2 [F,B,D]2 [F,B,D]2 | B,,2 [^G,B,D]2 [G,B,D]2 | B,,2 [=G,B,E]2 [G,B,E]2 | B,,2 [F,CE]2 [F,^A,E]2 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] !p!!1!d!5!gf!2!cd!1!B | !2!^A4) (!>!!4!f2- | fgfced | B4) (!>!!1!f2 |
[V:RH2] x6 | x6 | x6 | x6 |
[V:LH] B,,2 [F,B,D]2 [F,B,D]2 | C,2 [F,CE]2 [F,CE]2 | F,,2 [F,^A,E]2 [F,CE]2 | B,,2 [F,B,D]2 [F,B,D]2 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] !5!f'!2!c'd'!1!^a!5!b!2!f) | (!4!=agBce!5!g) | (!4!gf!1!B!4!dcF | !3!B3) (F!4!B!3!_B) |
[V:RH2] x6 | x6 | x6 | x6 |
[V:LH] D,2 [F,B,D]2 [F,B,D]2 | E,2 [G,C]2 z2 | z2 [B,D]2 [^A,E]2 | .B,,2 .[F,D]2 !4!D,2 |
[V:LH2] x6 | x6 | F,6 | x6 |
[V:RH] |: (!^!!2!_B3 Ace) | (!5!g3 f!2!c!1!d) | (!4!f3 eBc) | (!4!e3 dc!1!B) |
[V:RH2] |: x6 | x6 | x6 | x6 |
[V:LH] |: .C,2 [G,A,E]2 [G,A,E]2 | D,2 [F,A,D]2 [F,A,D]2 | A,,2 [A,CG]2 [A,EG]2 | D,2 [A,DF]2 [A,DF]2 |
[V:LH2] |: x6 | x6 | x6 | x6 |
[V:RH] (!2!B3 Ace) | (!5!g3 f!2!c!1!d) | (!4!f3 e!1!B!3!c) | (!2!^A3 !4!c!1!G!5!c) |
[V:RH2] x6 | x6 | x6 | x4 G2 |
[V:LH] C,2 [A,EG]2 [A,EG]2 | D,2 [A,DF]2 [A,DF]2 | G,,2 [G,B,E]2 [G,B,E]2 | [F,,F,]2 [F,CE]2 [F,B,E]2 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] (!2!F3 !3!^A!4!c!1!e) | (!5!g3 f!2!c!1!d) | (!4!f3 eBc) | (!4!e3 dc!1!B) |
[V:RH2] x6 | x6 | x6 | x6 |
[V:LH] [F,,F,]2 [F,CE]2 [F,^A,E]2 | B,,2 [F,B,D]2 [F,B,D]2 | A,,2 [A,CG]2 [A,EG]2 | D,2 [A,DF]2 [A,DF]2 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] (!2!B3 Ace) | (!5!g3 f!2!c!1!d) | (!^!!3!f3 e!f!!5!f'e' | d'c'!1!=c'!3!b^a=a |
[V:RH2] x6 | x6 | x6 | x6 |
[V:LH] C,2 [A,EG]2 [A,EG]2 | D,2 [A,DF]2 [A,DF]2 | G,,2 [G,E]2 z2 | F,,2 [F,E]2 ^A,,2 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] !2!^g=g!4!f!2!cd!1!B | !2!^A2) z2 (!sfz!!5!=a2 | !4!^g!5!=g!4!f!2!ced | B2) z2 (!sfz!!5!a2 |
[V:RH2] x6 | x6 | x6 | x6 |
[V:LH] B,,2 [F,D]2 [F,D]2 | C,2 [F,CE]2 [F,CE]2 | ^A,,2 [F,CE]2 [F,CE]2 | B,,2 [F,B,D]2 [F,B,D]2 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] !4!^g!3!=g!1!^efb!5!d' | .d'2) (^e2 !>!d'2-) | d'2 (=e2 !>!c'2 | !5!=c'b^a!1!=a!4!^g=g |
[V:RH2] x6 | x6 | x6 | x6 |
[V:LH] B,,2 [F,B,D]2 [F,B,D]2 | B,,2 [^G,B,D]2 [G,B,D]2 | B,,2 [=G,B,E]2 [G,B,E]2 | B,,2 [F,^A,E]2 [F,A,E]2 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] f=f!4!edc!1!B | !2!^A4) (!>!!5!g2 | fgf!2!ced | B4) (!>!!1!f2 |
[V:RH2] x6 | x6 | x6 | x6 |
[V:LH] B,,2 [F,B,D]2 [F,B,D]2 | C,2 [F,CE]2 [F,CE]2 | ^A,,2 [F,^A,E]2 [F,CE]2 | B,,2 [F,B,D]2 [F,B,D]2 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] !f!!5!f'!2!c'!3!d'!1!^a!5!b!2!f) | (!4!=agBce!5!g) | (!4!gf!1!B!4!dcF |1 !3!B3) (F!4!B_B) :|
[V:RH2] x6 | x6 | x6 |1 x6 :|
[V:LH] D,2 [F,B,D]2 [F,B,D]2 | E,2 [G,C]2 z2 | z2 [B,D]2 [^A,E]2 |1 B,,2 [F,D]2 !4!D,2 :|
[V:LH2] x6 | x6 | F,6 |1 x6 :|
[V:RH] [2 !3!B2 z2 (F2 || [K:B] !mf!!3!dedcd!1!e) | (!3!g4 f2) | (!1!d!4!edcd!1!e) |
[V:RH2] [2 x6 || [K:B] x6 | x6 | x6 |
[V:LH] [2 [B,D]2 B,,2 z2 || [K:B] B,,2 [F,B,D]2 [F,B,D]2 | A,,2 [F,CE]2 [F,CE]2 | B,,2 [F,B,D]2 [F,B,D]2 |
[V:LH2] [2 x6 || [K:B] x6 | x6 | x6 |
[V:RH] (g4 !2!f2) | (!1!f2 .!5!d'3/2).!4!d'/ !>!d'2 | (!4!c'2 .!1!e3/2).!2!e/ !>!!3!e2 | (!2!d2 .!5!b3/2).!4!b/ !>!b2 |
[V:RH2] x6 | x6 | x6 | x6 |
[V:LH] A,,2 [F,CE]2 [F,CE]2 | B,,2 [F,B,D]2 [F,B,D]2 | F,,2 [F,A,E]2 [F,A,E]2 | B,,2 [F,B,D]2 [F,B,D]2 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] (!4!a2 .!1!c3/2).!2!c/ !>!!4!e2 | (!3!dedcd!1!e) | (!3!g4 f2) | (!1!d!4!edcd!1!e) |
[V:RH2] x6 | x6 | x6 | x6 |
[V:LH] F,,2 [F,A,E]2 [F,A,E]2 | B,,2 [F,B,D]2 [F,B,D]2 | A,,2 [F,CE]2 [F,CE]2 | B,,2 [F,B,D]2 [F,B,D]2 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] (!3!g4 f2) | (!1!d2 .!5!b3/2).!4!b/ !>!b2 | (!4!a2 .!1!c3/2).!3!c/ !>!!2!c2 | (!1!B2 .!5!g3/2).!4!g/ !>!!5!g2 |
[V:RH2] x6 | x6 | x6 | x6 |
[V:LH] A,,2 [F,CE]2 [F,CE]2 | B,,2 [F,B,D]2 [G,B,D]2 | C,2 [A,CF]2 [A,CF]2 | C,2 [G,C^E]2 [G,CE]2 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] (!4!f2 .!1!A3/2).!2!A/ !>!!5!e2 | (!mf![!2!B!4!d][ce][Bd][Fc][Bd][ce]) | ([A!5!g]4 [A!4!f]2) | ([!2!B!4!d][ce][Bd][Fc][Bd][ce]) |
[V:RH2] x6 | x6 | x6 | x6 |
[V:LH] F,,2 [F,C=E]2 [F,CE]2 | B,,2 [F,B,D]2 [F,B,D]2 | F,,2 [F,CE]2 [F,CE]2 | B,,2 [F,B,D]2 [F,B,D]2 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] ([A!5!g]4 [A!4!f]2) | ([!1!d!3!f]2 .[!2!f!5!d']3/2).[!1!f!5!d']/ !>![fd']2 | ([!1!e!4!c']2 .[!2!c!4!e]3/2).[!1!c!3!e]/ !>![!2!c!4!e]2 | ([!1!B!3!d]2 .[!2!d!5!b]3/2).[!1!d!5!b]/ !>![db]2 |
[V:RH2] x6 | x6 | x6 | x6 |
[V:LH] F,,2 [F,CE]2 [F,CE]2 | B,,2 [F,B,D]2 [F,B,D]2 | F,,2 [F,A,E]2 [F,A,E]2 | B,,2 [F,B,D]2 [F,B,D]2 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] ([!1!c!4!a]2 .[!2!A!3!c]3/2).[!2!A!4!c]/ !>![!3!c!5!e]2 | ([!2!B!4!=d][ce][Bd][Fc][Bd][ce]) | (!>![A!5!=g]4 [Af]2) | ([!2!B!4!=d][ce][Bd][Fc][Bd][ce]) |
[V:RH2] x6 | x6 | x6 | x6 |
[V:LH] F,,2 [F,CE]2 [F,CE]2 | B,,2 [F,B,=D]2 [F,B,D]2 | F,,2 [F,CE]2 [F,CE]2 | B,,2 [F,B,=D]2 [F,B,D]2 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] (!>![A!5!=g]4 [Af]2) | ([!3!=d!5!f]2 [!1!F!4!e]) z/ ([!1!F!5!e]/ [!2!B!4!d]2) | ([!3!B!5!=d]2 [!1!^E!4!c]) z/ (!1!c/ !1!B2) | !p!!2!A2 (!sfz!!5!c4- |
[V:RH2] x6 | x6 | x3 x/ ^E/- E2 | F6- |
[V:LH] F,,2 [F,CE]2 [F,CE]2 | B,,2 [F,B,=D]2 B,,2 | =G,,2 [C,^E,B,]2 [C,E,B,]2 | F,,2 [C,F,A,]2 [C,F,A,]2 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] c2 !1!F2) (!>!!4!f2- || [K:Bm] !f!fgfcd!1!B | !2!^A4) (!>!!4!f2- | fgfced |
[V:RH2] F2 x4 || [K:Bm] x6 | x6 | x6 |
[V:LH] F,,2 [F,A,=E]2 [F,A,E]2 || [K:Bm] B,,,2 [F,B,D]2 [F,B,D]2 | C,2 [F,CE]2 [F,CE]2 | ^A,,2 [F,^A,E]2 [F,A,E]2 |
[V:LH2] x6 || [K:Bm] x6 | x6 | x6 |
[V:RH] B4) (!>!!2!f2- | fg!1!^efb!5!d' | .d'2) (^e2 !>!d'2-) | d'2 (=e2 !>!c'2- |
[V:RH2] x6 | x6 | x6 | x6 |
[V:LH] B,,2 [F,B,D]2 [F,B,D]2 | B,,2 [F,B,D]2 [F,B,D]2 | B,,2 [^G,B,D]2 [G,B,D]2 | B,,2 [=G,B,E]2 [G,B,E]2 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] c'b^a!1!g!4!f)(!2!c | !p!!1!d!5!gf!2!cd!1!B | !2!^A4) (!>!!4!f2- | fgfced |
[V:RH2] x6 | x6 | x6 | x6 |
[V:LH] B,,2 [F,CE]2 [F,^A,E]2 | B,,2 [F,B,D]2 [F,B,D]2 | C,2 [F,CE]2 [F,CE]2 | F,,2 [F,^A,E]2 [F,CE]2 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] B4) (!>!!1!f2- | ff'!3!c'!4!d'!2!^a!1!b) | (!4!=agBcd!4!e) | (!5!gf!1!B!4!dcF |
[V:RH2] x6 | x6 | x6 | x6 |
[V:LH] B,,2 [F,B,D]2 [F,B,D]2 | D,2 [F,B,D]2 [F,B,D]2 | E,2 [B,CG]2 z2 | z2 [B,D]2 [^A,E]2 |
[V:LH2] x6 | x6 | x6 | F,6 |
[V:RH] !3!B3) (F!4!B!3!_B) | (!^!!2!_B3 Ace) | (!5!g3 f!2!c!1!d) | (!4!f3 eBc) |
[V:RH2] x6 | x6 | x6 | x6 |
[V:LH] .B,,2 .[F,D]2 D,2 | .C,2 [G,A,E]2 [G,A,E]2 | D,2 [F,A,D]2 [F,A,D]2 | A,,2 [A,CG]2 [A,EG]2 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] (!4!e3 dc!1!B) | (!2!B3 Ace) | (!5!g3 f!2!c!1!d) | (!4!f3 e!1!B!3!c) |
[V:RH2] x6 | x6 | x6 | x6 |
[V:LH] D,2 [A,DF]2 [A,DF]2 | C,2 [A,EG]2 [A,EG]2 | D,2 [A,DF]2 [A,DF]2 | G,,2 [G,B,E]2 [G,B,E]2 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] (!2!^A3 !4!c!1!G!5!c) | (!2!F3 !3!^A!4!c!1!e) | (!5!g3 f!2!c!1!d) | (!4!f3 eBc) |
[V:RH2] x4 G2 | x6 | x6 | x6 |
[V:LH] [F,,F,]2 [F,CE]2 [F,B,E]2 | [F,,F,]2 [F,CE]2 [F,^A,E]2 | B,,2 [F,B,D]2 [F,B,D]2 | A,,2 [A,CG]2 [A,EG]2 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] (!4!e3 dc!1!B) | (!2!B3 Ace) | (!5!g3 f!2!c!1!d) | (!^!!3!f3 e!f!!5!f'e' |
[V:RH2] x6 | x6 | x6 | x6 |
[V:LH] D,2 [A,DF]2 [A,DF]2 | C,2 [A,EG]2 [A,EG]2 | D,2 [A,DF]2 [A,DF]2 | G,,2 [G,E]2 z2 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] d'^c'!1!=c'!3!b^a=a | !2!^g=g!4!f!2!cd!1!B | !2!^A2) z2 (!sfz!!5!=a2 | !4!^g!5!=g!4!f!2!ced |
[V:RH2] x6 | x6 | x6 | x6 |
[V:LH] F,,2 [F,E]2 ^A,,2 | B,,2 [F,D]2 [F,D]2 | C,2 [F,CE]2 [F,CE]2 | ^A,,2 [F,CE]2 [F,CE]2 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] B2) z2 (!sfz!!5!a2 | !4!^g!3!=g!1!^efb!5!d' | .d'2) (^e2 !>!d'2-) | d'2 (=e2 !>!c'2 |
[V:RH2] x6 | x6 | x6 | x6 |
[V:LH] B,,2 [F,B,D]2 [F,B,D]2 | B,,2 [F,B,D]2 [F,B,D]2 | B,,2 [^G,B,D]2 [G,B,D]2 | B,,2 [=G,B,E]2 [G,B,E]2 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] !5!=c'b^a!1!=a!4!^g=g | f=f!4!edcB | !2!^A4) (!>!!5!g2 | fgf!2!ced |
[V:RH2] x6 | x6 | x6 | x6 |
[V:LH] B,,2 [F,^A,E]2 [F,A,E]2 | B,,2 [F,B,D]2 [F,B,D]2 | C,2 [F,CE]2 [F,CE]2 | ^A,,2 [F,^A,E]2 [F,CE]2 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] B4) (!>!!1!f2 | !f!!5!f'!2!c'!3!d'!1!^a!5!b!2!f) | (!4!=agBce!5!g) | (!4!gf!1!B!4!dcF |
[V:RH2] x6 | x6 | x6 | x6 |
[V:LH] B,,2 [F,B,D]2 [F,B,D]2 | D,2 [F,B,D]2 [F,B,D]2 | E,2 [G,C]2 z2 | z2 [B,D]2 [^A,E]2 |
[V:LH2] x6 | x6 | x6 | F,6 |
[V:RH] B2) z2 z2 |]
[V:RH2] x6 |]
[V:LH] [B,D]2 B,,2 z2 |]
[V:LH2] x6 |]
`
  });

  add({
    id: 'piyano-beethoven-patetik-2',
    group: 'Zor parçalar',
    title: 'Beethoven · Patetik Sonat, 2. bölüm: Adagio cantabile (Op. 13)',
    tip: 'Sağ el iki iş yapar: üst parmaklar ezgiyi bağlayarak söyler, alttakiler onaltılıkları çok daha hafif çalar. Önce yalnız ezgiyi ve bası birlikte çalış. Ezgi 51. ölçüde geri döndüğünde eşlik artık üçlemelerle akar; vuruşun hızı aynı kalır.',
    abc: String.raw`X:1
T:Beethoven · Patetik Sonat, 2. bölüm: Adagio cantabile (Op. 13)
C:Ludwig van Beethoven (1770–1827)
M:2/4
L:1/16
Q:1/4=36
%%score {(RH RH2) | (LH LH2)}
V:RH clef=bass
V:RH2 clef=bass
V:LH clef=bass
V:LH2 clef=bass
K:Ab
% Kaynak: Mutopia Project, Op. 13 2. bölüm (Mutopia-2011/10/25-295), dizgi Chris Sawer, CC0;
% dayandığı baskılar: Berners 1908 (A. Winterberger) ve Peters 1910 (Köhler ve Ruthardt; parmak numaraları).
% Baskıdaki "sf" ve "rf" burada sfz, 44. ölçüdeki "fp" f ve p olarak yazıldı; "cresc." gibi yazılar ve çatallar alınmadı. 21. ölçüdeki grupettonun alt notası Mi bekardır.
% Kontrol: Mutopia MIDI dosyasıyla nota nota; Durand 1915 baskısının Humdrum dizgisi ve üç başka dizgiyle ölçü ölçü karşılaştırıldı.
[V:RH] (!4!C4 !3!B,4 | E6 !4!D2) | (!3!C2!4!E2A2B2) | (!3!E6 !4!=E2 |
[V:RH2] !p!A,E,A,E, G,E,G,E, | A,E,A,E, !3!B,E,B,E, | A,E,B,E, CA,=DA, | G,B,G,B, G,B,G,B, |
[V:LH] (!4!A,,4 !2!D,4 | !1!C,4 !4!G,,4) | (A,,2G,,2F,,2F,2) | (!2!E,4 !4!E,,4 |
[V:LH2] x8 | x8 | x8 | x8 |
[V:RH] F4) (!2!B,3!5!C/!4!_D/) | (_E4 !4!=A,4 | D4) (.!5!C.B,._A,.G,) | ([!3!G,!5!B,]4 !4!A,2) [K:clef=treble] x2 |
[V:RH2] G,!2!B,G,!3!B, G,E,G,E, | A,E,A,E, E,C,E,C, | F,D,F,D, D,D,D,D, | (D,E,D,E,) (3.C,.E,.A, [K:clef=treble] (3.!1!C.E.A |
[V:LH] _D,,4 !1!D,4) | (!1!C,4 !2!F,,4 | !5!B,,,4 !2!E,,4) | A,,,2A,,2 A,,,2 z2 |
[V:LH2] x8 | x8 | x8 | x8 |
[V:RH] [K:clef=treble] (c4 !4!B4 | [K:clef=treble] e6 !4!d2) | [K:clef=treble] (!3!c2!4!e2a2b2) | [K:clef=treble] (!3!e6 !4!=e2 |
[V:RH2] CECE B,EB,E | EAEA E!2!BEB | EAEB AcA!2!=d | GBGB GBGB |
[V:LH] A,E,A,E, G,E,G,E, | A,E,A,E, G,E,G,E, | A,E,G,E, F,!4!A,,F,!3!A,, | (E,,!4!G,,!2!B,,!1!E, !2!G,B,G,B,) |
[V:LH2] (A,,4 D,4 | C,4 G,,4) | (A,,2G,,2F,,2)F,,2 | x8 |
[V:RH] [K:clef=treble] f4) (!4!B3!5!c/!4!d/) | [K:clef=treble] (_e4 !4!=A4 | [K:clef=treble] d4) (.!5!c.!4!B.!4!_A.!3!G) | [K:clef=treble] (!5!B4 !4!A2) z3/2 C/ |
[V:RH2] G!2!BG!3!B GEGE | AEAE ECEC | FDFD DDDD | DEDE C2 x2 |
[V:LH] (!5!D,,!3!G,,B,,!1!D, !2!G,B,G,!4!D,) | C,!2!E,!3!C,!1!E, C,F,C,F, | D,F,D,F, B,,E,B,,E, | z E,G,E, A,2 z2 |
[V:LH2] x8 | C,4 (F,,4 | B,,4 E,,4) | !5!A,,6 x2 |
[V:RH] [K:clef=treble] !5!c4- (c!4!ag!2!f) | [K:clef=treble] c'4- (c'!4!ag!2!f) | [K:clef=treble] c4- (c!4!ag!1!f) | [K:clef=treble] (!2!e2=d2-) (!turn!!3!d2!4!f3/2e/) |
[V:RH2] x8 | x8 | x8 | x8 |
[V:LH] z !3!C!2!C!1!C !2!C!1!C!2!C!1!C | [!5!=E,G,C][E,G,C][E,G,C][E,G,C] [!4!F,A,C][F,A,C][F,A,C][F,A,C] | [!5!G,B,=E][G,B,E][G,B,E][G,B,E] [!4!A,CF][A,CF][A,CF][A,CF] | [K:clef=treble] [B,FA][B,FA][B,FA][B,FA] [=B,FA][B,FA][!3!B,=DA][B,DA] |
[V:LH2] x8 | x8 | x8 | [K:clef=treble] x8 |
[V:RH] [K:clef=treble] !4!e4 (!turn!!1!F3!2!A/c/) | [K:clef=treble] ({=Bc=d}!3!c/!2!_B/)(!5!g-gf/e/ =d/c/!3!B/=A/c/B/_A/!1!F/) | [K:clef=treble] !2!E2 z [K:clef=bass] (!3!B, !1!G,!4!B,!2!G,!1!E,) | [F,A,]2[!3!F,!5!A,]2[!4!F,!5!A,]2[!3!=D,!4!F,!5!A,]2 |
[V:RH2] x8 | x8 | x8 | [K:clef=bass] (E,=D,)(D,C,) (C,=B,,)(B,,!1!_B,,) |
[V:LH] [K:clef=treble] [!4!CEG][CEG][CEG][CEG] [!2!A,E][A,E][A,E][A,E] | [K:clef=treble] z [!4!B,EG][B,EG][B,EG] z [K:clef=bass] [B,,=D,A,][B,,D,A,][B,,D,A,] | [!2!E,!1!G,]2 z2 z4 | !4!B,,,8 |
[V:LH2] x8 | x8 | [K:clef=bass] x8 | x8 |
[V:RH] x6 (!2!B,3/2!4!E/) | (!5!E=D)(!5!DC) (!5!C_C)(!5!C!3!B,) | [!4!G,!5!B,]8- | [!4!G,!5!B,]8 |
[V:RH2] [!2!B,,!4!E,!5!G,]2 x2 x2 x2 | [F,A,]4 [F,A,]4 | (!p!F,!1!_F,)(!2!F,!1!E,) (!2!E,=D,)(!2!D,!3!E,) | (E,!1!_F,)(!2!F,!1!E,) (!pp!!2!E,!1!=D,)(!2!D,!1!_D,) |
[V:LH] !2!E,,2 z (!1!B,, !2!G,,B,,G,,!3!E,,) | B,,,4 B,,4 | !3!E,,8- | E,,8 |
[V:LH2] x8 | x8 | x8 | x8 |
[V:RH] ([A,C]4 !3!B,4 | E6 !4!D2) | (!3!C2!4!E2A2B2) | (!3!E6 !4!=E2 |
[V:RH2] (!p!C,E,!3!A,!1!E,) (G,E,G,E,) | A,E,A,E, !3!B,E,B,E, | A,E,B,E, CA,=DA, | G,B,G,B, G,B,G,B, |
[V:LH] ([!1!A,,,A,,]4 !2!D,4 | !1!C,4 !4!G,,4) | (A,,2G,,2F,,2F,2) | (!2!E,4 !4!E,,4 |
[V:LH2] x8 | x8 | x8 | x8 |
[V:RH] F4) (!2!B,3!5!C/!4!_D/) | (_E4 !2!=A,4 | D4) (.!5!C.B,._A,.G,) | ([!3!G,!5!B,]4 !4!A,2) [K:clef=treble] !2!E2 |
[V:RH2] G,!2!B,G,!3!B, G,E,G,E, | A,E,A,E, E,C,E,C, | F,D,F,D, D,D,D,D, | D,E,D,E, C,2 [K:clef=treble] x2 |
[V:LH] D,,4 !1!D,4) | (!1!C,4 !2!F,,4 | B,,,4 !2!E,,4) | A,,,2A,,2 A,,,2 z2 |
[V:LH2] x8 | x8 | x8 | x8 |
[V:RH] [K:clef=treble] (!4!A2_c2!4!B2!4!A2) | [K:clef=treble] (!3!G2d2) z4 | [K:clef=treble] (A2_c2!4!B2!4!A2) | [K:clef=treble] (!5!A2!4!G2) z4 |
[V:RH2] (3!pp![_CE][CE][CE] (3[CE][CE][CE] (3[CE][CE][CE] (3[CE][CE][CE] | (3[DE][DE][DE] (3[DE][DE][DE] (3[DE][DE][DE] (3[DE][DE][DE] | (3[_CE][CE][CE] (3[CE][CE][CE] (3[CE][CE][CE] (3[CE][CE][CE] | (3[B,E][B,E][B,E] (3[B,E][B,E][B,E] (3[G,B,E][G,B,E][G,B,E] (3[G,B,E][G,B,E][G,B,E] |
[V:LH] [A,,A,]4 z4 | !2!B,2- (3B,(!3!B,=A, (3.B,)(.!2!B,._A,) (3(.!1!G,.F,.E,) | !1!A,2 z2 z4 | !3!E,2- (3E,(!2!E,=D, (3.E,)(._F,.E,) (3(._D,.!1!_C,.B,,) |
[V:LH2] x8 | x8 | x8 | x8 |
[V:RH] [K:clef=treble] (!4!A2_c2!4!B2!4!A2) | [K:clef=treble] !sfz![!5!^f-^F]2 (3[f].!4!^d.!2!=B !sfz![=b-B]2 (3[b].!4!^g.!2!=e | [K:clef=treble] !sfz![=e'-=e]2 (3[e'].!4!^c'.!3!^a .[=B=b]2 [K:clef=bass] .[^F,=A,=B,^D]2 | (3!f![!2!^G,!3!=B,!5!=E][!1!G,!2!B,][G,B,] (3!p![G,B,][G,B,][G,B,] (3[G,B,][G,B,][G,B,] (3[G,B,][G,B,][G,B,] |
[V:RH2] (3[_CE][CE][CE] (3[CE][CE][CE] (3[CE][CE][CE] (3[CE][CE][CE] | x8 | x8 | [K:clef=bass] x8 |
[V:LH] A,,2 z2 z4 | (3[!5!=A,,=B,,^D,^F,][A,,B,,D,F,][A,,B,,D,F,] (3[A,,B,,D,F,][A,,B,,D,F,][A,,B,,D,F,] (3[^G,,B,,=E,^G,][G,,B,,E,G,][G,,B,,E,G,] (3[G,,B,,E,G,][G,,B,,E,G,][G,,B,,E,G,] | (3[^C,=E,^F,^A,][C,E,F,A,][C,E,F,A,] (3[C,E,F,A,][C,E,F,A,][C,E,F,A,] (3[=B,,E,^G,=B,][B,,E,G,B,][B,,E,G,B,] (3[=B,,,B,,][B,,,B,,][B,,,B,,] | [=E,,=E,]2 z2 z4 |
[V:LH2] x8 | x8 | x8 | x8 |
[V:RH] (!4!=E2^G2!4!^F2!4!E2) | (!3!^D2=A2) z4 | (!4!=E2^G2!4!E2!3!^D2) | !4!=D6 D2 |
[V:RH2] (3!pp![^G,=B,][G,B,][G,B,] (3[G,B,][G,B,][G,B,] (3[G,B,][G,B,][G,B,] (3[G,B,][G,B,][G,B,] | (3[=A,=B,][A,B,][A,B,] (3[A,B,][A,B,][A,B,] (3[A,B,][A,B,][A,B,] (3[A,B,][A,B,][A,B,] | (3[^G,=B,][G,B,][G,B,] (3[G,B,][G,B,][G,B,] (3[G,B,][G,B,][G,B,] (3[G,B,][G,B,][G,B,] | (3[=D,_A,_C][D,A,C][D,A,C] (3[D,A,C][D,A,C][D,A,C] (3[D,A,C][D,A,C][D,A,C] (3[D,A,C][D,A,C][D,A,C] |
[V:LH] [=E,,=E,]4 z4 | !2!^F,2- (3F,(!3!F,^E, (3.F,)(.!2!F,.!1!=E,) (3(.^D,.^C,.=B,,) | !1!=E,2 z2 z4 | (3z .!5!=F,,,.!4!_A,,, (3.!3!_C,,.!2!=D,,.!1!=F,, !2!_A,,2 z2 |
[V:LH2] x8 | x8 | x8 | x8 |
[V:RH] =D6 D2 | _D6 D2 | (=C4 !3!B,4 | E6 !4!D2) |
[V:RH2] (3[=D,A,_C][D,A,C][D,A,C] (3[D,A,C][D,A,C][D,A,C] (3[D,A,C][D,A,C][D,A,C] (3[D,A,C][D,A,C][D,A,C] | (3[_D,A,_B,][D,A,B,][D,A,B,] (3[D,A,B,][D,A,B,][D,A,B,] (3[D,G,B,][D,G,B,][D,G,B,] (3[D,E,G,B,][D,E,G,B,][D,E,G,B,] | (3(!p!=C,.!2!E,).!1!E, (3(!3!A,.!2!E,).!1!E, (3(G,.E,).E, (3(G,.E,).E, | (3(A,.E,).E, (3(A,.E,).E, (3(!3!B,.E,).E, (3(B,.E,).E, |
[V:LH] (3z .!5!F,,,.!4!A,,, (3._C,,.=D,,.!1!F,, !2!A,,2 z2 | (3z .!4!_F,,.A,,._B,,2 (3z .!4!E,,.G,,.B,,2 | ([!1!A,,,A,,]4 !2!D,4 | !1!C,4 !4!G,,4) |
[V:LH2] x8 | x8 | x8 | x8 |
[V:RH] (!3!C2!4!E2A2B2) | (!3!E6 !4!=E2 | F4) (!4!B,3!5!C/!4!D/) | (E4 !4!=A,4 |
[V:RH2] (3(A,.E,).E, (3(B,.E,).E, (3(C.A,).A, (3(=D.A,).A, | (3(G,.B,).B, (3(G,.B,).B, (3(G,.B,).B, (3(G,.B,).B, | (3(G,B,)B, (3(G,!2!B,)!3!B, (3(G,E,)E, (3(G,E,)E, | (3(A,E,)E, (3(A,E,)E, (3(E,C,)C, (3(E,C,)C, |
[V:LH] (A,,2G,,2F,,2F,2) | (!2!E,4 !4!E,,4 | D,,4 !1!D,4) | (!1!C,4 !2!F,,4 |
[V:LH2] x8 | x8 | x8 | x8 |
[V:RH] D4) (3(!5!D!4!C).!3!B, (3(!4!B,_A,).G, | ([!3!G,!5!B,]4 !4!A,2) [K:clef=treble] x2 | [K:clef=treble] (c4 !4!B4 | [K:clef=treble] e6 !4!d2) |
[V:RH2] (3(F,D,)D, (3(F,D,)D, (3(G,D,)D, (3(D,D,)D, | (3(D,E,)E, (3(D,E,)E, (3.C,.E,.A, [K:clef=treble] (3.!1!C.E.A | (3(CE)E (3(CE)E (3(B,E)E (3(B,E)E | (3(EA)A (3(EA)A (3(E!3!B)!2!B (3(EB)B |
[V:LH] B,,,4 !2!E,,4) | A,,,2A,,2 A,,,2 z2 | (3(A,E,)E, (3(A,E,)E, (3(G,E,)E, (3(G,E,)E, | (3(A,E,)E, (3(A,E,)E, (3(G,E,)E, (3(G,E,)E, |
[V:LH2] x8 | x8 | (A,,4 D,4 | C,4 G,,4) |
[V:RH] [K:clef=treble] (!3!c2!4!e2a2b2) | [K:clef=treble] (!3!e6 !4!=e2 | [K:clef=treble] f4) (!2!B3!5!c/!4!d/) | [K:clef=treble] (e4 !4!=A4 |
[V:RH2] (3(EA)A (3(EB)B (3(Ac)c (3(A=d)d | (3(GB)B (3(GB)B (3(GB)B (3(GB)B | (3(GB)B (3(G!2!B)!3!B (3(GE)E (3(GE)E | (3(AE)E (3(AE)E (3(EC)C (3(EC)C |
[V:LH] (3(A,E,)E, (3(G,E,)E, (3(F,A,,)A,, (3(F,!3!A,,)!2!A,, | (3.E,,.!4!G,,.B,, (3.!1!E,.!4!G,.B, !1!E4 | (3.!5!D,,.!3!G,,.B,, (3.!1!D,.!3!G,.B, !1!D4 | (!1!C4 !3!F,4 |
[V:LH2] (A,,2G,,2F,,2)F,,2 | x8 | x8 | x8 |
[V:RH] [K:clef=treble] d4) (3(!5!d!4!c).!3!B (3(!5!B_A).G | [K:clef=treble] [CA]2 z2 z2 (!2!e3/2=e/) | [K:clef=treble] f2- (3(f_e)(.d (3.c.!3!B.A) (G/d/B/G/) | [K:clef=treble] (!turn!!2!A3/2!5!c/!1!E2) z2 ([e!4!e']3/2[=e=e']/) |
[V:RH2] (3(FD)D (3(FD)D (3(GD)D (3(DD)D | x8 | x8 | x8 |
[V:LH] !3!B,,4) (3(B,,E,)E, (3(E,,E,)E, | (3!3!A,,(!pp!.!1!E,.!2!E,) (3(.!3!E,.!2!E,.!1!E,) (3!3!E,!2!E,!1!E, (3E,E,E, | (3[E,,D,E,][E,,D,E,][E,,D,E,] (3[E,,D,E,][E,,D,E,][E,,D,E,] (3[E,,D,E,][E,,D,E,][E,,D,E,] (3[E,,D,E,][E,,D,E,][E,,D,E,] | (3[!4!A,,C,E,](.!1!E,.!2!E,) (3(.!3!E,.!2!E,.!1!E,) (3!3!E,!2!E,!1!E, (3E,E,E, |
[V:LH2] x4 E,,2E,,2 | x8 | x8 | x8 |
[V:RH] [K:clef=treble] [ff']2- (3([ff'][_e!4!_e'])(.[d!4!d'] (3.[cc'].[B!4!b].[A!4!a]) (3([!5!Gg][d!4!d'][G!5!g]) | [K:clef=treble] [A!4!a]2 z2 (3({e}!sfz!dcd) (3(fe).d | [K:clef=treble] c2 z2 (3({c}!sfz!B=AB) (3(dc).B | [K:clef=treble] x4 [K:clef=bass] (3({C}!sfz!B,=A,B,) (3(DC).B, |
[V:RH2] x8 | x8 | x4 (G4 | _A2) x2 [K:clef=bass] G,4 |
[V:LH] (3[E,,D,E,][E,,D,E,][E,,D,E,] (3[E,,D,E,][E,,D,E,][E,,D,E,] (3[E,,D,E,][E,,D,E,][E,,D,E,] (3[E,,D,E,][E,,D,E,][E,,D,E,] | [!4!A,,C,E,]2 z2 [K:clef=treble] ([!2!E!1!G]4 | [K:clef=treble] [A,A]2) z2 [K:clef=bass] ([!1!E,D]4 | [!3!A,!2!C]2) z2 ([E,,!1!D,]4 |
[V:LH2] x8 | x8 | [K:clef=treble] x8 | [K:clef=bass] x8 |
[V:RH] !pp!_A, z [C,E,!4!A,] z !fermata![A,,C,!5!A,]4 |]
[V:RH2] x8 |]
[V:LH] [!3!A,,!2!C,]) z !4!A,,, z !fermata!!5!A,,,4 |]
[V:LH2] x8 |]
`
  });

  add({
    id: 'piyano-mozart-sonat-k545-1',
    group: 'Zor parçalar',
    title: 'Mozart · Sonat, Do majör (K. 545), 1. bölüm',
    tip: 'Sol el kırık akorlarla başlar (Do Sol Mi Sol): onu ezgiden hafif tut. 5. ölçüden başlayan gamları yavaş ve eşit çalış, başparmak geçerken vurgu çıkmasın. 18. ölçüden başlayarak eller vuruş vuruş yer değiştirir: biri onaltılık çalarken öbürü uzun notada bekler.',
    abc: String.raw`X:1
T:Mozart · Sonat, Do majör (K. 545), 1. bölüm
C:Wolfgang Amadeus Mozart (1756–1791)
M:4/4
L:1/16
Q:1/4=132
%%score {RH | LH}
V:RH clef=treble
V:LH clef=treble
K:C
% Kaynak: Mutopia Project, K. 545 (Mutopia-2013/09/01-998), dizgi Alejandro Sierra, CC BY-SA 4.0; dayandığı baskı: IMSLP (adı belirtilmemiş).
% 31. ve 32. ölçülerde sol elin gamı kaynakta bir oktav tiz, ikincisinin Do diyezi de naturel yazılmış; bir baskıdaki (Carl Simon, Berlin 1913, archive.org)
% ve dört ayrı dizgideki gibi düzeltildi. Parmak numaraları ve gürlük işaretleri kaynaktandır; büyüyüp küçülen gürlük işaretleri (çatallar) alınmadı.
% Kontrol: Mutopia MIDI dosyasıyla (düzeltilen iki ölçü dışında) nota nota aynı; bir Humdrum dizgisi, DCML dizgisi ve iki MusicXML dizgisiyle ölçü ölçü karşılaştırıldı.
[V:RH] (!mp!!1!c8 !3!e4 !5!g4 | !>!!1!B6 cd c4) z4 | (!>!!3!a8 g4 c'4 | !>!!3!g4 !trill!f2ef e4) z4 |
[V:LH] (!p!!5!C2!1!G2 !3!E2G2 C2G2 E2G2) | !4!D2!1!G2 !2!F2G2 !5!C2!1!G2 !3!E2G2 | C2!1!A2 !2!F2A2 C2!1!G2 !3!E2G2 | !5!B,2!1!G2 !3!D2G2 !4!C2!1!G2 !2!E2G2 |
[V:RH] (!p!A2Bc !1!defg agfe d!4!cBA | G2AB !1!cdef gfed c!4!BAG | F2GA !1!Bcde fedc B!4!AGF | E2FG !1!ABcd edcB A!4!GFE) |
[V:LH] F4 z4 z4 [K:clef=bass] .[!4!F,C]4 | [K:clef=bass] .[E,C]4 z4 z4 .[!4!E,C]4 | [K:clef=bass] .[D,C]4 z4 z4 .[!4!D,B,]4 | [K:clef=bass] .[C,C]4 z4 z4 .[!5!C,!3!E,]4 |
[V:RH] (!p!D2EF !1!GAB^c dABc !1!defg | ab=c'b ag!3!fe fgag fed!2!=c) | (!f!!>!B2g2) .!3!e2.!1!c2 (!2!d2g2) .e2.c2 | .d4 .[Bdg]4 .!2!G4 z4 |
[V:LH] [K:clef=bass] [!2!F,!1!A,]16 | [K:clef=bass] (!3!F,6 G,2 A,6 !2!^F,2) | [K:clef=bass] (!5!G,,!4!B,,!2!D,G, !5!G,,!3!C,!2!E,G, G,,B,,D,G, G,,C,E,G, | [K:clef=bass] .G,,4) .G,4 .G,,4 z4 |
[V:RH] z16 | (!mp!d'2b2) (g6 ab a2g2) | ({/a}!trill!!3!g3.!2!^f) !3!f4 z8 | (!mp!d'2b2) (g6 ab a2g2) |
[V:LH] [K:clef=bass] (!p!!>!!2!^CDCD CDCD !>!!2!=CDCD CDCD) | [K:clef=bass] !>!!3!B,DB,D B,DB,D B,DB,D B,DB,D | [K:clef=bass] !mp!!2!CD!3!B,D !4!A,D!3!B,D CDB,D CDA,D | [K:clef=bass] B,DB,D B,DB,D B,DB,D B,DB,D |
[V:RH] ({/a}!trill!!3!g3^f) f4 z8 | !>!!5!d'4 z !5!d'!4!b!2!g !1!e4 z (!1!e!2!ge) | !>!c'4 z (c'a^f d4) z (dfd) | !>!!5!b4 z (bge c4) z (cec |
[V:LH] [K:clef=bass] CDB,D A,DB,D CDB,D CDA,D | [K:clef=treble] z (!5!B,!4!D!2!G B4) z (!5!C!4!E!2!G c4) | z (!5!A,!4!C!2!^F A4) z (!5!B,!4!D!2!F B4) | z (!5!G,!4!B,!2!E G4) z (!5!A,!4!C!2!E A4) |
[V:RH] !>!!5!a4) z (!5!a!4!^f!2!d B4) z (!5!g!3!d!2!B | !p!A8) {/B}.!3!c4 {/^d}.!3!e4 | {/^g}!>!a6 (b/a/^g/a/ !5!c'2!3!a2) (c'2a2) | (!f!!3!b2!1!g2) (!sfz!!5!d'8 c'bag) |
[V:LH] z (!5!^F,!4!A,!2!D ^F4) z (!5!G,!4!B,!2!D G4) | .[CE]2.[CE]2 .[CE]2.[CE]2 .[CE]2.[CE]2 .[CE]2.[CE]2 | .[CE]2.[CE]2 .[CE]2.[CE]2 .[CE]2.[CE]2 .[CE]2.[CE]2 | !5!D!1!B!2!GB DBGB DBGB DBGB |
[V:RH] ({/b}!trill!a16 | {ga}g4) (!2!gdg!4!b !5!d'!4!bg!4!b !5!c'!3!a!2!^f!4!a | .g4) (!2!GDG!4!B !>!d!4!BG!4!B !>!c!3!A!2!^F!4!A | .G4) .[db]4 .[B!4!g]4 z4 :|
[V:LH] Dc^Fc DcFc DcFc DcFc | [!2!G!1!B]4 z4 z4 [DAc]4 | [!2!G!1!B]4 z4 z4 [K:clef=bass] [D,A,C]4 | [K:clef=bass] [G,B,]4 [G,,G,]4 [G,,G,]4 z4 :|
[V:RH] |: .G4 (!2!gdg!3!_b !5!d'!3!bgb !5!c'!3!a!2!^f!4!a | .g4) (!2!GDG!3!_B d!3!BGB !5!c!3!A!2!^F!4!A | .G4) z4 z !2!g!4!_ba gf!4!ed | !sfz!.^c4 z4 z (!3!^c'e'd' c'_ba!3!g |
[V:LH] |: [K:clef=bass] [G,,G,]4 z4 z4 [K:clef=treble] ([DAc]4 | [!3!G!1!_B]4) z4 z4 [K:clef=bass] [D,A,C]4 | [K:clef=bass] z (!5!G,,A,,_B,, C,D,!3!E,^F, !sfz!.G,4) z4 | [K:clef=bass] z (!5!A,,B,,^C, D,E,!3!^F,^G, !sfz!.A,4) z4 |
[V:RH] !sfz!f4) (!2!d!1!Ad!4!f a!4!f!2!df !5!g!3!e!2!^c!4!e | .d4) !2!DA,D!4!F AF!2!DF !5!G!3!E^CE | z (!1!DEF !1!GAB^c !sfz!.d4) z4 | z (!1!Bcd !1!e^f^ga !sfz!.b4) z4 |
[V:LH] [K:clef=bass] [D,,D,]4 z4 z4 [K:clef=treble] ([A,EG]4 | .[!3!D!1!F]4) z4 z4 [K:clef=bass] ([A,,E,G,]4 | [K:clef=bass] .[!5!D,!4!F,]4) z4 z (!3!DFE D!1!CB,A, | [K:clef=bass] !sfz!.^G,4) z4 z (!3!G,B,A, G,!1!=F,E,D, |
[V:RH] z (!1!a!5!e'd' c'bag !sfz!.f4) z4 | z (!1!g!5!d'c' bag!3!f !sfz!.e4) z4 | z (!1!f!5!c'b agf!3!e !sfz!.d4) z4 | z (!1!e!5!ba ^gfe!3!d !sfz!.c4) z4 |
[V:LH] [K:clef=bass] !sfz!.C,4) z4 [K:clef=treble] z (!5!D!1!AG F!1!EDC | !sfz!.B,4) z4 z (!5!CGF E!1!DCB, | !sfz!.A,4) z4 z (!5!B,FE D!1!CB,A, | [K:clef=bass] !sfz!.^G,4) z4 z (!3!A,!1!CB, A,!1!=G,F,E, |
[V:RH] z !3!_Bdc BAG!3!F E!1!FGA B!1!cde | (!mp!!1!f8 !3!a4 !5!c'4 | !>!!1!e6 fg f4) z4 | (!>!!3!d'8 c'4 f'4 |
[V:LH] [K:clef=bass] !sfz!D,8) !sfz![C,G,_B,]8 | [K:clef=treble] (!p!!5!F2!1!c2 !3!A2c2 F2c2 A2c2) | !4!G2!1!c2 !2!_B2c2 !5!F2!1!c2 !3!A2c2 | F2!1!d2 !2!_B2d2 F2!1!c2 !3!A2c2 |
[V:RH] !>!!3!c'4 !trill!_b2ab a4) z4 | (!p!d2ef !1!ga_bc' d'c'ba g!4!fed | c2de !1!fga_b c'bag f!3!edc | _B2cd !1!efga _bagf !3!edc!2!B |
[V:LH] !5!E2!1!c2 !3!G2c2 !4!F2!1!c2 !2!A2c2 | _B4 z4 z4 [K:clef=bass] .[!4!_B,F]4 | [K:clef=bass] .[A,F]4 z4 z4 .[!4!A,F]4 | [K:clef=bass] .[G,F]4 z4 z4 .[!4!G,E]4 |
[V:RH] A2_Bc !1!defg agfe d!3!cBA) | .a4 z4 z4 .[c!5!a]4 | .[c!4!g]4 z4 z4 .[c!5!g]4 | .[c!4!f]4 z4 z4 .[B!5!f]4 |
[V:LH] [K:clef=bass] .[F,F]4 z4 z8 | [K:clef=bass] (!5!F,2G,A, _B,C!3!DE FE!1!DC B,!1!A,G,F, | [K:clef=bass] E,2F,G, A,!4!B,CD EDCB, !1!A,G,F,E, | [K:clef=bass] D,2E,F, G,A,!3!B,C DCB,A, !1!G,F,E,D, |
[V:RH] .[!2!c!4!e]4 z4 z4 .[ce]4 | (!5!dDEF GAB^c d!1!ABc !1!def!1!g | abc'b agfe fgag fed!2!c) | (!f!!>!B2g2) .!3!e2.!1!c2 (!2!d2g2) .e2.c2 |
[V:LH] [K:clef=bass] !5!C,2D,E, F,G,!3!A,B, CB,!1!A,G, F,!1!E,D,C, | [K:clef=bass] !p![!2!F,!1!A,]16) | [K:clef=bass] !3!F,6 G,2 A,6 !2!^F,2 | [K:clef=bass] (!5!G,,!4!B,,!2!D,G, !5!G,,!3!C,!2!E,G, G,,B,,D,G, G,,C,E,G, |
[V:RH] .d4 .[Bdg]4 .!2!G4 z4 | z16 | (!mp!g2e2) (c6 de d2c2) | ({/d}!trill!!3!c3.!2!B) !3!B4 z8 |
[V:LH] [K:clef=bass] .G,,4) .G,4 .G,,4 z4 | [K:clef=treble] (!p!!>!!2!^FGFG FGFG !>!!2!=FGFG FGFG) | !>!!3!EGEG EGEG EGEG EGEG | !mp!!2!FG!3!EG !4!DG!3!EG FGEG FGDG |
[V:RH] (!mp!g2e2) (c6 de d2c2) | ({/d}!trill!!3!c3B) B4 z8 | !>!!5!g4 z !5!g!4!e!2!c !1!A4 z (!1!A!2!cA) | !>!f4 z (fdB G4) z (gbg) |
[V:LH] EGEG EGEG EGEG EGEG | FGEG DGEG FGEG FGDG | z (!5!E,!4!G,!2!C E4) z (!5!F,!4!A,!2!C F4) | z (!5!D,!4!F,!2!B, D4) z (!5!E,!4!G,!2!B, E4) |
[V:RH] !>!!5!e'4 z (e'c'a f4) z (faf | !>!!5!d'4) z (!5!d'!4!b!2!g e4) z (!5!c'!3!g!2!e | !p!d8) {/^c}.d4 {/^c}.d4 | !p!a8 {/^g}.a4 {/^g}.a4 |
[V:LH] z (!5!C!4!E!2!A c4) z (!5!D!4!F!2!A d4) | z (!5!B,!4!D!2!G B4) z (!5!C!4!E!2!G c4) | z2 .[FA]2 .[FA]2.[FA]2 .[FA]2.[FA]2 .[FA]2.[FA]2 | [K:clef=bass] z2 .[^F,C_E]2 .[F,CE]2.[F,CE]2 .[F,CE]2.[F,CE]2 .[F,CE]2.[F,CE]2 |
[V:RH] (!f!!1!g2ab !1!c'd'e'd' c'!4!bag f!3!edc) | ({/e}!trill!d16 | {cd}.c4) (!2!c!>!Gc!4!e g!4!ec!4!e !>!f!3!dB!3!d | .c4 !2!C!>!G,C!4!E G!4!EC!4!E !>!F!3!DB,!3!D) | .C4 .[!1!e!2!g!5!c']4 !2!c4 z4 :|
[V:LH] [K:clef=bass] !5!G,E!2!CE !5!G,E!2!CE !5!G,E!2!CE !5!G,E!2!CE | [K:clef=bass] G,FB,F G,FB,F G,FB,F G,FB,F | [K:clef=bass] .[!2!C!1!E]4 z4 z4 ([G,DF]4 | [K:clef=bass] .[!3!C!1!E]4) z4 z4 ([G,,D,F,]4 | [K:clef=bass] [C,E,]4) .[C,C]4 [C,,C,]4 z4 :|
`
  });

  add({
    id: 'piyano-mozart-alla-turca',
    group: 'Zor parçalar',
    title: 'Mozart · Alla Turca (Türk Marşı, K. 331)',
    tip: 'Sol elin marş eşliği (bir bas, üç akor) hiç hızlanmamalı: önce onu tek başına, metronomla çal. La majör bölümünde sol elin üç küçük notasını vuruştan hemen önce bitir, sağ elin oktavlarında bileğini gevşek tut.',
    abc: String.raw`X:1
T:Mozart · Alla Turca (Türk Marşı, K. 331)
C:Wolfgang Amadeus Mozart (1756–1791) · La majör Sonat K. 331, 3. bölüm
M:2/4
L:1/16
Q:1/4=112
%%score {(RH RH2) | LH}
V:RH clef=treble
V:RH2 clef=treble
V:LH clef=bass
K:Am
% Kaynak: Mutopia Project, K. 331 3. bölüm (Mutopia-2015/08/13-108), dizgi Rune Zedeler ve Chris Sawer, CC0; dayandığı baskı: IMSLP'deki bir baskı (adı kaynakta yok).
% Bölümün tamamı, kapanışıyla (koda). Parmak numaraları kaynaktandır; aynı anda iki sesin üst üste gelecek ikişer numarasından alttaki alınmadı.
% Büyüyüp küçülen gürlük işaretleri (cresc., çatallar) alınmadı.
% Kontrol: Mutopia MIDI dosyasıyla iki el ayrı ayrı karşılaştırıldı, 1424 notanın tamamı aynı (MIDI'de ayrıca 190 süs notası çalınır); Humdrum dizgisiyle (craigsapp) 137 ölçünün 137'si aynı.
[V:RH] (!p!!4!BA^G!1!A | .!3!c2) z2 (!3!dcBc | .!4!e2) z2 (!4!fe^d!1!e | !4!ba^ga baga | !>!c'4) .!2!a2.!4!c'2 |
[V:RH2] x4 | x8 | x8 | x8 | x8 |
[V:LH] z4 | (!5!A,2.[CE]2) .[CE]2.[CE]2 | (A,2.[CE]2) .[CE]2.[CE]2 | .A,2.[CE]2 .A,2.[CE]2 | (A,2.[CE]2) .[CE]2.[CE]2 |
[V:RH] {ga}!>!.b2.[!2!^f!4!a]2 .[eg]2.[fa]2 | {ga}!>!.b2.[!2!^f!4!a]2 .[eg]2.[fa]2 | {ga}!>!.b2.[^f!4!a]2 .[eg]2.[!2!^d!4!f]2 | !tenuto!e4 :|
[V:RH2] x8 | x8 | x8 | x4 :|
[V:LH] !>!.E,2.[B,E]2 .[B,E]2.[B,E]2 | !>!.E,2.[B,E]2 .[B,E]2.[B,E]2 | !>!.E,2.[B,E]2 .B,,2.B,2 | !tenuto!E,4 :|
[V:RH] |: !mp!.[!1!c!3!e]2.[=d=f]2 | .[!1!e!3!g]2.[eg]2 (!4!agfe) | !>!!4!d4 .[ce]2.[=d=f]2 | .[eg]2.[eg]2 (!4!agfe) |
[V:RH2] |: x4 | x8 | (B2G2) x4 | x8 |
[V:LH] |: z4 | .C,2.C2 .E,2.E2 | G,4 z4 | .C,2.C2 .E,2.E2 |
[V:RH] !>!!tenuto![!2!B!4!d]4 .[!1!A!3!c]2.[Bd]2 | .[!1!c!3!e]2.[ce]2 (!4!fedc) | !>!!4!B4 .[Ac]2.[Bd]2 | .[ce]2.[ce]2 (fedc) |
[V:RH2] x8 | x8 | (^G2E2) x4 | x8 |
[V:LH] G,4 z4 | .A,,2.A,2 .C,2.C2 | E,4 z4 | .A,,2.A,2 .C,2.C2 |
[V:RH] !>!!tenuto![!2!^G!4!B]4 (!p!BAGA | .c2) z2 (dcBc | .e2) z2 (fe^de | ba^ga baga |
[V:RH2] x8 | x8 | x8 | x8 |
[V:LH] E,4 z4 | (A,2.[CE]2) .[CE]2.[CE]2 | (A,2.[CE]2) .[CE]2.[CE]2 | .A,2.[CE]2 .A,2.[CE]2 |
[V:RH] !sfz!c'2) z2 !p!.!2!a2.b2 | !>!.c'2.b2 .!1!a2.!2!^g2 | .a2.e2 .!4!f2.!2!d2 | !tenuto!c4 (!trill!!2!B3A/B/ |
[V:RH2] x8 | x8 | x8 | x8 |
[V:LH] (F,2.[A,^D]2) .[A,D]2.[A,D]2 | .E,2.[A,E]2 .=D,2.[F,B,]2 | .C,2.[E,A,]2 .D,2.[F,B,]2 | .[!4!E,!1!A,]2.[E,A,]2 .[!4!E,!2!^G,]2.[E,G,]2 |
[V:RH] !tenuto!A4) :: [K:A] !f!.[Aa]2.[Bb]2 | !>!!tenuto![cc']4 .[Aa]2.[Bb]2 | !>!.[cc']2.[Bb]2 .[Aa]2.[Gg]2 |
[V:RH2] x4 :: [K:A] x4 | x8 | x8 |
[V:LH] !tenuto![A,,A,]4 :: [K:A] z4 | {A,,C,E,}!>!.A,2.A,2 .A,2.A,2 | {A,,C,E,}!>!.A,2.A,2 .A,2.A,2 |
[V:RH] .[Ff]2.[Gg]2 .[Aa]2.[Bb]2 | ([G!4!g]2.[Ee]2) .[Aa]2.[Bb]2 | !>!!tenuto![cc']4 .[Aa]2.[Bb]2 | !>!.[cc']2.[Bb]2 .[Aa]2.[Gg]2 |
[V:RH2] x8 | x8 | x8 | x8 |
[V:LH] {D,,F,,A,,}!>!.D,2.D,2 {^D,,F,,A,,}!>!.^D,2.D,2 | {E,,G,,B,,}!>!.E,2.E,2 .E,2.E,2 | {A,,C,E,}!>!.A,2.A,2 .A,2.A,2 | {A,,C,E,}!>!.A,2.A,2 .A,2.A,2 |
[V:RH] .[Ff]2.[Bb]2 .[Gg]2.[Ee]2 | !tenuto![Aa]4 :: (!p!!3!c'd'c'b | aba!3!g fagf |
[V:RH2] x8 | x4 :: x4 | x8 |
[V:LH] {D,,F,,A,,}!>!.D,2.D,2 {E,,G,,B,,}!>!.E,2.E,2 | !tenuto!A,,4 :: z4 | (!5!F,2.[A,C]2) .[A,C]2.[A,C]2 |
[V:RH] ^efge !2!c^dec | !4!f!1!^efg ag!1!ab | c'^bc'b c'd'c'=b) | (aba!3!g fagf |
[V:RH2] x8 | x8 | x8 | x8 |
[V:LH] (!4!G,2.[B,C]2) .[B,C]2.[B,C]2 | (F,2.[A,C]2) .[A,C]2.[A,C]2 | (^E,2.[G,C]2) .[G,C]2.[G,C]2 | (F,2.[A,C]2) .[A,C]2.[A,C]2 |
[V:RH] =efge !2!c^dec | !3!^defd !1!^BcdB | !tenuto!c4) :: (!f!!5!e=dc=B |
[V:RH2] x8 | x8 | x4 :: x4 |
[V:LH] (G,2.[C=E]2) .[CE]2.[CE]2 | (G,2.[^DF]2) .[DF]2.[DF]2 | !tenuto![CE]4 :: z4 |
[V:RH] ABc!1!d efga) | (!>!!4!agfe) (!5!edcB | !1!ABc!1!d efga) | (!>!!3!^a2.!4!b2) (!5!edcB |
[V:RH2] x8 | x8 | x8 | x8 |
[V:LH] (A,2.[CE]2) .[CE]2.[CE]2 | .B,2.[DE]2 .G,2.[DE]2 | (A,2.[CE]2) .[CE]2.[CE]2 | (E,2.[G,D]2) .[G,D]2.[G,D]2 |
[V:RH] ABc!1!d efga) | (!>!!4!agfe) (!4!edcB | !3!ce!1!A!4!c Bd!2!G!4!B | !tenuto!A4) (!p!c'd'c'b |
[V:RH2] x8 | x8 | x8 | x8 |
[V:LH] (A,2.[CE]2) .[CE]2.[CE]2 | .B,2.[DE]2 .G,2.[DE]2 | .!1!A,2.!2!F,2 .D,2.E,2 | .A,,2.A,2 z4 |
[V:RH] abag fagf | ^efge c^dec) | (f^efg agab | !3!c'^bc'b c'bc'!2!^a |
[V:RH2] x8 | x8 | x8 | x8 |
[V:LH] (F,2.[A,C]2) .[A,C]2.[A,C]2 | (G,2.[B,C]2) .[B,C]2.[B,C]2 | (F,2.[A,C]2) .[A,C]2.[A,C]2 | (C,2.[G,C]2) .[=G,C]2.[F,C]2 |
[V:RH] (!4!d')c'd'c' d'c'd'c' | d'c'ba !2!gabg | !p!abc'!2!f ^efge | !tenuto!f4) :|
[V:RH2] x8 | x8 | x8 | x4 :|
[V:LH] (B,,2.[F,B,]2) .[F,B,]2.[F,B,]2 | (B,,2.[^G,B,]2) .[G,B,]2.[G,B,]2 | .C,2.[F,A,]2 .C,2.[G,B,]2 | !tenuto![F,A,]4 :|
[V:RH] |: !f!.[Aa]2.[Bb]2 | !>!!tenuto![cc']4 .[Aa]2.[Bb]2 | !>!.[cc']2.[Bb]2 .[Aa]2.[Gg]2 | .[Ff]2.[Gg]2 .[Aa]2.[Bb]2 |
[V:RH2] |: x4 | x8 | x8 | x8 |
[V:LH] |: z4 | {A,,C,E,}!>!.A,2.A,2 .A,2.A,2 | {A,,C,E,}!>!.A,2.A,2 .A,2.A,2 | {D,,F,,A,,}!>!.D,2.D,2 {^D,,F,,A,,}!>!.^D,2.D,2 |
[V:RH] ([G!4!g]2.[Ee]2) .[Aa]2.[Bb]2 | !>!!tenuto![cc']4 .[Aa]2.[Bb]2 | !>!.[cc']2.[Bb]2 .[Aa]2.[Gg]2 | .[Ff]2.[Bb]2 .[Gg]2.[Ee]2 |
[V:RH2] x8 | x8 | x8 | x8 |
[V:LH] {E,,G,,B,,}!>!.E,2.E,2 .E,2.E,2 | {A,,C,E,}!>!.A,2.A,2 .A,2.A,2 | {A,,C,E,}!>!.A,2.A,2 .A,2.A,2 | {D,,F,,A,,}!>!.D,2.D,2 {E,,G,,B,,}!>!.E,2.E,2 |
[V:RH] !tenuto![Aa]4 :: [K:Am] (!p!!4!BA^G!1!A | .!3!c2) z2 (!3!dcBc | .!4!e2) z2 (!4!fe^d!1!e |
[V:RH2] x4 :: [K:Am] x4 | x8 | x8 |
[V:LH] !tenuto!A,,4 :: [K:Am] z4 | (!5!A,2.[CE]2) .[CE]2.[CE]2 | (A,2.[CE]2) .[CE]2.[CE]2 |
[V:RH] !4!ba^ga baga | !>!c'4) .!2!a2.!4!c'2 | {ga}!>!.b2.[!2!^f!4!a]2 .[eg]2.[fa]2 | {ga}!>!.b2.[!2!^f!4!a]2 .[eg]2.[fa]2 |
[V:RH2] x8 | x8 | x8 | x8 |
[V:LH] .A,2.[CE]2 .A,2.[CE]2 | (A,2.[CE]2) .[CE]2.[CE]2 | !>!.E,2.[B,E]2 .[B,E]2.[B,E]2 | !>!.E,2.[B,E]2 .[B,E]2.[B,E]2 |
[V:RH] {ga}!>!.b2.[^f!4!a]2 .[eg]2.[!2!^d!4!f]2 | !tenuto!e4 :: !mp!.[!1!c!3!e]2.[=d=f]2 | .[!1!e!3!g]2.[eg]2 (!4!agfe) |
[V:RH2] x8 | x4 :: x4 | x8 |
[V:LH] !>!.E,2.[B,E]2 .B,,2.B,2 | !tenuto!E,4 :: z4 | .C,2.C2 .E,2.E2 |
[V:RH] !>!!4!d4 .[ce]2.[=d=f]2 | .[eg]2.[eg]2 (!4!agfe) | !>!!tenuto![!2!B!4!d]4 .[!1!A!3!c]2.[Bd]2 | .[!1!c!3!e]2.[ce]2 (!4!fedc) |
[V:RH2] (B2G2) x4 | x8 | x8 | x8 |
[V:LH] G,4 z4 | .C,2.C2 .E,2.E2 | G,4 z4 | .A,,2.A,2 .C,2.C2 |
[V:RH] !>!!4!B4 .[Ac]2.[Bd]2 | .[ce]2.[ce]2 (fedc) | !>!!tenuto![!2!^G!4!B]4 (!p!BAGA | .c2) z2 (dcBc |
[V:RH2] (^G2E2) x4 | x8 | x8 | x8 |
[V:LH] E,4 z4 | .A,,2.A,2 .C,2.C2 | E,4 z4 | (A,2.[CE]2) .[CE]2.[CE]2 |
[V:RH] .e2) z2 (fe^de | ba^ga baga | !sfz!c'2) z2 !p!.!2!a2.b2 | !>!.c'2.b2 .!1!a2.!2!^g2 |
[V:RH2] x8 | x8 | x8 | x8 |
[V:LH] (A,2.[CE]2) .[CE]2.[CE]2 | .A,2.[CE]2 .A,2.[CE]2 | (F,2.[A,^D]2) .[A,D]2.[A,D]2 | .E,2.[A,E]2 .=D,2.[F,B,]2 |
[V:RH] .a2.e2 .!4!f2.!2!d2 | !tenuto!c4 (!trill!!2!B3A/B/ | !tenuto!A4) :: [K:A] (!f!AaBb |
[V:RH2] x8 | x8 | x4 :: [K:A] x4 |
[V:LH] .C,2.[E,A,]2 .D,2.[F,B,]2 | .[!4!E,!1!A,]2.[E,A,]2 .[!4!E,!2!^G,]2.[E,G,]2 | !tenuto![A,,A,]4 :: [K:A] z4 |
[V:RH] !>!cc') z2 (AaBb | cc'Bb AaGg) | (FfGg AaBb | GgEe) (AaBb |
[V:RH2] x8 | x8 | x8 | x8 |
[V:LH] {A,,C,E,}!>!.A,2.A,2 .A,2.A,2 | {A,,C,E,}!>!.A,2.A,2 .A,2.A,2 | {D,,F,,A,,}!>!.D,2.D,2 {^D,,F,,A,,}!>!.^D,2.D,2 | {E,,G,,B,,}!>!.E,2.E,2 .E,2.E,2 |
[V:RH] !>!cc') z2 (AaBb | cc'Bb AaGg) | (FfBb GgEe |1 [Aa]4) :|
[V:RH2] x8 | x8 | x8 |1 x4 :|
[V:LH] {A,,C,E,}!>!.A,2.A,2 .A,2.A,2 | {A,,C,E,}!>!.A,2.A,2 .A,2.A,2 | {D,,F,,A,,}!>!.D,2.D,2 {E,,G,,B,,}!>!.E,2.E,2 |1 A,,4 :|
[V:RH] [2 !tenuto![Aa]4 c'3c' || !f!!>!c'8 | !>!c'8 | (!4!d'.c').b.c' (d'.c').bc' |
[V:RH2] [2 x4 c4 || !arpeggio![cea]4 x4 | !arpeggio![cea]4 x4 | x8 |
[V:LH] [2 {A,,C,E,}!>!.A,2.A,2 .A,2.A,2 || {A,,C,E,}!>!.A,2.A,2 .A,2.A,2 | {A,,C,E,}!>!.A,2.A,2 .A,2.A,2 | {A,,C,E,}!>!.A,2.A,2 .A,2.A,2 |
[V:RH] !>![fad']8 | {d'}.[eac']2{d'}.[eac']2 {d'}.[eac']2{d'}.[eac']2 | (!3!b6 .e'2) | !f!!>!c'8 |
[V:RH2] x8 | x8 | [eg]8 | !arpeggio![cea]4 x4 |
[V:LH] {D,,F,,A,,}!>!.D,2.D,2 .D,2.D,2 | {A,,C,E,}!>!.A,2.A,2 .A,2.A,2 | {E,,G,,B,,}!>!.E,2.E,2 .E,2.E,2 | {A,,C,E,}!>!.A,2.A,2 .A,2.A,2 |
[V:RH] !>!c'8 | (d'.c').b.c' (d'.c').bc' | !>![fad']8 | {d'}.[eac']8 |
[V:RH2] !arpeggio![cea]4 x4 | x8 | x8 | x8 |
[V:LH] {A,,C,E,}!>!.A,2.A,2 .A,2.A,2 | {A,,C,E,}!>!.A,2.A,2 .A,2.A,2 | {D,,F,,A,,}!>!.D,2.D,2 .D,2.D,2 | {A,,C,E,}!>!.A,2.A,2 .A,2.A,2 |
[V:RH] {c'}.[egb]2{c'}.[egb]2 {c'}.[egb]2{c'}.[egb]2 | !p!!tenuto!a4 {ea}.!4!c'3c' | {ea}!>!c'8 | {ea}!>!c'8 |
[V:RH2] x8 | x8 | x8 | x8 |
[V:LH] {E,,G,,B,,}!>!.E,2.E,2 .E,2.E,2 | (A,ECE A,ECE) | A,ECE A,ECE | A,ECE A,ECE |
[V:RH] (d'.c').b.c' (d'.c').bc' | !>!d'8 | {d'}.c'2{d'}.c'2 {d'}.c'2{d'}.c'2 | (!2!b6 .e'2) |
[V:RH2] x8 | x8 | x8 | x8 |
[V:LH] A,ECE A,ECE | A,FDF A,FDF | A,ECE A,ECE | E,EG,E E,EG,E |
[V:RH] !f!!>!c'8 | !>!c'8 | (d'.c').b.c' (d'.c').bc' | !>![fad']8 |
[V:RH2] !arpeggio![cea]4 x4 | !arpeggio![cea]4 x4 | x8 | x8 |
[V:LH] {A,,C,E,}!>!.A,2.A,2 .A,2.A,2 | {A,,C,E,}!>!.A,2.A,2 .A,2.A,2 | {A,,C,E,}!>!.A,2.A,2 .A,2.A,2 | {D,,F,,A,,}!>!.D,2.D,2 .D,2.D,2 |
[V:RH] {d'}.[eac']8 | {c'}.[egb]2{c'}.[egb]2 {c'}.[egb]2{c'}.[egb]2 | !tenuto![Acea]6 .[cc']2 | !tenuto![Aa]6 .[ee']2 |
[V:RH2] x8 | x8 | x8 | x8 |
[V:LH] {A,,C,E,}!>!.A,2.A,2 .A,2.A,2 | {E,,G,,B,,}!>!.E,2.E,2 .E,2.E,2 | {A,,C,E,}!>!.A,2.A,2 .A,2.A,2 | {A,,C,E,}!>!.A,2.A,2 .A,2.A,2 |
[V:RH] !tenuto![Aa]6 .[cc']2 | !f!.[Aa]2.[cc']2 .[Aa]2.[ee']2 | .[Aa]4 (!ff!.[Acea]4 | .[Acea]4) z4 |]
[V:RH2] x8 | x8 | x8 | x8 |]
[V:LH] {A,,C,E,}!>!.A,2.A,2 .A,2.A,2 | {A,,C,E,}!>!.A,2.A,2 {A,,C,E,}!>!.A,2.A,2 | .A,,4 (.[A,,C,E,A,]4 | .[A,,C,E,A,]4) z4 |]
`
  });

  add({
    id: 'piyano-bach-prelud-do-minor',
    group: 'Zor parçalar',
    title: 'Bach · Prelüd, Do minör (BWV 847)',
    tip: 'İlk 24 ölçüde iki el aynı ritimde, durmadan on altılık çalar: önce elleri ayrı, sonra birlikte, her dört notanın ilkine hafifçe yaslanarak çalış. 28. ölçüde Presto başlar, sol el sağı bir ölçü arkadan izler. 34. ölçü Adagio\'dur: orada say, hızını nota değerleri belirlesin.',
    abc: String.raw`X:1
T:Bach · Prelüd, Do minör (BWV 847)
C:Johann Sebastian Bach (1685–1750) · İyi Düzenlenmiş Klavye I
M:4/4
L:1/16
Q:1/4=116
%%score {RH | (LH LH2)}
V:RH clef=treble
V:LH clef=bass
V:LH2 clef=bass
K:Cm
% Kaynak: Mutopia Project, BWV 847 (Mutopia-2006/07/02-550), dizgi Davide Castellone, CC0; dayandığı baskı: Breitkopf & Härtel 1866 (Bach-Gesellschaft).
% 30. ölçünün sekizinci notasında sol elin La'sı kaynakta naturel; Bach-Gesellschaft metnindeki, 1893 Schirmer baskısındaki ve öbür dizgilerdeki gibi La bemol yazıldı.
% 34. ölçünün iki akorunda orta Do yarım vuruşa kısaltıldı (1893 baskısındaki gibi), çünkü sağ el aynı tuşa hemen yeniden basar; bu akorlar iki elde alttan üste kırılır, işareti yalnız sol elde çizildi. 18. ölçünün ikinci yarısındaki Si bemol
% eski elyazmalarının bir bölümünde Do'dur. Baskıda alt porteye yazılan notalardan 25-27 ve 35-37. ölçülerin gezinen sesi sağ elin, uzun basları sol elindir.
% Tempo değişiklikleri çizilmedi: 28. ölçü Presto, 34. ölçü Adagio, 35. ölçü Allegro. Füg alınmadı.
% Kontrol: Mutopia MIDI dosyasıyla (düzeltilen nota dışında) nota nota aynı; Bach-Gesellschaft baskısına dayanan Humdrum dizgisiyle (CCARH) ve iki MusicXML dizgisiyle karşılaştırıldı.
[V:RH] cEDE CEDE cEDE CEDE | AF=EF CFEF AFEF CFEF |
[V:LH] C,G,F,G, E,G,F,G, C,G,F,G, E,G,F,G, | C,A,G,A, F,A,G,A, C,A,G,A, F,A,G,A, |
[V:LH2] x16 | x16 |
[V:RH] =BFEF DFEF BFEF DFEF | cGFG EGFG cGFG EGFG |
[V:LH] C,A,G,A, F,A,G,A, C,A,G,A, F,A,G,A, | C,E,D,E, G,E,D,E, C,E,D,E, G,E,D,E, |
[V:LH2] x16 | x16 |
[V:RH] eAGA EAGA eAGA EAGA | d^F=EF DFEF dFEF DFEF |
[V:LH] C,CB,C A,CB,C C,CB,C A,CB,C | C,=A,G,A, ^F,A,G,A, C,A,G,A, F,A,G,A, |
[V:LH2] x16 | x16 |
[V:RH] dG^FG DGFG dGFG DGFG | c=EDE CEDE cEDE CEDE |
[V:LH] B,,B,=A,B, G,B,A,B, B,,B,A,B, G,B,A,B, | B,,G,F,G, =E,G,F,G, B,,G,F,G, E,G,F,G, |
[V:LH2] x16 | x16 |
[V:RH] cF=EF CFEF cFEF CFEF | BFEF DFEF BFEF DFEF |
[V:LH] A,,A,G,A, F,A,G,A, A,,A,G,A, F,A,G,A, | A,,D,C,D, F,D,C,D, A,,D,C,D, F,D,C,D, |
[V:LH2] x16 | x16 |
[V:RH] BGFG EGFG BGFG EGFG | AGFG EGFG AGFG EGFG |
[V:LH] G,,E,D,E, G,E,D,E, G,,E,D,E, G,E,D,E, | C,E,D,E, A,E,D,E, C,E,D,E, A,E,D,E, |
[V:LH2] x16 | x16 |
[V:RH] ADCD B,DCD ADCD B,DCD | GB,A,B, EB,A,B, GB,A,B, EB,A,B, |
[V:LH] D,F,E,F, A,F,E,F, D,F,E,F, A,F,E,F, | E,G,F,G, A,G,F,G, E,G,F,G, A,G,F,G, |
[V:LH2] x16 | x16 |
[V:RH] FCB,C =A,CB,C FCB,C A,CB,C | FDCD =B,DCD FDCD B,DCD |
[V:LH] E,=A,G,A, F,A,G,A, E,A,G,A, F,A,G,A, | D,F,E,F, A,F,E,F, D,F,E,F, A,F,E,F, |
[V:LH2] x16 | x16 |
[V:RH] FDCD =B,DCD FDCD B,DCD | EC=B,C G,CB,C ECB,C G,CB,C |
[V:LH] C,F,=E,F, A,F,E,F, C,F,E,F, A,F,E,F, | C,E,D,E, F,E,D,E, B,,E,D,E, F,E,D,E, |
[V:LH2] x16 | x16 |
[V:RH] F,EDE FEDE F,EDE FEDE | ^F,C=B,C ECB,C F,CB,C ECB,C |
[V:LH] A,,C,=B,,C, D,C,B,,C, A,,C,B,,C, D,C,B,,C, | =A,,E,D,E, C,E,D,E, A,,E,D,E, C,E,D,E, |
[V:LH2] x16 | x16 |
[V:RH] EC=B,C G,CB,C ECB,C G,CB,C | ^FC=B,C =A,CB,C FCB,C A,CB,C |
[V:LH] G,,E,D,E, F,E,D,E, G,,E,D,E, F,E,D,E, | G,,E,D,E, C,E,D,E, G,,E,D,E, C,E,D,E, |
[V:LH2] x16 | x16 |
[V:RH] GC=B,C DCB,C GCB,C DCB,C | AC=B,C DCB,C ACB,C DCB,C |
[V:LH] G,,E,D,E, F,E,D,E, G,,E,D,E, F,E,D,E, | G,,E,D,E, F,E,D,E, G,,E,D,E, F,E,D,E, |
[V:LH2] x16 | x16 |
[V:RH] z3 [K:clef=bass] F, A,F,=E,F, =B,F,DB, A,F,E,F, | [K:clef=bass] z3 G, CG,^F,G, [K:clef=treble] ECGE CA,G,A, |
[V:LH] G,,=B,,D, z z4 z8 | G,,C,E, z z4 z8 |
[V:LH2] x16 | x16 |
[V:RH] z3 C EC=B,C ^FC=AF ECB,C |
[V:LH] G,,=A,,^F, z z4 z8 |
[V:LH2] x16 |
[V:RH] z dcd ec=Bc =AcBc dBAB | G=B=AB c=AGA ^FAGA =BGFG |
[V:LH] G,,16- | G,,DCD EC=B,C =A,CB,C DB,A,B, |
[V:LH2] x16 | x16 |
[V:RH] Dgfg afef dfef gede | cede fdcd =Bdcd ecBc |
[V:LH] G,=B,=A,B, C_A,G,A, F,=A,G,A, B,G,F,G, | E, [K:clef=treble] GFG AFEF DFEF GEDE |
[V:LH2] x16 | x16 |
[V:RH] Gc=Bc Afef Gede Fdcd | Ec=Bc AFEF GEDE FDCD |
[V:LH] [K:clef=treble] CEDE FDCD EC=B,C DB,=A,B, | [K:clef=treble] CEDE [K:clef=bass] F,DCD E,C=B,C D,B,=A,B, |
[V:LH2] x16 | x16 |
[V:RH] [=E-C]2[E]/C/D/E/ F/4G/4A/4B/4c/4B/4A/4G/4FG/=E/ !mordent![F-C]2[F]/G/F/E/ F/G/A/G/F/4_E/4D/4E/4F/4D/4E/4F/4 |
[V:LH] !arpeggio![C,G,B,]4 z4 !arpeggio![C,F,A,]4 z4 |
[V:LH2] x16 |
[V:RH] [K:clef=bass] =B,3D, F,A,G,F, B,F,DF, B,A,G,F, |
[V:LH] z x =B,,2- B,,4- B,,8 |
[V:LH2] x C,,3- C,,4- C,,8 |
[V:RH] [K:clef=bass] =E,_DB,G, CA,F,A, G,B,G,E, A,F,=D,F, | [K:clef=bass] =E,G,E,C, F,D,=B,,D, z3 D, E,G,_B,G, |
[V:LH] z16 | z8 x G,,C,2- C,4- |
[V:LH2] x16 | x8 C,,8- |
[V:RH] [K:clef=bass] A, [K:clef=treble] CFD FAc=B cGFD !fermata!=E4 |]
[V:LH] C,16 |]
[V:LH2] C,,16 |]
`
  });

  add({
    id: 'piyano-grieg-dag-krali',
    group: 'Zor parçalar',
    title: 'Grieg · Dağ Kralının Salonunda (Op. 46 No. 4)',
    tip: 'Aynı ezgi pesten başlar, giderek gürleşir: ilk 25 ölçüde iki el de Fa anahtarındadır, notalar kısa ve çok hafiftir. 26–41. ölçülerde sol elin sıçramasını, 42–47. ölçülerde üçlemelerini ayrı çalış. 50. ölçüden sonra sağ el çok tize çıkar; en rahat çaldığın hızı bu bölüme göre seç.',
    abc: String.raw`X:1
T:Grieg · Dağ Kralının Salonunda (Op. 46 No. 4)
C:Edvard Grieg (1843–1907)
M:4/4
L:1/8
Q:1/4=138
%%score {(RH RH2) | LH}
V:RH clef=bass
V:RH2 clef=bass
V:LH clef=bass
K:Bm
% Kaynak: Mutopia-2013/12/07-1888; baskı The University Society, 1918; dizgi Coyau, CC0. Grieg’in kendi piyano uyarlaması, bütünü.
% G. Schirmer 1900 baskısıyla (archive.org) ve ikinci bir dizgiyle (MuseScore 6333927, PDMX arşivi, CC0) karşılaştırıldı. İkisi de aynı şeyi yazdığı için
% düzeltilen ölçüler: sağ el 25, 27, 43, 45, 60, 64, 65, 68; sol el 25, 31, 57, 69, 75, 79, 81. Sol elin 47. ölçüsü yalnız 1900 baskısına göre düzeltildi (ikinci dizgide 42–47. ölçülerin sol eli sadeleştirilmiş).
% Pedal işaretleri ve sekizli (8va) çizgisi alınmadı; tiz notalar gerçek yüksekliğinde yazıldı. Hızlanma yazıları (34, 50 ve 58. ölçüler) alınmadı. Kaynakta parmak numarası yok.
% Kontrol: iki dizgi programla, 1900 baskısı gözle nota nota.
[V:RH] !pp!!fermata!!>![F,F]8 | .B,,,.C,,.D,,.E,, !>!.F,,.D,, .F,,2 | !>!.^E,,.C,, .E,,2 !>!.=E,,.=C,, .E,,2 | .B,,,.C,,.D,,.E,, !>!.F,,.D,,.F,,.B,, | .A,,.F,,.D,,.F,, !>!A,,4 |
[V:RH2] x8 | x8 | x8 | x8 | x8 |
[V:LH] z8 | .B,,,,2 .F,,,2 .B,,,,2 .F,,,2 | .B,,,,2 .F,,,2 .B,,,,2 .F,,,2 | .B,,,,2 .F,,,2 .B,,,,2 .F,,,2 | .D,,,2 .A,,,2 .D,,,2 .A,,,2 |
[V:RH] .B,,.C,.D,.E, !>!.F,.D, .F,2 | !>!.^E,.C, .E,2 !>!.=E,.=C, .E,2 | .B,,.C,.D,.E, !>!.F,.D,.F,.B, | .A,.F,.D,.F, !>![A,,A,]4 |
[V:RH2] x8 | x8 | x8 | x8 |
[V:LH] .B,,,,2 .F,,,2 .B,,,,2 .F,,,2 | .B,,,,2 .F,,,2 .B,,,,2 .F,,,2 | .B,,,,2 .F,,,2 .B,,,,2 .F,,,2 | .D,,,2 .A,,,2 .D,,,2 .A,,,2 |
[V:RH] .F,,.^G,,.^A,,.B,, !>!.C,.A,, .C,2 | !>!.D,.^A,, .D,2 !>!.C,.A,, .C,2 | .F,,.^G,,.^A,,.B,, !>!.C,.A,, .C,2 | !>!.D,.^A,, .D,2 !>!C,4 |
[V:RH2] x8 | x8 | x8 | x8 |
[V:LH] .F,,,2 .C,,2 .F,,,2 .C,,2 | .D,,,2 .^A,,,2 .F,,,2 .C,,2 | .F,,,2 .C,,2 .F,,,2 .C,,2 | .D,,,2 .^A,,,2 .F,,,2 .C,,2 |
[V:RH] .F,.^G,.^A,.B, !>!.C.A, .C2 | !>!.D.^A, .D2 !>!.C.A, .C2 | .F,.^G,.^A,.B, !>!.C.A, .C2 | !>!.D.^A, .D2 !>![C,C]4 |
[V:RH2] x8 | x8 | x8 | x8 |
[V:LH] .F,,,2 .C,,2 .F,,,2 .C,,2 | .D,,,2 .^A,,,2 .F,,,2 .C,,2 | .F,,,2 .C,,2 .F,,,2 .C,,2 | .D,,,2 .^A,,,2 .F,,,2 .C,,2 |
[V:RH] .B,,,.C,,.D,,.E,, !>!.F,,.D,, .F,,2 | !>!.^E,,.C,, .E,,2 !>!.=E,,.=C,, .E,,2 | .B,,,.C,,.D,,.E,, !>!.F,,.D,,.F,,.B,, | .A,,.F,,.D,,.F,, !>!A,,4 |
[V:RH2] x8 | x8 | x8 | x8 |
[V:LH] .B,,,,2 .F,,,2 .B,,,,2 .F,,,2 | .B,,,,2 .F,,,2 .B,,,,2 .F,,,2 | .B,,,,2 .F,,,2 .B,,,,2 .F,,,2 | .D,,,2 .A,,,2 .D,,,2 .A,,,2 |
[V:RH] .B,,.C,.D,.E, !>!.F,.D, .F,2 | !>!.^E,.C, .E,2 !>!.=E,.=C, .E,2 | .B,,.C,.D,.E, !>!.F,.D,.F,.B, | .F,.D,.F,.B, !>!B,,4 |
[V:RH2] x8 | x8 | x8 | x8 | [K:clef=treble]
[V:LH] .B,,,,2 .F,,,2 .B,,,,2 .F,,,2 | .B,,,,2 .F,,,2 .B,,,,2 .F,,,2 | .B,,,,2 .B,,,2 .A,,,2 .G,,,2 | .F,,,2 .E,,,2 .D,,,2 .C,,,2 |
[V:RH] [K:clef=treble] !p!.B,.C.[F,D].E !>!.F.D .[F,F]2 | [K:clef=treble] !>!.^E.C .[F,E]2 !>!.=E.=C .[F,E]2 | [K:clef=treble] .B,.C.[F,D].E .F.D.F.B | [K:clef=treble] .A.F.[A,D].F !>!A4 |
[V:RH2] x8 | x8 | x8 | x6 [A,D]2 |
[V:LH] B,,,,2 ([F,,D,]/^E,,/F,,) .B,,,2 ([F,,D,]/E,,/F,,) | .B,,,2 ([F,,C,]/^E,,/F,,) .B,,,2 ([F,,=C,]/E,,/F,,) | .B,,,2 ([F,,D,]/^E,,/F,,) .B,,,2 ([F,,D,]/E,,/F,,) | .D,,2 ([A,,F,]/^G,,/A,,) .D,,2 ([A,,F,]/G,,/A,,) |
[V:RH] [K:clef=treble] .B.c.d.e !>!.f.d .f2 | [K:clef=treble] !>!.^e.c .e2 !>!.=e.=c .e2 | [K:clef=treble] .B.c.d.e .f.d.f.b | [K:clef=treble] .a.f.d.f !>!a4 |
[V:RH2] x2 F2 x2 F2 | x2 F2 x2 F2 | x2 F2 x4 | x2 A2 x2 [Ad]2 |
[V:LH] .B,,,2 ([F,,D,]/^E,,/F,,) .B,,,2 ([F,,D,]/E,,/F,,) | .B,,,2 ([F,,C,]/^E,,/F,,) .B,,,2 ([F,,=C,]/E,,/F,,) | .B,,,2 ([F,,D,]/^E,,/F,,) .B,,,2 ([F,,D,]/E,,/F,,) | .D,,2 ([A,,F,]/^G,,/A,,) .D,,2 ([A,,F,]/G,,/A,,) |
[V:RH] [K:clef=treble] .F.^G.^A.B !>!.c.A .c2 | [K:clef=treble] !>!.d.^A .d2 !>!.c.A .c2 | [K:clef=treble] .F.^G.^A.B !>!.c.A .c2 | [K:clef=treble] !>!.d.^A .d2 !>!c4 |
[V:RH2] x2 F2 x2 [F^A]2 | x2 [F^A]2 x2 [FA]2 | x2 F2 x2 [F^A]2 | x2 [F^A]2 x2 [FA]2 |
[V:LH] .F,,2 ([C,^A,]/^B,,/C,) .F,,2 ([C,A,]/B,,/C,) | !>!.D,,2 ([D,^A,]/C,/D,) .F,,2 ([C,A,]/^B,,/C,) | .F,,2 ([C,^A,]/^B,,/C,) .F,,2 ([C,A,]/B,,/C,) | !>!.D,,2 ([D,^A,]/C,/D,) .F,,2 ([C,A,]/^B,,/C,) |
[V:RH] [K:clef=treble] .f.^g.[f^a].b !>!.c'.a .[fac']2 | [K:clef=treble] !>!.d'.^a .[fad']2 !>!.c'.a .[fac']2 | [K:clef=treble] .f.^g.[f^a].b !>!.c'.a .[fac']2 | [K:clef=treble] !>!.d'.^a .[fad']2 c'4 |
[V:RH2] x8 | x8 | x8 | x6 [f^a]2 |
[V:LH] .F,,2 ([C,^A,]/^B,,/C,) .F,,2 ([C,A,]/B,,/C,) | !>!.D,,2 ([D,^A,]/C,/D,) .F,,2 ([C,A,]/^B,,/C,) | .F,,2 ([C,^A,]/^B,,/C,) .F,,2 ([C,A,]/B,,/C,) | !>!.D,,2 ([D,^A,]/C,/D,) .F,,2 ([C,A,]/^B,,/C,) |
[V:RH] [K:clef=treble] !mf!.B,.C.[F,D].E !>!.F.D .[F,F]2 | [K:clef=treble] !>!.^E.C .[F,E]2 !>!.=E.=C .[F,E]2 | [K:clef=treble] .B,.C.[F,D].E .F.D.[B,F].B | [K:clef=treble] .A.F.[A,D].F !>!A4 |
[V:RH2] x8 | x8 | x8 | x6 [A,D]2 |
[V:LH] (3B,,,^E,,F,,(3D,E,,F,, (3B,,,E,,F,,(3D,E,,F,, | (3B,,,^E,,F,,(3C,E,,F,, (3B,,,E,,F,,(3=C,E,,F,, | (3B,,,^E,,F,,(3D,E,,F,, (3B,,,E,,F,,(3D,E,,F,, | (3D,,^G,,A,,(3F,G,,A,, (3D,,G,,A,,(3F,G,,A,, |
[V:RH] [K:clef=treble] .B.c.d.e !>!.f.d .f2 | [K:clef=treble] !>!.^e.c .e2 .=e.=c .e2 | [K:clef=treble] !<(!.B.c.d.e .f.d.f.b | [K:clef=treble] .f.d!<)!.f.b !>!B4 |
[V:RH2] x2 F2 x2 F2 | x2 F2 x2 F2 | x6 [Bd]2 | x2 [Bd]2 x4 |
[V:LH] (3B,,,^E,,F,,(3D,E,,F,, (3B,,,E,,F,,(3D,E,,F,, | (3B,,,^E,,F,,(3C,E,,F,, (3B,,,E,,F,,(3=C,E,,F,, | (3B,,,^E,,F,, .[B,,B,]2 .[A,,B,,A,]2 .[G,,B,,G,]2 | [F,,B,,F,]2 !>![E,,B,,E,]2 !>![D,,B,,D,]2 !>![C,,B,,C,]2 |
[V:RH] [K:clef=treble] !ff!.b.c'.d'.e' f'.d' .f'2 | [K:clef=treble] !>!.^e'.c' .e'2 !>!.=e'.=c' .e'2 | [K:clef=treble] .b.c'.d'.e' .f'.d'.f'.b' | [K:clef=treble] .a'.f'.d'.f' a'4 |
[V:RH2] !>!b4 !>!b4 | b4 b4 | b4 b4 | [ad']4 !>![ad']4 |
[V:LH] !>![B,,,B,,].A,,.G,,.F,, !>![B,,,B,,].A,,.G,,.F,, | !>![B,,,B,,].A,,.G,,.F,, !>![B,,,B,,].A,,.G,,.F,, | !>![B,,,B,,].A,,.G,,.F,, !>![B,,,B,,].A,,.G,,.F,, | !>![D,,D,].C,.B,,.A,, !>![D,,D,].C,.B,,.A,, |
[V:RH] [K:clef=treble] b.c'.d'.e' f'.d' .f'2 | [K:clef=treble] !>!^e'.c' .e'2 !>!=e'.=c' .e'2 | [K:clef=treble] .b.c'.d'.e' .f'.d'.f'.b' | [K:clef=treble] .a'.f'.d'.f' a'4 |
[V:RH2] !>!b4 !>!b4 | b4 b4 | b4 b4 | [ad']4 !>![ad']4 |
[V:LH] !>![B,,,B,,].A,,.G,,.F,, !>![B,,,B,,].A,,.G,,.F,, | !>![B,,,B,,].A,,.G,,.F,, !>![B,,,B,,].A,,.G,,.F,, | !>![B,,,B,,].A,,.G,,.F,, !>![B,,,B,,].A,,.G,,.F,, | !>![D,,D,].C,.B,,.A,, !>![D,,D,].C,.B,,.A,, |
[V:RH] [K:clef=treble] .f'.^g'.^a'.b' c''.a' c''2 | [K:clef=treble] !>![d'f'd''].^a' !>![d'f'd'']2 !>![c'f'c''].a' !>![c'f'c'']2 | [K:clef=treble] .f'.[f'^g'].[f'^a'].[f'b'] !>![c'f'c''].[c'f'a'] !>![c'f'c'']2 | [K:clef=treble] !>![d'f'd''].[d'f'^a'] !>![d'f'd'']2 !>![c'f'c'']4 |
[V:RH2] f'4 !>![c'f']2 !>![c'f']2 | x8 | x8 | x8 |
[V:LH] !>![F,,F,].E,.D,.C, !>![F,,F,].E,.D,.C, | !>![D,,D,].C,.D,.E, !>![F,,F,].E,.D,.C, | !>![F,,F,].E,.D,.C, !>![F,,F,].E,.D,.C, | !>![D,,D,].C,.D,.E, !>![F,,F,].E,.D,.C, |
[V:RH] [K:clef=treble] .f'.^g'.^a'.b' c''.a' c''2 | [K:clef=treble] [^d'f'^d''].^a' !>![d'f'd'']2 !>![c'f'c''].a' !>![c'f'c'']2 | [K:clef=treble] .f'.[f'^g'].[f'^a'].[f'b'] !>![c'f'c''].[c'f'a'] !>![c'f'c'']2 | [K:clef=treble] !>![^d'f'^d''].[d'f'^a'] !>![d'f'd'']2 !>![c'f'c'']4 |
[V:RH2] f'4 !>![c'f']2 !>![c'f']2 | x8 | x8 | x8 |
[V:LH] !>![F,,F,].^E,.^D,.C, !>![F,,F,].E,.D,.C, | !>![^D,,^D,].C,.D,.^E, !>![F,,F,].E,.D,.C, | !>![F,,F,].^E,.^D,.C, !>![F,,F,].E,.D,.C, | !>![^D,,^D,].C,.D,.^E, !>![F,,F,].E,.D,.C, |
[V:RH] [K:clef=treble] .b.c'.d'.e' f'.d' !>!f'2 | [K:clef=treble] !>!^e'.c' .e'2 !>!=e'.=c' .e'2 | [K:clef=treble] .b.c'.d'.e' .f'.d'.f'.b' | [K:clef=treble] .a'.f'.d'.f' a'4 |
[V:RH2] b4 !>!b4 | b4 b4 | b4 b4 | [ad']4 !>![ad']4 |
[V:LH] !>![B,,,B,,].A,,.G,,.F,, !>![B,,,B,,].A,,.G,,.F,, | !>![B,,,B,,].A,,.G,,.F,, !>![B,,,B,,].A,,.G,,.F,, | !>![B,,,B,,].A,,.G,,.F,, !>![B,,,B,,].A,,.G,,.F,, | !>![D,,D,].C,.B,,.A,, !>![D,,D,].C,.B,,.A,, |
[V:RH] [K:clef=treble] .b.[bc'].[bd'].[be'] !>![bf'].[bd'] .[bd'f']2 | [K:clef=treble] !>![b^e'].[bc'] .[bc'e']2 !>![b=e'].[b=c'] .[bc'e']2 | [K:clef=treble] .b.[bc'].[bd'].[be'] .[bf'].[bd'].[bf'].[bb'] | [K:clef=treble] .[bf'].[bd'].[bf'].[bb'] !>!b4 |
[V:RH2] x8 | x8 | x8 | x8 |
[V:LH] !>![B,,,B,,].A,,.G,,.F,, !>![B,,,B,,].A,,.G,,.F,, | !>![B,,,B,,].A,,.G,,.F,, !>![B,,,B,,].A,,.G,,.F,, | !>![B,,,B,,].A,,.G,,.F,, !>![B,,,B,,].A,,.G,,.F,, | !>![B,,,B,,].A,,.G,,.F,, !>![B,,,B,,].A,,.G,,.F,, |
[V:RH] [K:clef=treble] z2 {^g'a'^a'}!sfz!.[d'b']2 z4 | [K:clef=treble] z2 {^g'a'^a'}!sfz!.[d'b']2 z4 | [K:clef=treble] .B.c.d.e .f.d.f.b | [K:clef=treble] .^a.f.a.c' !>!b4 |
[V:RH2] x8 | x8 | x8 | x8 |
[V:LH] !>![B,,,B,,]2 .[D,^E,^G,B,]2 z4 | !>![B,,,B,,]2 .[D,F,B,]2 z4 | !>![G,,G,]2 [D,G,B,]2 !>![F,,F,]2 [D,F,B,]2 | !>![F,,,F,,]2 [C,F,^A,]2 !>![B,,,B,,]2 [D,F,B,]2 |
[V:RH] [K:clef=treble] z2 {^g'a'^a'}!sfz!.[d'b']2 z4 | [K:clef=treble] z2 {^g'a'^a'}!sfz!.[d'b']2 z4 | [K:clef=treble] .b.c'.d'.e' .f'.d'.f'.b' | [K:clef=treble] .^a'.f'.a'.c'' !>!b'4 |
[V:RH2] x8 | x8 | x8 | x8 |
[V:LH] !>![B,,,B,,]2 .[D,^E,^G,B,]2 z4 | !>![B,,,B,,]2 .[D,F,B,]2 z4 | !>![G,,G,]2 [D,G,B,]2 !>![F,,F,]2 [D,F,B,]2 | !>![F,,,F,,]2 [E,F,^A,C]2 !>![B,,,B,,]2 [D,F,B,]2 |
[V:RH] [K:clef=treble] z2 {^g'a'^a'}!sfz!.[d'b']2 z4 | [K:clef=treble] z2 {^g'a'^a'}!sfz!.[d'b']2 z4 | [K:clef=treble] z2 {^g'a'^a'}!pp!.[d'b']2 {^g'=a'^a'}.[d'b']2 {^g'=a'^a'}.[d'b']2 | [K:clef=treble] {^g'a'^a'}!<(!.[d'b']2 {^g'=a'^a'}.[d'b']2 {^g'=a'^a'}.[d'b']2 {^g'=a'^a'}!<)!.[d'b']2 |
[V:RH2] x8 | x8 | x8 | x8 |
[V:LH] !>![B,,,B,,]2 .[D,^E,^G,B,]2 z4 | !>![B,,,B,,]2 .[D,^E,^G,B,]2 z4 | !>![B,,,B,,]2 .[D,^E,^G,B,]2 .[D,E,G,B,]2 .[D,E,G,B,]2 | .[D,^E,^G,B,]2 .[D,E,G,B,]2 .[D,E,G,B,]2 .[D,E,G,B,]2 |
[V:RH] z8 | z8 | [K:clef=treble] z2 {^g'a'^a'}.[d'b']2 z4 |]
[V:RH2] x8 | x8 | x8 |]
[V:LH] z4 !p!B,,,/B,,/B,,,/B,,/B,,,/B,,/B,,,/B,,/ | !<(!B,,,/B,,/B,,,/B,,/B,,,/B,,/B,,,/B,,/ B,,,/B,,/B,,,/B,,/B,,,/B,,/B,,,/!<)!B,,/ | !ff![B,,,,B,,,]2 .[B,,D,F,B,]2 z4 |]
`
  });

  add({
    id: 'piyano-joplin-the-entertainer',
    group: 'Zor parçalar',
    title: 'Joplin · The Entertainer',
    tip: 'Sol el düzenli gider: önce kalın bir nota ya da oktav, sonra bir akor. Onu tek başına, tuşlara bakmadan çalana kadar yavaş çalış. Ezgi çoğu yerde vuruşların arasına düşer, sol el onu beklemez. Besteci en başa “hızlı değil” diye yazmış: hızlanma, sallantı kendiliğinden duyulur.',
    abc: String.raw`X:1
T:Joplin · The Entertainer
C:Scott Joplin (1868–1917)
M:2/4
L:1/16
Q:1/4=72
%%score {(RH RH2) | (LH LH2)}
V:RH clef=treble
V:RH2 clef=treble
V:LH clef=bass
V:LH2 clef=bass
K:C
% Kaynak: Mutopia Project, The Entertainer (Mutopia-2016/11/25-263), dizgi Chris Sawer (Simon Albrecht yeniledi), CC0; dayandığı baskı: ilk baskının tıpkısı (1902).
% Parçanın tamamı. Baskı ikinci bölümün tekrarını sağ elde bir oktav tizden ister ("Repeat 8va"); burada iki kez de yazıldığı yerde çalınır.
% Büyüyüp küçülen gürlük işaretleri (çatallar) alınmadı.
% Kontrol: Mutopia MIDI dosyasıyla çalındığı gibi (tekrarlarla) nota nota aynı; ikinci bir dizgiyle (MusicXML) 92 ölçünün 92'si aynı. Humdrum dizgisinin ayrıldığı beş ölçü
% (30, 70, 80, 86, 92) John Stark & Son 1902 ilk baskısının taramasından (Wikimedia Commons) okundu: baskı buradaki notaları doğruluyor.
[V:RH] y !f!d'e'c'a- abg2 | decA- ABG2 | DECA,- A,B,A,_A, | G,2 z2 !^![GBdg]2(D^D) |
[V:RH2] y x8 | x8 | x8 | x8 |
[V:LH] y [K:clef=treble] decA- ABG2 | [K:clef=bass] DECA,- A,B,G,2 | D,E,C,A,,- A,,B,,A,,_A,, | G,,2 z2 !^![G,,,G,,]2[G,B,]2 |
[V:LH2] y x8 | x8 | x8 | x8 |
[V:RH] |: !p!Ec2E c2Ec- | c4- c[cec'][dfd'][^d^f^d'] | !f![ege'][cec'][dfd'][ege']- [ege'][Bdb][dfd']2 | [cec']4- [cec']2(D^D) |
[V:RH2] |: x8 | x8 | x8 | x8 |
[V:LH] |: C,2[E,G,C]2 [G,,G,]2[G,_B,C]2 | [F,,F,]2[A,C]2 [E,,E,]2[G,C]2 | G,,2[E,G,C]2 G,,2[F,G,B,]2 | C,2[E,G,C]2 [E,G,C]2[G,B,]2 |
[V:LH2] |: x8 | x8 | x8 | x8 |
[V:RH] !p!Ec2E c2Ec- | c4- c2[Aca][Gcg] | !f![^Fc^f][Aa][cc'][ee']- [ee'][dd'][cc'][Aa] | [d=fd']4- [dfd']2 (D^D) |
[V:RH2] x8 | x8 | x8 | x8 |
[V:LH] C,2[E,G,C]2 [G,,G,]2[G,_B,C]2 | [F,,F,]2[A,C]2 [E,,E,]2[_E,,_E,]2 | [D,,D,]2[D,^F,A,C]2 D,2[F,A,C]2 | [G,B,]2[G,,G,]2 [A,,A,]2[B,,B,]2 |
[V:LH2] x8 | x8 | x8 | x8 |
[V:RH] !p!Ec2E c2Ec- | c4- c[cec'][dfd'][^d^f^d'] | !f![ege'][cec'][dfd'][ege']- [ege'][Bdb][dfd']2 | [cec']4- [cec']2[cc'][dd'] |
[V:RH2] x8 | x8 | x8 | x8 |
[V:LH] C,2[E,G,C]2 [G,,G,]2[G,_B,C]2 | [F,,F,]2[A,C]2 [E,,E,]2[G,C]2 | G,,2[E,G,C]2 G,,2[F,G,B,]2 | C,2[E,G,C]2 [G,CE]2 z2 |
[V:LH2] x8 | x8 | x8 | x8 |
[V:RH] [ee'][cc'][dd'][ee']- [ee'][cc'][dd'][cc'] | [ee'][cc'][dd'][ee']- [ee'][cc'][dd'][cc'] | [ege'][cec'][dfd'][ege']- [ege'][Bdb][dfd']2 |1 [cec']4- [cec']2(D^D) :|
[V:RH2] x8 | x8 | x8 |1 x8 :|
[V:LH] [C,C]2[G,CE]2 [_B,,_B,]2[G,CE]2 | [A,,A,]2[A,CF]2 [_A,,_A,]2[A,CF]2 | [G,,G,]2[G,CE]2 G,,2[G,B,]2 |1 [C,G,C]2[G,,G,]2 [A,,A,]2[B,,B,]2 :|
[V:LH2] x8 | x8 | x8 |1 x8 :|
[V:RH] [2 [cec']4- [cec'][Ece][Fdf][^F^d^f] |: !f![Geg]2[Aea][Geg]- [Geg][Ece][Fdf][^F^d^f] | [Geg]2[Aea][Geg]- [Geg]ecG | ABcd edcd |
[V:RH2] [2 x8 |: x8 | x8 | x8 |
[V:LH] [2 [C,G,C]2[G,,G,]2 [C,,C,]2 z2 |: [C,,C,]2[G,CE]2 G,,2[G,CE]2 | C,2[G,CE]2 G,,2[G,CE]2 | F,,2[A,CF]2 F,2[_A,CF]2 |
[V:LH2] [2 x8 |: x8 | x8 | x8 |
[V:RH] Gefg agef | [Geg]2[Aea][Geg]- [Geg][Ece][Fdf][^F^d^f] | [Geg]2[Aea][Geg]- [Geg]ga^a | [dgb][dgb]2[c^fb]- [cfb]a[cf]d |
[V:RH2] x8 | x8 | x8 | x8 |
[V:LH] E,2[G,CE]2 G,,2[G,CE]2 | C,2[G,CE]2 G,,2[G,CE]2 | C,2[G,CE]2 E,2_E,2 | D,2[G,B,D]2 D,2[A,CD]2 |
[V:LH2] x8 | x8 | x8 | x8 |
[V:RH] [Bg]4- [Bg][Ece][Fdf][^F^d^f] | !p![Geg]2[Aea][Geg]- [Geg][Ece][Fdf][^F^d^f] | [Geg]2[Aea][Geg]- [Geg]ecG | ABcd edcd |
[V:RH2] x8 | x8 | x8 | x8 |
[V:LH] [G,B,D]2!^![=F,,=F,]2 !^![E,,E,]2!^![D,,D,]2 | !^![C,,C,]2[G,CE]2 G,,2[G,CE]2 | C,2[G,CE]2 G,,2[G,CE]2 | F,,2[A,CF]2 F,2[_A,CF]2 |
[V:LH2] x8 | x8 | x8 | x8 |
[V:RH] c4- cG^FG | !p!c2Ac- cAcA | Gceg- gecG | [^FA]2[Fc]2 [=Fe][Fd]2[Ec]- |
[V:RH2] x8 | x8 | x8 | x8 |
[V:LH] E,2[G,CE]2 C,2[_B,CE]2 | [F,A,CF]2[F,A,CF]2 [^F,A,C^D]2[F,A,CD]2 | [G,CE]2[G,CE]2 [G,CE]2[G,CE]2 | [D,C]2[D,A,]2 [G,B,]2[G,B,]2 |
[V:LH2] x8 | x8 | x8 | x8 |
[V:RH] [1 [Ec]4- [Ec][ec'e'][fd'f'][^f^d'^f'] :|2 [Ec]4- [Ec]2D^D || !p!Ec2E c2Ec- | c4- c[cec'][dfd'][^d^f^d'] |
[V:RH2] [1 x8 :|2 x8 || x8 | x8 |
[V:LH] [1 [C,C]2!^![G,,G,]2 !^![E,,E,]2!^![D,,D,]2 :|2 [C,C]2[G,,G,]2 [C,,C,]2 z2 || C,2[E,G,C]2 [G,,G,]2[G,_B,C]2 | [F,,F,]2[A,C]2 [E,,E,]2[G,C]2 |
[V:LH2] [1 x8 :|2 x8 || x8 | x8 |
[V:RH] !f![ege'][cec'][dfd'][ege']- [ege'][Bdb][dfd']2 | [cec']4- [cec']2(D^D) | !p!Ec2E c2Ec- | c4- c2[Aca][Gcg] |
[V:RH2] x8 | x8 | x8 | x8 |
[V:LH] G,,2[E,G,C]2 G,,2[F,G,B,]2 | C,2[E,G,C]2 [E,G,C]2[G,B,]2 | C,2[E,G,C]2 [G,,G,]2[G,_B,C]2 | [F,,F,]2[A,C]2 [E,,E,]2[_E,,_E,]2 |
[V:LH2] x8 | x8 | x8 | x8 |
[V:RH] !f![^Fc^f][Aa][cc'][ee']- [ee'][dd'][cc'][Aa] | [d=fd']4- [dfd']2 (D^D) | !p!Ec2E c2Ec- | c4- c[cec'][dfd'][^d^f^d'] |
[V:RH2] x8 | x8 | x8 | x8 |
[V:LH] [D,,D,]2[D,^F,A,C]2 D,2[F,A,C]2 | [G,B,]2[G,,G,]2 [A,,A,]2[B,,B,]2 | C,2[E,G,C]2 [G,,G,]2[G,_B,C]2 | [F,,F,]2[A,C]2 [E,,E,]2[G,C]2 |
[V:LH2] x8 | x8 | x8 | x8 |
[V:RH] !f![ege'][cec'][dfd'][ege']- [ege'][Bdb][dfd']2 | [cec']4- [cec']2[cc'][dd'] | [ee'][cc'][dd'][ee']- [ee'][cc'][dd'][cc'] | [ee'][cc'][dd'][ee']- [ee'][cc'][dd'][cc'] |
[V:RH2] x8 | x8 | x8 | x8 |
[V:LH] G,,2[E,G,C]2 G,,2[F,G,B,]2 | C,2[E,G,C]2 [G,CE]2 z2 | [C,C]2[G,CE]2 [_B,,_B,]2[G,CE]2 | [A,,A,]2[A,CF]2 [_A,,_A,]2[A,CF]2 |
[V:LH2] x8 | x8 | x8 | x8 |
[V:RH] [ege'][cec'][dfd'][ege']- [ege'][Bdb][dfd']2 | [cec']4 [cec']2 z2 |: [K:F] !f![fa]^g[fa]2- [fa]2[fac']2 | [fbd']8 |
[V:RH2] x8 | x8 |: [K:F] x8 | x2 BA Bcd2 |
[V:LH] [G,,G,]2[G,CE]2 G,,2[G,B,]2 | [C,G,C]2[G,,G,]2 [C,,C,]2 z2 |: [K:F] F,,2[A,CF]2 C,2[A,CF]2 | B,,2[B,DF]2 F,2[B,DF]2 |
[V:LH2] x8 | x8 |: [K:F] x8 | x8 |
[V:RH] [df]e[df]2- [df]2[dfa]2 | [dgb]4- [dgb]3g | d2gd- dgd2 | c4 f4 |
[V:RH2] x8 | x2 G^F GAB2 | x8 | x8 |
[V:LH] D,,2[A,DF]2 A,,2[A,DF]2 | G,,2[B,D]2 D,2[B,D]2 | [B,,B,]2[B,D]2 [G,,G,]2[^G,,^G,]2 | [A,,A,]2[A,CF]2 D,2[A,DF]2 |
[V:LH2] x8 | x8 | x8 | x8 |
[V:RH] e^g=be'- e'd'=bc' | a4 _b4 | [fa]^g[fa]2- [fa]2[fac']2 | [fbd']8 |
[V:RH2] x8 | x8 | x8 | x2 BA Bcd2 |
[V:LH] E,2[=B,DE]2 ^G,2[B,DE]2 | [A,CE]4 [=G,CE]4 | F,,2[A,CF]2 C,2[A,CF]2 | B,,2[B,DF]2 F,2[B,DF]2 |
[V:LH2] x8 | x4 G,2C,2 | x8 | x8 |
[V:RH] [df]e[df]2- [df]2[dfa]2 | [dgb]4- [dgb]3g | d2gd- dgd2 | c4 !sfz![^G=Bf]3f |
[V:RH2] x8 | x2 G^F GAB2 | x8 | x8 |
[V:LH] D,,2[A,DF]2 A,,2[A,DF]2 | G,,2[B,D]2 D,2[B,D]2 | [B,,B,]2[B,D]2 [G,,G,]2[^G,,^G,]2 | [A,,A,][F,,F,][E,,E,][D,,D,] [_D,,_D,]4 |
[V:LH2] x8 | x8 | x8 | x8 |
[V:RH] !f![Aca][cc']2g- gcde |1 [Af]2(=Bc defg) :|2 [Af]2 z2 [fac'f']2 z2 || [K:C] c2Ac- cAcA |
[V:RH2] x3 B- B2B2 |1 x8 :|2 x8 || [K:C] x8 |
[V:LH] [C,,C,]2[A,CF]2 [C,C]2[C,,C,]2 |1 [F,,F,]2 z2 z4 :|2 [F,,F,]2 z2 [F,,,F,,]2 z2 || [K:C] [F,A,CF]2[F,A,CF]2 [^F,A,C^D]2[F,A,CD]2 |
[V:LH2] x8 |1 x8 :|2 x8 || [K:C] x8 |
[V:RH] Gceg- gecG | [^FA]2[Fc]2 [=Fe][Fd]2[Ec]- | [Ec]4 [cegc']2 z2 |: [DF]2[^CE][DF]- [DF][CE][DF]2 |
[V:RH2] x8 | x8 | x8 |: x8 |
[V:LH] [G,CE]2[G,CE]2 [G,CE]2[G,CE]2 | [D,C]2[D,A,]2 [G,B,]2[G,B,]2 | [C,C]4 [C,,C,]2 z2 |: F,,2[F,A,]2 A,,2[F,A,]2 |
[V:LH2] x8 | x8 | x8 |: x8 |
[V:RH] z A[Fd]A cdcA | [EG]2[^D^F][EG]- [EG][DF][EG]2 | z c[Ge]c dedc | [Bd]2[^A^c][Bd]- [Bd][Ac][Bd]2 |
[V:RH2] x8 | x8 | x8 | x8 |
[V:LH] F,,2[F,A,]2 A,,2[F,A,]2 | C,2[E,G,C]2 G,,2[E,G,C]2 | C,2[E,G,C]2 G,,2[E,G,C]2 | G,,2[F,G,B,]2 B,,2[F,G,B,]2 |
[V:LH2] x8 | x8 | x8 | x8 |
[V:RH] z f[Ba]f gagf | [cc'][cc'] [cc']4 [ca]2 | [cg]2[EG][EG] [EG]2[EG]2 | [DF]2[^CE][DF]- [DF][CE][DF]2 |
[V:RH2] x8 | x8 | x8 | x8 |
[V:LH] G,,2[F,G,B,]2 D,2[F,G,B,]2 | [^D,^F,C]2 [D,F,C]4 [D,F,C]2 | [E,G,C]2 z2 z4 | F,,2[F,A,]2 A,,2[F,A,]2 |
[V:LH2] x8 | x8 | x8 | x8 |
[V:RH] z A[Fd]A cdcA | [EG]2[^D^F][EG]- [EG][DF][EG]2 | z c[Ge]c dedc | A^GA[A=g]- [Ag][Af]2[Ac] |
[V:RH2] x8 | x8 | x8 | x8 |
[V:LH] F,,2[F,A,]2 A,,2[F,A,]2 | C,2[E,G,C]2 G,,2[E,G,C]2 | C,2[E,G,C]2 G,,2[E,G,C]2 | [F,,F,]2[D,,D,]2 [E,,E,]2[F,,F,]2 |
[V:LH2] x8 | x8 | x8 | x8 |
[V:RH] [Ge]^dea- ac'ge | [^Fc]2[Fc]2 [=FBe][FBd]2[EGc]- |1 [EGc]2[EG][EG] [EG]2[EG]2 :|2 [EGc]4 [cegc']2 z2 |]
[V:RH2] x8 | x8 |1 x8 :|2 x8 |]
[V:LH] [G,,G,]2[G,CE]2 [^F,C^D]2[G,CE]2 | [A,,A,]2[D,,D,]2 [G,,G,]2[B,,B,]2 |1 [C,C]2 z2 z4 :|2 [C,C]2[G,,G,]2 [C,,C,]2 z2 |]
[V:LH2] x8 | x8 |1 x8 :|2 x8 |]
`
  });

  add({
    id: 'piyano-joplin-maple-leaf-rag',
    group: 'Zor parçalar',
    title: 'Joplin · Maple Leaf Rag',
    tip: 'Sol el kalın bir oktavdan ortadaki akora durmadan sıçrar: önce yalnız sol eli, sıçramanın yerini gözünle bulana kadar ağır çalış. Sağ elin oktavları çoğu yerde vuruşun arasına düşer; sol el düzenli yürüsün, sağ eli ona yerleştir. 8. ölçüde iki el kalın seslerde başlar, 9. ölçünün sonuna kadar sırayla tize tırmanır.',
    abc: String.raw`X:1
T:Joplin · Maple Leaf Rag
C:Scott Joplin (1868–1917)
M:2/4
L:1/16
Q:1/4=88
%%score {RH | LH}
V:RH clef=treble
V:LH clef=bass
K:Ab
% Kaynak: Mutopia Project, Maple Leaf Rag (Mutopia-2011/11/13-23), dizgi Chris Sawer, CC0; dayandığı baskı: ilk baskının (1899) tıpkıbasımı.
% İlk baskının (John Stark & Son, Sedalia 1899) taramasından (archive.org) baştan sona okundu; tek fark düzeltildi: 46. ölçünün üçüncü sol el akorundaki Mi bemol eklendi.
% Ellerin paylaşımı baskıdaki "l.h." ve "r.h." yazılarına göredir. "stacc." yazısı ve çatallar alınmadı.
% Kontrol: Mutopia MIDI dosyasıyla çalındığı gibi (eklenen Mi bemol dışında) nota nota aynı; Humdrum dizgisi ve üç MusicXML dizgisiyle ölçü ölçü karşılaştırıldı.
[V:RH] z2 |: z !f!A[Ee]A c[Ee]2G | [Ee]GB[Ee]- [Ee]4 | z A[Ee]A c[Ee]2G | [Ee]GB[Ee]- [Ee]2 z [Ee] |
[V:LH] [E,,E,]2 |: [A,,A,]2[E,A,C]2 [E,A,C]2[=A,,=A,]2 | [B,,B,]2[E,G,D]2 [E,G,D]2[E,,E,]2 | [A,,A,]2[E,A,C]2 [E,A,C]2[=A,,=A,]2 | [B,,B,]2[E,G,D]2 [E,G,D]2[E,,E,]2 |
[V:RH] z A_c[_F_f] z [Ee] z [Ee] | z A_c[_F_f] z [Ee] z2 | [K:clef=bass] z (!p!A,,_C,A,) z (A,_CA) | [K:clef=treble] z (A_ca) z (a_c'a') |
[V:LH] [_F,,_F,]4 [E,,E,]2[E,,E,]2 | [_F,,_F,]4 [E,,E,]2 z2 | A,,,2 z2 A,,2 z2 | A,2 z2 A2 z2 |
[V:RH] !mf![aa']2[aa']2 [aa']2[aa'][aa']- | [aa']e'f'c' e'[af']2[_fa]- | [fa]b[_f_c']a b[e=c']2a | [ec']a[eb]2 [ea]2 z [Aa]- |
[V:LH] [K:clef=treble] [=DFA=B]2[DFAB]2 [DFAB]2[DFAB]2 | [K:clef=treble] [EAc]2[EAc]2 [EAc]2[EAc]2 | [K:clef=treble] [_FA_c]2[FAc]2 [EA=c]2[EAc]2 | [K:clef=treble] [EAc]2[EGd]2 [Ac]2 z2 |
[V:RH] [Aa]2[Aa]2 [Aa]2[Aa][Aa]- | [Aa]e[Af]c e[Af]2[_FA]- | [FA]B[_F_c]A B[E=c]2A |1 [Ec]A[EB]2 [EA]2 z2 :|
[V:LH] [K:clef=bass] [=D,F,A,=B,]2[D,F,A,B,]2 [D,F,A,B,]2[D,F,A,B,]2 | [E,A,C]2[E,A,C]2 [E,A,C]2[E,A,C]2 | [_F,A,_C]2[F,A,C]2 [E,A,=C]2[E,A,C]2 |1 [E,A,C]2[E,G,D]2 [A,C]2[E,,E,]2 :|
[V:RH] [2 [Ec]A[EB]2 [EA]2 z2 |: z !f!g[ee']g b[=d=d']2g | [_d_d']gb[cc']- [cc']e[Bb]e | z c[Aa]c e[Ff]2c |
[V:LH] [2 [E,A,C]2[E,G,D]2 [A,C]2[=A,,=A,]2 |: [B,,B,]2[E,G,D]2 [E,,E,]2[E,G,D]2 | [B,,B,]2[E,G,D]2 [E,,E,]2[G,,G,]2 | [A,,A,]2[E,A,C]2 [E,,E,]2[E,A,C]2 |
[V:RH] [Aa]ce[Ff]- [Ff]c[Ff]2 | z e[Gg]B d[Ff]2e | [Gg]Bd[Ff]- [Ff]d[Ff]2 | z c[Aa]c e[Ff]2c |
[V:LH] [A,,A,]2[E,A,C]2 [A,,A,]2[=A,,=A,]2 | [B,,B,]2[E,G,D]2 [E,,E,]2[E,G,D]2 | [B,,B,]2[E,G,D]2 [B,,B,]2[=B,,=B,]2 | [C,C]2[E,A,C]2 [E,,E,]2[E,A,C]2 |
[V:RH] [Aa]ce[Ff]- [Ff]c[Ff]2 | z g[ee']g b[=d=d']2g | [_d_d']gb[cc']- [cc']e[Bb]e | z c[Aa]c e[Ff]2c |
[V:LH] [A,,A,]2[E,A,C]2 [A,,A,]2[=A,,=A,]2 | [B,,B,]2[E,G,D]2 [E,,E,]2[E,G,D]2 | [B,,B,]2[E,G,D]2 [E,,E,]2[G,,G,]2 | [A,,A,]2[E,A,C]2 [E,,E,]2[E,A,C]2 |
[V:RH] [Aa]2[Aa]2 [Gg]2[_G_g]2 | z F=Ac fcAF | z FBd [Ff]2[FBd]2 | [=DFAc]2 z [DFAc] z [_DB]2E |
[V:LH] [A,,A,]2[A,,A,]2 [G,,G,]2[_G,,_G,]2 | [F,,F,]2[F,,F,]2 [=A,,=A,]2[A,,A,]2 | [B,,B,]2[F,B,D]2 [F,B,D]2[F,B,D]2 | [B,,F,B,]2[B,,F,B,]2 [E,,E,]2[G,,G,]2 |
[V:RH] [1 [CA]2[Ee]2 [Ee]2[Ee]2 :|2 z Ace [Aa]2 z2 || z !f!A[Ee]A c[Ee]2G | [Ee]GB[Ee]- [Ee]4 |
[V:LH] [1 [A,,A,]2[E,A,C]2 [E,A,C]2[=A,,=A,]2 :|2 [A,,A,]2[A,CE]2 [A,CE]2[E,,E,]2 || [A,,A,]2[E,A,C]2 [E,A,C]2[=A,,=A,]2 | [B,,B,]2[E,G,D]2 [E,G,D]2[E,,E,]2 |
[V:RH] z A[Ee]A c[Ee]2G | [Ee]GB[Ee]- [Ee]2 z [Ee] | z A_c[_F_f] z [Ee] z [Ee] | z A_c[_F_f] z [Ee] z2 |
[V:LH] [A,,A,]2[E,A,C]2 [E,A,C]2[=A,,=A,]2 | [B,,B,]2[E,G,D]2 [E,G,D]2[E,,E,]2 | [_F,,_F,]4 [E,,E,]2[E,,E,]2 | [_F,,_F,]4 [E,,E,]2 z2 |
[V:RH] [K:clef=bass] z (!p!A,,_C,A,) z (A,_CA) | [K:clef=treble] z (A_ca) z (a_c'a') | !mf![aa']2[aa']2 [aa']2[aa'][aa']- | [aa']e'f'c' e'[af']2[_fa]- |
[V:LH] A,,,2 z2 A,,2 z2 | A,2 z2 A2 z2 | [K:clef=treble] [=DFA=B]2[DFAB]2 [DFAB]2[DFAB]2 | [K:clef=treble] [EAc]2[EAc]2 [EAc]2[EAc]2 |
[V:RH] [fa]b[_f_c']a b[e=c']2a | [ec']a[eb]2 [ea]2 z [Aa]- | [Aa]2[Aa]2 [Aa]2[Aa][Aa]- | [Aa]e[Af]c e[Af]2[_FA]- |
[V:LH] [K:clef=treble] [_FA_c]2[FAc]2 [EA=c]2[EAc]2 | [K:clef=treble] [EAc]2[EGd]2 [EAc]2 z2 | [K:clef=bass] [=D,F,A,=B,]2[D,F,A,B,]2 [D,F,A,B,]2[D,F,A,B,]2 | [E,A,C]2[E,A,C]2 [E,A,C]2[E,A,C]2 |
[V:RH] [FA]B[_F_c]A B[E=c]2A | [Ec]A[EB]2 [EA]2[Aa]2 |: [K:Db] [Acea]3[Bcea]- [Bcea][ce]B2 | [Acea]3[Bcea]- [Bcea][ce]B[ce] |
[V:LH] [_F,A,_C]2[F,A,C]2 [E,A,=C]2[E,A,C]2 | [E,A,C]2[E,G,D]2 [A,C]2 z2 |: [K:Db] [E,,E,]2[A,CG]2 [G,,G,]2[A,CG]2 | [F,,F,]2[A,CG]2 [E,,E,]2[C,,C,]2 |
[V:RH] AdBd fAdf | BdfA- AfBf | [Acea]3[Bcea]- [Bcea][ce]B2 | [Acea]3[Bcea]- [Bcea][ce]B[ce] |
[V:LH] [D,,D,]2[A,DF]2 [A,,A,]2[A,DF]2 | [F,,F,]2[A,DF]2 [D,,D,]2[=D,,=D,]2 | [E,,E,]2[A,CG]2 [G,,G,]2[A,CG]2 | [F,,F,]2[A,CG]2 [E,,E,]2[C,,C,]2 |
[V:RH] AdBd fAdf | BdfA- Af=A[ef] | [B=dfb]3[cdfb]- [cdfb][df]c2 | [B=dfb]3[cdfb]- [cdfb][df]c[df] |
[V:LH] [D,,D,]2[A,DF]2 [A,,A,]2[A,DF]2 | [F,,F,]2[A,DF]2 [D,,D,]2[C,,C,]2 | [B,,,B,,]2[B,=DA]2 [=D,,=D,]2[B,DA]2 | [F,,F,]2[B,=DA]2 [B,,B,]2[B,DA]2 |
[V:RH] z e[Bb]e g[cc']2e | [Bb]eg[cc']- [cc']e[Bb]2 | [d_fd']2[dfd']2 [cfc']2[Bfb]2 | [A=f]de[Bg]- [Bg]B[Af]2 |
[V:LH] [E,,E,]2[B,EG]2 [G,,G,]2[B,EG]2 | [E,,E,]2[B,EG]2 [G,,G,]2[B,EG]2 | =G,B,2D _FDB,G, | [A,,A,]2[A,D=F]2 B,,2[A,B,=D]2 |
[V:RH] [=Gf]de[_Gf]- [Gf]c[Ge][Fd]- |1 [Fd][Aa]2f [Aa]f[Aa]f :|2 [Fd]dfa [dd']2 z2 |: [K:Ab] [Aa]2[Af]2 [Aa]2[Af]2 |
[V:LH] [E,B,_D]2[E,B,D]2 [A,C]2[A,C]2 |1 [D,D]2[A,DF]2 [A,DF]2[=D,,=D,]2 :|2 [D,D]2[A,,A,]2 [D,,D,]2[C,C]2 |: [K:Ab] [D,D]2[A,DF]2 [A,DF]2[C,C]2 |
[V:RH] [fa]2[fb][fc']- [fc']baf | ef2[Ac]- [Ac]4 | z e[Af]c e[Af]2c | [Ge]2f[GB]- [GB]4 |
[V:LH] [D,D]2[A,DF]2 [B,,B,]2[=B,,=B,]2 | [C,C]2[A,CE]2 [A,CE]2[E,,E,]2 | [A,,A,]2[E,A,C]2 [E,,E,]2[=A,,=A,]2 | [B,,B,]2[E,G,D]2 [E,,E,]2[=A,,=A,]2 |
[V:RH] z d[Gf]B d[Gf]2[Ac]- | [Ac]e[Af]c e[Af]2[Ac]- | [Ac]e[Af]c e[Af]2e | [Aa]2[Af]2 [Aa]2[Af]2 |
[V:LH] [B,,B,]2[E,G,D]2 [E,,E,]2[G,,G,]2 | [A,,A,]2[E,A,C]2 [E,,E,]2[E,A,C]2 | [A,,A,]2[E,A,C]2 [B,,B,]2[C,C]2 | [D,D]2[A,DF]2 [A,DF]2[C,C]2 |
[V:RH] [fa]2[fb][fc']- [fc']baf | a2f2 ea2[Ac]- | [Ac]e[Af]c e[Af]2[FA]- | [FA]B[FA]2 [_FA]2[FB][EA]- |
[V:LH] [D,D]2[A,DF]2 [B,,B,]2[=B,,=B,]2 | [C,C]2[A,CE]2 [A,CE]2[E,,E,]2 | [A,,A,]2[E,A,C]2 [E,,E,]2[E,A,C]2 | [D,,D,]2[D,,D,]2 [B,,,B,,]2[=D,,=D,]2 |
[V:RH] [EA]B[Ec]A B[Ec]2[=DA]- | [DA]B[=Dc]A z [_DB]2E |1 [CA]2[Ee]2 [Ee]2[Ee]2 :|2 [CA]2[Gde]2 [Acea]2 |]
[V:LH] [E,,E,]2[E,A,C]2 [E,,E,]2[=E,,=E,]2 | [F,,F,]2[F,,F,]2 [G,,G,]2[G,,G,]2 |1 [A,,A,]2[E,A,C]2 [B,,B,]2[C,C]2 :|2 [A,,A,]2[E,,E,]2 [A,,,A,,]2 |]
`
  });

  add({
    id: 'piyano-chopin-nokturn-9-2',
    group: 'Zor parçalar',
    title: 'Chopin · Noktürn, Mi bemol majör (Op. 9 No. 2)',
    tip: 'Sol el neredeyse her vuruşta aynı hareketi yapar: önce kalın bir nota, sonra iki akor. Bu sıçrayışı ezgisiz ve çok hafif çalış. Ezgi her dönüşünde biraz daha süslenir, süsler aceleye gelmesin. Sondaki serbest kadansta aynı dört nota arka arkaya yinelenir, sonra aşağı süzülür: orada vuruş sayma.',
    abc: String.raw`X:1
T:Chopin · Noktürn, Mi bemol majör (Op. 9 No. 2)
C:Frédéric Chopin (1810–1849)
M:12/8
L:1/8
Q:3/8=44
%%score {RH | (LH LH2)}
V:RH clef=treble
V:LH clef=bass
V:LH2 clef=bass
K:Eb
% Kaynak: Mutopia Project, Op. 9 No. 2 (Mutopia-2014/12/18-1590), dizgi Renato Biolcati Rinaldi, CC BY-SA 4.0; dayandığı baskı: G. Schirmer, New York 1881.
% İkinci kaynak: Durand baskısı, Paris 1915 (archive.org); bütün ölçüler okunarak karşılaştırıldı. Kaynaktaki üç nota ona göre düzeltildi (baskının ölçü sayısıyla): 13. ölçünün
% üçüncü vuruşunda sol elin eksik Mi bemolü eklendi, 30. ölçünün son akorundaki Do bemol ile kadansın sonundaki inişin (Fa-Re-Mi bemol-Do) Do bemolü naturel yapıldı. Sondan bir önceki bölümdeki serbest kadans (senza tempo)
% baskıda tek ölçüdür; burada dört ölçüye bölündü, baskıda bir oktav aşağı yazılıp 8 çizgisiyle gösterilen tiz notalar gerçek yerinde yazıldı.
% [|] görünmez bir çizgidir: telefonda sığmayan uzun ölçü orada alt satıra geçer.
% Pedal, "cresc." gibi yazılar ve büyüyüp küçülen gürlük işaretleri (çatallar) alınmadı.
% Kontrol: Mutopia MIDI dosyasıyla (düzeltilen üç nota dışında) nota nota aynı; ilk Alman baskısının Humdrum dizgisi ve iki MusicXML dizgisiyle ölçü ölçü karşılaştırıldı.
[V:RH] !1!B |
[V:LH] z |
[V:LH2] x |
[V:RH] !5!g3- g(!3!f!4!g !3!f3 !2!e2) (!1!B | !5!g2 !turn!!1!c !5!c'2 !2!g !4!b3 !3!a2 !2!g) |
[V:LH] .E,,([G,E][B,EG]) .E,([A,D][_CDA]) .E,,([G,E][B,EG]) .D,,([G,E][B,EG]) | .C,,([G,=E][B,EG]) .C,([G,E][CEB]) .F,,([F,_D][B,D=E]) .F,,([F,C][A,CF]) |
[V:LH2] x12 | x12 |
[V:RH] !1!f3 (!3!g2 !1!d) !2!e3 !1!c3 | (!f!!1!B!5!d')(!4!c' !3!b/a/g/!4!a/)(c/d/ e3) z2 (!1!B |
[V:LH] .B,,([F,=D][B,DA]) .=B,,([G,F][DFG]) .C,([G,E][CEG]) .=A,,([_G,E][CE_G]) | .B,,([F,E][B,E_A]) .B,,,([F,D][B,A]) .E,,([G,E][B,EG]) .E,([G,E][B,EG]) |
[V:LH2] x12 | x12 |
[V:RH] !p!!5!g3 (!3!f/)g/!pralltriller!f/=e/f/g/ .!3!f) (!>!!2!_e2- e/f/!pralltriller!e/d/e/f/ | !4!g/)(=B/c/)(!>!!3!_d/!1!c/)(!>!!2!f/!1!=e/)(!>!!3!a/!1!g/)(!4!_d'/c'/)g/ [|] (!3!_b3 !2!a2 !1!g) |
[V:LH] .E,([G,E][B,EG]) .E,([A,D][_CDA]) .E,([G,E][B,EG]) .D,([G,E][B,EG]) | .C,([G,=E][B,EG]) .C,([G,E][CEB]) [|] .F,,([F,_D][B,D=E]) .F,,([F,C][A,CF]) |
[V:LH2] x12 | x6 [|] x6 |
[V:RH] !trill!!2!f3 {=ef}.!3!g(!4!g!1!d) (!2!_e3 !1!c3) | (!f!!1!B.!5!d')(.!4!c' .!3!b/.a/.!1!g/.a/{/a}!1!c/d/) !3!e3- e!2!de |
[V:LH] .B,,([F,=D][B,DA]) .=B,,([G,F][DFG]) .C,([G,E][CEG]) .=A,,([_G,E][CE_G]) | .B,,([F,E][B,E_A]) .B,,,([F,D][B,A]) .E,,([G,E][B,EG]) .E,([G,E][B,EG]) |
[V:LH2] x12 | x12 |
[V:RH] !p!!4!f3 (!5!g2 f) (!pp!f3 c3) | (.!4!e.!3!e.!2!e .!1!e)(!2!d/e/!4!f3/4!3!e/4) (!2!e3 !1!B3) |
[V:LH] .B,,([F,D][B,DF]) .B,,([F,D][B,DF]) .=A,,([F,C][CF]) .A,,([F,C][CF]) | ._A,,([E,C][A,CE]) .A,,,([E,_C][A,CE]) .E,,([G,E][B,EG]) .E,([G,E][B,EG]) |
[V:LH2] x12 | x12 |
[V:RH] (!f!!5!b3 !4!=a2 !3!g) [!1!=A!5!f]3 [!2!B!4!d]3 | ([!1!G!5!e]3 .[!2!=A!5!d].[Ac].[Ad]) (.[!1!F!3!B].[!2!^F!4!=B].[=E!4!B] .[E!3!_Bc].[=FA!4!c].[!2!_A!5!d]) |
[V:LH] .=E,,([=E,_D][B,DG]) .E,,([E,C][B,CG]) .F,,([F,_E][CEF]) .G,,([G,=D][B,DG]) | .C,,([G,E][CEG]) .F,,([F,E][CEF]) (.[B,D].[=A,^D].^G, .=G,.[F,C_E].[B,F]) |
[V:LH2] x12 | x12 |
[V:RH] {GBe}!p!g2 (=A/B/ !tenuto!_c/B/!4!^c/!1!d/!5!g3/4)!4!f/4 !3!f2 !>!!2!e- (e/f/!pralltriller!e/!1!d/e/f/ | .g/)(!1!=B/!2!c/)(!3!_d/!1!c/)(!2!f/ !1!=e/)(!3!a/!1!g/)(_d'/c'/g/ (!3!_b3) !2!a2 !1!g) |
[V:LH] .E,,([G,E][B,EG]) .E,([A,D][B,DA]) .E,([G,E][B,EG]) .D,([G,E][B,EG]) | .C,([G,=E][B,EG]) .C,([G,E][CEB]) .F,,([F,_D][B,D=E]) .F,,([F,C][A,CF]) |
[V:LH2] x12 | x12 |
[V:RH] !p!!trill!!2!f3 {=ef}.!3!g(!>!!4!g!1!d) !2!_e3 !1!c3 | (!f!!1!Bd')(.!4!^c' .!5!=c'/4.!3!=b/4.!4!_b/4.!5!=a/4._a/4.f/4.d/4!>!._c/4)B/4d/4(3!5!g/4!4!f/4!2!e/4 [|] !1!e3- ede |
[V:LH] .B,,([F,=D][B,DA]) .=B,,([G,F][DFG]) .C,([G,E][CEG]) .=A,,([_G,E][CE_G]) | .B,,([F,E][B,E_A]) .B,,,([F,D][B,DA]) [|] .E,,([G,E][B,G]) .E,([G,E][B,G]) |
[V:LH2] x12 | x6 [|] x6 |
[V:RH] (!p!!3!f3 !4!g2 f) (!4!f3 !1!c3) | (4((!p!.!3!e.e.e.e) (e!2!d/e/f3/4e/4)) (e3 B3) |
[V:LH] .B,,([F,D][B,DF]) .B,,([F,D][B,DF]) .=A,,([F,C][CF]) .A,,([F,C][CF]) | ._A,,([E,C][A,CE]) .A,,,([E,_C][A,CE]) .E,,([G,E][B,EG]) .E,([G,E][B,EG]) |
[V:LH2] x12 | x12 |
[V:RH] (!f!!5!b3 =a2 g) ([!1!=A!5!f]3 [!2!B!4!d]3) | ([Ge]3 (.[=A!5!d].[A!4!c].[Ad])) (.[!1!F!3!B].[^F=B].[=EB] .[E_Bc].[=FAc].[_Ad]) |
[V:LH] .=E,,([=E,_D][B,DG]) .E,,([E,C][B,CG]) .F,,([F,_E][CE=A]) .G,,([G,=D][B,DB]) | .C,,([G,E][CEG]) .F,,([F,E][CEF]) (.[B,D].[=A,^D].^G, .=G,.[F,C_E].[B,F]) |
[V:LH2] x12 | x12 |
[V:RH] {GBe}!p!g2 (=A/B/ !>!_c/B/^c/!1!d/!>!!4!g3/4f/4) (f2 !>!!2!e-) e/(f/!trill!e/d/e/f/ | g/)(!1!=B/!2!c/)(!>!!3!_d/!1!c/)(!>!!2!f/ !1!=e/)(!>!!3!a/!1!g/)(_d'/c'/g/ ({/g}_b3) a2 !1!g) |
[V:LH] .E,,([G,E][B,EG]) .E,([A,D][B,DA]) .E,([G,E][B,EG]) .D,([G,E][B,EG]) | .C,([G,=E][B,EG]) .C,([G,E][CEB]) .F,,([F,B,_D][B,D=E]) .F,,([F,C][A,CF]) |
[V:LH2] x12 | x12 |
[V:RH] !trill!!2!f3 {=ef}.g(!4!g!1!d) (!2!_e3 !1!c3) | (!f!.!1!B/!5!d'.!4!^c'/.!5!=c'/.!4!=b/4 .!3!_b/.!5!=a/)!wedge!!4!_a/4(!1!=A/4!2!B/4!1!=B/4=c/4^c/4!1!d/4(3!4!g/4!3!f/4!2!e/4 [|] !>!!1!e6) |
[V:LH] .B,,([F,=D][B,DA]) .=B,,([G,F][DFG]) .C,([G,E][CEG]) .=A,,([_G,E][CE_G]) | .B,,([F,E][B,E_A]) .B,,,([F,D][B,DA]) [|] .E,,([G,E][B,EG]) .E,([G,E][B,EG]) |
[V:LH2] x12 | x6 [|] x6 |
[V:RH] (!p!!3!e3 fef g6) | (!pp!e3- e/(f/e/)(f/e/f/ g2)) (!turn!!2!e (.!5!e').!5!d'.!5!c') |
[V:LH] .E,,([A,_CE][CEA]) .E,([A,CE][CEA]) .E,,([G,E][B,EG]) .E,([G,E][B,EG]) | .E,,([A,_CE][CEA]) .E,([A,CE][CEA]) .E,,([G,B,E][B,EG]) .E,([G,E][B,EG]) |
[V:LH2] x12 | x12 |
[V:RH] (!pp!!4!b2 (!5!=a _a)cd) e(f/!pralltriller!e/d/e/) {/e}.g'(.!5!f'/.!4!e'/.!5!d'/.!5!c'/ | !tenuto!!5!_c'!tenuto!!4!b!tenuto!!5!__b) (!5!b/!4!a/) (!4!a/!5!g/)(!5!g3/4!4!f/4 !>!!3!e6) |
[V:LH] .E,([F,D][B,_A]) .E,([F,D][B,A]) .E,([G,E][B,G]) .=A,,([F,E][CEF]) | .B,,([F,E][B,E_A]) .B,,,([F,D][B,DA]) .E,,([G,E][B,EG]) .E,([G,E][B,EG]) |
[V:LH2] x12 | x12 |
[V:RH] (!p!e3- (8:6:8e/(f/e/f/e/)(f/e/f/) g3) z2 z | !wedge!e(!2!A/B/!trill!A/G/ !2!A/!1!_c/!2!e/!3!a/!5!e'/) z/4 (!3!f'/4 [|] !4!g'e') !>![e'e'']2 [d'd''][=c'=c''] |
[V:LH] .A,,,[E,A,_C][A,CE] [CEA][A,CE][E,A,C] .E,,([G,E][B,EG]) .E,([G,E][B,EG]) | .A,,,[E,A,_C][A,CE] [E,A,C][A,CE][E,A,C] [|] .E,,([G,E][B,EG]) =A,,[F,E][=CEF] |
[V:LH2] x12 | x6 [|] x6 |
[V:RH] [_c'!5!_c''][b!4!b'][__b!5!__b'] [_a!4!_a'][gg'][d!5!d'] [e!4!e'] !>![e'e'']3 [ff'][=c'=c''] |
[V:LH] .B,,([F,B,E][B,E_A]) .=B,,([G,F][DFG]) .C,([G,E][CG]) .=A,,[CE][CEF] |
[V:LH2] x8 x2 F,2 |
[V:RH] !ff!!^![_c'_c'']6 z2 !fermata![bb']4- | [bb']2 !3!_c''/!2!b'/!4!=c''/!1!=a'/ _c''/b'/=c''/a'/ [|] _c''/b'/=c''/=a'/ _c''/b'/=c''/a'/ _c''/b'/=c''/a'/ |
[V:LH] (B,,,!1!B,,!3!F,!2!_A,!1!D!5!B, [K:clef=treble] !3!F!2!A) !fermata!!1!d4- | [K:clef=treble] d2 [K:clef=bass] z4 [|] z6 |
[V:LH2] x12 | x6 [|] x6 |
[V:RH] _c''/b'/=c''/=a'/ _c''/b'/=c''/a'/ _c''/b'/=c''/a'/ [|] _c''/b'/=c''/=a'/ _c''/b'/=c''/a'/ _c''/b'/=c''/a'/ | _c''/b'/=c''/=a'/ _c''/b'/!5!d''/!4!=c''/ !2!b'/!1!a'/!4!_a'/!3!g'/ [|] !2!f'/(!1!d'/!2!e'/!1!=c'/ !4!b_a=c!3!d) |
[V:LH] z6 [|] z6 | z6 [|] z6 |
[V:LH2] x6 [|] x6 | x6 [|] x6 |
[V:RH] (!pp![G!4!e]!2!Bg [Ge]Bg [Ge]Bg [Ge]Bg | !ppp![Ge]3) [ge']3 !fermata![G,E]6 |]
[V:LH] (.E,,B,B,, E,B,B,,) (.E,,B,B,, E,B,B,,) | x3 [K:clef=treble] [EB]3 [K:clef=bass] !fermata![E,,B,,]6 |]
[V:LH2] x B,2 x B,2 x B,2 x B,2- | [E,B,]3 x8 x |]
`
  });

  add({
    id: 'piyano-chopin-vals-64-2',
    group: 'Zor parçalar',
    title: 'Chopin · Vals, Do diyez minör (Op. 64 No. 2)',
    tip: 'Ana bölümde sol elin bası bir adım gibi basılsın, üstündeki iki akor hafif kalsın. Hızlı bölümde (Più mosso) sağ el çoğu ölçüde aynı yolu izler: bir üst komşuya çıkıp aşağı iner; her ölçüyü tek el hareketi olarak çalış. Bemollü yavaş bölümde bağlı uzun notaları sonuna kadar say.',
    abc: String.raw`X:1
T:Chopin · Vals, Do diyez minör (Op. 64 No. 2)
C:Frédéric Chopin (1810–1849)
M:3/4
L:1/8
Q:1/4=144
%%score {(RH RH2) | (LH LH2)}
V:RH clef=treble
V:RH2 clef=treble
V:LH clef=bass
V:LH2 clef=bass
K:C#m
% Kaynak: MuseScore 6110150, CC0 (PDMX arşivi, zenodo.org/records/15571083).
% Notalar iki ilk baskının (Brandus, Paris; Breitkopf & Härtel, Leipzig; NIFC Humdrum dizgileri) ve Universal Edition U.E. 341 taramasının üçüyle birlikte denetlendi, kaynağın yanlışları düzeltildi.
% Düzeltilenler, hepsi sol elde (ölçüler baskıdaki sayıyla, başlangıç vuruşu sayılmaz): 45, 61, 109, 125, 173 ve 189. ölçülerin bası Fa diyez (kaynakta Sol diyez); 53, 117 ve 181. ölçülerin
% üçüncü vuruşundaki akor eklendi, 60, 124 ve 188. ölçülerdeki çıkarıldı; 58, 64, 122, 162 ve 186. ölçülerin akorlarındaki Do diyez; 67. ölçüde Fa (Mi bemol değil), 75 ve 93. ölçülerin akorları; 73. ölçüde Fa üç vuruş.
% Sağ elde 28, 30, 156 ve 158. ölçülerin ilk notası ilk baskılardaki gibi yeniden vurulur (kaynakta önceki notaya bağlı). Bemollü bölümde ve 2, 15. ölçü gibi yerlerde ses adları ilk baskıdan alındı, ses aynıdır.
% Dört ölçüden uzun yaylar, pedal ve çatallar alınmadı. pp işaretleri ilk baskılardan, mf ve p kaynaktandır. Sol ele kaynağın koyduğu noktalar eski baskılarda yoktur, yazılmadı.
[V:RH] (G2- | [Ge]6 | [^^Fd]6) | z ([FG]{/B}[FA]) z/ ([FG]/ [Fd]2) | z ([FG]{/B}[FA]) z/ ([FG]/ [Ec]2) |
[V:RH2] x2 | x6 | x6 | x6 | x6 |
[V:LH] z2 | C,,2 [G,CE]2 [G,CE]2 | D,,2 [D,^A,C]2 [D,A,C]2 | G,,2 [D,G,^B,]2 [D,G,B,]2 | C,2 ([G,D]2 [G,C]2) |
[V:LH2] x2 | x6 | x6 | x6 | x6 |
[V:RH] ([Ec]6 | [D^B]6) | z ([=DE]{/G}[DF]) z/ ([DE]/ [DB]2) | z ([=DE]{/G}[CF]) z/ ([CE]/ [CA]2) |
[V:RH2] x6 | x6 | x6 | x6 |
[V:LH] E,,2 [E,A,]2 [E,A,]2 | E,,2 [F,A,]2 [F,A,]2 | E,,2 G,2 [E,G,]2 | A,,2 [E,A,]2 [D,A,]2 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] A4 G2- | GGGAA^A | c4 B2- | BBBcc^^c |
[V:RH2] [^B,F]6 | E6 | [DA]6 | G4 G2 |
[V:LH] G,,2 [G,D]2 [G,D]2 | C,2 G,2 F,2 | B,,2 [B,F]2 [B,F]2 | E,6 |
[V:LH2] x6 | x2 C4 | x6 | x2 [B,E]2 [^A,E]2 |
[V:RH] ^^cddgg^^f | ^^f^ff^ee=e | edd^^cc^c | c^BB=BBA |
[V:RH2] x6 | x6 | x6 | x6 |
[V:LH] D,2 [K:clef=treble] [B,DGB]2 z2 | [K:clef=bass] D,,2 [C^^F]2 z2 | G,,2 [^B,F]2 z2 | z6 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] [Ge]6 | [^^Fd]6 | z ([FG]{/B}[FA]) z/ ([FG]/ [Fd]2) | z ([FG]{/B}[FA]) z/ ([FG]/ [Ec]2) |
[V:RH2] x6 | x6 | x6 | x6 |
[V:LH] C,2 [G,CE]2 [G,CE]2 | D,6 | G,,2 [D,G,^B,]2 [D,G,B,]2 | C,2 ([G,D]2 [G,C]2) |
[V:LH2] x6 | x2 [^A,C]2 [A,C]2 | x6 | x6 |
[V:RH] ([Ec]6 | [D^B]6) | z ([=DE]{/G}[DF]) z/ ([DE]/ [DB]2) | z ([=DE]{/G}[CF]) z/ ([CE]/ [CA]2) |
[V:RH2] x6 | x6 | x6 | x6 |
[V:LH] E,,2 [E,A,]2 [E,A,]2 | E,,2 [F,A,]2 [F,A,]2 | E,,2 G,2 [E,G,]2 | A,,2 [E,A,]2 [D,A,]2 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] A4 G2- | (G^AABB^B | d4 c2) | (cFFGGA |
[V:RH2] [^B,F]6 | ^E6 | E6 | D6 |
[V:LH] G,,2 [G,D]2 [G,D]2 | C,2 [G,B,C]2 [G,B,C]2 | F,,2 [^A,F]2 [A,F]2 | B,,2 [A,B,]2 [A,B,]2 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] c4 B2) | (BAG!pralltriller!FEF | ^^FGG,EED | C2) z2 (G2 ||
[V:RH2] =D6 | C6 | x6 | x6 ||
[V:LH] (E,,2 [B,,G,]2 ^E,,2 | F,,2 [D,A,]2) z2 | G,,2 [E,C]2 [F,^B,]2 | C,,2 [G,E]2 z2 ||
[V:LH2] x6 | x6 | x6 | x6 ||
[V:RH] gagfdG) | (fgfecG) | (efed^BF) | (dedcAE) |
[V:RH2] x6 | x6 | x6 | x6 |
[V:LH] ^B,,2 [G,D]2 [G,D]2 | C,2 [G,E]2 [G,E]2 | G,,2 [F,^B,]2 [F,B,]2 | A,,2 [E,C]2 [E,C]2 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] (cdcADc) | (cdcGCG) | (!>!GG,DGAG | ^^FG^Bce^f |
[V:RH2] x6 | x6 | x6 | x6 |
[V:LH] F,,2 [F,C]2 z2 | G,,2 [E,G,]2 z2 | G,,,2 z2 [F,^B,]2 | C,2 [G,E]2 [G,E]2 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] gagfdG) | (fgfecG) | (efed^BF) | (dedcAE) |
[V:RH2] x6 | x6 | x6 | x6 |
[V:LH] ^B,,2 [G,D]2 [G,D]2 | C,2 [G,CE]2 [G,CE]2 | G,,2 [F,^B,]2 [F,B,]2 | A,,2 [E,C]2 [E,C]2 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] (ABc=def | =g^gabc'=d' | d'e'^e'f'^^f'g' | c''2) z2 G2 |
[V:RH2] x6 | x6 | x6 | x6 |
[V:LH] F,,2 z2 [A,=DA]2 | z6 | G,,2 [G,^B,F]2 [G,B,F]2 | C,2 [G,E]2 z2 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] !pp!gagfdG | fgfecG | efed^BF | dedcAE |
[V:RH2] x6 | x6 | x6 | x6 |
[V:LH] ^B,,2 [G,D]2 [G,D]2 | C,2 [G,E]2 [G,E]2 | G,,2 [F,^B,]2 [F,B,]2 | A,,2 [E,C]2 [E,C]2 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] cdcADc | cdcGCG | !>!GG,DGAG | ^^FG^Bce^f |
[V:RH2] x6 | x6 | x6 | x6 |
[V:LH] F,,2 [F,C]2 [F,C]2 | G,,2 [E,G,]2 z2 | G,,,2 z2 [F,^B,]2 | C,2 [G,E]2 [G,E]2 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] gagfdG | fgfecG | efed^BF | dedcAE |
[V:RH2] x6 | x6 | x6 | x6 |
[V:LH] ^B,,2 [G,D]2 [G,D]2 | C,2 [G,E]2 [G,E]2 | G,,2 [F,^B,]2 [F,B,]2 | A,,2 [E,C]2 z2 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] ABc=def | =g^gabc'=d' | d'e'^e'f'^^f'g' | c''2 z2 || [K:Db] (F2 | !mf!f6 |
[V:RH2] x6 | x6 | x6 | x4 || [K:Db] x2 | x6 |
[V:LH] F,,2 z2 [A,=DA]2 | z6 | G,,2 [G,^B,F]2 [G,B,F]2 | C,2 [G,CE]2 || [K:Db] z2 | D,,2 [A,DF]2 [A,DF]2- |
[V:LH2] x6 | x6 | x6 | x4 || [K:Db] x2 | x6 |
[V:RH] f4 e2- | e4 d2 | c2 B2 F2) | G2 z4 |
[V:RH2] x6 | x6 | x6 | x6 |
[V:LH] [A,DF]2 [A,DF]2 [D=A,-F]2 | [D,A,]2 [B,F]2 B,2- | B,6- | B,2 B,2 [B,G]2- |
[V:LH2] x6 | x4 F2- | F2 (D,2 =D,2 | E,2) x4 |
[V:RH] (g4 f2- | f2 e3 d | cdfecB | A2) z2 a2- |
[V:RH2] x6 | x6 | x6 | x6 |
[V:LH] [B,G]2 [B,G]2 [G=B,-]2 | [E,B,]2 [CG]2 C2- | C6- | C2 [CA]2 [CA]2 |
[V:LH2] x6 | x4 G2- | G2 (E,2 =E,2 | F,6) |
[V:RH] a2 g2 f2 | f2 e2 d'2- | d'4 d'2- | d'2 c'3 b |
[V:RH2] x6 | x6 | x6 | x6 |
[V:LH] F,2 [B,=DA]2 [B,DA]2 | G,2 [K:clef=treble] [B,EG]2 [B,EB]2- | [K:clef=treble] [B,EB]2 [B,EB]2 [B,EB]2 | [K:clef=bass] =G,2 [K:clef=treble] [D=EB]2 [DEB]2 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] c'2 b2 __b2 | a2 =g2 _g2 | fc!pralltriller!dcdB | A2 z2 (!p!f2- |
[V:RH2] x6 | x6 | x6 | x6 |
[V:LH] [K:clef=treble] A,2 [Fd]2 z2 | [K:clef=bass] A,,2 z2 [A,CG]2 | D,2 [A,DF]2 [=G,D=E]2 | D,,2 [A,F]2 [A,F]2 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] f4 e2- | e2 d2 =A2) | (8:6:8(cB=EFGFB=A |
[V:RH2] x6 | x6 | x6 |
[V:LH] D,2 [A,F]2 [F=A,-]2 | [D,A,]2 [B,F]2 [B,-F]2 | [B,]6- |
[V:LH2] x6 | x6 | x2 (D,2 =D,2 |
[V:RH] (3A=G_G_g) z z2 | z2 z2 (f2- | f2 e2 d2 | {cde}d2 ceBc |
[V:RH2] x6 | x6 | x6 | x6 |
[V:LH] B,2 B,2 [GB,-]2 | [E,B,]2 [=B,G]2 [GB,-]2 | [E,B,]2 [CG]2 C2- | C6- |
[V:LH2] E,2) x4 | x6 | x4 G2- | G2 (E,2 =E,2 |
[V:RH] A2) z2 a2- | a2 g3 f | f2 e2 d'2- | d'4 d'2- |
[V:RH2] x6 | x6 | x6 | x6 |
[V:LH] C2 [CA]2 [CA]2 | F,2 [K:clef=treble] [B,=DA]2 [B,DA]2 | [K:clef=treble] G,2 [B,EG]2 [B,EB]2 | [K:clef=treble] =G,2 [D=EB]2 B,2 |
[V:LH2] F,2) x4 | x6 | x6 | x6 |
[V:RH] d'2 c'2 b2 | a2 =g2 _g2 | _f2 e2 d2 | cded_f=G || [K:C#m] G(agfdG) |
[V:RH2] x6 | x6 | x6 | x6 || [K:C#m] x6 |
[V:LH] [K:clef=treble] [=E=Gd]2 D2 [GB=e]2 | z6 | z6 | z6 || [K:C#m] [K:clef=bass] ^B,,2 [G,D]2 [G,D]2 |
[V:LH2] x6 | x6 | x6 | x6 || [K:C#m] x6 |
[V:RH] (fgfecG) | (efed^BF) | (dedcAE) | (cdcADc) |
[V:RH2] x6 | x6 | x6 | x6 |
[V:LH] C,2 [G,E]2 [G,E]2 | G,,2 [F,^B,]2 [F,B,]2 | A,,2 [E,C]2 [E,C]2 | F,,2 [F,C]2 z2 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] (cdcGCG) | (!>!GG,DGAG | ^^FG^Bce^f | gagfdG) |
[V:RH2] x6 | x6 | x6 | x6 |
[V:LH] G,,2 [E,G,]2 z2 | G,,,2 z2 [F,^B,]2 | C,2 [G,E]2 [G,E]2 | ^B,,2 [G,D]2 [G,D]2 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] (fgfecG) | (efed^BF) | (dedcAE) | (ABc=def |
[V:RH2] x6 | x6 | x6 | x6 |
[V:LH] C,2 [G,CE]2 [G,CE]2 | G,,2 [F,^B,]2 [F,B,]2 | A,,2 [E,C]2 [E,C]2 | F,,2 z2 [A,=DA]2 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] =g^gabc'=d' | d'e'^e'f'^^f'g' | c''2) z2 G2 | !pp!gagfdG |
[V:RH2] x6 | x6 | x6 | x6 |
[V:LH] z6 | G,,2 [G,^B,F]2 [G,B,F]2 | C,2 [G,E]2 z2 | ^B,,2 [G,D]2 [G,D]2 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] fgfecG | efed^BF | dedcAE | cdcADc |
[V:RH2] x6 | x6 | x6 | x6 |
[V:LH] C,2 [G,E]2 [G,E]2 | G,,2 [F,^B,]2 [F,B,]2 | A,,2 [E,C]2 [E,C]2 | F,,2 [F,C]2 [F,C]2 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] cdcGCG | !>!GG,DGAG | ^^FG^Bce^f | gagfdG |
[V:RH2] x6 | x6 | x6 | x6 |
[V:LH] G,,2 [E,G,]2 z2 | G,,,2 z2 [F,^B,]2 | C,2 [G,E]2 [G,E]2 | ^B,,2 [G,D]2 [G,D]2 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] fgfecG | efed^BF | dedcAE | ABc=def |
[V:RH2] x6 | x6 | x6 | x6 |
[V:LH] C,2 [G,E]2 [G,E]2 | G,,2 [F,^B,]2 [F,B,]2 | A,,2 [E,C]2 z2 | F,,2 z2 [A,=DA]2 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] =g^gabc'=d' | d'e'^e'f'^^f'g' | c''2 z2 (G2- || [Ge]6 |
[V:RH2] x6 | x6 | x6 || x6 |
[V:LH] z6 | G,,2 [G,^B,F]2 [G,B,F]2 | C,2 [G,E]2 z2 || C,,2 [G,CE]2 [G,CE]2 |
[V:LH2] x6 | x6 | x6 || x6 |
[V:RH] [^^Fd]6) | z ([FG]{/B}[FA]) z/ ([FG]/ [Fd]2) | z ([FG]{/B}[FA]) z/ ([FG]/ [Ec]2) | ([Ec]6 |
[V:RH2] x6 | x6 | x6 | x6 |
[V:LH] D,,2 [D,^A,C]2 [D,A,C]2 | G,,2 [D,G,^B,]2 [D,G,B,]2 | C,2 ([G,D]2 [G,C]2) | E,,2 [E,A,]2 [E,A,]2 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] [D^B]6) | z ([=DE]{/G}[DF]) z/ ([DE]/ [DB]2) | z ([=DE]{/G}[CF]) z/ ([CE]/ [CA]2) | A4 G2- |
[V:RH2] x6 | x6 | x6 | [^B,F]6 |
[V:LH] E,,2 [F,A,]2 [F,A,]2 | E,,2 G,2 [E,G,]2 | A,,2 [E,A,]2 [D,A,]2 | G,,2 [G,D]2 [G,D]2 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] GGGAA^A | c4 B2- | BBBcc^^c | ^^cddgg^^f |
[V:RH2] E6 | [DA]6 | G4 G2 | x6 |
[V:LH] C,2 G,2 F,2 | B,,2 [B,F]2 [B,F]2 | E,6 | D,2 [K:clef=treble] [B,DGB]2 z2 |
[V:LH2] x2 C4 | x6 | x2 [B,E]2 [^A,E]2 | x6 |
[V:RH] ^^f^ff^ee=e | edd^^cc^c | c^BB=BBA | [Ge]6 |
[V:RH2] x6 | x6 | x6 | x6 |
[V:LH] [K:clef=bass] D,,2 [C^^F]2 z2 | G,,2 [^B,F]2 z2 | z6 | C,2 [G,CE]2 [G,CE]2 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] [^^Fd]6 | z ([FG]{/B}[FA]) z/ ([FG]/ [Fd]2) | z ([FG]{/B}[FA]) z/ ([FG]/ [Ec]2) | ([Ec]6 |
[V:RH2] x6 | x6 | x6 | x6 |
[V:LH] D,6 | G,,2 [D,G,^B,]2 [D,G,B,]2 | C,2 ([G,D]2 [G,C]2) | E,,2 [E,A,]2 [E,A,]2 |
[V:LH2] x2 [^A,C]2 [A,C]2 | x6 | x6 | x6 |
[V:RH] [D^B]6) | z ([=DE]{/G}[DF]) z/ ([DE]/ [DB]2) | z ([=DE]{/G}[CF]) z/ ([CE]/ [CA]2) | A4 G2- |
[V:RH2] x6 | x6 | x6 | [^B,F]6 |
[V:LH] E,,2 [F,A,]2 [F,A,]2 | E,,2 G,2 [E,G,]2 | A,,2 [E,A,]2 [D,A,]2 | G,,2 [G,D]2 [G,D]2 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] (G^AABB^B | d4 c2) | (cFFGGA | c4 B2) |
[V:RH2] ^E6 | E6 | D6 | =D6 |
[V:LH] C,2 [G,B,C]2 [G,B,C]2 | F,,2 [^A,F]2 [A,F]2 | B,,2 [A,B,]2 [A,B,]2 | (E,,2 [B,,G,]2 ^E,,2 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] (BAG!pralltriller!FEF | ^^FGG,EED | C2) z2 (G2 || gagfdG) |
[V:RH2] C6 | x4 G2- | G4 x2 || x6 |
[V:LH] F,,2 [D,A,]2) z2 | G,,2 [E,C]2 [F,^B,]2 | C,,2 [G,E]2 z2 || ^B,,2 [G,D]2 [G,D]2 |
[V:LH2] x6 | x6 | x6 || x6 |
[V:RH] (fgfecG) | (efed^BF) | (dedcAE) | (cdcADc) |
[V:RH2] x6 | x6 | x6 | x6 |
[V:LH] C,2 [G,CE]2 [G,CE]2 | G,,2 [F,^B,]2 [F,B,]2 | A,,2 [E,C]2 [E,C]2 | F,,2 [F,C]2 z2 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] (cdcGCG) | (!>!GG,DGAG | ^^FG^Bce^f | gagfdG) |
[V:RH2] x6 | x6 | x6 | x6 |
[V:LH] G,,2 [E,G,]2 z2 | G,,,2 z2 [F,^B,]2 | C,2 [G,E]2 [G,E]2 | ^B,,2 [G,D]2 [G,D]2 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] (fgfecG) | (efed^BF) | (dedcAE) | (ABc=def |
[V:RH2] x6 | x6 | x6 | x6 |
[V:LH] C,2 [G,CE]2 [G,CE]2 | G,,2 [F,^B,]2 [F,B,]2 | A,,2 [E,C]2 [E,C]2 | F,,2 z2 [A,=DA]2 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] =g^gabc'=d' | d'e'^e'f'^^f'g' | c''2) z2 G2 | !pp!gagfdG |
[V:RH2] x6 | x6 | x6 | x6 |
[V:LH] z6 | G,,2 [G,^B,F]2 [G,B,F]2 | C,2 [G,E]2 z2 | ^B,,2 [G,D]2 [G,D]2 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] fgfecG | efed^BF | dedcAE | cdcADc |
[V:RH2] x6 | x6 | x6 | x6 |
[V:LH] C,2 [G,E]2 [G,E]2 | G,,2 [F,^B,]2 [F,B,]2 | A,,2 [E,C]2 [E,C]2 | F,,2 [F,C]2 [F,C]2 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] cdcGCG | !>!GG,DGAG | ^^FG^Bce^f | gagfdG |
[V:RH2] x6 | x6 | x6 | x6 |
[V:LH] G,,2 [E,G,]2 z2 | G,,,2 z2 [F,^B,]2 | C,2 [G,E]2 [G,E]2 | ^B,,2 [G,D]2 [G,D]2 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] fgfecG | efed^BF | dedcAE | ABc=def |
[V:RH2] x6 | x6 | x6 | x6 |
[V:LH] C,2 [G,E]2 [G,E]2 | G,,2 [F,^B,]2 [F,B,]2 | A,,2 [E,C]2 z2 | F,,2 z2 [A,=DA]2 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] =g^gabc'=d' | d'e'^e'f'^^f'g' | c''2 z2 z2 |]
[V:RH2] x6 | x6 | x6 |]
[V:LH] z6 | G,,2 [G,^B,F]2 [G,B,F]2 | z2 [G,E]2 z2 |]
[V:LH2] x6 | x6 | C,4 x2 |]
`
  });

  add({
    id: 'piyano-chopin-dakika-valsi',
    group: 'Zor parçalar',
    title: 'Chopin · Dakika Valsi, Re bemol majör (Op. 64 No. 1)',
    tip: 'İlk dört ölçüde sağ el yalnızdır ve hep aynı dört notanın çevresinde döner: Sol, La bemol, Do, Si bemol. Bu dönüşü ağır ve eşit çalış, hız en son gelsin. 5. ölçüde giren sol eli ayrı öğren: bir kalın nota, ardından iki hafif akor.',
    abc: String.raw`X:1
T:Chopin · Dakika Valsi, Re bemol majör (Op. 64 No. 1)
C:Frédéric Chopin (1810–1849)
M:3/4
L:1/8
Q:1/4=240
%%score {RH | (LH LH2)}
V:RH clef=treble
V:LH clef=bass
V:LH2 clef=bass
K:Db
% Kaynak: Mutopia Project, Op. 64 No. 1 (Mutopia-2015/01/17-483), dizgi Magnus Lewis-Smith, CC0; dayandığı baskı: Edition Peters.
% 85. ölçünün son notası kaynakta Si naturel; ilk Fransız baskısındaki (Brandus) ve karşılaştırılan bütün dizgilerdeki gibi Si bemol yazıldı. Sol elin üst porteye
% taşan akorları (29-33. ölçüler ve benzerleri) sol elin partisinde, Sol anahtarıyla duruyor. Pedal işaretleri, "leggiero", "sostenuto" gibi yazılar ve çatallar alınmadı.
% Kontrol: Mutopia MIDI dosyasıyla çalındığı gibi (düzeltilen nota ve çarpmalar dışında) nota nota aynı; ilk Fransız baskısının Humdrum dizgisi (NIFC) ve beş MusicXML
% dizgisiyle ölçü ölçü karşılaştırıldı.
[V:RH] (!>!A2 =GAcB | =GABAcB | =GAcBGA | cB=GAcB |
[V:LH] z6 | z6 | z6 | z6 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] =GAcBGA | cB=GAcB | =GAcBGA | Bcdef_g |
[V:LH] D,2 [A,DF]2 [A,DF]2 | F,2 [A,DF]2 [A,DF]2 | D,2 [A,DF]2 [A,DF]2 | F,2 [A,DF]2 [A,DF]2 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] b3 agf | fe!pralltriller!e=d e2) | (b3 agf | f!pralltriller!e=defB |
[V:LH] A,,2 [A,CG]2 [A,CG]2 | E,2 [A,CG]2 [A,CG]2 | A,,2 [CG]2 [CG]2 | A,2 [CG]2 [CG]2 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] =GAcBGA | cB=GAcB | =GAcBGA | Bcdef_g |
[V:LH] D,2 [A,DF]2 [A,DF]2 | F,2 [A,DF]2 [A,DF]2 | D,2 [A,DF]2 [A,DF]2 | F,2 [A,DF]2 [A,DF]2 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] b3 agf | fe!pralltriller!e=d e2 | b3 agf | ef!pralltriller!e=de=e) |
[V:LH] A,,2 [A,CG]2 [A,CG]2 | E,2 [A,CG]2 [A,CG]2 | A,,2 [A,CG]2 [A,CG]2 | A,2 [CG]2 A,,2 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] |: (3(fgf=efag | fgf=efb | (3aba=gac'b | aba=gad' |
[V:LH] |: =A,,2 [F,C_E]2 [F,CE]2 | B,,2 [F,D]2 [F,D]2 | C,2 [A,E_G]2 [A,EG]2 | D,2 [A,F]2 z2 |
[V:LH2] |: x6 | x6 | x6 | x6 |
[V:RH] c'bagfe | dcBAGF | EDCEBA | =GABcde |
[V:LH] G,2 [B,E]2 z2 | A,,2 [F,A,D]2 z2 | A,,2 [G,A,]2 [G,A,C]2 | D,2 [A,DF]2 z2 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] (3f_gf=efag | fgf=efb | (3aba=gac'b | aba=gaf' |
[V:LH] x2 [K:clef=treble] [EF]2 [EF]2 | [K:clef=bass] x2 [K:clef=treble] [DF]2 [DF]2 | [K:clef=bass] x2 [K:clef=treble] [GA]2 [GA]2 | [K:clef=bass] D2 [K:clef=treble] [FA]2 z2 |
[V:LH2] =A,6 | B,6 | C6 | x6 |
[V:RH] e'd'c'bag | fedcBA | =AcBFGC |1 D2) z2 f2 :|
[V:LH] [K:clef=bass] _G,2 [K:clef=treble] [DEB]2 z2 | [K:clef=bass] A,,2 [F,A,D]2 z2 | _A,,2 [G,_A,]2 [G,A,]2 |1 D,2 [A,F]2 z2 :|
[V:LH2] x6 | x6 | x6 |1 x6 :|
[V:RH] [2 D2 z2 (A2- || A4 E2 | A4 =E2 | A4 F2 |
[V:LH] [2 D,2 [A,F]2 z2 || A,,2 [G,A,C]2 [G,A,C]2 | [G,A,C]2 [G,A,C]2 [G,A,C]2 | D,2 [A,D]2 [A,D]2 |
[V:LH2] [2 x6 || x6 | x6 | x6 |
[V:RH] f4) (f2- | f4 B2 | f4 c2 | e4 d2 |
[V:LH] A,,2 [A,DF]2 [A,DF]2 | E,2 [A,CG]2 [A,CG]2 | A,,2 [A,EG]2 [A,EG]2 | D,2 [A,DF]2 [A,DF]2 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] (4c2 e2 d2 B2 | A4 (E2 | A4) =E2 | A4 F2 |
[V:LH] F,2 [A,DF]2 [A,DF]2 | C,2 [G,A,]2 [G,A,]2 | A,,2 [G,A,]2 [G,A,C]2 | D,2 [A,D]2 [A,D]2 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] f6 | !trill!c2 =B2 c2 | a2 B2 =g2 | =A2 g2 _A2 |
[V:LH] =B,,2 [A,DF]2 [A,DF]2 | C,2 [A,CF]2 [A,CF]2 | C,,2 [=G,C=E]2 z2 | F,,2 z2 [F,C]2 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] f2 F2 B2 | A4 E2 | {/a}A4 =E2 | {/a}A4 F2 |
[V:LH] z6 | C,2 [G,A,]2 [G,A,]2 | A,,2 [G,A,C]2 [G,A,C]2 | D,2 [A,D]2 [A,D]2 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] {/a}f4) (f2 | {/a}f4 B2 | {/a}f4 c2 | {/a}e2 d2 c2 |
[V:LH] A,,2 [A,DF]2 [A,DF]2 | E,2 [A,CG]2 [A,CG]2 | A,,2 [A,EG]2 [A,EG]2 | D,2 [A,DF]2 [A,DF]2 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] {/a}e2 d3 B | {/a}A4 E2 | {/a}A4 =E2 | {/a}A4 F2 |
[V:LH] F,2 [A,DF]2 [A,DF]2 | x2 [G,A,]2 [G,A,]2 | A,,2 [G,A,C]2 [G,A,C]2 | _C,2 [F,A,E]2 [F,A,E]2 |
[V:LH2] x6 | C,6 | x6 | x6 |
[V:RH] f6) | (f4 B2 | e4 __B2 | e2 A2 =d2 |
[V:LH] B,,2 [F,A,=D]2 [F,A,D]2 | E,2 [D=G]2 [DG]2 | z2 [DG]2 [DG]2 | x2 [CG]2 z2 |
[V:LH2] x6 | x6 | x6 | A,4 x2 |
[V:RH] f2 e2 a2) | (!trill!A6- | !trill!A6- | !trill!A6- |
[V:LH] z6 | z6 | z6 | z6 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] !trill!A6 | =GAcBGA | cB=GAcB | =GAcBGA |
[V:LH] z6 | z6 | z6 | z6 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] cB=GAcB | !f!=GAcBGA | cB=GAcB | =GAcBGA |
[V:LH] z6 | D,,2 [A,DF]2 [A,DF]2 | F,2 [A,DF]2 [A,DF]2 | D,2 [A,DF]2 [A,DF]2 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] Bcdef_g | b3 agf | fe!pralltriller!e=d e2) | (b3 agf |
[V:LH] F,2 [A,DF]2 [A,DF]2 | A,,2 [A,CG]2 [A,CG]2 | E,2 [A,CG]2 [A,CG]2 | A,,2 [CG]2 [CG]2 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] f!pralltriller!e=defB | !p!=GAcBGA | cB=GAcB | =GAcBGA |
[V:LH] A,2 [CG]2 [CG]2 | D,2 [A,DF]2 [A,DF]2 | F,2 [A,DF]2 [A,DF]2 | D,2 [A,DF]2 [A,DF]2 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] Bcdef_g | b3 agf | fe!pralltriller!e=d e2) | (b3 agf |
[V:LH] F,2 [A,DF]2 [A,DF]2 | A,,2 [A,CG]2 [A,CG]2 | E,2 [A,CG]2 [A,CG]2 | A,,2 [A,CG]2 [A,CG]2 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] ef!pralltriller!e=de=e | (3fgf=efag | fgf=efb | (3aba=gac'b |
[V:LH] A,2 [CG]2 A,,2 | =A,,2 [F,C_E]2 [F,CE]2 | B,,2 [F,D]2 [F,D]2 | C,2 [A,E_G]2 [A,EG]2 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] aba=gad' | c'bagfe | dcBAGF | EDCEBA |
[V:LH] D,2 [A,F]2 z2 | _G,2 [B,E]2 z2 | A,,2 [F,A,D]2 z2 | A,,2 [G,A,]2 [G,A,C]2 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] =GABcde | (3fgf=efag | fgf=efb | (3aba=gac'b |
[V:LH] D,2 [A,DF]2 z2 | x2 [K:clef=treble] [EF]2 [EF]2 | [K:clef=bass] x2 [K:clef=treble] [DF]2 [DF]2 | [K:clef=bass] x2 [K:clef=treble] [GA]2 [GA]2 |
[V:LH2] x6 | =A,6 | B,6 | C6 |
[V:RH] aba=gaf' | e'd'c'bag | fedcBA | =AcBFGC |
[V:LH] [K:clef=bass] D2 [K:clef=treble] [FA]2 z2 | [K:clef=bass] _G,2 [K:clef=treble] [DEB]2 z2 | [K:clef=bass] A,,2 [F,A,D]2 z2 | _A,,2 [G,_A,]2 [G,A,]2 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] D2) z2 (!>!f2- | (3!pp!fgf=efag | fgf=efb | (3aba=gac'b |
[V:LH] D,2 [A,F]2 z2 | =A,,2 [F,C_E]2 [F,CE]2 | B,,2 [F,D]2 [F,D]2 | C,2 [A,E_G]2 [A,EG]2 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] aba=gad' | c'bagfe | dcBAGF | EDCEBA |
[V:LH] D,2 [A,F]2 z2 | _G,2 [B,E]2 z2 | A,,2 [F,A,D]2 z2 | A,,2 [G,A,]2 [G,A,C]2 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] =GABcde | (3fgf=efag | fgf=efb | (3aba=gac'b |
[V:LH] D,2 [A,DF]2 z2 | x2 [K:clef=treble] [EF]2 [EF]2 | [K:clef=bass] x2 [K:clef=treble] [DF]2 [DF]2 | [K:clef=bass] x2 [K:clef=treble] [GA]2 [GA]2 |
[V:LH2] x6 | =A,6 | B,6 | C6 |
[V:RH] aba=ga)(f'' | (8:6:8e''d''c''b'a'g'f'e' | (8:6:8d'c'bagfed | (8:6:8cB=AcBFGC |
[V:LH] [K:clef=bass] D2 [K:clef=treble] [FA]2 z2 | [K:clef=bass] _G,,2 [K:clef=treble] [DEB]2 z2 | [K:clef=bass] z6 | A,,2 [G,A,]2 [G,A,]2 |
[V:LH2] x6 | x6 | x6 | x6 |
[V:RH] !f!D4) z2 |]
[V:LH] D,,2 [F,A,F]2 z2 |]
[V:LH2] x6 |]
`
  });

  add({
    id: 'piyano-debussy-arabesk-1',
    group: 'Zor parçalar',
    title: 'Debussy · Arabesk No. 1',
    tip: 'Üçlemeler iki el arasında dolaşır: baştaki iki ölçüyü tek bir çizgi gibi, elden ele geçen yerde ses kopmadan çal. 6-9. ölçülerde sağ elde üçleme, sol elde eşit sekizlik vardır; önce her eli ayrı ayrı vuruş sayarak çalış, sonra yalnız vuruş başlarında buluşturarak birleştir.',
    abc: String.raw`X:1
T:Debussy · Arabesk No. 1
C:Claude Debussy (1862–1918)
M:4/4
L:1/8
Q:1/4=92
%%score {(RH RH2) | (LH LH2)}
V:RH clef=treble
V:RH2 clef=treble
V:LH clef=bass
V:LH2 clef=bass
K:E
% Kaynak: Mutopia Project, Première Arabesque (Mutopia-2011/10/25-1777), dizgi Keith OHara, CC0; dayandığı baskı: Durand et Fils 1904.
% Durand levhasının (D. & F. 4395) taramasıyla baştan sona okundu ve şu yerler ona göre düzeltildi: 7, 9, 77 ve 79. ölçülerin sol elinde Do diyez (kaynakta Si), 99 ve 101. ölçülerin son bas sesi bir oktav aşağıda;
% 75. ölçü sus ile başlar (kaynakta önceki nota uzar), 78. ölçünün ilk notası dörtlüktür (kaynakta sekizlik ve sus). Gürlük işaretleri de bu baskıdandır.
% 3, 4, 73 ve 74. ölçülerde sol elin bağlı notası baskıdaki gibi tam dörtlük yazıldı. 1. ve 2. ölçüde sol el baskıda sol anahtarıyladır, burada fa anahtarıyla; sesler aynıdır.
% 26, 31, 33 ve 95-98. ölçülerde üst porteye tırmanan üçlemeler sol elindir, burada alt portede durur. 103. ölçüde alt porteye yazılan üç nota sağ elindir. Pedal, çatallar ve hız yazıları alınmadı.
[V:RH] x8 | x8 | z2 (c2 f2 c2- | c2) (c2 f2 a2- |
[V:RH2] x2 (3cef (3gdB x2 | x2 (3Acd (3eBG x2 | x2 (3cFA- A2 (3cFA- | A2 (3cFA- A2 (3aAc |
[V:LH] (3!p!CEA z4 (3GDB, | (3A,CF z4 (3EB,G, | (3F,A,C- C2 (3E,A,C- C2 | (3D,A,C- C2 (3C,A,E- E2 |
[V:LH2] x8 | x8 | F,4 E,4 | D,4 C,4 |
[V:RH] a2 a4- (3agf) | z2 (3(!pp!efc (3eBc (3GBF | (3GEG D4 C2 | B,) z (3(efc (3eBc (3GBF |
[V:RH2] x8 | x8 | x8 | x8 |
[V:LH] (3(B,,F,A, [K:clef=treble] (3CDF (3Acd (3cBA) | [K:clef=bass] (E,,B,, E,G, B,G, E,B,,) | (E,,C, E,G, CG, E,C,) | (E,,B,, E,G, B,G, E,B,,) |
[V:LH2] x8 | x8 | x8 | x8 |
[V:RH] (3GEG D4 C2) | (3(B,A,B, C2- CE DE | C2) (G4 E2) | (3(DCD E2- EG FG |
[V:RH2] x8 | x8 | x8 | x8 |
[V:LH] (E,,C, E,G, CG, E,C,) | (F,,C, E,F, A,F, E,C,) | (G,,C, E,G, B,G, E,C,) | (A,,E, F,A, CA, F,E,) |
[V:LH2] x8 | x8 | x8 | x8 |
[V:RH] E2) (c4 (3^AcA | G2) (e4 (3cec) | (g3 f) (g3 f) | (g3 f) !tenuto!g !tenuto!f2 !tenuto!g |
[V:RH2] x8 | x8 | x8 | x8 |
[V:LH] (^A,,E, G,C) (C,F, ^A,E) | (E,^A, CG) (F,C E^A) | [K:clef=treble] (^A,E Gc) (CF ^Ae) | [K:clef=treble] (^A,E Gc) (CF ^Ae) |
[V:LH2] x8 | x8 | [K:clef=treble] x8 | x8 |
[V:RH] (!p!a4 g4 | f4 e4) | (d4 e2 gb) |
[V:RH2] x2 (3cef (3gdB x2 | x2 (3Acd (3eBG x2 | x8 |
[V:LH] [K:clef=treble] (3(CEA z4 (3GDB,) | [K:clef=treble] (3(A,CF z4 (3EB,G,) | [K:clef=treble] (3(^^F,CD (3^ADC) (3(G,CE (3BEC) |
[V:LH2] x8 | x8 | x8 |
[V:RH] (d4- dc eg) | (B4- BA ce | G4) (3z (!p!Ac (3egf | d2 G2) z (F Ac |
[V:RH2] x8 | x8 | x8 | x8 |
[V:LH] [K:clef=treble] (3(^^F,CD (3^ADC) [K:clef=bass] (3(E,=A,C (3GCA,) | (3(D,A,B, (3FB,A,) (3(C,F,A, (3EA,F,) | (3(^B,,F,G, (3DG,F,) (3(C,F,A, (3EA,F,) | (3(^B,,F,G, (3DG,F,) (3(=B,,F,A, (3=DA,F,) |
[V:LH2] x8 | [K:clef=bass] x8 | x8 | x8 |
[V:RH] E4) (3z (!p!FA (3ce=d | G2 F4 =D2) | (!p!C8- | C2 C2 E2 C2) |
[V:RH2] x8 | x8 | x8 | x8 |
[V:LH] (3(B,,E,G, (3=DG,E,) (3(B,,F,A, (3DA,F,) | (3(B,,E,G, (3=DG,E,) (3(E,,B,,E, (3F,G,B,) | (3(A,,,A,,E, (3=G,A,B, (3A,E,G, (3A,B,A,) | =G,8 |
[V:LH2] x8 | x8 | (3:2:2z A,,2- A,,6- | A,,8 |
[V:RH] F8- | F2 (F2 A2 F2 | B2 G2) (B2 G2 |
[V:RH2] x2 (3(A,B,C (3B,A,B, (3CB,A, | C4) D4- | D4 E4 |
[V:LH] (=D,,A,, F,6) | (B,,,B,, F,A, B,2) z2 | (G,,,G,, E,G, B,2) z2 |
[V:LH2] x8 | x8 | x8 |
[V:RH] ([Ac]8-) | [Ac]2 [FA]2 [GB]2 [Ac]2) | [Ac]8- | [Ac]2 (A2 B2 c2 | d2 e2 f2 g2 | a2 b2 c'2 d'2 | (!p!f'4) (e'4) |
[V:RH2] x8 | x8 | x8 | x2 (3FCE (3GDF (3AEG | (3BFA (3cGB (3dAc (3eBd | (3fce (3gdf (3aeg (3bfa | [gb]8 |
[V:LH] (3(F,,,F,,C, (3E,F,A, [K:clef=treble] (3CEF (3AGF | [K:clef=treble] (E4) D2 C2) | [K:clef=bass] (3(F,,,F,,C, (3E,F,A, [K:clef=treble] (3CEF (3AGF | [K:clef=treble] (E4) [K:clef=bass] F,4) | (.B,,2 .F,2 .A,2 .B,2 | [K:clef=treble] .D2 .F2 .A2 .B2) | [K:clef=bass] (E,,,E,, B,,E, G,B, EG) |
[V:LH2] x8 | [K:clef=treble] x8 | [K:clef=bass] x8 | [K:clef=treble] x8 | [K:clef=bass] x8 | [K:clef=treble] x8 | [K:clef=bass] x8 |
[V:RH] e8-) || [K:A] (3(!p!ede c2- cB Bc | A2 F4 G2) | (FE f4 e2) |
[V:RH2] x8 || [K:A] A6 G2 | F2 ^D6 | [G,D]2 [Bd]6 |
[V:LH] z4 E4 || [K:A] F6 D2 | [F,C]2 [B,,A,]6 | x2 (F4 E2) |
[V:LH2] x8 || [K:A] B,C D4 E,2 | x8 | ([E,,B,,]2 [G,D]6) |
[V:RH] (FE !sfz!g2- g!tenuto!b !tenuto!af) | (3(ede c2- cB Bc | A2 F2-) F(F FG) | (3(FEB, C4 [CE]2) |
[V:RH2] [A,C]2 [Ac]6 | A6 G2 | E4 ^D2 C2 | B,2 A,4 A,2 |
[V:LH] ([A,,E,]2 [E,A,CE]6) | (F6 =F2) | ([F,C]2 [B,,A,]4 [A,,^D,]2) | ([G,,E,]2 [F,,E,]4 [B,,,B,,]2 |
[V:LH2] x8 | (B,C D6) | x8 | x8 |
[V:RH] [B,E]6 z2 | [K:clef=bass] (3(!p!D,F,A, (3CB,A,) (3(G,B,D (3FED) | [K:clef=treble] (3(CEG (3BAG) (3(FAc (3edc) |
[V:RH2] (A,2 G,4) x2 | [K:clef=bass] x8 | [K:clef=treble] x8 |
[V:LH] [E,,B,,]4) (E,,2 E,2) | z2 (F,,4 E,,2) | z2 ([A,,,A,,]4 [D,,D,]2) |
[V:LH2] x8 | x8 | x8 |
[V:RH] (3(Bdf !f!a2-) (ag) (fe) | (fe dc) (dc BA) | [K:clef=bass] (3(!p!D,F,A, (3CB,A,) (3(G,B,D (3FED) | [K:clef=treble] (3(CEG (3BAG) (3(FAc (3edc) |
[V:RH2] x4 [Bd]2 [Gd]2 | [Ac]4 A4 | [K:clef=bass] x8 | [K:clef=treble] x8 |
[V:LH] z2 ([B,,,B,,]2 [F,B,DF]2) [E,,E,]2 | [A,,,A,,]2 E,2 (FE DC) | z2 (F,,4 E,,2) | z2 ([A,,,A,,]4 [D,,D,]2) |
[V:LH2] x8 | x8 | x8 | x8 |
[V:RH] (3(Bdf) !f!a2- ag fg | (3(Bdf) !f!a2- ag fg | (3(!p!ede c2- cB Bc | A2 F4 G2) |
[V:RH2] x4 [Bd]4 | x4 [Bd]4 | G4 F2 =F2 | E4 ^D4 |
[V:LH] z2 [B,,,B,,] z !>![F,B,DF]4 | z2 [D,,D,] z !>![F,B,DF]4 | D8 | [A,C]4 [B,,A,]4 |
[V:LH2] x8 | x8 | E,4 F,2 G,2 | x8 |
[V:RH] (FE f4 e2) | (FE g2- g!tenuto!b !tenuto!af) | (3(ede c2- cB Bc | A2 G2-) G(F FG) |
[V:RH2] [G,D]2 [Bd]6 | [A,C]2 [Ac]6 | A6 G2 | E4 ^D2 C2 |
[V:LH] x2 (F4 E2) | ([A,,E,]2 [E,A,CE]6) | (F6 =F2) | ([F,C]4 [B,,A,]2 [A,,^D,]2) |
[V:LH2] ([E,,B,,]2 [G,D]6) | x8 | B,C D6 | x8 |
[V:RH] (3FEB, C4 [CE]2 | [B,E]6 z2 || [K:C] (3!f!GFG [A,CE]4 [K:clef=bass] [F,B,D]2 | [K:clef=bass] [E,A,C]2 [D,F,G,]4 [E,A,C]2 |
[V:RH2] B,2 A,4 A,2 | (A,2 G,4) x2 || [K:C] [G,C]2 x6 | [K:clef=bass] x8 |
[V:LH] ([G,,E,]2 [F,,E,]4 [B,,,B,,]2) | [E,,B,,]4 (E,,2 E,2) || [K:C] [E,,C,]2 [F,,C,]4 G,,2 | A,,2 B,,4 A,,2 |
[V:LH2] x8 | x8 || [K:C] x8 | x8 |
[V:RH] [K:clef=bass] [F,B,D]2 [K:clef=treble] [A,CF]2 [G,CG]2 Ac | [Bd]4 G4 | (3(gfg e4 d2 |
[V:RH2] x6 [K:clef=treble] [CF]2 | F8 | c8- |
[V:LH] G,,2 F,,2 E,,2 [D,,D,]2 | G,,,G,, D,F, G,B, DF | [K:clef=treble] ([EG]4 [FA]4 |
[V:LH2] x8 | x8 | [K:clef=treble] x8 |
[V:RH] e4 f4) | (3gfg e4 g2 | (3^g^fg e4 g2 || [K:E] (!p!a4 g4 |
[V:RH2] c8 | c8- | c4 ^c4 || [K:E] x2 (3cef (3gdB x2 |
[V:LH] [K:clef=treble] [G_B]4 [FA]4) | [K:clef=treble] G8 | [K:clef=treble] ^G8 || [K:E] [K:clef=treble] (3(CEA z4 (3GDB,) |
[V:LH2] x8 | (E8- | E6- E^D) || [K:E] x8 |
[V:RH] f4 e4) | z2 (c2 f2 c2- | c2) (c2 f2 a2) | z2 (a4- (3agf) |
[V:RH2] x2 (3Acd (3eBG x2 | x2 (3cFA- A2 (3cFA- | A2 (3cFA- A2 (3aAc | x8 |
[V:LH] [K:clef=treble] (3(A,CF z4 (3EB,G,) | [K:clef=bass] (3F,A,C- C2 (3E,A,C- C2 | (3D,A,C- C2 (3C,A,E- E2 | (3(B,,F,A, [K:clef=treble] (3CDF (3Acd (3cBA) |
[V:LH2] x8 | [K:clef=bass] F,4 E,4 | D,4 C,4 | x8 |
[V:RH] z2 (3(!p!efc (3eBc (3GBF | (3GEG D4 C2 | B,2) (3(efc (3eBc (3GBF | (3GEG D4 C2) |
[V:RH2] x8 | x8 | x8 | x8 |
[V:LH] [K:clef=bass] (E,,B,, E,G, B,G, E,B,,) | (E,,C, E,G, CG, E,C,) | (E,,B,, E,G, B,G, E,B,,) | (E,,C, E,G, CG, E,C,) |
[V:LH2] x8 | x8 | x8 | x8 |
[V:RH] (3(B,A,B, C2- CE DE | C2) (G4 E2) | (3(DCD E2- EG FG | E2) (c4 (3^AcA |
[V:RH2] x8 | x8 | x8 | x8 |
[V:LH] (F,,C, E,F, A,F, E,C,) | (G,,C, E,G, B,G, E,C,) | (A,,E, F,A, CA, F,E,) | (^A,,E, G,C) (C,F, ^A,E) |
[V:LH2] x8 | x8 | x8 | x8 |
[V:RH] G2) (e4 (3cec) | (g3 f) (g3 f) | (g3 f) !tenuto!g !tenuto!f2 !tenuto!g | (!p!a4 g4 |
[V:RH2] x8 | x8 | x8 | x2 (3cef (3gdB x2 |
[V:LH] (E,^A, CG) (F,C E^A) | [K:clef=treble] (^A,E Gc) (CF ^Ae) | [K:clef=treble] (^A,E Gc) (CF ^Ae) | [K:clef=treble] (3(CEA z4 (3GDB,) |
[V:LH2] x8 | [K:clef=treble] x8 | x8 | x8 |
[V:RH] f4 e4) | (a2 bc' ag ag- | g2 f2- f2 e2-) | e(=d ef dc dc- | c2 B4 A2-) |
[V:RH2] x2 (3Acd (3eBG x2 | x2 e2 x2 d2 | c4 B4 | x2 A2 x2 G2 | F4 E4 |
[V:LH] [K:clef=treble] (3(A,CF z4 (3EB,G,) | [K:clef=treble] (3(CEA (3cAE) (3(B,DG (3BGD) | [K:clef=treble] (3(A,CF (3AFC) (3(G,B,E (3GEB,) | [K:clef=bass] (3(F,A,=D (3FDA,) (3(E,G,C (3ECG,) | (3(=D,F,B, (3=DB,F,) (3(C,E,A, (3CA,E,) |
[V:LH2] x8 | (C4 B,4 | A,4 G,4) | [K:clef=bass] (F,4 E,4 | =D,4 C,4) |
[V:RH] (AG AG cA F2-) | [M:2/4] FE FE | [M:4/4] A8- | A8 | G8 |
[V:RH2] =D4 C4 | [M:2/4] B,4 | [M:4/4] x8 | x8 | x8 |
[V:LH] (3(B,,^E,G, (3B,G,E,) (3(A,,C,F, (3A,F,C,) | [M:2/4] (3(G,,B,,E, (3G,E,B,,) | [M:4/4] (3(F,,C,E, (3F,A,B, [K:clef=treble] (3CEA (3Bce | [K:clef=treble] (3abc' (3e'c'b (3aec (3BAE) | [K:clef=bass] (3(B,,,B,,D, (3G,B,D [K:clef=treble] (3GBd (3gbB) |
[V:LH2] B,,4 A,,4 | [M:2/4] G,,4 | [M:4/4] x8 | [K:clef=treble] x8 | [K:clef=bass] x8 |
[V:RH] F8 | E2 (3(!p!e'f'c' (3e'bc' (3gbf | (3geg d4 c2 | B2) (3(!pp!efc (3eBc (3GBF |
[V:RH2] x8 | x8 | x8 | x8 |
[V:LH] [K:clef=bass] (3(B,,,B,,D, (3A,B,D [K:clef=treble] (3ABd (3abB) | [K:clef=bass] (E,,B,, E,G, B,G, E,B,,) | (E,,C, E,G, CG, E,C,) | (E,,B,, E,G, B,G, E,B,,) |
[V:LH2] x8 | x8 | x8 | x8 |
[V:RH] (3GEG D4 C2) | (3z B,E, (3z CG, (3z EB, (3z FC | (3z BE (3z cG (3z eB (3z fc | (3z be (3z c'g (3z e'b (3z f'c' |
[V:RH2] x8 | x8 | x8 | x8 |
[V:LH] (E,,C, E,G, CG, E,C,) | (E,,2 B,,2 E,2 G,2) | (E,2 B,2 E2 G2) | [K:clef=treble] (E2 B2 e2 g2) |
[V:LH2] x8 | x8 | x8 | [K:clef=treble] x8 |
[V:RH] (!pp!!tenuto![e'g']2 !tenuto![e'g']4 !tenuto![e'g']2) | E2 z2 z4 |]
[V:RH2] x8 | x8 |]
[V:LH] [K:clef=treble] (!tenuto![eb]2 !tenuto![eb]4 !tenuto![eb]2) | [K:clef=bass] [E,,E,]2 z2 z4 |]
[V:LH2] x8 | [K:clef=bass] x8 |]
`
  });

  add({
    id: 'piyano-debussy-clair-de-lune',
    group: 'Zor parçalar',
    title: 'Debussy · Clair de lune (Ay Işığı)',
    tip: 'İlk bölümde çoğu ölçü bağla başlar: ilk vuruşta yeni nota basma, tuttuğun ses sürsün, sen içinden say. 17. ölçünün başındaki kalın Si bemolü sağ elinle al. 27. ölçüden sonra sol el altışar altışar dalgalanır, onu üstteki ezgiden hep hafif tut.',
    abc: String.raw`X:1
T:Debussy · Clair de lune (Ay Işığı)
C:Claude Debussy (1862–1918) · Suite bergamasque, 3. parça
M:9/8
L:1/16
Q:3/8=50
%%score {(RH RH2) | (LH LH2 LH3)}
V:RH clef=treble
V:RH2 clef=treble
V:LH clef=treble
V:LH2 clef=treble
V:LH3 clef=treble
K:Db
% Kaynak: Mutopia Project, Suite bergamasque No. 3 (Mutopia-2010/12/21-1778), dizgi Keith OHara, CC0; dayandığı baskı: E. Fromont, Paris 1905 (ilk baskı).
% İlk baskının taraması (Bibliothèque nationale de France, Wikimedia Commons) baştan sona okundu. Ona göre düzeltilenler: 13. ölçünün son Fa sesi sonraki ölçüye bağlandı,
% 27. ölçüde La bemolün, 59 ve 64. ölçülerde bas seslerin uzunluğu. Baskıdan ayrılan iki yer: 67. ölçüde sol elin Fa ve Do sesleri baskıda bemolsüzdür, 69. ölçünün beşinci sesi
% baskıda Re bemoldür; karşılaştırılan bütün dizgiler ve aynı motifin öbür geçişleri buradaki gibidir.
% Sol elin baskıda iki porte arasında bölünen kırık akorları alt portede toplandı; 8 çizgisiyle yazılan tiz notalar gerçek yerinde yazıldı. Dokuz sekizliğe yayılan dört ve altı
% eşit nota noktalı sekizlik olarak yazıldı, süreleri aynıdır. 17. ölçünün başındaki Si bemolü baskı sağ ele verir (m.d.). Pedal, gürlük çatalları ve tempo yazıları alınmadı.
% Kontrol: Mutopia MIDI dosyasıyla ve üç bağımsız dizgiyle (DCML ile iki MusicXML) ölçü ölçü karşılaştırıldı.
[V:RH] z4 [fa]2- (!pp![fa]6 [df]6-) | ([df]2[ce]2[df]2 [ce]12-) | ([ce]2[Bd]2[ce]2 (2d2f2- (2f2d2- |
[V:RH2] x18 | x18 | x6 B12- |
[V:LH] z2 [FA]4- [FA]12 | [G__B]12- [GB]6 | [FA]12- [FA]6 |
[V:LH2] x18 | x18 | x18 |
[V:LH3] x18 | x18 | x18 |
[V:RH] d2[Ac]2[Bd]2 [c-A]12) | ([c]2B2c2 B2e2B2 A2B2A2- | A2G2A2 G6 F6-) |
[V:RH2] B2 x16 | G12 G6 | E12 E6 |
[V:LH] [EG]12- [EG]6 | E12 E6 | [K:clef=bass] D12 C6 |
[V:LH2] x18 | D12 C6 | [K:clef=bass] B,12 =A,6 |
[V:LH3] x18 | x18 | [K:clef=bass] x18 |
[V:RH] (F2F2G2 F2B2F2 E2F2E2- | E2D2E2 D6 C6 |
[V:RH2] D12- D6 | B,12 A,6 |
[V:LH] [K:clef=bass] B,12- B,6 | [K:clef=bass] A,12 G,6 |
[V:LH2] A,12 G,6 | F,12 (2E,2A,,2- |
[V:LH3] x18 | x18 |
[V:RH] z6 [fa]6 [df]6-) | ([df]2e2f2 e12-) |
[V:RH2] x18 | x2 [GB]4- [GB]12 |
[V:LH] [K:clef=bass] x2 [F,A,]2 [K:clef=treble] [FA]2- [FA]12 | [K:clef=bass] z2 [D,G,B,D]4- [D,G,B,D]12 |
[V:LH2] [D,,A,,]2 x16 | [G,,D,]12 x6 |
[V:LH3] x18 | x18 |
[V:RH] (e2[Dd]2[Ee]2 [Ada]6 [f-Fd]6) | ([f]2e2f2 e6 d6-) |
[V:RH2] x2 A4 x12 | x2 [GB]4- [GB]12 |
[V:LH] [K:clef=bass] z2 [F,A,]4 [DF]6 [A,D]6 | [K:clef=bass] z2 [D,G,B,D]4- [D,G,B,D]12 |
[V:LH2] [F,,D,]12 x6 | [G,,D,]12 x6 |
[V:LH3] x18 | x18 |
[V:RH] (d2[Dd]2[Ee]2 (2[Bb]2[Aa]2- (2[Aa]2[f-F]2 | [f]2e2f2 (2e2d2- (2d2B2) |
[V:RH2] x2 A4 f12 | x2 [FB]4- [FB]12 |
[V:LH] [K:clef=bass] z2 [F,_C]4 [CDF]6- [CDF]2 z2 z2 | [K:clef=bass] z2 E4- (2E2D2- D6 |
[V:LH2] A,,12- A,,6 | B,,12 x6 |
[V:LH3] x18 | x2 [F,B,]4- [F,B,]12 |
[V:RH] (2z2 (!pp!!tenuto![fbf']2- [fbf']2!tenuto![ebe']2!tenuto![ebe']2 !tenuto![ebe']2!tenuto![dbd']2!tenuto![dbd']2 | !tenuto![dbd']2!tenuto![cgbc']2!tenuto![cgbc']2 (2!tenuto![cgbc']2!tenuto![dbd']2 !tenuto![Bgb]6) | (2z2 ([fbf']2- [fbf']2!tenuto![gbg']2!tenuto![fbf']2 !tenuto![ebe']2!tenuto![fbf']2!tenuto![ebe']2 | !tenuto![dbd']2!tenuto![ebe']2!tenuto![dbd']2 (2!tenuto![cbc']2{/e'}!tenuto![dbd']2 [Bgb]6-) | ([Bgb]3[Gg]3[Aea]3[cc']3[Bgb]3[Gg]3) |
[V:RH2] x18 | x18 | x18 | x18 | x18 |
[V:LH] [K:clef=bass] (2z2 [K:clef=treble] !tenuto![FGB]2- [FGB]2!tenuto![EGB]2!tenuto![EGB]2 !tenuto![EGB]2!tenuto![DGB]2!tenuto![DGB]2 | !tenuto![DGB]2!tenuto![CGB]2!tenuto![CGB]2 (2!tenuto![CGB]2!tenuto![DGB]2 !tenuto![B,DG]6 | [K:clef=bass] (2z2 [K:clef=treble] !tenuto![FGB]2- [FGB]2!tenuto![GBe]2!tenuto![FGB]2 !tenuto![EGB]2!tenuto![FGB]2!tenuto![EGB]2 | !tenuto![DGB]2!tenuto![EGB]2!tenuto![DGB]2 (2!tenuto![CGB]2!tenuto![DGB]2 !tenuto![B,EG]6 | [K:clef=bass] z3 G,3A,3C3B,3G,3 |
[V:LH2] [E,,,E,,]12 [K:clef=treble] x6 | x18 | [K:clef=bass] [E,,,E,,B,,]12 [K:clef=treble] x6 | x18 | [K:clef=bass] [A,,,A,,]12 x6 |
[V:LH3] x18 | [K:clef=treble] x18 | [K:clef=bass] x18 | [K:clef=treble] x18 | [K:clef=bass] x6 [CE]6 [EG]6 |
[V:RH] z2 !tenuto![Gceg]2!tenuto![Gceg]2 !tenuto![Gceg]2!tenuto![Gceg]2!tenuto![Acea]2 !tenuto![Gceg]6 | z3 ([Gg]3[Aa]3[dd']3[Bb]3[Gg]3) |
[V:RH2] x18 | x3 d6 x3 g6 |
[V:LH] [K:clef=bass] z2 (!tenuto![G,CE]2!tenuto![G,CE]2 !tenuto![G,CE]2!tenuto![G,CE]2!tenuto![_A,CE]2 !tenuto![G,CE]6) | [K:clef=bass] z3 G,3A,3D3B,3G,3 |
[V:LH2] [=A,,,=A,,]12 x6 | [B,,,B,,]12 x6 |
[V:LH3] x18 | x3 [B,D]6 x3 [DG]6 |
[V:RH] z2 !tenuto![GBeg]2!tenuto![GBeg]2 !tenuto![GBeg]2!tenuto![GBeg]2!tenuto![Acfa]2 !tenuto![GBeg]6 | z3 ([Gg]3[Aa]3[ee']3[dd']3[Bb]3) |
[V:RH2] x18 | x3 [Bd]9 [gb]6 |
[V:LH] [K:clef=bass] z2 (!tenuto![G,B,E]2!tenuto![G,B,E]2 !tenuto![G,B,E]2!tenuto![G,B,E]2!tenuto![A,CF]2 !tenuto![G,B,E]6) | [K:clef=bass] z3 G,3A,3E3D3B,3 |
[V:LH2] [C,,C,]12 x6 | [D,,D,]12 x6 |
[V:LH3] x18 | x3 [B,D]9 [GB]6 |
[V:RH] z2 !tenuto![Bgb]2!tenuto![Bgb]2 !tenuto![Bgb]2!tenuto![Bgb]2!tenuto![cac']2 !tenuto![Bgb]2!tenuto![dbd']2!tenuto![ebe']2 | !arpeggio![ad'a']12 !arpeggio![ad'a']6 |
[V:RH2] x18 | x18 |
[V:LH] [K:clef=bass] z2 [K:clef=treble] (!tenuto![B,DG]2!tenuto![B,DG]2 !tenuto![B,DG]2!tenuto![B,DG]2!tenuto![CEA]2 !tenuto![B,DG]2!tenuto![DGB]2!tenuto![EGB]2) | !arpeggio![FAdf]12 !arpeggio![_FABd_f]6 |
[V:LH2] [E,,E,]12 [K:clef=treble] x6 | x18 |
[V:LH3] x18 | [K:clef=treble] x18 |
[V:RH] !arpeggio![ad'a']12 !arpeggio![Aea]6 | (!pp![FA]12 _c4 d2) |
[V:RH2] x18 | x12 A6 |
[V:LH] !arpeggio![EGAde]12 !arpeggio![A,EGc]6 | [K:clef=bass] (D,,A,,D,F,A,D) (F,,C,F,A,CF) (A,,_F,A,_C_FA) |
[V:LH2] x18 | [K:clef=bass] D,,6 F,,6 A,,6 |
[V:LH3] x18 | [K:clef=bass] x18 |
[V:RH] ([FA]12 [A_c]4 A2) | ([Fd]4 [Ae]2 [df]6 [Fd]4 [df]2) |
[V:RH2] x18 | x18 |
[V:LH] [K:clef=bass] (D,,A,,D,F,A,D) (F,,C,F,A,CF) (A,,_F,A,_CA_F) | [K:clef=bass] (D,,A,,D,F,A,D FAFDA,F, A,F,D,A,,D,A,,) |
[V:LH2] D,,6 F,,6 A,,6 | x18 |
[V:LH3] x18 | x18 |
[V:RH] ([e=g]2[df]2[Bd]2 [Bd]6) z6 | (!p!B12 c4 f2) |
[V:RH2] x6 (=G2F2D2 D3B,3) | x16 AF |
[V:LH] [K:clef=bass] (E,,B,,E,=G,B,E =GEB,G,E,B,, E,,B,,E,G,E,B,,) | [K:clef=bass] (A,,E,G,B,CG) (G,,D,G,B,DG) (F,,C,F,A,C2) |
[V:LH2] x18 | A,,6 G,,6 F,,6 |
[V:LH3] x18 | x18 |
[V:RH] (!p!B12 c4 f2) | (g6- g3f3=d3e3 | b12 a6) |
[V:RH2] x16 AF | x6 gGBfGB =dGBeGB | x18 |
[V:LH] [K:clef=bass] (A,,E,G,B,CG) (G,,D,G,B,DG) (F,,C,F,A,C2) | [K:clef=bass] (E,,B,,E,G,B,E) G3F3=D3E3 | [K:clef=treble] (=DGBBgb) (EGBBgb) (C=EAc=ea) |
[V:LH2] A,,6 G,,6 F,,6 | E,,6 x12 | [K:clef=treble] =D6 E6 A,6 |
[V:LH3] x18 | x18 | [K:clef=treble] x18 |
[V:RH] ([fa]12 [a_c']4 d'2) | ([fa]12 [a_c']4 a2) | [K:C#m] (c'4 g2) (e'4 c'2) (g'4 e'2) |
[V:RH2] x18 | x18 | [K:C#m] c'3cge e'3ec'g g'3ge'b |
[V:LH] (D,A,DFAd) (A,CFAcf) (_C_FA_c_fa) | (D,A,DFAd) (A,CFAcf) (_C_FA_ca_f) | [K:C#m] (CEGB3) (EGBc3) (GBce3) |
[V:LH2] D,6 F,6 A,6 | D,6 F,6 A,6 | [K:C#m] B,6 C6 E6 |
[V:LH3] x18 | x18 | [K:C#m] x18 |
[V:RH] (g'6 f'12) | (f'12 a'4 c''2) |
[V:RH2] x18 | x16 c''c' |
[V:LH] (GAcgc'a) (FAcfc'a) (FAcfc'a) | (FAcfc'a) (FAcfc'a) (EAce) x2 |
[V:LH2] G6 F6 ^E6 | E6 D6 C6 |
[V:LH3] x18 | x18 |
[V:RH] (f12 a4 c'2) | (!f![c'e']2[bd']2[ac']2 (2[gb]2[fa]2- [fa]2[eg]2[df]2) | ([ce]2[Bd]2[Ac]2 [GB]2[FA]2[EG]2- [EG]2[DF]2[CE]2) | [K:Db] (!pp![DE]12 [EG]4 [EGB]2) |
[V:RH2] x18 | x18 | x12 A,6 | [K:Db] (G,4 A,2 B,4 D2 C6) |
[V:LH] (B,DFFcA) (A,CEFcA) (G,CEAea) | (F,CEFAc efecAF) (EFECA,F,) | [K:clef=bass] (F,,C,E,F,A,C ECA,F,E,C,) (F,,C,F,,C,F,,C,) | [K:Db] [K:clef=bass] (A,,E,A,,E,A,,E, A,,E,A,,E,A,,E, A,,E,A,,E,A,,E, |
[V:LH2] B,6 A,6 G,6 | F,12- F,6 | [K:clef=bass] x18 | [K:Db] x18 |
[V:LH3] x18 | x18 | [K:clef=bass] x18 | [K:Db] x18 |
[V:RH] ([DE]12 [EG]4 [EG-B-]2) | ([DGB]2[Acf]2[GBe]2 [GB]6 [GA]6) |
[V:RH2] (G,4 A,2 B,4 D2 C6) | x6 D2B,2D2 B,2C2E2 |
[V:LH] [K:clef=bass] A,,E,A,,E,A,,E, A,,E,A,,E,A,,E, A,,E,A,,E,A,,E,) | [K:clef=bass] (A,,E,,A,,E,A,,E, A,E,A,EA,E, A,E,A,,E,A,,E,,) |
[V:LH2] x18 | x18 |
[V:LH3] x18 | x18 |
[V:RH] ([DGB]2[Acf]2[GBe]2 [GB]6 [GA]6) | (e12 g4 b2) |
[V:RH2] x6 D2B,2D2 B,2C2E2 | e(EGBGE) x (EGBGE) x6 |
[V:LH] [K:clef=bass] (A,,E,,A,,E,A,,E, A,E,A,EA,E, A,E,A,E,A,E,) | [K:clef=treble] D12 (CEGBce) |
[V:LH2] x18 | [K:clef=treble] (G,4 A,2 B,4 D2 C6) |
[V:LH3] x18 | [K:clef=treble] x18 |
[V:RH] (e12 g4 b2) | (e'12- e'6- |
[V:RH2] e(EGBGE) x (EGBGE) x6 | x18 |
[V:LH] D12 (CEGBce) | (GBdegb) (GBdegc') (GBdegb) |
[V:LH2] (G,4 A,2 B,4 D2 C6) | G12- G6 |
[V:LH3] x18 | x18 |
[V:RH] e'6 d'6 e'6) | z6 ([f'a']6 f'6- | f'2[c'e']2[d'f']2 [c'e']12-) |
[V:RH2] x18 | x18 | x18 |
[V:LH] (G=Adeg=a) (GAdeg_c') (GAdega) | (!ppp!FAcfac') x6 z6 | (F=Acef=a) z6 z6 |
[V:LH2] G12- G6 | !tenuto!F12 !tenuto!F6 | !tenuto!F12 !tenuto!F6 |
[V:LH3] x18 | x18 | x18 |
[V:RH] ([c'e']2[bd']2[c'e']2 (2[bd']2[d'f']2- (2[d'f']2[bd']2- | [bd']2[ac']2[bd']2 [ac']12) |
[V:RH2] x6 b12- | b2 x16 |
[V:LH] (FABdfa) z6 z6 | (EGAceg) z6 z6 |
[V:LH2] !tenuto!F12 !tenuto!F6 | !tenuto!E12 !tenuto!E6 |
[V:LH3] x18 | x18 |
[V:RH] z2 ([gb]2[ac']2 b2e'2b2 a2b2a2- | a2[eg]2[fa]2 [eg]6 [f-=A]6) | ([f]2[df]2[eg]2 f2b2f2 e2f2e2- |
[V:RH2] x6 g6 f6- | f2 x16 | x6 d6 d6 |
[V:LH] DEGBde z6 !arpeggio![CEFAc]6 | [K:clef=bass] C,G,B,CEG B6 [CE]6 | [K:clef=treble] A,B,DFAB z6 !arpeggio![G,B,DE]6 |
[V:LH2] (D12 C6) | [K:clef=bass] (C,12 F,6) | [K:clef=treble] (A,12 G,6) |
[V:LH3] x18 | [K:clef=bass] x18 | [K:clef=treble] x18 |
[V:RH] e2[Bd]2[ce]2 [Bd]6 [Ac]6 | z6 !pp![fa]6 [df]6-) | ([df]2e2f2 e12-) |
[V:RH2] x18 | x18 | x2 [GB]4- [GB]12 |
[V:LH] (F,A,B,DFA) z6 [K:clef=bass] [G,C]6 | [K:clef=bass] x2 [F,A,]2 [K:clef=treble] [FA]2- [FA]12 | [K:clef=bass] z2 [D,G,B,D]4- [D,G,B,D]12 |
[V:LH2] F,12 [K:clef=bass] (2E,2A,,2 | [D,,A,,]8 [K:clef=treble] x8 x2 | [K:clef=bass] [G,,D,]12 x6 |
[V:LH3] x18 | [K:clef=bass] x6 [K:clef=treble] !>!_C12 | [K:clef=bass] x18 |
[V:RH] (e2[Dd]2[Ee]2 [Afa]6 [f-Fd]6) | ([f]2e2f2 e6 d6) |
[V:RH2] x2 A4 x12 | x2 [FB]4- [FB]12 |
[V:LH] [K:clef=bass] z2 [F,A,]4 [DF]6 D6 | [K:clef=bass] z2 E4- E6 D6 |
[V:LH2] A,,12 x6 | B,,12 x6 |
[V:LH3] x6 _C12 | x2 [F,B,]4- [F,B,]12 |
[V:RH] z2 (D2E2 [FB]6 [A,DF]6) | z2 (G2A2 [Bd]6 [DGB]6) |
[V:RH2] x2 (A,4 D6) x6 | x2 ([B,D]4 G6) x6 |
[V:LH] [K:clef=bass] F,,12- F,,6 | [K:clef=bass] x6 (E,6 E6) |
[V:LH2] x18 | E,,12 x6 |
[V:LH3] x18 | x18 |
[V:RH] z2 (B2c2 [cf]6 [CGA]6) | z18 |
[V:RH2] x2 ([CG]4 A6) x6 | x18 |
[V:LH] [K:clef=bass] (2(A,,2E,2 [K:clef=treble] a6 [K:clef=bass] A,6) | [K:clef=bass] (!pp!D,,A,,D,F,A,D) (F,,C,F,A,CF) (D,,A,,D,F,A,D) |
[V:LH2] A,,12 x6 | D,,6 F,,6 D,,6 |
[V:LH3] x18 | x18 |
[V:RH] z6 (_c6 d6) | z18 |
[V:RH2] x6 A6 _F6 | x18 |
[V:LH] [K:clef=bass] (F,,C,F,A,CF) (A,,_F,A,_C_FG A6) | [K:clef=treble] (D,A,DFAd) (F,CFAcf) (D,A,DFAd) |
[V:LH2] F,,6 A,,12 | [K:clef=treble] D,6 F,6 D,6 |
[V:LH3] x18 | [K:clef=treble] x18 |
[V:RH] z6 (_c'6 d'6) | (_c'6 d'6 _f'6) | [f'a']12- [f'a']6 | !arpeggio![ad'f'a']12 z6 |]
[V:RH2] x6 a12 | a12 x6 | x18 | x18 |]
[V:LH] (F,CFAcf) (A,_C_FA_c_f- f6) | (A,_C_FA_c_f- f6) [K:clef=bass] A,,6 | [K:clef=bass] (D,,A,,D,=F,A,D [K:clef=treble] F2A2d2 f2a2d'2) | !arpeggio![DAdf]12 z6 |]
[V:LH2] F,6 A,12 | A,12 [K:clef=bass] x6 | D,,12 [K:clef=treble] x6 | x18 |]
[V:LH3] x18 | x18 | [K:clef=bass] x18 | [K:clef=treble] x18 |]
`
  });

  add({
    id: 'piyano-schubert-impromptu-90-3',
    group: 'Zor parçalar',
    title: 'Schubert · Impromptu, Sol bemol majör (Op. 90 No. 3)',
    tip: 'Ezgi üstteki uzun notalardadır; altındaki altılamaları aynı elle, ondan belirgin biçimde hafif çal. Önce yalnız ezgiyi ve bası birlikte çal, altılamaları sonra ekle. 35-38. ölçülerde altılamalar pese iner, üst porte fa anahtarına döner; bunlar da sağ elindir. 85. ölçüdeki iniş ise sol elindir.',
    abc: String.raw`X:1
T:Schubert · Impromptu, Sol bemol majör (Op. 90 No. 3)
C:Franz Schubert (1797–1828)
M:4/2
L:1/8
Q:1/2=66
%%score {(RH RH2) | (LH LH2)}
V:RH clef=treble
V:RH2 clef=treble
V:LH clef=bass
V:LH2 clef=bass
K:Gb
% Kaynak: Mutopia Project, Impromptu Op. 90 No. 3, D 899 (Mutopia-2015/11/26-1193), dizgi Ph. Raynaud, CC0; dayandığı baskı: Breitkopf & Härtel 1888.
% G. Schirmer 1897 baskısının taramasıyla baştan sona okundu ve şu yerler ona göre düzeltildi: 4. ölçünün son iç notası La natürel (kaynakta La bemol), 30. ölçünün son bas oktavı Re (kaynakta altı Si) ve ondan önceki Si bemol noktalı ikilik,
% 51. ölçünün son bas notası Re bemol (kaynakta Re natürel); 43, 47 ve 52. ölçülerde Si bemol bas altılamaya bağlıdır (kaynakta bağ işareti yay olarak yazılmış), 53. ölçüdeki tril sonu notaları 54. ölçünün başına alındı.
% Altılamalar iki porteye bölünmüş olsa da sağ elindir ve burada hep üst portededir; pese indikleri yerlerde üst porte fa anahtarına döner. 85. ölçüdeki iniş sol elindir. 27. ölçünün son Si bemolü yalnız altılamanın içinde yazıldı.
% Sol bemol majör donanımı baskıda 80. ölçünün ortasında döner, burada 81. ölçünün başında; 80. ölçünün ikinci yarısı değiştirme işaretleriyle yazıldı. 71. ölçüdeki fp burada sfz. Pedal, çatallar ve hız yazıları alınmadı; hız sayısı öneridir.
[V:RH] (!pp!B8 .B4 .B4) | (B8 G8) |
[V:RH2] (6:4:6z B,DGDB, (6:4:6DB,DGDB, (6:4:6z B,DGDB, (6:4:6z B,DGDB, | (6:4:6z B,EGEB, (6:4:6EB,EGEB, (6:4:6z G,B,EB,G, (6:4:6B,G,B,EB,G, |
[V:LH] [G,,D,]8 [G,,D,]4 [G,,D,]4 | [E,,E,]8- [E,,E,]8 |
[V:LH2] x16 | x16 |
[V:RH] (A8 G2 F2 E2 D2) | G4 B4 !p!A6 =A2 |
[V:RH2] (6:4:6z A,CECA, (6:4:6CA,CECA, (3z A,C (3z A,C (3z A,C (3z F,A, | (6:4:6z G,B,DB,G, (6:4:6z =CEGEC (6:4:6z A,DFDA, (6:4:6DA,DFD=A, |
[V:LH] [C,,C,]8 [D,,D,]6 [C,D,]2 | [B,,D,]4 [G,,E,]4 !arpeggio![D,,F,]8 |
[V:LH2] x16 | x16 |
[V:RH] (B8 B4 B4) | (B8 G4 F4) |
[V:RH2] (6:4:6z B,DGDB, (6:4:6DB,DGDB, (6:4:6z B,DGDB, (6:4:6z B,DGDB, | (6:4:6z B,EGEB, (6:4:6EB,EGEB, (6:4:6z G,B,EB,G, (6:4:6z F,A,=DA,F, |
[V:LH] [G,,D,]8 [G,,D,]4 [G,,D,]4 | [E,,E,]8- ([E,,E,]4 [B,,,B,,]4) |
[V:LH2] x16 | x16 |
[V:RH] (E4 A4 G2 F2 E2 F2) | (!p!A8 G8) |
[V:RH2] (6:4:6z E,G,CG,E, (6:4:6z A,CECA, (3z CA, (3z CA, (3z CA, (3z CA, | (6:4:6z CDFDC (6:4:6DCDFDC (6:4:6z G,B,DB,G, (6:4:6B,G,B,DB,G, |
[V:LH] [C,,C,]4 [A,,,A,,]4 [D,,D,]8 | [G,,D,]8- [G,,D,]8 |
[V:LH2] x16 | x16 |
[V:RH] (A8 B8) | (d6 c2) c8 |
[V:RH2] (6:4:6z A,DFDA, (6:4:6DA,DFDA, (6:4:6z DE=GED (6:4:6EDEGED | (6:4:6z DEAED (6:4:6EDEAEC (6:4:6z CEAEC (6:4:6ECEAEC |
[V:LH] ([D,F,]8 [B,,E,=G,]8) | [A,,E,A,]8 [A,,E,A,]8 |
[V:LH2] x16 | x16 |
[V:RH] c8 (c4 d4) | (_f6 e2) e8 |
[V:RH2] (6:4:6z C_FAFC (6:4:6FCFAFC (6:4:6z CEGEC (6:4:6z FGBGF | (6:4:6z _FGcGF (6:4:6GFGcGE (6:4:6z EGcGE (6:4:6GEGcGE |
[V:LH] ([_F,A,]8 [E,G,]4) [D,G,B,]4 | [C,G,C]8 [C,G,C]8 |
[V:LH2] x16 | x16 |
[V:RH] !pp!e8 (e2 c2 B2 A2) | d8 (d2 c2 A2 E2) |
[V:RH2] (6:4:6z EGcGE (6:4:6GEGcGE (3z AF (3z AF (3z FD (3z FD | (6:4:6z DGBGD (6:4:6GDGBGD (3dGE (3cGE (3AEC (3ECA, |
[V:LH] [C,G,]8 (A,4 F,4) | [B,,G,]8 (G,4 A,4) |
[V:LH2] x8 C,8 | x8 C,8 |
[V:RH] G8 (G2 F2 B2 A2) | G8 G4 =G4 |
[V:RH2] (6:4:6z G,B,DB,G, (6:4:6B,G,B,DB,G, (3GCA, (3FCA, (3BDC (3ADC | (6:4:6z G,B,DB,G, (6:4:6B,G,B,DB,G, (6:4:6z G,B,DB,G, (6:4:6z =G,B,DB,G, |
[V:LH] D,8 ({D,,}D,4 G,2 F,2) | [G,,D,]8 [B,,D,]4 [B,,D,]4 |
[V:LH2] x8 D,8 | x16 |
[V:RH] (A8 B8) | (d6 c2) c8 |
[V:RH2] (6:4:6z A,DFDA, (6:4:6DA,DFDA, (6:4:6z D_F=GFD (6:4:6EDEGED | (6:4:6z DEBED (6:4:6EDEAEC (6:4:6z CEAEC (6:4:6ECEAEC |
[V:LH] [D,F,]8 (_F,4 E,4) | (=G,6 A,2) [E,A,]8 |
[V:LH2] x8 [B,,=G,]8 | [A,,E,]8 (A,,7 _G,,) |
[V:RH] c8 (c4 d4) | (_f6 e2) e8 |
[V:RH2] (6:4:6z C_FAFC (6:4:6FCFAFC (6:4:6z CEGEC (6:4:6z FGBGF | (6:4:6z _FGdGF (6:4:6GFGcGE (6:4:6z EGcGE (6:4:6GEGcGE |
[V:LH] (_F,,8 E,,4 !trill!D,,4) | {C,,D,,}C,,8- C,,8 |
[V:LH2] x16 | x16 |
[V:RH] !pp!e8 (e2 __e2 c2 A2) | d8 (d2 c2 A2 E2) |
[V:RH2] (6:4:6z EGcGE (6:4:6GEGcGE (3eAF (3__eAF (3cF__E (3AFD | (6:4:6z DGBGD (6:4:6GDGBGD (3d=GE (3cAE (3AEC (3E=CA, |
[V:LH] [C,G,]8 (A,4 F,4) | [B,,G,]8 (=G,2 A,2 E,4) |
[V:LH2] x8 C,8 | x8 (C,6 =C,2) |
[V:RH] G8 (G2 F2 B2 A2) | G8- G8 |
[V:RH2] (6:4:6z G,B,DB,G, (6:4:6B,G,B,DB,G, (3G_CA, (3FCA, (3BDC (3ADC | (6:4:6z G,B,DB,G, (6:4:6B,G,B,DB,G, (6:4:6B,G,B,DB,G, (6:4:6B,G,B,=DB,G, |
[V:LH] D,8 ({D,,}D,4 G,2 F,2) | [G,,D,]12 [F,,=D,]4 |
[V:LH2] x8 D,8 | x16 |
[V:RH] !f!!>!B8 !>!B8 | (B2 f2 =d2 c2) (c2 B2) (B2 A2) |
[V:RH2] (6:4:6z B,EGEB, (6:4:6EB,EGEB, (6:4:6z B,EGEB, (6:4:6EB,EGEB, | (3B=DF (3fFA (3=dFA (3cFA (3cFA (3BFA (3BB,F (3AB,F |
[V:LH] !sfz![E,,E,]6 (3E,,F,,G,, !sfz!G,,6 (3G,,A,,B,, | (!sfz!B,,2 C2 A,2 F,2) (=D,7 =C,/D,/) |
[V:LH2] x16 | B,,8- B,,8 |
[V:RH] (!p!A2 G2 F2 A2) [K:clef=bass] (E4 =D3) x | [K:clef=treble] !f!!>!B8 (!>!B6 c2) |
[V:RH2] (3AB,E (3GB,E (3FA,C (3AA,C [K:clef=bass] (6:4:6z E,G,B,G,E, (6:4:6z =D,F,B,F,B | [K:clef=treble] (6:4:6z B,EGEB, (6:4:6EB,EGEB, (6:4:6z B,EGEB, (6:4:6EB,EGEB, |
[V:LH] (E,4 A,,4) (B,,6 (3A,,G,,F,,) | E,,6 (3E,,F,,G,, G,,6 (3G,,A,,B,, |
[V:LH2] x16 | x16 |
[V:RH] (B2 f2 =d2 c2 B2 c2 B2 A2) | (!p!A2 G2 F2 c2) [K:clef=bass] (E4 =D2 [K:clef=treble] B2) |
[V:RH2] (3B=DF (3fFA (3=dFA (3cFA (3BFA (3cFA (3BB,F (3AB,F | (3AB,E (3GB,E (3FA,C (3cCF [K:clef=bass] (6:4:6z E,G,B,G,E, (3z =D,[F,B,] [K:clef=treble] (3BB,F |
[V:LH] (B,,2 C2 A,2 F,2) =D,4 !trill!D,7/2 =C,/4D,/4 | (E,4 A,,4) B,,6 [=D,,=D,]2 |
[V:LH2] B,,8- B,,8 | x16 |
[V:RH] (!pp!A2 G2 _F2 c2) [K:clef=bass] (E4 (D4) | [K:clef=treble] !pp!G8) (G4 A2 G2) |
[V:RH2] (3AB,E (3GB,E (3_FA,C (3cCF [K:clef=bass] (6:4:6z E,G,CG,E, (6:4:6z D,G,B,G,D, | [K:clef=treble] (6:4:6z G,CECG, (6:4:6CG,CECG, (6:4:6z G,B,_FB,G, (6:4:6AB,DGFB, |
[V:LH] ([E,,E,]4 [A,,,A,,]4 [G,,,G,,]4 _F,,4) | (E,,8 D,,8) |
[V:LH2] x16 | x16 |
[V:RH] (e6 d2) (d2 c2 A2 _F2) | [K:clef=bass] E6 (E2 [K:clef=treble] A2 G2 _F2 D2) | [K:clef=bass] !ppp!C8 C8 |
[V:RH2] (6:4:6z EGcGE (3GEG (3z =GE (3dAC (3cAC (3A_FC (3FDA, | [K:clef=bass] (6:4:6z E,G,CG,E, (6:4:6G,E,G,CG,E, [K:clef=treble] (3AB,D (3GB,D (3_FG,B, (3DG,B, | [K:clef=bass] (6:4:6z C,E,G,E,C, (6:4:6E,C,E,G,E,C, (6:4:6z C,_F,__A,F,C, (6:4:6F,C,F,A,F,C, |
[V:LH] (C,,8 _F,,8) | G,,8 (D,6 _F,2) | (C,,8 __A,,,6 (3A,,,__B,,,C,,) |
[V:LH2] x16 | x8 G,,8 | x16 |
[V:RH] [K:clef=bass] C8 (!sfz!C4 !p!B,4) | [K:clef=bass] !pp!C8 C8 |
[V:RH2] (6:4:6z C,E,G,E,C, (6:4:6E,C,E,G,E,C, (6:4:6z C,__E,=F,E,C, (6:4:6z D,_F,G,F,D, | (6:4:6z C,E,G,E,C, (6:4:6E,C,E,G,E,C, (6:4:6z C,_F,A,F,C, (6:4:6F,C,F,A,F,C, |
[V:LH] (C,,6 D,,/E,,/_F,,/G,,/) (__A,,4 G,,4) | (C,,8 A,,,6) (3(A,,,B,,,C,,) |
[V:LH2] x16 | x16 |
[V:RH] [K:clef=bass] C8 (!sfz!C4 B,4) | [K:clef=bass] !pp!C8 (C2 E2 [K:clef=treble] G2 c2) |
[V:RH2] (6:4:6z C,E,G,E,C, (6:4:6E,C,E,G,E,C, (6:4:6z C,__E,F,E,C, (6:4:6z D,_F,G,F,D, | (6:4:6z C,E,G,E,C, (6:4:6E,C,E,G,E,C, (3CE,G, (3EG,C [K:clef=treble] (3GCE (3cEG |
[V:LH] (C,,6 D,,/E,,/_F,,/G,,/) (A,,4 G,,4) | C,,8- C,,8 |
[V:LH2] x16 | x16 |
[V:RH] !f!!>!c8 (!>!B2 A6) | (!>!G2 F6) (!>!E2 =D6) |
[V:RH2] (6:4:6z C=DFDC (6:4:6DCDFDC (6:4:6z A,DFDA, (6:4:6DA,DFDA, | (6:4:6z A,B,CB,A, (6:4:6B,A,B,CB,A, (6:4:6z A,B,CB,A, (6:4:6B,A,B,CB,A, |
[V:LH] !>!A,,6 (3(A,,B,,C,) !>!C,6 (3(C,D,=D,) | !sfz!=D,6 (3(D,E,F,) (!sfz!F,6 F,,2) |
[V:LH2] x16 | x16 |
[V:RH] (!p!F2 E2 G2 F2 A2 G2 F2 A2) | [K:clef=bass] E8 =D4 [K:clef=treble] (F2 B2) |
[V:RH2] (3FG,B, (3EG,B, (3GA,C (3FA,C (3AB,E (3GB,E (3FA,C (3AA,C | [K:clef=bass] (6:4:6z E,G,B,G,E, (6:4:6G,E,G,B,G,E, (6:4:6z =D,F,B,F,D, [K:clef=treble] (3FB,=D (3BDF |
[V:LH] (G,,4 =D,,4 E,,4 A,,,4) | B,,,4- (6:4:6(B,,,=A,,,B,,,C,,B,,,A,,,) !f!B,,,6 [B,,,B,,]2 |
[V:LH2] x16 | x16 |
[V:RH] !f!c8 (!>!B2 A6) | (!>!G2 F6) (!>!E2 =D6) |
[V:RH2] (6:4:6z C=DFDC (6:4:6DCDFDC (6:4:6z A,DFDA, (6:4:6DA,DFDA, | (6:4:6z A,B,CB,A, (6:4:6B,A,B,CB,A, (6:4:6z A,B,CB,A, (6:4:6B,A,B,CB,A, |
[V:LH] !sfz![A,,,A,,]6 (3(A,,B,,C,) !f![C,,C,]6 (3(C,D,=D,) | !sfz![=D,,=D,]6 (3D,E,F, !sfz![F,,F,]6 (F,,2 |
[V:LH2] x16 | x16 |
[V:RH] (!p!F2 E2 G2 F2) (A2 G2 _F2 c2) | [K:clef=bass] (E8 =D8) | [K:clef=treble] !pp!B8 (B4 =c2 B2) |
[V:RH2] (3FG,B, (3EG,B, (3GA,C (3FA,C (3AB,E (3GB,E (3_FA,C (3cCF | [K:clef=bass] (6:4:6z E,G,B,G,E, (6:4:6G,E,G,B,G,E, (6:4:6z =D,F,B,F,D, (6:4:6F,D,F,B,F,D, | [K:clef=treble] (6:4:6z B,E=GEB, (6:4:6EB,EGEB, (6:4:6z B,=DADB, (6:4:6z DABAD |
[V:LH] (G,,4) !trill!=D,,4 E,,4 A,,,4) | B,,,4- (6:4:6(B,,,=A,,,B,,,C,,B,,,A,,,) (B,,,4 _A,,,4) | ([=G,,,=G,,]8 F,,8) |
[V:LH2] x16 | x16 | x16 |
[V:RH] (=g6 f2) (f2 e2 =c2 A2) | =G6 G2 (=c2 B2 A2 F2) | [K:clef=bass] E8 E8 |
[V:RH2] (6:4:6z =GBeBG (3BGB (3z =BG (3f=cE (3ecE (3cAE (3AF=C | (6:4:6z =G,B,EB,G, (6:4:6B,G,B,EB,G, (3=c=DF (3BDF (3AB,D (3FB,D | [K:clef=bass] (6:4:6z E,=G,B,G,E, (6:4:6G,E,G,B,G,E, (6:4:6z E,G,B,G,E, (6:4:6G,E,G,B,G,E, |
[V:LH] (E,,8 A,,8) | B,,8 (F,6 A,2) | (E,,8 D,,6) (3(_F,,E,,D,,) |
[V:LH2] x16 | x8 B,,8 | x16 |
[V:RH] [K:clef=bass] E8 E8 | [K:clef=bass] E8 [K:clef=treble] A8 |
[V:RH2] (6:4:6z E,A,CA,E, (6:4:6A,E,A,CA,E, (6:4:6z E,=G,DG,E, (6:4:6G,E,G,DG,E, | (6:4:6z E,A,CA,E, (6:4:6A,E,A,CA,E, [K:clef=treble] (6:4:6z A,C__ECA, (6:4:6CA,CECA, |
[V:LH] (C,,8 B,,,4-) (6:4:6(B,,,C,,B,,,D,,C,,B,,,) | (A,,,8 !trill!G,,,8) |
[V:LH2] x16 | x16 |
[V:RH] !sfz!c8- c8 | (B8 .B4 .B4) |
[V:RH2] (6:4:6z CDADC (6:4:6DCDADC (6:4:6__ECEAEC (6:4:6DCD!fermata!ADC | (6:4:6z B,DGDB, (6:4:6DB,DGDB, (6:4:6z B,DGDB, (6:4:6z B,DGDB, |
[V:LH] x4 (F,,A,,C,D,) (__E,4 !pp!!fermata!D,4) | [G,,D,]8 [G,,D,]4 [G,,D,]4 |
[V:LH2] {F,,,G,,,}[F,,,F,,]4 F,,4 F,,8 | x16 |
[V:RH] (B8 G8) | (A8 G2 F2 E2 D2) |
[V:RH2] (6:4:6z B,EGEB, (6:4:6EB,EGEB, (6:4:6z G,B,EB,G, (6:4:6B,G,B,EB,G, | (6:4:6z A,CECA, (6:4:6CA,CECA, (3GA,C (3FA,C (3EA,C (3DF,A, |
[V:LH] [E,,E,]8- [E,,E,]8 | [C,,C,]8 [D,,D,]6 [C,D,]2 |
[V:LH2] x16 | x16 |
[V:RH] (G4 B4) (!p!A6 =A2) | (B8 .B4 .B4) |
[V:RH2] (6:4:6z G,B,DB,G, (6:4:6z =CEGEC (6:4:6z A,DFDA, (6:4:6DA,DFD=A, | (6:4:6z B,DGDB, (6:4:6DB,DGDB, (6:4:6z B,DGDB, (6:4:6z B,DGDB, |
[V:LH] ([B,,D,]4 [G,,E,]4) !arpeggio![D,,F,]8 | [G,,D,]8 [G,,D,]4 [G,,D,]4 |
[V:LH2] x16 | x16 |
[V:RH] B8 G4 F4 | (E4 A4 G2 F2 E2 F2) |
[V:RH2] (6:4:6z B,EGEB, (6:4:6EB,EGEB, (6:4:6z G,B,EB,G, (6:4:6z F,A,=DA,F, | (6:4:6z E,G,CG,E, (6:4:6z A,CECA, (3GA,C (3FA,C (3EA,C (3FA,C |
[V:LH] [E,,E,]8- ([E,,E,]4 [B,,,B,,]4) | ([C,,C,]4 [A,,,A,,]4 [D,,D,]8) |
[V:LH2] x16 | x16 |
[V:RH] (A8 G8) | (A8 B8) |
[V:RH2] (6:4:6z CDFDC (6:4:6DCDFDC (6:4:6z G,B,DB,G, (6:4:6B,G,B,DB,G, | (6:4:6z A,DFDA, (6:4:6DA,DFDA, (6:4:6z D_F=GFD (6:4:6EDEGED |
[V:LH] [G,,D,]8- [G,,D,]8 | x8 (_F,4 E,4) |
[V:LH2] x16 | ([D,F,]8 [B,,=G,]8) |
[V:RH] (d6 c2) c8 | c8 (c4 d4) |
[V:RH2] (6:4:6z DEBED (6:4:6EDEAEC (6:4:6z CEAEC (6:4:6ECEAEC | (6:4:6z C_FAFC (6:4:6FCFAFC (6:4:6z CEGEC (6:4:6z _FGBGF |
[V:LH] (=G,6 A,2) [E,A,]8 | (_F,,8 E,,4 !trill!D,,4) |
[V:LH2] [A,,E,]8 (A,,7 _G,,) | x16 |
[V:RH] (_f6 e2) e8 | !pp!e8 (e2 c2 B2 A2) |
[V:RH2] (6:4:6z _FGdGF (6:4:6GFGcGE (6:4:6z EGcGE (6:4:6GEGcGE | (6:4:6z EGcGE (6:4:6GEGcGE (3eAF (3cAF (3BFD (3AFD |
[V:LH] {C,,D,,}C,,8- C,,8 | [C,G,]8 (A,4 F,4) |
[V:LH2] x16 | x8 C,8 |
[V:RH] d8 (d2 c2 A2 E2) | G8 (G2 F2 B2 A2) |
[V:RH2] (6:4:6z DGBGD (6:4:6GDGBGD (3dGE (3cGE (3AEC (3ECA, | (6:4:6z G,B,DB,G, (6:4:6B,G,B,DB,G, (3GCA, (3FCA, (3BDC (3ADC |
[V:LH] [B,,G,]8 (G,4 A,4) | D,8 ({D,,}D,4 G,2 F,2) |
[V:LH2] x8 C,8 | x8 D,8 |
[V:RH] (c8 d4 =d4) | !sfz!!>!e8 (!pp!e2 __e2 c2 A2) |
[V:RH2] (6:4:6z CEGEC (6:4:6ECEGEC (6:4:6z _FGBGF (6:4:6z FGBGF | (6:4:6z EGcGE (6:4:6GEGcGE (3eAF (3__eAF (3cF__E (3AFD |
[V:LH] [E,G,]8 [G,B,]8 | [C,G,C]8 A,4 F,4 |
[V:LH2] x16 | x8 C,8 |
[V:RH] d8 (d2 c2 A2 E2) | G8 (G2 F2 B2 A2) |
[V:RH2] (6:4:6z DGBGD (6:4:6GDGBGD (3d=GE (3cAE (3AEC (3E=CA, | (6:4:6z G,B,DB,G, (6:4:6B,G,B,DB,G, (3G_CA, (3FCA, (3BDC (3ADC |
[V:LH] [B,,G,]8 (=G,2 A,2 E,4) | D,8 ({D,,}D,4 G,2 F,2) |
[V:LH2] x8 (C,6 =C,2) | x8 D,8 |
[V:RH] G8 G8 | G8 G4 __A2 G2 |
[V:RH2] (6:4:6z G,B,DB,G, (6:4:6B,G,B,DB,G, (6:4:6z G,B,DB,G, (6:4:6B,G,B,DB,G, | (6:4:6z G,C__ECG, (6:4:6CG,CECG, (6:4:6z G,B,_FB,G, (6:4:6B,G,B,FB,G, |
[V:LH] (G,,8 _F,,8 | __E,,8) {E,,}!trill!D,,8 |
[V:LH2] x16 | x16 |
[V:RH] G8 [K:clef=bass] (!sfz!=C8 | [K:clef=bass] !p!D8) [K:clef=treble] (!pp!D2 c2 A2 F2) |
[V:RH2] (6:4:6z G,C__ECG, (6:4:6CG,CECG, [K:clef=bass] (6:4:6z =C,G,__B,G,C, (6:4:6G,C,G,B,G,C, | (6:4:6z D,G,_B,G,D, (6:4:6G,D,G,B,G,D, [K:clef=treble] (3DF,A, (3cCD (3ACD (3FCD |
[V:LH] ({C,,D,,}C,,8 __E,,8 | D,,8) (D,,2 (D,2) F,2 A,2) |
[V:LH2] x16 | x8 x2 D,6 |
[V:RH] G8 G8 || [K:C] ^F8 F8 | G8 [K:clef=bass] !ff!C8 || [K:Gb] [K:clef=bass] !p!D8 [K:clef=treble] (!pp!D2 c2 A2 F2) |
[V:RH2] (6:4:6z G,B,DB,G, (6:4:6B,G,B,DB,G, (6:4:6z G,B,DB,G, (6:4:6B,G,B,DB,G, || [K:C] (6:4:6z ^F,=B,=DB,F, (6:4:6B,F,B,DB,F, (6:4:6z F,=A,DA,F, (6:4:6A,F,A,DA,F, | (6:4:6z G,_B,DB,G, (6:4:6B,G,B,DB,G, [K:clef=bass] (6:4:6z C,_G,__B,G,C, (6:4:6G,C,G,B,G,C, || [K:Gb] (6:4:6z D,G,_B,G,D, (6:4:6G,D,G,B,G,D, [K:clef=treble] (3DF,A, (3cCD (3ACD (3FCD |
[V:LH] (G,,8 _F,,8) || [K:C] =D,,8 !trill!=C,,8 | {_B,,,C,,}_B,,,8 __E,,8 || [K:Gb] D,,8 (D,,2 (D,2) F,2 A,2) |
[V:LH2] x16 || [K:C] x16 | x16 || [K:Gb] x8 x2 D,6 |
[V:RH] (G8 F2 c2 A2 F2) | (G8 F2 e2 c2 A2) |
[V:RH2] (6:4:6z G,B,DG,B, (6:4:6EG,CDG,B, (3FCD (3cCD (3ACD (3FCD | (6:4:6z G,B,DG,B, (6:4:6EG,CDG,B, (3FCD (3eFA (3cDF (3ADF |
[V:LH] z2 ([B,,D,]2 !>![C,E,]2 [B,,D,]2) (D,,2 (D,2) F,2 A,2) | z2 ([B,,D,]2 !>![C,E,]2 [B,,D,]2) (D,,2 (D,2) A,2 C2) |
[V:LH2] G,,8 x2 D,6 | G,,8 x2 D,6 |
[V:RH] (!ppp!G8 .G4 .G4) | ([G,B,G]8 .[G,B,G]4 .[G,B,G]4) | [G,B,G]8- !fermata![G,B,G]8 |]
[V:RH2] (6:4:6z G,B,DB,G, (6:4:6B,G,B,DB,G, (6:4:6B,G,B,DB,G, (6:4:6B,G,B,DB,G, | x16 | x16 |]
[V:LH] ([G,,D,]8 .[G,,D,]4 .[G,,D,]4) | (6:4:6z (G,,B,,D,B,,G,, (6:4:6B,,G,,B,,D,B,,G,, (6:4:6B,,G,,B,,D,B,,G,, (6:4:6B,,G,,D,,G,,D,,B,,,) | [G,,,D,,G,,]8- !fermata![G,,,D,,G,,]8 |]
[V:LH2] x16 | x16 | x16 |]
`
  });

  // Nothing of library.js: its marches all stand above, written for this instrument.
  BF.library.share('piano', []);
})(typeof window !== 'undefined' ? window : globalThis);

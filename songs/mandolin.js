/*
 * BlokFlüt — pieces for the mandolin.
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
    id: 'mandolin-mozart-komm-liebe-zither-ezgi',
    group: 'Kolay parçalar',
    title: 'Mozart · Komm, liebe Zither, komm (K. 351), şarkının ezgisi',
    tip: 'Uzun tutulan Do ve Mi\'leri tremoloyla doldur, ama tremoloyu sayıyı bozmadan bitir. Ortada iki ölçüye yakın bir boşluk var: orada saymayı sürdür. Bu şarkının mandolin eşliği de listede ayrı bir parçadır; iki kişi birlikte çalabilirsiniz.',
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
    id: 'mandolin-cocchi-largo-sol-minor',
    group: 'Orta parçalar',
    title: 'Cocchi · Largo, Sol minör (iki mandolin için sinfonia, 2. bölüm)',
    tip: 'Uzun çift sesleri tremoloyla tut, arkasından gelen üçlemeye acele etmeden gir. Mi♭ La telinin, Si♭ Mi telinin 6. perdesindedir ve ikisi de sık gelir: parmağını oraya önceden hazırla.',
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
    id: 'mandolin-mozart-komm-liebe-zither',
    group: 'Orta parçalar',
    title: 'Mozart · Komm, liebe Zither, komm (K. 351), mandolin partisi',
    tip: 'Onaltılıkların çoğu kırık akordur: her grupta parmaklarını akor olarak bir kez yerleştir, sonra notaları tek tek çal. 3., 5., 8. ve 23. ölçülerdeki üç sesli akorlarda pena yan yana üç telden tek harekette geçer. En tiz nota Mi telinin 8. perdesindeki Do\'dur.',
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
    group: 'Orta parçalar',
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

  // The melodies of library.js that suit it as well, in this order.
  BF.library.share('mandolin', [
    'izmir-marsi', 'osman-pasa-marsi', 'genclik-marsi', 'ceddin-deden', 'ey-sanli-ordu', 'estergon-kalasi',
    'sivastopol-marsi', 'mecidiye-marsi', 'mahmudiye-marsi', 'aziziye-marsi', 'alay-marsi', 'hos-gelisler-ola',
    'genc-osman', 'sancak-marsi', 'istiklal-marsi-ilk-beste', 'ordunun-duasi', 'neside-i-zafer', 'kacanik-marsi',
    'gafil-ne-bilir', 'amalimiz-efkarimiz', 'cihadi-ekber-marsi', 'sehzade-suleyman-marsi', 'frere-jacques',
    'nese-ye-ovgu', 'brahms-ninni', 'greensleeves', 'verdi-la-donna-e-mobile', 'offenbach-barcarolle',
    'caykovski-italyan-sarkisi', 'boccherini-menuet', 'mozart-nachtmusik', 'dede-efendi-gulnihal',
    'strauss-mavi-tuna', 'schubert-serenat', 'beethoven-marmotte', 'petzold-menuet', 'bach-bourree',
    'bach-jesu-joy', 'caykovski-napoli-dansi', 'caykovski-eski-fransiz-sarkisi', 'caykovski-kucuk-kugular',
    'bizet-habanera', 'offenbach-cancan', 'rossini-william-tell', 'vivaldi-ilkbahar', 'vivaldi-kis-largo',
    'beethoven-turk-marsi', 'mozart-papageno', 'radetzky-marsi', 'mozart-alla-turca', 'brahms-macar-dansi-5',
    'bach-badinerie', 'joplin-entertainer', 'grieg-dag-krali', 'mozart-40-senfoni', 'pachelbel-kanon',
    'caykovski-ciceklerin-valsi'
  ]);
})(typeof window !== 'undefined' ? window : globalThis);

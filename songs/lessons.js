/*
 * BlokFlüt — the first steps on the instruments other than the alto recorder (whose own are in library.js): a short course for
 * each, from the first sound to the first part of the İzmir Marşı. Exercises written for the app, and old folk tunes
 * whose copyright has long run out.
 *
 * They are written as the instrument's player reads them (a guitar an octave above its sound, a trumpet and a baritone in
 * their own key) and are never moved to fit it.
 */
(function (root) {
  'use strict';
  const BF = root.BF = root.BF || {};
  const PREFIX = { soprano: 'soprano', piano: 'piyano', guitar: 'gitar', mandolin: 'mandolin', trumpet: 'trompet', baritone: 'bariton', ocarina: 'okarina' };

  /**
   * A course: every step is [title, tip, what it is, [meter, unit length, quarter notes a minute, key], bars]. `others` has
   * the steps' [title, tip], or null where they stay, for a player who has made another choice: { bass } reads the bass
   * clef, where the notes have other names, { german } has a recorder with other fingers.
   */
  function course(instrument, steps, others) {
    const titleOf = (name, i) => `Adım ${i + 1} · ${name}`;
    steps.forEach(([name, tip, info, [M, L, Q, K], bars], i) => {
      const title = titleOf(name, i);
      const other = {};
      for (const key in others) if (others[key][i]) other[key] = { title: titleOf(others[key][i][0], i), tip: others[key][i][1] };
      BF.library.add(Object.assign({
        id: PREFIX[instrument] + '-' + String(i + 1).padStart(2, '0'),
        group: 'Adım adım',
        instrument,
        title,
        tip,
        abc: `X:1\nT:${title}\nC:${info}\nM:${M}\nL:${L}\nQ:1/4=${Q}\nK:${K}\n${bars}\n`
      }, other));
    });
  }

  // Tunes that more than one instrument learns, in the keys that suit them.
  const BUNS = 'İngiliz halk ezgisi (Hot Cross Buns) · üç nota ve sekizlikler';
  const HANS = 'Alman çocuk şarkısı (Hänschen klein) · beş nota';
  const STAR = 'Fransız halk ezgisi (Ah! vous dirai-je, maman; Parla Parla Küçük Yıldız)';
  const JOY = 'Beethoven · 9. Senfoni';
  const IZMIR = 'Alıştırma · Mehmet Ali Bey\'in İzmir Marşı\'ndan';
  const IZMIR_AM = `A4- A(Bc^d | e8) | (fe^dc) (=dcBA) | A6 (3ABA | ^G6 A2 | (B6 d2) | (d3c) (c3B) | B4- B(e^GB) |
A6 (3cdc | B6 e2 | (e3^d) (=dcBA) | B4 B4 | (B3d c3B) | (A^G)AB (cB)cA | B2 e2 !>!^G3B | A2 A2 A2 z2 |]`;
  const MARCH_G = `G3A B3c | d4 d4 | e3d c3B | A8 |
A3B c3d | e4 e4 | d3c B3A | G8 |
d3d d3d | e4 d4 | c3c B3B | A8 |
G3A B3c | d4 B4 | A3B c3A | G8 |]`;

  // ------------------------------------------------------------------ soprano recorder

  // The alto's course, a fourth lower on paper: the same fingers in the same order, and so the way schools begin, with Si,
  // La and Sol.
  course('soprano', [
    ['İlk ses: Si', 'Flütü sol el üstte tut. Başparmakla arkadaki deliği, sol işaret parmağıyla 1. deliği kapat. Her notaya dilinle "tu" diyerek başla ve yumuşak üfle; ses cızlıyorsa daha az üfle.',
      'Alıştırma · başparmak ve sol işaret parmağı · uzun sesler', ['4/4', '1/4', 60, 'C'],
      `B4 | z4 | B4 | z4 |
B2 B2 | B2 z2 | B2 B2 | B2 z2 |
B B B z | B B B z | B B B B | B4 |]`],
    ['Si ve La', 'La için sol orta parmağı da 2. deliğe koy. Parmaklarını deliklerin hemen üstünde tut; Si ile La arasında yalnız bir parmak oynar.',
      'Alıştırma · sol elin iki parmağı', ['4/4', '1/4', 66, 'C'],
      `A4 | z4 | A2 A2 | A2 z2 |
B2 A2 | B2 A2 | A2 B2 | A4 |
B A B A | B2 z2 | A B A B | A2 z2 |
B B A A | B B A2 | A A B B | A4 |]`],
    ['Si, La ve Sol', 'Sol için sol yüzük parmağını 3. deliğe koy: sol elin bütün delikleri kapalı. Ses cızlarsa bir delik tam kapanmıyordur; parmak ucuyla değil, parmağın yumuşak iç yüzüyle kapat.',
      'Alıştırma · bütün sol el', ['4/4', '1/4', 72, 'C'],
      `B4 | A4 | G4 | z4 |
B2 A2 | G2 z2 | B2 A2 | G2 z2 |
B A G z | B A G z | G A B z | B A G2 |]`],
    ['İlk ezgi: Sıcak Çörekler', 'Sekizlik notalar dörtlüklerin yarısı kadar sürer; her birine ayrı "tu" de. Önce hızı düşür, rahat çalınca artır.',
      BUNS, ['4/4', '1/8', 80, 'C'],
      `B2 A2 G4 | B2 A2 G4 | GGGG AAAA | B2 A2 G4 |
B2 A2 G4 | B2 A2 G4 | GGGG AAAA | B2 A2 G4 |]`],
    ['İnce Do ve ince Re', 'İnce Do: başparmak ve sol orta parmak kapalı, işaret parmağı açık. İnce Re: başparmağı da kaldır, yalnız sol orta parmak kalsın; flütü sağ elinle ve dudaklarınla dengede tut.',
      'Alıştırma · Sol\'den ince Re\'ye beş nota', ['4/4', '1/4', 72, 'C'],
      `B2 c2 | B2 c2 | c2 d2 | c2 d2 |
G A B c | d4 | d c B A | G4 |
G2 B2 | d2 B2 | c2 A2 | G4 |
B c d2 | c B A2 | G A B c | d B G2 |]`],
    ['Küçük Hans', 'Beş notayla bir şarkı. Yarımlık notaları sonuna kadar tut; nefesi dört ölçüde bir al.',
      HANS, ['4/4', '1/4', 100, 'C'],
      `d B B2 | c A A2 | G A B c | d d d2 |
d B B2 | c A A2 | G B d d | G4 |
A A A A | A B c2 | B B B B | B c d2 |
d B B2 | c A A2 | G B d d | G4 |]`],
    ['Sağ el: Mi, Re, Do', 'Sol el bütün deliklerde kalsın. Mi: sağ işaret ve orta parmak da kapatır; Re: sağ yüzük parmağı da; Do: serçe parmak da. Kalın notalarda çok az üfle.',
      'Alıştırma · sağ el, kalın notalar', ['4/4', '1/4', 66, 'C'],
      `G4 | E4 | G2 E2 | G4 |
E2 D2 | E2 D2 | E D E G | E4 |
D2 C2 | D2 C2 | C D E G | E D C2 |
G E D C | D E G2 | G E D E | C4 |]`],
    ['İki el: Mary\'nin Kuzusu', 'Sol\'den Mi\'ye inerken sağ işaret ve orta parmağı aynı anda indir; sol el yerinde kalır.',
      'Amerikan çocuk şarkısı (Mary Had a Little Lamb) · Do majör', ['4/4', '1/4', 100, 'C'],
      `E D C D | E E E2 | D D D2 | E G G2 |
E D C D | E E E E | D D E D | C4 |]`],
    ['Çatal parmak: Fa', 'Mi\'nin parmaklarından sağ orta parmağı kaldır, sağ yüzük ve serçe parmağı indir. Flütünde 4. delik 5.\'den büyükse o Alman sistemidir, Fa\'sı başkadır: Ayarlar → Parmak sistemi\'nden Alman\'ı seç.',
      'Alıştırma · Do majörün Fa\'sı', ['4/4', '1/4', 66, 'C'],
      `E4 | F4 | E4 | F4 |
E2 F2 | E2 F2 | G2 F2 | E4 |
E F G F | E D C2 | C D E F | G4 |
G F E D | E F G2 | G F E D | C4 |]`],
    ['Daha Dün Annemizin', 'Do\'dan Sol\'e sıçrarken sağ elin dört parmağını aynı anda kaldır; biri geç kalırsa arada başka bir ses duyulur.',
      STAR + ' · Do majör', ['4/4', '1/4', 92, 'C'],
      `C C G G | A A G2 | F F E E | D D C2 |
G G F F | E E D2 | G G F F | E E D2 |
C C G G | A A G2 | F F E E | D D C2 |]`],
    ['Do majör gamı', 'Soprano flütün kendi gamı. Yukarı ve aşağı yavaşça çal; her notada ses aynı güçte ve aynı temizlikte kalsın.',
      'Alıştırma · Do4\'ten Do5\'e gam ve arpej', ['4/4', '1/4', 72, 'C'],
      `C D E F | G A B c | c B A G | F E D C |
C E G c | c G E C | C D E F | G4 |
G A B c | B A G F | E D E F | G4 |
G F E D | C E G E | D F E D | C4 |]`],
    ['Bağlı çalma', 'Yay işaretinin altındaki notalarda yalnız ilkine "tu" de, ötekilerde dili kullanma: nefes akarken yalnız parmaklar değişir.',
      'Alıştırma · yay işareti (legato)', ['4/4', '1/4', 72, 'C'],
      `(G A) (B c) | d4 | (d c) (B A) | G4 |
(G B) (d B) | (c A) G2 | (B c d) z | (c B A) z |
(G A B c) | (d c B A) | (B A G A) | G4 |]`],
    ['Noktalı ritim: marş adımı', 'Noktalı sekizlik uzun, ardındaki onaltılık kısa: "tuuu-tu". Metronomu aç, vuruşu ayağınla say.',
      'Alıştırma · noktalı sekizlik ve onaltılık', ['2/4', '1/16', 88, 'C'],
      `C3D E3F | G4 G4 | A3G F3E | D8 |
D3E F3G | A4 A4 | G3F E3D | C8 |
G3G G3G | A4 G4 | F3F E3E | D8 |
C3D E3F | G4 E4 | D3E F3D | C8 |]`],
    ['İnce sesler: başparmak yarım', 'Mi, Sol ve La\'nın parmaklarını koru; yalnız başparmağı tırnağınla deliğe dayayıp üstte küçük bir aralık bırak, ses bir oktav incelir. Biraz daha hızlı üfle ama zorlama.',
      'Alıştırma · Mi5, Sol5 ve La5', ['4/4', '1/4', 66, 'C'],
      `E2 e2 | E2 e2 | E e E e | e4 |
G2 g2 | G2 g2 | G g G g | g4 |
A2 a2 | A2 a2 | A a A a | a4 |
e g a g | e4 | g e d c | B2 A2 | G4 |]`],
    ['Re minör: Do♯, Si♭ ve Sol♯', 'İzmir Marşı\'nın notaları. Kalın Do♯\'te 7. ikiz delikte yalnız büyük deliği kapat; ince Do♯\'te başparmak açık. Si♭ ve Sol♯ çatal parmaklıdır, soldaki resme bak.',
      'Alıştırma · İzmir Marşı\'nın notaları', ['4/4', '1/4', 66, 'Dm'],
      `D E F G | A B ^c d | d ^c B A | G F E D |
^C D E F | E D ^C D | A2 ^G2 | A4 |
A B ^c d | ^c B A G | F E ^C E | D4 |]`],
    ['İzmir Marşı: 1. bölüm, yavaş', 'İzmir Marşı\'nın 1. bölümü yavaş hızda. Rahat çalınca hızı artır, sonra Marşlar\'daki tam marşa geç.',
      IZMIR, ['2/4', '1/16', 72, 'Dm'],
      `D4- D(EF^G | A8) | (BA^GF) (=GFED) | D6 (3DED | ^C6 D2 | (E6 G2) | (G3F) (F3E) | E4- E(A^CE) |
D6 (3FGF | E6 A2 | (A3^G) (=GFED) | E4 E4 | (E3G F3E) | (D^C)DE (FE)FD | E2 A2 !>!^C3E | D2 D2 D2 z2 |]`]
  ], {
    // With German fingers Fa is no fork.
    german: { 8: ['Fa', 'Mi\'nin parmaklarından yalnız sağ orta parmağı kaldır: sağ elde bir tek işaret parmağı kalır. Mi – Fa – Mi geçişlerini önce yavaş çal.'] }
  });

  // ------------------------------------------------------------------ piano (the right hand)

  course('piano', [
    ['Orta Do', 'Klavyenin ortasında, iki siyah tuşun hemen solundaki beyaz tuş orta Do\'dur. Sağ elinin başparmağını (1) oraya koy; parmakların kıvrık, bileğin gevşek olsun. Çubuk tuşa değince bas, bitene kadar basılı tut.',
      'Alıştırma · sağ elin başparmağı · uzun sesler', ['4/4', '1/4', 60, 'C'],
      `C4 | z4 | C4 | z4 |
C2 C2 | C2 z2 | C2 C2 | C2 z2 |
C C C z | C C C z | C C C C | C4 |]`],
    ['Do, Re, Mi', 'Başparmak Do\'da (1), işaret parmağı Re\'de (2), orta parmak Mi\'de (3). Sıradaki tuşa basarken öncekini bırak.',
      'Alıştırma · üç parmak', ['4/4', '1/4', 66, 'C'],
      `C2 D2 | C2 D2 | D2 E2 | D2 E2 |
C D E z | E D C z | C D E D | C4 |
E2 C2 | D2 C2 | E D C D | C4 |]`],
    ['İlk ezgi: Sıcak Çörekler', 'Sekizlik notalar dörtlüklerin yarısı kadar sürer; çubukları da yarısı kadardır. Önce hızı düşür, rahat çalınca artır.',
      BUNS, ['4/4', '1/8', 80, 'C'],
      `E2 D2 C4 | E2 D2 C4 | CCCC DDDD | E2 D2 C4 |
E2 D2 C4 | E2 D2 C4 | CCCC DDDD | E2 D2 C4 |]`],
    ['Beş parmak: Do\'dan Sol\'e', 'Beş parmağın beş tuşta dursun: Do 1, Re 2, Mi 3, Fa 4, Sol 5. Elini oynatma, yalnız parmakların insin. 4. ve 5. parmak zayıftır, onları yavaş çalıştır.',
      'Alıştırma · beş nota, beş parmak', ['4/4', '1/4', 72, 'C'],
      `C D E F | G4 | G F E D | C4 |
C2 E2 | G2 E2 | F2 D2 | C4 |
E F G2 | F E D2 | C D E F | G E C2 |]`],
    ['Küçük Hans', 'Elin hiç yer değiştirmez: beş parmak, beş tuş. Sol\'den Do\'ya atlarken serçe parmağından başparmağına geçersin.',
      HANS, ['4/4', '1/4', 100, 'C'],
      `G E E2 | F D D2 | C D E F | G G G2 |
G E E2 | F D D2 | C E G G | C4 |
D D D D | D E F2 | E E E E | E F G2 |
G E E2 | F D D2 | C E G G | C4 |]`],
    ['Neşeye Övgü', 'Satır sonundaki noktalı nota biraz uzun, ardından gelen sekizlik kısadır: çubukların boyuna bak. Yine beş parmak yeter.',
      JOY + ' · beş nota', ['4/4', '1/4', 92, 'C'],
      `E E F G | G F E D | C C D E | E3/2 D/2 D2 |
E E F G | G F E D | C C D E | D3/2 C/2 C2 |]`],
    ['İlk siyah tuş: Fa♯', 'Elini Re\'ye taşı: Re 1, Mi 2, Fa♯ 3, Sol 4, La 5. Fa♯, üç siyah tuştan soldakidir; ona parmak ucunla, tuşun biraz içinden bas.',
      'Amerikan çocuk şarkısı (Mary Had a Little Lamb) · Re majör', ['4/4', '1/4', 92, 'D'],
      `D2 F2 | D2 F2 | F G A2 | D4 |
F E D E | F F F2 | E E E2 | F A A2 |
F E D E | F F F F | E E F E | D4 |]`],
    ['El açma: Daha Dün Annemizin', 'Başparmağın Do\'dayken elini aç: Sol\'ü 4., La\'yı 5. parmağınla çal. Fa\'da elini topla: Fa 4, Mi 3, Re 2, Do 1.',
      STAR, ['4/4', '1/4', 92, 'C'],
      `!1!C C !4!G G | !5!A A !4!G2 | !4!F F !3!E E | !2!D D !1!C2 |
G G F F | E E D2 | G G F F | E E D2 |
C C G G | A A G2 | F F E E | D D C2 |]`],
    ['Do majör gamı: başparmak alttan', 'Do, Re, Mi\'yi 1-2-3 ile çal, başparmağını elinin altından Fa\'ya geçir, sonra 2-3-4-5 ile Do\'ya çık. İnerken Fa\'dan sonra 3. parmağını başparmağının üstünden Mi\'ye aşır.',
      'Alıştırma · bir oktav gam ve arpej', ['4/4', '1/4', 72, 'C'],
      `C D E F | G A B c | c B A G | F E D C |
C E G c | c G E C | C D E F | G4 |
G A B c | B A G F | E F G E | C4 |]`],
    ['Bağlı çalma', 'Yayın altındaki notalar bağlıdır: sıradaki tuşa basana kadar öncekini bırakma, arada boşluk kalmasın. Yayın sonunda elini hafifçe kaldır.',
      'Alıştırma · yay işareti (legato)', ['4/4', '1/4', 72, 'C'],
      `(C D) (E F) | G4 | (G F) (E D) | C4 |
(C E) (G E) | (F D) C2 | (E F G) z | (F E D) z |
(C D E F) | (G F E D) | (E D C D) | C4 |]`],
    ['Noktalı ritim: marş adımı', 'Noktalı sekizlik uzun, ardındaki onaltılık kısa: "tuuu-tu". Metronomu aç, vuruşu ayağınla say. Elin: Sol 1, La 2, Si 3, Do 4, Re 5; Mi için elini biraz aç.',
      'Alıştırma · noktalı sekizlik ve onaltılık', ['2/4', '1/16', 88, 'G'], MARCH_G],
    ['Sol minör: Si♭, Mi♭ ve Fa♯', 'İzmir Marşı\'nın tuşları. Si♭, Mi♭, Fa♯ ve Do♯ siyah tuşlardır; onlara uzun parmaklarınla (2, 3, 4) bas, başparmağını beyazlara bırak.',
      'Alıştırma · İzmir Marşı\'nın notaları', ['4/4', '1/4', 66, 'Gm'],
      `G A B c | d e ^f g | g ^f e d | c B A G |
^F G A B | A G ^F G | d2 ^c2 | d4 |
d e ^f g | ^f e d c | B A ^F A | G4 |]`],
    ['İzmir Marşı: 1. bölüm, yavaş', 'İzmir Marşı\'nın 1. bölümü yavaş hızda. Rahat çalınca hızı artır, sonra Marşlar\'daki tam marşa geç.',
      IZMIR, ['2/4', '1/16', 72, 'Gm'],
      `G4- G(AB^c | d8) | (ed^cB) (=cBAG) | G6 (3GAG | ^F6 G2 | (A6 c2) | (c3B) (B3A) | A4- A(d^FA) |
G6 (3BcB | A6 d2 | (d3^c) (=cBAG) | A4 A4 | (A3c B3A) | (G^F)GA (BA)BG | A2 d2 !>!^F3A | G2 G2 G2 z2 |]`]
  ]);

  // ------------------------------------------------------------------ guitar

  course('guitar', [
    ['Boş teller', 'En ince üç tel: 1. tel Mi, 2. tel Si, 3. tel Sol. Sağ elinin işaret ve orta parmağını sırayla kullan, teli avucuna doğru çek. Sol elin boşta dursun.',
      'Alıştırma · sağ el, boş teller', ['4/4', '1/4', 60, 'C'],
      `e4 | e4 | B4 | B4 |
G4 | G4 | e2 B2 | G4 |
e e B B | G G B2 | G B e B | G4 |]`],
    ['2. tel: Si, Do, Re', 'Do: 2. telin 1. perdesine işaret parmağın (1). Re: 3. perdesine yüzük parmağın (3). Perde demirinin hemen gerisine, parmağının ucuyla dik bas; ses cızlarsa demire yaklaş.',
      'Alıştırma · 2. tel', ['4/4', '1/4', 60, 'C'],
      `B4 | c4 | B2 c2 | B4 |
d4 | B4 | d2 c2 | B4 |
B c d z | d c B z | B c d c | B4 |]`],
    ['1. tel: Mi, Fa, Sol', 'Fa: 1. telin 1. perdesi (1. parmak). Sol: 3. perdesi (3. parmak). Perdeler 2. teldekilerle aynı, yalnız tel değişti.',
      'Alıştırma · 1. tel, sonra iki tel birlikte', ['4/4', '1/4', 60, 'C'],
      `e4 | f4 | e2 f2 | e4 |
g4 | e4 | g2 f2 | e4 |
e f g z | g f e z | B c d e | f g e2 |]`],
    ['3. tel: Sol ve La', 'La: 3. telin 2. perdesi, orta parmağınla (2). Sol boş teldir. Artık Sol\'den ince Sol\'e bütün beyaz notalar elinin altında.',
      'Alıştırma · 3. tel', ['4/4', '1/4', 66, 'C'],
      `G4 | A4 | G2 A2 | G4 |
G A B2 | B A G2 | G A B c | d4 |
d c B A | G A B2 | A G A B | G4 |]`],
    ['İlk ezgi: Sıcak Çörekler', 'Üç nota: Si boş, La 3. telin 2. perdesi, Sol boş. Sol elinin tek işi La\'da orta parmağı koyup kaldırmak.',
      BUNS, ['4/4', '1/8', 76, 'G'],
      `B2 A2 G4 | B2 A2 G4 | GGGG AAAA | B2 A2 G4 |
B2 A2 G4 | B2 A2 G4 | GGGG AAAA | B2 A2 G4 |]`],
    ['Neşeye Övgü', 'Kalın Re, 4. telin boş sesidir; onu başparmağınla çek. Ötekilerde işaret ve orta parmağını sırayla kullanmayı sürdür.',
      JOY + ' · Sol majör', ['4/4', '1/4', 84, 'G'],
      `B B c d | d c B A | G G A B | B3/2 A/2 A2 |
B B c d | d c B A | G G A B | A3/2 G/2 G2 |
A A B G | A B/c/ B G | A B/c/ B A | G A D2 |
B B c d | d c B A | G G A B | A3/2 G/2 G2 |]`],
    ['Kalın teller: başparmak', 'Kalın üç teli sağ elinin başparmağıyla çek. 4. tel: Re boş, Mi 2., Fa 3. perde. 5. tel: La boş, Si 2., Do 3. perde. 6. tel: Mi boş, Fa 1., Sol 3. perde.',
      'Alıştırma · 4., 5. ve 6. tel', ['4/4', '1/4', 60, 'C'],
      `D4 | A,4 | E,4 | E,4 |
D E F z | F E D z | A, B, C z | C B, A, z |
E, F, G, z | G, F, E, z | E, A, D G | E,4 |]`],
    ['Do majör gamı', 'Elin 1. perdede durur, her parmağa bir perde düşer. Do 5. telin 3. perdesinde başlar; Re, Sol ve Si boş tellerdir.',
      'Alıştırma · bir oktav gam ve arpej', ['4/4', '1/4', 66, 'C'],
      `C D E F | G A B c | c B A G | F E D C |
C E G c | c G E C | C D E F | G4 |
G A B c | B A G F | E F G E | C4 |]`],
    ['Fa♯: Sol majör', 'İnce Fa♯ 1. telin 2. perdesinde (2. parmak), kalın Fa♯ 4. telin 4. perdesindedir (4. parmak).',
      'Alıştırma · Sol majör gamı', ['4/4', '1/4', 66, 'G'],
      `G A B c | d e f g | g f e d | c B A G |
G B d g | g d B G | f2 g2 | e2 d2 |
c B A c | B A G2 | D E F A | G4 |]`],
    ['Arpej: akoru tek tek çek', 'Akoru bas ve telleri tek tek çek: kalın teli başparmağın, sonrakileri işaret, orta ve yüzük parmağın. Ölçü bitene kadar sol elini kaldırma, sesler üst üste çınlasın.',
      'Alıştırma · La minör, Re minör ve Mi minör akorları', ['4/4', '1/8', 66, 'Am'],
      `A,Ace cAEA | A,Ace cAEA | DAdf dAdA | DAdf dAdA |
E,GBe BGEG | E,GBe BGEG | A,Ace cAEA | A,8 |]`],
    ['Noktalı ritim: marş adımı', 'Noktalı sekizlik uzun, ardındaki onaltılık kısa: "tuuu-tu". Metronomu aç, vuruşu ayağınla say. Sağ elinde işaret ve orta parmak sırası bozulmasın.',
      'Alıştırma · noktalı sekizlik ve onaltılık', ['2/4', '1/16', 76, 'G'], MARCH_G],
    ['İzmir Marşı: 1. bölüm, yavaş', 'Marşın 1. bölümü, gitara kolay gelen La minörde ve yavaş. Sol♯ 3. telin 1. perdesindedir. Rahat çalınca hızı artır, sonra Marşlar\'daki tam marşa geç.',
      IZMIR, ['2/4', '1/16', 66, 'Am'], IZMIR_AM]
  ]);

  // ------------------------------------------------------------------ mandolin

  course('mandolin', [
    ['Boş teller: La ve Mi', 'Penayı başparmağınla işaret parmağının yanı arasında gevşekçe tut; çift tele birden, aşağı doğru vur. 2. tel La, en ince olan 1. tel Mi\'dir.',
      'Alıştırma · pena, boş teller', ['4/4', '1/4', 60, 'D'],
      `A4 | A4 | e4 | e4 |
A2 e2 | A2 e2 | e e A A | e A e2 |
A A e e | A2 e2 | A e A e | A4 |]`],
    ['La telinde: Si, Do♯, Re', 'Si: 2. perde, işaret parmağın (1). Do♯: 4. perde, orta parmağın (2). Re: 5. perde, yüzük parmağın (3). Mandolinde her parmak iki perdeye bakar. İki tele birden bas.',
      'Alıştırma · 2. tel', ['4/4', '1/4', 60, 'D'],
      `A4 | B4 | A2 B2 | A4 |
c4 | A2 c2 | B2 c2 | A4 |
A B c d | d c B A | A c B d | A4 |]`],
    ['İlk ezgi: Sıcak Çörekler', 'Do♯ (2. parmak), Si (1. parmak), La (boş). İnerken parmaklarını birer birer kaldır; hepsi telin üstünde yakın dursun.',
      BUNS, ['4/4', '1/8', 80, 'A'],
      `c2 B2 A4 | c2 B2 A4 | AAAA BBBB | c2 B2 A4 |
c2 B2 A4 | c2 B2 A4 | AAAA BBBB | c2 B2 A4 |]`],
    ['Re telinde: Mi, Fa♯, Sol', '3. telde aynı perdeler, aynı parmaklar: Mi 2. perde (1), Fa♯ 4. perde (2), Sol 5. perde (3).',
      'Alıştırma · 3. tel', ['4/4', '1/4', 60, 'D'],
      `D4 | E4 | D2 E2 | D4 |
F4 | D2 F2 | E2 F2 | D4 |
D E F G | G F E D | D F E G | D4 |]`],
    ['Re majör gamı', 'İki tel, aynı parmaklar: boş-1-2-3, sonra ince telde yeniden boş-1-2-3. Penayı hep aşağı vur.',
      'Alıştırma · bir oktav gam ve arpej', ['4/4', '1/4', 72, 'D'],
      `D E F G | A B c d | d c B A | G F E D |
D F A d | d A F D | D E F G | A4 |
A B c d | c B A G | F G A F | D4 |]`],
    ['Daha Dün Annemizin', 'Boş Re\'den boş La\'ya geçerken sol elin boşta kalır: Si için 1. parmağını önceden hazırla.',
      STAR + ' · Re majör', ['4/4', '1/4', 92, 'D'],
      `D D A A | B B A2 | G G F F | E E D2 |
A A G G | F F E2 | A A G G | F F E2 |
D D A A | B B A2 | G G F F | E E D2 |]`],
    ['Neşeye Övgü', '12. ölçünün sonundaki kalın La, 4. telin 2. perdesindedir (1. parmak). Kısa sekizlikte penayı yukarı vur.',
      JOY + ' · Re majör', ['4/4', '1/4', 88, 'D'],
      `F F G A | A G F E | D D E F | F3/2 E/2 E2 |
F F G A | A G F E | D D E F | E3/2 D/2 D2 |
E E F D | E F/G/ F D | E F/G/ F E | D E A,2 |
F F G A | A G F E | D D E F | E3/2 D/2 D2 |]`],
    ['Mi telinde: Fa♯, Sol, La', 'En ince tel: Fa♯ 2. perde (1), Sol 3. perde (2), La 5. perde (3). Fa♯ ile Sol yan yanadır: 1. ve 2. parmağın birbirine değer.',
      'Alıştırma · 1. tel', ['4/4', '1/4', 66, 'D'],
      `e4 | f4 | e2 f2 | e4 |
g4 | e2 g2 | f2 g2 | e4 |
e f g a | a g f e | d f a f | d4 |]`],
    ['Aşağı-yukarı pena: Tembel Çocuk', 'Sekizliklerde pena aşağı-yukarı-aşağı-yukarı gider, dörtlüklerde hep aşağı. Bileğin gevşek sallansın.',
      'Fransız çocuk şarkısı (Frère Jacques) · Re majör', ['4/4', '1/8', 88, 'D'],
      `D2 E2 F2 D2 | D2 E2 F2 D2 | F2 G2 A4 | F2 G2 A4 |
ABAG F2 D2 | ABAG F2 D2 | D2 A,2 D4 | D2 A,2 D4 |]`],
    ['Tremoloya hazırlık', 'Mandolin uzun sesi tremolo ile tutar: aynı notaya hızlı hızlı aşağı-yukarı vurur. Önce her vuruşa dört eşit nota sığdır, sonra hızı yavaş yavaş artır.',
      'Alıştırma · onaltılıklar', ['4/4', '1/16', 60, 'D'],
      `AAAA AAAA AAAA AAAA | A4 A4 A8 | BBBB BBBB AAAA AAAA | B8 A8 |
dddd cccc BBBB AAAA | d4 c4 B4 A4 | FFFF GGGG AAAA AAAA | D16 |]`],
    ['İzmir Marşı: 1. bölüm, yavaş', 'Marşın 1. bölümü La minörde ve yavaş. Kalın Sol♯ 3. telin 6. perdesindedir (3. parmak). Rahat çalınca hızı artır, sonra Marşlar\'daki tam marşa geç.',
      IZMIR, ['2/4', '1/16', 66, 'Am'], IZMIR_AM]
  ]);

  // ------------------------------------------------------------------ trumpet and baritone

  /** One course for both: they are written and fingered alike. `T` holds what is said differently. */
  function brass(instrument, T) {
    course(instrument, [
      ['İlk ses: Sol (pistonsuz)', T.first,
        'Alıştırma · pistonsuz · uzun sesler', ['4/4', '1/4', 60, 'C'],
        `G4 | z4 | G4 | z4 |
G2 G2 | G2 z2 | G2 G2 | G2 z2 |
G G G z | G G G z | G G G G | G4 |]`],
      ['Fa ve Mi', 'Fa: 1. piston, işaret parmağınla. Mi: 1. ve 2. piston birlikte. Pistona parmak ucunla, sonuna kadar ve çabuk bas; havan hiç kesilmesin.',
        'Alıştırma · ilk pistonlar', ['4/4', '1/4', 60, 'C'],
        `G4 | F4 | G2 F2 | G4 |
E4 | F4 | G F E z | E4 |
G F E F | G2 z2 | E F G F | E4 |]`],
      ['Re ve Do', T.low,
        'Alıştırma · gevşek dudak', ['4/4', '1/4', 60, 'C'],
        `E4 | D4 | E2 D2 | E4 |
C4 | D4 | E D C z | C4 |
C D E z | E D C z | C D E D | C4 |]`],
      ['İlk ezgi: Sıcak Çörekler', 'Sekizlik notalar dörtlüklerin yarısı kadar sürer; her birine ayrı "tu" de. Havanı kesme, yalnız dilinle böl.',
        BUNS, ['4/4', '1/8', 80, 'C'],
        `E2 D2 C4 | E2 D2 C4 | CCCC DDDD | E2 D2 C4 |
E2 D2 C4 | E2 D2 C4 | CCCC DDDD | E2 D2 C4 |]`],
      ['Küçük Hans', 'Beş nota: Do pistonsuz, Re 1-3, Mi 1-2, Fa 1, Sol pistonsuz. Nefesi dört ölçüde bir al.',
        HANS, ['4/4', '1/4', 96, 'C'],
        `G E E2 | F D D2 | C D E F | G G G2 |
G E E2 | F D D2 | C E G G | C4 |
D D D D | D E F2 | E E E E | E F G2 |
G E E2 | F D D2 | C E G G | C4 |]`],
      ['Neşeye Övgü', 'Yan yana notalar: her birinde piston değişir, dudağın neredeyse aynı kalır. Dört ölçüyü bir nefeste çalmayı dene.',
        JOY + ' · beş nota', ['4/4', '1/4', 92, 'C'],
        `E E F G | G F E D | C C D E | E3/2 D/2 D2 |
E E F G | G F E D | C C D E | D3/2 C/2 C2 |]`],
      ['La, Si♭ ve Si', 'La: 1. ve 2. piston, Mi ile aynı. Si♭: yalnız 1., Fa ile aynı. Si: yalnız 2. Parmak aynı, dudak farklı: hangi sesin çıkacağını dudağın seçer.',
        'Alıştırma · dudak biraz daha sıkı', ['4/4', '1/4', 66, 'C'],
        `G A G A | G4 | G A _B A | G4 |
A B A B | A4 | G A B z | B A G z |
G A B A | G F E2 | C2 E2 | G4 |]`],
      ['Do majör gamı', T.high,
        'Alıştırma · bir oktav gam ve arpej', ['4/4', '1/4', 72, 'C'],
        `C D E F | G A B c | c B A G | F E D C |
C E G c | c G E C | C D E F | G4 |
G A B c | B A G F | E F G E | C4 |]`],
      ['Daha Dün Annemizin', 'Do\'dan Sol\'e piston basmadan sıçrarsın: dudağını sık, havanı hızlandır. Sol\'ü çalmadan önce içinden duy.',
        STAR, ['4/4', '1/4', 92, 'C'],
        `C C G G | A A G2 | F F E E | D D C2 |
G G F F | E E D2 | G G F F | E E D2 |
C C G G | A A G2 | F F E E | D D C2 |]`],
      ['Dudak çalışması', 'Hiç piston basma: notayı yalnız dudağın ve havan değiştirir. Yayın altında dilini kullanma, ses bir notadan ötekine kaysın.',
        'Alıştırma · pistonsuz, bağlı', ['4/4', '1/4', 66, 'C'],
        `(C2 G2) | (G2 C2) | (C G) (C G) | C4 |
(G2 c2) | (c2 G2) | (G c) (G c) | G4 |
(C G) (c G) | (C G) (c G) | c2 G2 | C4 |]`],
      ['Boru sesi: marş ritmi', 'Hepsi pistonsuz, eski süvari boruları gibi. Noktalı sekizlik uzun, ardındaki onaltılık kısa: "taaa-ta". Tiz Mi\'de dudak köşelerini sık.',
        'Alıştırma · noktalı ritim, boş sesler', ['2/4', '1/16', 84, 'C'],
        `G3G G4 | c3c c4 | G3c e3c | G8 |
e3e e4 | c3c c4 | G3G c3G | C8 |
G3G c3c | e4 c4 | e3c G3c | G8 |
C3C G3G | c4 e4 | c3G G3G | c8 |]`],
      ['İzmir Marşı: 1. bölüm, yavaş', T.izmir,
        IZMIR, ['2/4', '1/16', 66, 'Am'], IZMIR_AM]
    ], T.bass && { bass: T.bass });
  }

  brass('trumpet', {
    first: 'Dudaklarını "mmm" der gibi kapat, ağızlığı ortala ve dudakların titreyecek gibi üfle. Sol pistonsuzdur. Çok ince çıkarsa dudağını gevşet, çok kalın çıkarsa biraz sık. Hiç çıkmazsa önce yalnız ağızlıkla dene.',
    low: 'Re: 1. ve 3. piston. Do: pistonsuz, ama dudakların Sol\'den daha gevşek. Re biraz tiz çıkar: 3. pistonun sürgüsünü sol elinin yüzük parmağıyla azıcık uzat.',
    high: 'İnce Do da pistonsuzdur: dudak köşelerini biraz daha sık ve havanı hızlandır. Ağızlığı dudağına bastırma; ses dudaktan değil havadan incelir.',
    izmir: 'Marşın 1. bölümü yavaş hızda. Trompet için La minörde yazılıdır, marşın gerçek tonu Sol minörde duyulur. Rahat çalınca hızı artır, sonra Marşlar\'daki tam marşa geç.'
  });
  brass('baritone', {
    first: 'Ağızlık büyüktür: dudakların gevşek dursun, "mmm" der gibi kapat ve bol, yavaş bir havayla üfle. Sol pistonsuzdur. Çok ince çıkarsa dudağını gevşet, çok kalın çıkarsa biraz sık.',
    low: 'Re: 1. ve 3. piston. Do: pistonsuz, ama dudakların Sol\'den daha gevşek. Kalın seslerde havan bol olsun, yanakların şişmesin.',
    high: 'İnce Do da pistonsuzdur: dudak köşelerini biraz daha sık ve havanı hızlandır. Ağızlığı dudağına bastırma.',
    izmir: 'Marşın 1. bölümü yavaş hızda. Bariton için La minörde yazılıdır, Sol minörde ve trompetten bir oktav kalın duyulur. Rahat çalınca hızı artır, sonra Marşlar\'daki tam marşa geç.',
    // Every step as a player of the bass clef reads it: at the pitch that sounds.
    bass: [
      ['İlk ses: Fa (pistonsuz)', 'Ağızlık büyüktür: dudakların gevşek dursun, "mmm" der gibi kapat ve bol, yavaş bir havayla üfle. Fa pistonsuzdur. Çok ince çıkarsa dudağını gevşet, çok kalın çıkarsa biraz sık.'],
      ['Mi♭ ve Re', 'Mi♭: 1. piston, işaret parmağınla. Re: 1. ve 2. piston birlikte. Pistona parmak ucunla, sonuna kadar ve çabuk bas; havan hiç kesilmesin.'],
      ['Do ve Si♭', 'Do: 1. ve 3. piston. Si♭: pistonsuz, ama dudakların Fa\'dan daha gevşek. Kalın seslerde havan bol olsun, yanakların şişmesin.'],
      ['İlk ezgi: Sıcak Çörekler', 'Sekizlik notalar dörtlüklerin yarısı kadar sürer; her birine ayrı "tu" de. Havanı kesme, yalnız dilinle böl.'],
      ['Küçük Hans', 'Beş nota: Si♭ pistonsuz, Do 1-3, Re 1-2, Mi♭ 1, Fa pistonsuz. Nefesi dört ölçüde bir al.'],
      ['Neşeye Övgü', 'Yan yana notalar: her birinde piston değişir, dudağın neredeyse aynı kalır. Dört ölçüyü bir nefeste çalmayı dene.'],
      ['Sol, La♭ ve La', 'Sol: 1. ve 2. piston, Re ile aynı. La♭: yalnız 1., Mi♭ ile aynı. La: yalnız 2. Parmak aynı, dudak farklı: hangi sesin çıkacağını dudağın seçer.'],
      ['Si♭ majör gamı', 'İnce Si♭ de pistonsuzdur: dudak köşelerini biraz daha sık ve havanı hızlandır. Ağızlığı dudağına bastırma.'],
      ['Daha Dün Annemizin', 'Si♭\'den Fa\'ya piston basmadan sıçrarsın: dudağını sık, havanı hızlandır. Fa\'yı çalmadan önce içinden duy.'],
      ['Dudak çalışması', 'Hiç piston basma: notayı yalnız dudağın ve havan değiştirir. Yayın altında dilini kullanma, ses bir notadan ötekine kaysın.'],
      ['Boru sesi: marş ritmi', 'Hepsi pistonsuz, eski süvari boruları gibi. Noktalı sekizlik uzun, ardındaki onaltılık kısa: "taaa-ta". Tiz Re\'de dudak köşelerini sık.'],
      ['İzmir Marşı: 1. bölüm, yavaş', 'Marşın 1. bölümü yavaş hızda. Burada duyulduğu gibi, Sol minörde yazılıdır; trompetten bir oktav kalındır. Rahat çalınca hızı artır, sonra Marşlar\'daki tam marşa geç.']
    ]
  });

  // ------------------------------------------------------------------ ocarina

  // Its fingers open in the order of the scale: first the left hand alone (Sol, La, Si), then the right hand closes, and
  // only then come the thumbs, the cross fingerings and the small holes.
  course('ocarina', [
    ['İlk ses: Sol', 'Bütün sol el ve sağ başparmak kapalı, sağ elin dört parmağı açık. Ağızlığı dudaklarının arasına al, her notaya "tu" diyerek başla. Sesi yalnız nefesinle hep aynı yükseklikte tut.',
      'Alıştırma · sol el · uzun sesler', ['4/4', '1/4', 60, 'C'],
      `g4 | z4 | g4 | z4 |
g2 g2 | g2 z2 | g2 g2 | g2 z2 |
g g g z | g g g z | g g g g | g4 |]`],
    ['Sol ve La', 'La için yalnız sol yüzük parmağını kaldır. Sol serçe yerinde kalır; okarinayı o taşır.',
      'Alıştırma · bir parmak', ['4/4', '1/4', 66, 'C'],
      `a4 | z4 | a2 a2 | a2 z2 |
g2 a2 | g2 a2 | a2 g2 | g4 |
g a g a | g2 z2 | a g a g | a2 z2 |
g g a a | g g a2 | a a g g | g4 |]`],
    ['Sol, La ve Si', 'Si için sol orta parmağı da kaldır. Notalar inceldikçe nefesi biraz artır, yoksa ses pes kalır.',
      'Alıştırma · sol el', ['4/4', '1/4', 72, 'C'],
      `g4 | a4 | b4 | z4 |
b2 a2 | g2 z2 | b2 a2 | g2 z2 |
g a b z | b a g z | g a b a | g4 |]`],
    ['İlk ezgi: Sıcak Çörekler', 'Sekizlik notalar dörtlüklerin yarısı kadar sürer; her birine ayrı "tu" de. Önce hızı düşür, rahat çalınca artır.',
      'İngiliz halk ezgisi (Hot Cross Buns) · üç nota ve sekizlikler', ['4/4', '1/8', 80, 'C'],
      `b2 a2 g4 | b2 a2 g4 | gggg aaaa | b2 a2 g4 |
b2 a2 g4 | b2 a2 g4 | gggg aaaa | b2 a2 g4 |]`],
    ['Sağ el: Fa ve Mi', 'Fa: sağ işaret parmağını indir. Mi: sağ orta parmak da iner. Büyük deliği kapatırken yanındaki küçük deliğe değme.',
      'Alıştırma · sağ elin iki parmağı', ['4/4', '1/4', 66, 'C'],
      `g4 | f4 | e4 | z4 |
g2 f2 | g2 f2 | f2 e2 | f2 e2 |
g f e z | e f g z | g f e f | g4 |
e f g a | b a g2 | a g f e | e4 |]`],
    ['Re ve Do', 'Re: sağ yüzük parmağı da iner. Do: serçe de iner ve on büyük deliğin hepsi kapanır. Kalın notalarda çok yumuşak üfle; ses çıkmıyorsa bir delik hava kaçırıyordur.',
      'Alıştırma · bütün sağ el', ['4/4', '1/4', 66, 'C'],
      `e4 | d4 | c4 | z4 |
e2 d2 | c2 z2 | e2 d2 | c2 z2 |
g f e d | c4 | c d e f | g4 |
c e g e | f d c2 | g e d2 | c4 |]`],
    ['Daha Dün Annemizin', 'Beş notayla bir şarkı. Yarımlık notaları sonuna kadar tut; nefesi satır sonlarında al.',
      'Alman halk ezgisi (Hänschen klein) · beş nota', ['4/4', '1/4', 100, 'C'],
      `g e e2 | f d d2 | c d e f | g g g2 |
g e e2 | f d d2 | c e g g | c4 |
d d d d | d e f2 | e e e e | e f g2 |
g e e2 | f d d2 | c e g g | c4 |]`],
    ['Parla Parla Küçük Yıldız', 'Do\'dan Sol\'e sıçrarken sağ elin dört parmağını aynı anda kaldır; biri geç kalırsa arada başka bir ses duyulur.',
      'Fransız halk ezgisi (Ah! vous dirai-je, maman) · Do majör', ['4/4', '1/4', 92, 'C'],
      `c c g g | a a g2 | f f e e | d d c2 |
g g f f | e e d2 | g g f f | e e d2 |
c c g g | a a g2 | f f e e | d d c2 |]`],
    ['Do majör gamı', 'İnce Do için sol işaret parmağı da kalkar: üstte yalnız sol serçe kalır. Yukarı çıkarken nefesi azar azar artır, inerken azalt.',
      'Alıştırma · Do5\'ten Do6\'ya gam ve arpej', ['4/4', '1/4', 72, 'C'],
      `c d e f | g a b c' | c' b a g | f e d c |
c e g c' | c' g e c | c d e f | g4 |
g a b c' | b a g2 | c' b a g | g4 |
c' g e g | f d e c | d f e d | c4 |]`],
    ['Çapraz parmak: Si♭ ve Fa♯', 'Si♭: Si\'nin parmaklarına sağ yüzüğü ekle. Fa♯: Sol\'ün parmaklarına sağ yüzüğü ekle. İkisinde de sağ yüzük tek başına iner.',
      'Alıştırma · iki yarım ses', ['4/4', '1/4', 66, 'C'],
      `b2 _b2 | b2 _b2 | a2 _b2 | a4 |
g2 ^f2 | g2 ^f2 | g ^f g a | g4 |
f g a _b | c' _b a g | f a _b a | g2 f2 |
g a b a | g ^f e2 | d e ^f g | g4 |]`],
    ['Bağlı çalma', 'Yay işaretinin altındaki notalarda yalnız ilkine "tu" de, ötekilerde dili kullanma: nefes akarken yalnız parmaklar değişir.',
      'Alıştırma · yay işareti (legato)', ['4/4', '1/4', 72, 'C'],
      `(c d) (e f) | g4 | (g f) (e d) | c4 |
(g a) (b c') | (b a) g2 | (e f g) z | (f e d) z |
(c d e f) | (g a b c') | (c' b a g) | (f e d c) | c4 |]`],
    ['İnce sesler: Re, Mi, Fa', 'Re\'de sol başparmak, Mi\'de sağ başparmak, Fa\'da sol serçe açılır. Önce okarinayı dudaklarınla ve iki elinin yanlarıyla dengele. Güçlü üfle; ses cızlarsa başını biraz öne eğ.',
      'Alıştırma · Re6, Mi6 ve Fa6', ['4/4', '1/4', 60, 'C'],
      `c'4 | d'4 | c'4 | d'4 |
c'2 d'2 | e'4 | d'2 e'2 | d'4 |
b c' d' c' | d' e' d'2 | e'2 f'2 | e'4 |
g c' e' d' | c' d' e' f' | e' d' c' b | c'4 |]`],
    ['Küçük delikler: kalın Si ve La', 'Si: sağ orta parmağı öne kaydır, küçük deliği de kapatsın. La: sol orta parmak da aynısını yapar. Parmağı kaldırmadan kaydır ve çok yumuşak üfle.',
      'Alıştırma · Si4 ve La4', ['4/4', '1/4', 60, 'C'],
      `c4 | B4 | c4 | B4 |
c2 B2 | c2 z2 | c2 B2 | A4 |
A2 B2 | c4 | c B A B | c4 |
e d c B | A B c2 | A c e c | A4 |]`],
    ['İzmir Marşı: 1. bölüm, yavaş', 'İzmir Marşı\'nın 1. bölümü, okarinaya uyan Do minör tonunda ve yavaş. Mi♭, La♭ ve Fa♯ çapraz parmaklıdır, resme bak. Rahat çalınca Marşlar\'daki tam marşa geç.',
      'Alıştırma · Mehmet Ali Bey\'in İzmir Marşı\'ndan', ['2/4', '1/16', 72, 'Cm'],
      `c4- c(de^f | g8) | (ag^fe) (=fedc) | c6 (3cdc | =B6 c2 | (d6 f2) | (f3e) (e3d) | d4- d(g=Bd) |
c6 (3efe | d6 g2 | (g3^f) (=fedc) | d4 d4 | (d3f e3d) | (c=B)cd (ed)ec | d2 g2 !>!=B3d | c2 c2 c2 z2 |]`]
  ]);
})(typeof window !== 'undefined' ? window : globalThis);

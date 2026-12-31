/*
 * Nota Akışı — the ocarina's songs. It has no pieces of its own beside its course (lessons.js): it plays melodies, and takes
 * over those of library.js that its 21 notes hold in some key. Left out are the ones that are wider, among them three
 * marches (Alay, Mahmudiye and Kaçanik).
 */
(function (root) {
  'use strict';
  const BF = root.BF;

  // The marches, then the melodies from the easiest on.
  BF.library.share('ocarina', [
    'izmir-marsi', 'osman-pasa-marsi', 'genclik-marsi', 'ceddin-deden', 'ey-sanli-ordu', 'estergon-kalasi',
    'sivastopol-marsi', 'mecidiye-marsi', 'aziziye-marsi', 'hos-gelisler-ola', 'genc-osman', 'sancak-marsi',
    'istiklal-marsi-ilk-beste', 'ordunun-duasi', 'neside-i-zafer', 'gafil-ne-bilir', 'amalimiz-efkarimiz',
    'cihadi-ekber-marsi', 'sehzade-suleyman-marsi', 'nese-ye-ovgu', 'frere-jacques', 'bach-air',
    'beethoven-7-senfoni', 'beethoven-marmotte', 'boccherini-menuet', 'borodin-polovec-dansi', 'brahms-ninni',
    'chopin-nokturn', 'caykovski-kugu-golu', 'caykovski-tatli-ruya', 'caykovski-uyuyan-guzel-valsi',
    'dvorak-largo', 'elgar-pomp', 'gluck-kutsal-ruhlar', 'greensleeves', 'grieg-solveig',
    'handel-hwv369-larghetto', 'handel-largo', 'handel-lascia', 'handel-sarabande', 'handel-hwv369-siciliana',
    'londonderry-air', 'martini-plaisir-damour', 'mozart-nachtmusik', 'mozart-klarnet-adagio',
    'offenbach-barcarolle', 'marseillaise', 'satie-gymnopedie-1', 'schubert-alabalik', 'schubert-ave-maria',
    'schubert-serenat', 'smetana-moldau', 'strauss-mavi-tuna', 'katibim', 'verdi-la-donna-e-mobile',
    'verdi-va-pensiero', 'bishop-home-sweet-home', 'charpentier-te-deum', 'cottrau-santa-lucia',
    'dvorak-annemin-ogrettigi', 'amazing-grace', 'when-the-saints', 'giordani-caro-mio-ben',
    'gruber-sessiz-gece', 'holst-thaxted', 'auld-lang-syne', 'larionov-kalinka', 'schubert-yaban-gulu',
    'bach-arioso', 'bach-bourree', 'beethoven-9-senfoni', 'beethoven-menuet', 'beethoven-patetik-adagio',
    'beethoven-romans', 'beethoven-turk-marsi', 'bizet-habanera', 'bizet-toreador',
    'caykovski-eski-fransiz-sarkisi', 'caykovski-italyan-sarkisi', 'caykovski-napoli-dansi',
    'delibes-cicek-dueti', 'dvorak-humoresk', 'faure-pavane', 'grieg-sabah', 'handel-hwv360-larghetto',
    'mascagni-intermezzo', 'mendelssohn-dugun-marsi', 'mozart-voi-che-sapete', 'ravel-bolero',
    'sousa-yildizlar', 'verdi-aida-zafer-marsi', 'verdi-brindisi', 'vivaldi-ilkbahar',
    'de-curtis-torna-a-surriento', 'denza-funiculi-funicula', 'donizetti-una-furtiva-lagrima',
    'faure-apres-un-reve', 'gounod-askerler-korosu', 'kara-gozler', 'leoncavallo-mattinata', 'liszt-ask-dusu',
    'mozart-lacrimosa', 'korobeyniki', 'satie-gnossienne-1', 'schubert-ihlamur-agaci',
    'tanburi-cemil-cecen-kizi', 'bach-badinerie', 'brahms-macar-dansi-5', 'gossec-gavot', 'grieg-dag-krali',
    'mozart-40-senfoni', 'mozart-alla-turca', 'monti-csardas-allegro', 'villoldo-el-choclo'
  ]);
})(typeof window !== 'undefined' ? window : globalThis);

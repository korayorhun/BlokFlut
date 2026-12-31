/*
 * Nota Akışı — the soprano recorder's songs: all of the alto's (library.js), each a fourth lower on paper. There every note
 * takes the very fingers it has on the alto, so that what suits the one suits the other, and what the advice says of
 * fingers and holes stays true; only the notes in it get other names. The first steps are in lessons.js.
 */
(function (root) {
  'use strict';
  const BF = root.BF;
  const PLACED = -5;

  // A note's name on the alto and the one of the same fingers on the soprano.
  const NAMES = { Do: 'Sol', Re: 'La', Mi: 'Si', Fa: 'Do', Sol: 'Re', La: 'Mi', Si: 'Fa♯', 'Si♭': 'Fa', 'Si♮': 'Fa♯' };
  // What follows a name after its apostrophe, by the vowels of what is read: 'Do'dan' becomes 'Sol'den'. A name with a
  // sharp is read with "diyez" behind it, one with a flat with "bemol".
  const KINDS = [/^[dt][ae]n$/, /^[dt][ae]$/, /^y?[ae]$/, /^y?[ıiuü]$/, /^n?[ıiuü]n$/, /^l[ae]r[ıi]$/, /^[dt][ıiuü]r$/];
  const ENDINGS = {
    Do: ['dan', 'da', 'ya', 'yu', 'nun', 'ları', 'dur'],
    Re: ['den', 'de', 'ye', 'yi', 'nin', 'leri', 'dir'],
    Fa: ['dan', 'da', 'ya', 'yı', 'nın', 'ları', 'dır'],
    Sol: ['den', 'de', 'e', 'ü', 'ün', 'leri', 'dür'],
    '♯': ['ten', 'te', 'e', 'i', 'in', 'leri', 'tir'],
    '♭': ['den', 'de', 'e', 'ü', 'ün', 'leri', 'dür']
  };
  ENDINGS.Mi = ENDINGS.Si = ENDINGS.Re;
  ENDINGS.La = ENDINGS.Fa;

  const NAME = /(^|[^A-Za-zÇĞİÖŞÜçğıöşü])(Do|Re|Mi|Fa|Sol(?! el)|La|Si)([♯♭♮]?)(?![A-Za-zÇĞİÖŞÜçğıöşü])(?:'([a-zçğıöşü]+))?/g;

  /** The text of an alto's advice with the soprano's names for the same fingers. */
  function renamed(text) {
    return text.replace(NAME, (_, before, name, sign, ending) => {
      const to = NAMES[name + sign] || NAMES[name] + sign;
      if (!ending) return before + to;
      const kind = KINDS.findIndex((re) => re.test(ending));
      return before + to + "'" + (kind < 0 ? ending : (ENDINGS[to.slice(-1)] || ENDINGS[to])[kind]);
    });
  }

  // On a recorder with German fingers these notes are played otherwise, some of them only in one octave: what is said of
  // the fingers for them does not hold there.
  const OTHERWISE = /(?:^|[^A-Za-zÇĞİÖŞÜçğıöşü])(?:Fa|Sol♯|tiz Do♯)(?![a-zçğıöşü])/;
  const FINGERS = /delik|deliğ|parma[kğ]|açık|kapalı|kapan|kapat|çatal|kalk/;
  /** What holds of a sentence there: all of it, or its parts up to the first that does not. */
  function forGerman(sentence) {
    const parts = sentence.split(/;\s+/);
    const end = parts.findIndex((part) => OTHERWISE.test(part) && FINGERS.test(part));
    return end < 0 ? sentence : end ? parts.slice(0, end).join('; ') + '.' : '';
  }

  BF.library.shareAll('soprano', (s) => {
    const tip = renamed(s.tip || '');
    const rest = tip.replace(/([.!?])\s+(?=[A-ZÇĞİÖŞÜ"])/g, '$1\n').split('\n').map(forGerman).filter(Boolean).join(' ');
    const song = Object.assign({}, s, { tip, placed: PLACED });
    if (rest !== tip) song.german = { tip: rest.length < 40 && s.tipOther ? s.tipOther : rest };
    return song;
  });
  BF.library.forSoprano = renamed;
})(typeof window !== 'undefined' ? window : globalThis);

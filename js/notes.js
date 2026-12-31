/*
 * Nota Akışı — note naming (Turkish solfège) and recorder fingerings, by the notes of the alto recorder. A soprano takes
 * the same fingers for the notes a fourth lower (instruments.js).
 *
 * Fingerings are for an alto (treble) recorder in F with baroque (English) fingering, which is what
 * most alto recorders use (Yamaha YRA-28B / YRA-302B and similar). Data was cross-checked against the
 * Yamaha baroque fingering chart and the Dolmetsch text chart; the two agree everywhere except a few
 * notes above D6, where the Yamaha variant is used because it matches the most common school altos. Yamaha's chart for
 * the soprano has the same fingers for all 27 notes.
 */
(function (root) {
  'use strict';
  const BF = root.BF = root.BF || {};

  const SOLFEGE = ['Do', 'Re', 'Mi', 'Fa', 'Sol', 'La', 'Si'];
  const LETTERS = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];
  const NATURAL_PC = [0, 2, 4, 5, 7, 9, 11];
  const ACC_SYMBOL = { '-2': '𝄫', '-1': '♭', '0': '', '1': '♯', '2': '𝄪' };
  // Default spelling of each pitch class as [letterIndex, alteration] when the written letter is unknown.
  const SHARP_SPELL = [[0, 0], [0, 1], [1, 0], [1, 1], [2, 0], [3, 0], [3, 1], [4, 0], [4, 1], [5, 0], [5, 1], [6, 0]];
  const FLAT_SPELL = [[0, 0], [1, -1], [1, 0], [2, -1], [2, 0], [3, 0], [4, -1], [4, 0], [5, -1], [5, 0], [6, -1], [6, 0]];

  /**
   * Spells a MIDI pitch. When the written letter is known (from the score) the accidental is derived
   * from it, so "^G" stays Sol♯ and "_A" stays La♭ even though both are MIDI 68.
   */
  function spell(midi, letterIdx, preferFlats) {
    const pc = ((midi % 12) + 12) % 12;
    let letter;
    let acc;
    if (letterIdx != null) {
      letter = letterIdx;
      acc = pc - NATURAL_PC[letter];
      if (acc > 6) acc -= 12;
      if (acc < -6) acc += 12;
      if (Math.abs(acc) > 2) [letter, acc] = (preferFlats ? FLAT_SPELL : SHARP_SPELL)[pc];
    } else {
      [letter, acc] = (preferFlats ? FLAT_SPELL : SHARP_SPELL)[pc];
    }
    const octave = Math.floor((midi - acc - NATURAL_PC[letter]) / 12) - 1;
    return { letter, acc, octave };
  }

  function noteName(midi, letterIdx, preferFlats) {
    const s = spell(midi, letterIdx, preferFlats);
    return SOLFEGE[s.letter] + ACC_SYMBOL[s.acc];
  }

  function sciName(midi, letterIdx, preferFlats) {
    const s = spell(midi, letterIdx, preferFlats);
    return LETTERS[s.letter] + ACC_SYMBOL[s.acc] + s.octave;
  }

  function midiToFreq(midi) {
    return 440 * Math.pow(2, (midi - 69) / 12);
  }

  /*
   * Hole order: thumb, 1, 2, 3 (left hand), 4, 5, 6, 7 (right hand).
   * x = covered, o = open, h = half:
   *   thumb h  = "pinched": cover the hole with the thumbnail leaving a small gap at the top;
   *   hole 6/7 h = these are double holes; cover only the larger one.
   */
  const ALTO_FINGERINGS = {
    65: 'xxxxxxxx', // F4
    66: 'xxxxxxxh', // F#4
    67: 'xxxxxxxo', // G4
    68: 'xxxxxxho', // G#4
    69: 'xxxxxxoo', // A4
    70: 'xxxxxoxx', // Bb4
    71: 'xxxxoxxo', // B4
    72: 'xxxxoooo', // C5
    73: 'xxxoxxho', // C#5
    74: 'xxxooooo', // D5
    75: 'xxoxxooo', // Eb5
    76: 'xxoooooo', // E5
    77: 'xoxooooo', // F5
    78: 'oxxooooo', // F#5
    79: 'ooxooooo', // G5
    80: 'ooxxxxxo', // G#5
    81: 'hxxxxxoo', // A5
    82: 'hxxxxoxo', // Bb5
    83: 'hxxxoxoo', // B5
    84: 'hxxxoooo', // C6
    85: 'hxxoxooo', // C#6
    86: 'hxxooooo', // D6
    87: 'hxxoxxxo', // Eb6
    88: 'hxxoxxoo', // E6
    89: 'hxooxxoo', // F6
    90: 'hxoxxxox', // F#6
    91: 'hxoxxoxo'  // G6
  };
  /*
   * The notes for which a recorder with German fingering takes other fingers: on a soprano Fa and Fa♯ in both octaves, the
   * high Sol♯ and the highest Do♯. Yamaha's and Mollenhauer's charts for the German soprano agree on all of them.
   */
  const GERMAN_FINGERINGS = {
    70: 'xxxxxooo', // Bb4
    71: 'xxxxoxxx', // B4
    82: 'hxxxxooo', // Bb5
    83: 'hxxxoxox', // B5
    85: 'hxxxoxxx', // C#6
    90: 'hxoxxoxx'  // F#6
  };

  const ALTO = { min: 65, max: 91, comfortMax: 86, name: 'Alto (Fa) blok flüt' };

  const FINGER_NAMES = ['sol başparmak', 'sol işaret', 'sol orta', 'sol yüzük', 'sağ işaret', 'sağ orta', 'sağ yüzük', 'sağ serçe'];

  // Short, note-specific advice. Generic advice (thumb pinch, double holes) is added by tips().
  const NOTE_TIPS = {
    65: 'En kalın nota: bütün delikleri sıkıca kapat, çok yumuşak üfle.',
    66: '7. ikiz delikte yalnız büyük deliği kapat.',
    67: 'Kalın nota: delikleri tam kapat, yumuşak üfle.',
    68: '6. ikiz delikte yalnız büyük deliği kapat, küçüğü açık kalsın.',
    70: 'Çatal parmak: 5 açık, 6 ve 7 kapalı.',
    71: 'Çatal parmak: 4 açık, 5 ve 6 kapalı.',
    73: 'Çatal parmak: 3 açık; 4 ve 5 kapalı, 6\'da yalnız büyük delik.',
    75: 'Çatal parmak: 2 açık; 3 ve 4 kapalı.',
    77: 'Başparmak ve 2 kapalı, 1 açık.',
    78: 'Başparmak açık; 1 ve 2 kapalı.',
    79: 'Başparmak açık; yalnız 2 kapalı.',
    80: 'Başparmak ve 1 açık; 2\'den 6\'ya kadar kapalı.'
  };
  const GERMAN_TIPS = {
    70: 'Sağ elde yalnız işaret parmağı kapalı.',
    71: 'Çatal parmak: 4 açık; 5, 6 ve 7 kapalı.',
    82: 'Sağ elde yalnız işaret parmağı kapalı.',
    83: 'Çatal parmak: 4 ve 6 açık; 5 ve 7 kapalı.',
    85: 'Çatal parmak: 4 açık; 5, 6 ve 7 kapalı.',
    90: 'Çatal parmak: 2 ve 5 açık; 3, 4, 6 ve 7 kapalı.'
  };

  function fingering(midi, german) {
    return (german && GERMAN_FINGERINGS[midi]) || ALTO_FINGERINGS[midi] || null;
  }

  function inRange(midi) {
    return midi >= ALTO.min && midi <= ALTO.max;
  }

  function registerLabel(midi) {
    if (midi < 77) return 'kalın';
    if (midi < 89) return 'ince';
    return 'çok ince';
  }

  function tips(midi, german) {
    const f = fingering(midi, german);
    if (!f) {
      return [midi < ALTO.min
        ? 'Bu nota alto flüt için fazla kalın. "Ton" ayarından oktavı yükselt.'
        : 'Bu nota alto flüt için fazla ince. "Ton" ayarından oktavı düşür.'];
    }
    const out = [];
    const own = (german && GERMAN_TIPS[midi]) || NOTE_TIPS[midi];
    if (own) out.push(own);
    if (f[0] === 'h') {
      out.push('Başparmak yarım: deliği tırnağınla kapat, üstte küçük bir aralık bırak.');
      out.push('İnce notalarda biraz daha hızlı üfle ama sertleşme.');
    }
    return out;
  }

  BF.notes = {
    SOLFEGE, LETTERS, NATURAL_PC, ALTO, FINGER_NAMES, FINGERINGS: ALTO_FINGERINGS, GERMAN_FINGERINGS,
    spell, noteName, sciName, midiToFreq, fingering, inRange, registerLabel, tips
  };
})(typeof window !== 'undefined' ? window : globalThis);

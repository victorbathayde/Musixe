const LETTERS = ["C", "D", "E", "F", "G", "A", "B"];
const LETTER_SEMITONES = [0, 2, 4, 5, 7, 9, 11];
const ENHARMONICS = { "C#": "Db", "D#": "Eb", "F#": "Gb", "G#": "Ab", "A#": "Bb" };

// Uma letra por grau: Fá maior tem Bb, e não A#
const spellFrom = (tonic, offsets) => {
  const tonicLetter = LETTERS.indexOf(tonic[0]);
  const tonicPitch = LETTER_SEMITONES[tonicLetter] + (tonic[1] === "#" ? 1 : tonic[1] === "b" ? -1 : 0);

  return offsets.map((offset, degree) => {
    const letter = (tonicLetter + degree) % 7;
    const difference = tonicPitch + offset - LETTER_SEMITONES[letter];
    const accidental = ((((difference + 6) % 12) + 12) % 12) - 6;
    return { name: LETTERS[letter] + (accidental < 0 ? "b" : "#").repeat(Math.abs(accidental)), accidental };
  });
};

// Entre os nomes equivalentes da tônica (C# ou Db), usa o que dá menos acidentes
export const spellScale = (tonic, offsets) => {
  const cost = (scale) => scale.reduce((sum, note) => sum + Math.abs(note.accidental), 0);
  const options = [tonic, ENHARMONICS[tonic]].filter(Boolean).map((name) => spellFrom(name, offsets));
  return options.reduce((best, option) => (cost(option) < cost(best) ? option : best)).map((note) => note.name);
};

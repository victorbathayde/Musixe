const SEMITONES = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const SHARP_NAMES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
const PORTUGUESE_NAMES = { C: "Dó", D: "Ré", E: "Mi", F: "Fá", G: "Sol", A: "Lá", B: "Si" };

const withSymbols = (accidental) => accidental.replace("b", "♭").replace("#", "♯");

// "Eb2" -> { letter: "E", accidental: "b", octave: 2 }
const parseNote = (note) => {
  const [, letter, accidental, octave] = note.match(/^([A-G])([b#]?)(-?\d)$/);
  return { letter, accidental, octave: Number(octave) };
};

export const noteToFrequency = (note, a4) => {
  const { letter, accidental, octave } = parseNote(note);
  const shift = { "": 0, b: -1, "#": 1 }[accidental];
  const midi = 12 * (octave + 1) + SEMITONES[letter] + shift;
  return a4 * 2 ** ((midi - 69) / 12);
};

export const centsBetween = (frequency, reference) => 1200 * Math.log2(frequency / reference);

export const nearestNote = (frequency, a4) => {
  const midi = Math.round(69 + 12 * Math.log2(frequency / a4));
  return {
    note: `${SHARP_NAMES[midi % 12]}${Math.floor(midi / 12) - 1}`,
    cents: centsBetween(frequency, a4 * 2 ** ((midi - 69) / 12))
  };
};

export const describeNote = (note) => {
  const { letter, accidental, octave } = parseNote(note);
  const symbol = withSymbols(accidental);
  return { name: letter + symbol, octave, portuguese: PORTUGUESE_NAMES[letter] + symbol };
};

// As notas vão da corda mais grave para a mais aguda, na posição de quem toca.
const tuning = (id, name, notes) => ({ id, name, notes: notes.split(" ") });

const STANDARD = tuning("padrao", "Padrão", "E2 A2 D3 G3 B3 E4");
const HALF_DOWN = tuning("meio-tom-abaixo", "Meio tom abaixo", "Eb2 Ab2 Db3 Gb3 Bb3 Eb4");
const WHOLE_DOWN = tuning("um-tom-abaixo", "Um tom abaixo", "D2 G2 C3 F3 A3 D4");
const ONE_AND_HALF_DOWN = tuning("um-tom-e-meio-abaixo", "Um tom e meio abaixo", "C#2 F#2 B2 E3 G#3 C#4");
const DROP_D = tuning("drop-d", "Drop D", "D2 A2 D3 G3 B3 E4");
const DROP_C = tuning("drop-c", "Drop C", "C2 G2 C3 F3 A3 D4");
const DADGAD = tuning("dadgad", "DADGAD", "D2 A2 D3 G3 A3 D4");
const OPEN_G = tuning("sol-aberto", "Sol aberto", "D2 G2 D3 G3 B3 D4");

export const CHROMATIC_ID = "cromatico";

export const INSTRUMENTS = [
  { id: CHROMATIC_ID, name: "Cromático", tunings: [] },
  { id: "violao", name: "Violão", tunings: [STANDARD, HALF_DOWN, WHOLE_DOWN, DROP_D, DADGAD, OPEN_G] },
  {
    id: "violao-12",
    name: "Violão 12 cordas",
    octavePairs: 4, // os 4 pares graves têm uma corda uma oitava acima
    tunings: [STANDARD, HALF_DOWN, WHOLE_DOWN, ONE_AND_HALF_DOWN, DROP_D, DROP_C]
  },
  { id: "guitarra", name: "Guitarra", tunings: [STANDARD, HALF_DOWN, WHOLE_DOWN, DROP_D, DROP_C, DADGAD] },
  {
    id: "guitarra-7",
    name: "Guitarra 7 cordas",
    tunings: [
      tuning("padrao", "Padrão", "B1 E2 A2 D3 G3 B3 E4"),
      tuning("meio-tom-abaixo", "Meio tom abaixo", "Bb1 Eb2 Ab2 Db3 Gb3 Bb3 Eb4"),
      tuning("drop-a", "Drop A", "A1 E2 A2 D3 G3 B3 E4")
    ]
  },
  {
    id: "baixo",
    name: "Baixo",
    tunings: [
      tuning("padrao", "Padrão", "E1 A1 D2 G2"),
      tuning("meio-tom-abaixo", "Meio tom abaixo", "Eb1 Ab1 Db2 Gb2"),
      tuning("drop-d", "Drop D", "D1 A1 D2 G2"),
      tuning("drop-c", "Drop C", "C1 G1 C2 F2"),
      tuning("do-aberto", "Dó aberto", "C1 G1 C2 G2")
    ]
  },
  {
    id: "baixo-5",
    name: "Baixo 5 cordas",
    tunings: [
      tuning("padrao", "Padrão", "B0 E1 A1 D2 G2"),
      tuning("meio-tom-abaixo", "Meio tom abaixo", "Bb0 Eb1 Ab1 Db2 Gb2"),
      tuning("do-agudo", "Com Dó agudo", "E1 A1 D2 G2 C3")
    ]
  },
  {
    id: "ukulele",
    name: "Ukulele",
    tunings: [
      tuning("padrao", "Padrão", "G4 C4 E4 A4"),
      tuning("sol-grave", "Sol grave", "G3 C4 E4 A4"),
      tuning("re", "Ré", "A4 D4 F#4 B4"),
      tuning("baritono", "Barítono", "D3 G3 B3 E4")
    ]
  }
];

const octaveUp = (note) => note.replace(/\d$/, (octave) => Number(octave) + 1);

// Uma entrada por corda física, com o número que o músico usa (a 1ª é a mais aguda)
export const getStrings = (instrument, { notes }) =>
  notes.flatMap((note, index) => {
    const number = notes.length - index;
    if (!instrument.octavePairs) return [{ note, number, label: `${number}ª corda` }];
    const isOctave = index < instrument.octavePairs;
    return [
      { note, number, label: isOctave ? `${number}º par, corda grave` : `${number}º par, corda 1` },
      {
        note: isOctave ? octaveUp(note) : note,
        number,
        label: isOctave ? `${number}º par, corda aguda` : `${number}º par, corda 2`
      }
    ];
  });

const HISTORY_SIZE = 5;
const NEW_NOTE_CENTS = 60;

const median = (values) => [...values].sort((a, b) => a - b)[Math.floor(values.length / 2)];

// A mediana das últimas leituras firma o ponteiro. Uma leitura isolada fora da nota é
// descartada; duas seguidas indicam que outra corda foi tocada e reiniciam o histórico.
export const createPitchSmoother = () => {
  let history = [];
  let outlier = null;
  const distance = (a, b) => Math.abs(1200 * Math.log2(a / b));

  return {
    add(frequency) {
      if (history.length > 0 && distance(frequency, median(history)) > NEW_NOTE_CENTS) {
        if (outlier === null || distance(frequency, outlier) > NEW_NOTE_CENTS) {
          outlier = frequency;
          return median(history);
        }
        history = [outlier];
      }
      outlier = null;
      history = [...history, frequency].slice(-HISTORY_SIZE);
      return median(history);
    },
    reset() {
      history = [];
      outlier = null;
    }
  };
};

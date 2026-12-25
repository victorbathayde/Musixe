const RESET_AFTER_MS = 2000;
const MAX_TAPS = 4;

// Calcula o BPM a partir dos últimos toques. Uma pausa longa inicia nova contagem.
export const createTapTempo = () => {
  let taps = [];

  return () => {
    const now = performance.now();
    if (taps.length > 0 && now - taps[taps.length - 1] > RESET_AFTER_MS) taps = [];
    taps = [...taps, now].slice(-MAX_TAPS);
    if (taps.length < 2) return null;

    const averageInterval = (taps[taps.length - 1] - taps[0]) / (taps.length - 1);
    return Math.max(40, Math.min(240, Math.round(60000 / averageInterval)));
  };
};

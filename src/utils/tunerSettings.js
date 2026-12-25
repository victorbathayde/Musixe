import { INSTRUMENTS } from "../data/tunings";

const STORAGE_KEY = "musixe_tuner";
export const MIN_A4 = 415;
export const MAX_A4 = 466;

const DEFAULTS = {
  instrumentId: "violao",
  tuningIds: {}, // última afinação usada em cada instrumento
  favorites: [], // "instrumento/afinação"
  guided: true,
  leftHanded: false,
  a4: 440
};

export const clampA4 = (value) => Math.min(MAX_A4, Math.max(MIN_A4, value));

export const loadTunerSettings = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? {};
    return {
      instrumentId: INSTRUMENTS.some(({ id }) => id === saved.instrumentId) ? saved.instrumentId : DEFAULTS.instrumentId,
      tuningIds: { ...saved.tuningIds },
      favorites: Array.isArray(saved.favorites) ? saved.favorites : DEFAULTS.favorites,
      guided: saved.guided ?? DEFAULTS.guided,
      leftHanded: saved.leftHanded ?? DEFAULTS.leftHanded,
      a4: Number.isFinite(saved.a4) ? clampA4(saved.a4) : DEFAULTS.a4
    };
  } catch {
    return DEFAULTS;
  }
};

export const saveTunerSettings = (settings) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  } catch {
    // Sem armazenamento (aba privada), as escolhas valem só até sair da página
  }
};

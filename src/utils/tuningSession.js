import { centsBetween } from "./noteMath";

export const IN_TUNE_CENTS = 3;
const STAY_IN_TUNE_CENTS = 5; // evita piscar entre afinada e desafinada no limite
const READINGS_TO_CONFIRM = 8; // cerca de meio segundo de nota estável
const PAUSE_AFTER_TUNED_MS = 900;
const SAME_NOTE_CENTS = 60;
const NEW_PLUCK_RATIO = 2;
const WRONG_STRING_CENTS = 150;
const FAR_CENTS = 500;

// Fases: "tuning" -> "tuned" (todas passaram) -> "review" (conferência) -> "done".
// Fora do modo guiado, a sessão fica sempre em "tuning".
export const createTuningSession = ({ targets, guided }) => ({
  targets, // frequência de cada corda, da mais grave para a mais aguda
  guided: guided && targets.length > 0,
  phase: "tuning",
  selected: guided && targets.length > 0 ? 0 : null, // null = segue a corda tocada
  tuned: [],
  reading: null, // { frequency, index, cents }
  stableCount: 0,
  advanceAt: null,
  ringing: null // corda recém-afinada que ainda soa: { frequency, level }
});

const nearestIndex = (targets, frequency) => {
  let best = 0;
  targets.forEach((target, index) => {
    if (Math.abs(centsBetween(frequency, target)) < Math.abs(centsBetween(frequency, targets[best]))) best = index;
  });
  return best;
};

const advance = (session) => {
  const { targets, tuned, selected, phase } = session;
  const next = { ...session, reading: null, stableCount: 0, advanceAt: null };
  for (let step = 1; step < targets.length; step++) {
    const index = (selected + step) % targets.length;
    if (!tuned.includes(index)) return { ...next, selected: index };
  }
  return { ...next, selected: null, ringing: null, phase: phase === "review" ? "done" : "tuned" };
};

const isWaiting = ({ phase }) => phase === "tuned" || phase === "done";

const handleReading = (session, { frequency, level, now }) => {
  if (isWaiting(session)) return session;
  if (session.advanceAt !== null) return now >= session.advanceAt ? advance(session) : session;

  // A corda anterior continua soando: só vale outra nota ou um novo toque
  const { ringing } = session;
  if (ringing) {
    const isSameNote = Math.abs(centsBetween(frequency, ringing.frequency)) < SAME_NOTE_CENTS;
    if (isSameNote && level < ringing.level * NEW_PLUCK_RATIO) {
      return level < ringing.level ? { ...session, ringing: { ...ringing, level } } : session;
    }
  }

  const { targets } = session;
  if (targets.length === 0) return { ...session, reading: { frequency, index: null, cents: null } };

  const index = session.selected ?? nearestIndex(targets, frequency);
  const cents = centsBetween(frequency, targets[index]);
  const isSameString = session.reading?.index === index;
  const previousCount = isSameString ? session.stableCount : 0;
  const tolerance = previousCount > 0 ? STAY_IN_TUNE_CENTS : IN_TUNE_CENTS;
  const stableCount = Math.abs(cents) <= tolerance ? previousCount + 1 : 0;
  const next = { ...session, ringing: null, reading: { frequency, index, cents }, stableCount };

  if (stableCount >= READINGS_TO_CONFIRM && !session.tuned.includes(index)) {
    next.tuned = [...session.tuned, index];
    if (session.guided) {
      next.advanceAt = now + PAUSE_AFTER_TUNED_MS;
      next.ringing = { frequency, level };
    }
  } else if (stableCount === 0 && session.tuned.includes(index) && Math.abs(cents) < SAME_NOTE_CENTS) {
    next.tuned = session.tuned.filter((item) => item !== index);
  }
  return next;
};

export const tuningSessionReducer = (session, event) => {
  switch (event.type) {
    case "configure":
      return createTuningSession(event);
    case "reading":
      return handleReading(session, event);
    case "no-note": {
      if (session.advanceAt !== null && event.now >= session.advanceAt) return advance(session);
      const { ringing } = session;
      return ringing && event.level < ringing.level
        ? { ...session, ringing: { ...ringing, level: event.level } }
        : session;
    }
    case "clear": // silêncio prolongado ou microfone desligado
      if (session.advanceAt !== null) return advance(session);
      return { ...session, reading: null, stableCount: 0, ringing: null };
    case "select": {
      const isRelease = !session.guided && session.selected === event.index;
      return {
        ...session,
        phase: isWaiting(session) ? "tuning" : session.phase,
        selected: isRelease ? null : event.index,
        tuned: session.tuned.filter((index) => index !== event.index),
        reading: null,
        stableCount: 0,
        advanceAt: null,
        ringing: null
      };
    }
    case "review":
      return { ...createTuningSession(session), phase: "review" };
    case "finish":
      return { ...session, phase: "done" };
    default:
      return session;
  }
};

// O que dizer ao músico. `strings` segue a mesma ordem dos alvos da sessão.
export const getInstruction = (session, strings) => {
  const { phase, reading, selected, stableCount, tuned, targets } = session;
  if (phase === "tuned") {
    return {
      tone: "ok",
      title: "Todas as cordas passaram!",
      detail: "Mexer em uma corda pode desafinar as outras. Vale conferir mais uma vez."
    };
  }
  if (phase === "done") return { tone: "ok", title: "Instrumento afinado!", detail: "Bom som!" };
  if (!reading) {
    return selected === null
      ? { tone: "idle", title: "Toque uma corda", detail: "" }
      : { tone: "idle", title: `Toque a ${describeString(strings[selected])}`, detail: "" };
  }

  const { index, cents, frequency } = reading;
  const direction = cents < 0 ? "up" : "down";
  const verb = cents < 0 ? "Aperte" : "Afrouxe";
  if (tuned.includes(index)) return { tone: "ok", title: "Afinada!", detail: "" };
  if (stableCount > 0) return { tone: "ok", title: "Deixe soar…", detail: "Quase lá" };

  const distance = Math.abs(cents);
  const label = describeString(strings[index]);
  if (distance > WRONG_STRING_CENTS) {
    const other = nearestIndex(targets, frequency);
    if (Math.abs(centsBetween(frequency, targets[other])) < SAME_NOTE_CENTS) {
      return {
        tone: "warn",
        title: `Parece a ${describeString(strings[other])}`,
        detail: `Agora é a vez da ${label}. Se foi ela que você tocou, ${verb.toLowerCase()} aos poucos.`
      };
    }
  }
  if (distance > FAR_CENTS) {
    return {
      tone: "warn",
      title: cents < 0 ? "Bem abaixo da nota" : "Bem acima da nota",
      detail: `Confira se é a ${label} e ${verb.toLowerCase()} aos poucos.`
    };
  }
  return { tone: direction, title: distance <= 12 ? `${verb} só um pouco` : verb, detail: "" };
};

// "6ª corda" no singular; nos pares, "corda grave do 6º par"
const describeString = ({ label }) => {
  const [pair, string] = label.split(", ");
  return string ? `${string} do ${pair}` : label;
};

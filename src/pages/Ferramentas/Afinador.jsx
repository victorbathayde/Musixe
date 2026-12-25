import { useContext, useState, useEffect, useReducer, useRef } from "react";
import { Mic, MicOff, Volume2, ArrowLeft, ArrowUp, ArrowDown, ChevronDown, Maximize2, Minimize2, Minus, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../../context/AppContext";
import { StringMap } from "../../components/tuner/StringMap";
import { TuningDialog } from "../../components/tuner/TuningDialog";
import { INSTRUMENTS, CHROMATIC_ID, getStrings } from "../../data/tunings";
import { startMicInput, stopMicInput, playNote } from "../../utils/audioEngine";
import { useFullscreen } from "../../utils/useFullscreen";
import { describeNote, nearestNote, noteToFrequency } from "../../utils/noteMath";
import { detectPitch } from "../../utils/pitchDetector";
import { createPitchSmoother } from "../../utils/pitchSmoother";
import { MIN_A4, MAX_A4, clampA4, loadTunerSettings, saveTunerSettings } from "../../utils/tunerSettings";
import { IN_TUNE_CENTS, createTuningSession, getInstruction, tuningSessionReducer } from "../../utils/tuningSession";

const READING_INTERVAL_MS = 66; // cerca de 15 leituras por segundo, leve para o celular
const SILENCE_AFTER_MS = 1500;
const REFERENCE_SECONDS = 1.5;
const MAX_NEEDLE_CENTS = 50;

const getSelection = ({ instrumentId, tuningIds }) => {
  const instrument = INSTRUMENTS.find(({ id }) => id === instrumentId);
  const tuning = instrument.tunings.find(({ id }) => id === tuningIds[instrumentId]) ?? instrument.tunings[0];
  return { instrument, tuning, strings: tuning ? getStrings(instrument, tuning) : [] };
};

const getSessionConfig = (settings) => ({
  targets: getSelection(settings).strings.map(({ note }) => noteToFrequency(note, settings.a4)),
  guided: settings.guided
});

const getLevel = (samples) => Math.sqrt(samples.reduce((sum, value) => sum + value * value, 0) / samples.length);

const formatCents = (cents) => {
  const rounded = Math.round(cents);
  return `${rounded > 0 ? "+" : ""}${rounded} cents`;
};

const getChromaticInstruction = (reading) => {
  if (!reading) return { tone: "idle", title: "Toque uma nota" };
  if (Math.abs(reading.cents) <= IN_TUNE_CENTS) return { tone: "ok", title: "Afinada!" };
  return reading.cents < 0 ? { tone: "up", title: "Está baixa" } : { tone: "down", title: "Está alta" };
};

export const Afinador = () => {
  const navigate = useNavigate();
  const { setIsMetronomePlaying } = useContext(AppContext);
  const [settings, setSettings] = useState(loadTunerSettings);
  const [session, dispatch] = useReducer(tuningSessionReducer, settings, (initial) =>
    createTuningSession(getSessionConfig(initial))
  );
  const [isListening, setIsListening] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [isFullscreen, toggleFullscreen] = useFullscreen();
  const [smoother] = useState(createPitchSmoother);
  const analyserRef = useRef(null);
  const ignoreUntilRef = useRef(0);
  const activeChipRef = useRef(null);

  const { instrument, tuning, strings } = getSelection(settings);
  const isChromatic = instrument.id === CHROMATIC_ID;
  const { a4, guided, leftHanded, favorites } = settings;

  const updateSettings = (changes, { restart = false } = {}) => {
    const next = { ...settings, ...changes };
    setSettings(next);
    saveTunerSettings(next);
    if (restart) {
      smoother.reset();
      dispatch({ type: "configure", ...getSessionConfig(next) });
    }
  };

  const stopListening = () => {
    stopMicInput();
    analyserRef.current = null;
    setIsListening(false);
    smoother.reset();
    dispatch({ type: "clear" });
  };

  const startListening = async () => {
    try {
      setErrorMsg("");
      setIsMetronomePlaying(false); // o clique atrapalharia a leitura
      const analyser = await startMicInput();
      if (!analyser) return;
      analyserRef.current = analyser;
      setIsListening(true);
    } catch (err) {
      console.error(err);
      setErrorMsg(
        err.name === "NotFoundError"
          ? "Nenhum microfone foi encontrado neste dispositivo."
          : "Não foi possível acessar o microfone. Verifique suas permissões de navegador."
      );
    }
  };

  useEffect(() => {
    if (!isListening) return;
    const analyser = analyserRef.current;
    const samples = new Float32Array(analyser.fftSize);
    let frame = 0;
    let lastReading = 0;
    let lastPitch = 0;

    const update = () => {
      frame = requestAnimationFrame(update);
      const now = performance.now();
      if (now - lastReading < READING_INTERVAL_MS || now < ignoreUntilRef.current) return;
      lastReading = now;

      analyser.getFloatTimeDomainData(samples);
      const pitch = detectPitch(samples, analyser.context.sampleRate);
      const level = getLevel(samples);
      if (pitch !== -1) {
        lastPitch = now;
        dispatch({ type: "reading", frequency: smoother.add(pitch), level, now });
      } else if (lastPitch && now - lastPitch > SILENCE_AFTER_MS) {
        lastPitch = 0;
        smoother.reset();
        dispatch({ type: "clear" });
      } else {
        dispatch({ type: "no-note", level, now });
      }
    };

    frame = requestAnimationFrame(update);
    return () => cancelAnimationFrame(frame);
  }, [isListening, smoother]);

  // As mãos ficam no instrumento, então a tela não pode apagar durante a afinação
  useEffect(() => {
    if (!isListening || !navigator.wakeLock) return;
    let lock = null;
    let isActive = true;
    const keepScreenOn = async () => {
      if (document.visibilityState !== "visible") return;
      try {
        const granted = await navigator.wakeLock.request("screen");
        if (isActive) lock = granted;
        else granted.release();
      } catch {
        // Economia de bateria pode recusar; o afinador funciona igual
      }
    };
    keepScreenOn();
    document.addEventListener("visibilitychange", keepScreenOn);
    return () => {
      isActive = false;
      document.removeEventListener("visibilitychange", keepScreenOn);
      lock?.release();
    };
  }, [isListening]);

  useEffect(() => () => stopMicInput(), []);

  // O instrumento salvo pode estar fora da parte visível da faixa
  useEffect(() => {
    activeChipRef.current?.scrollIntoView({ block: "nearest", inline: "center" });
  }, [settings.instrumentId]);

  const playReference = (frequency, startedAt) => {
    // O microfone ouviria o próprio tom e marcaria a corda como afinada
    ignoreUntilRef.current = startedAt + REFERENCE_SECONDS * 1000 + 300;
    smoother.reset();
    dispatch({ type: "clear" });
    // Alto-falante de celular quase não toca graves; os harmônicos deixam a nota audível
    playNote(frequency, REFERENCE_SECONDS, frequency < 100 ? "sawtooth" : "triangle");
  };

  const toggleFavorite = (tuningId) => {
    const key = `${instrument.id}/${tuningId}`;
    updateSettings({
      favorites: favorites.includes(key) ? favorites.filter((item) => item !== key) : [...favorites, key]
    });
  };

  const { phase, tuned } = session;
  const isComplete = phase === "tuned" || phase === "done";
  const chromatic = isChromatic && session.reading ? nearestNote(session.reading.frequency, a4) : null;
  const reading = chromatic ? { ...session.reading, cents: chromatic.cents } : session.reading;
  const activeIndex = isChromatic ? null : session.selected ?? session.reading?.index ?? null;
  const shownNote = chromatic?.note ?? strings[activeIndex]?.note;
  const note = shownNote && describeNote(shownNote);
  const instruction = !isListening && !isComplete
    ? { tone: "idle", title: "Microfone desligado", detail: "Ative o microfone para começar." }
    : isChromatic ? getChromaticInstruction(reading) : getInstruction(session, strings);
  const isInTune = instruction.tone === "ok";
  const needle = reading ? Math.max(-MAX_NEEDLE_CENTS, Math.min(MAX_NEEDLE_CENTS, reading.cents)) : 0;
  const referenceNote = isChromatic ? "A4" : strings[activeIndex]?.note;

  return (
    <div className={`tuner-page ${isFullscreen ? "fullscreen" : ""}`}>
      <button className="tuner-back" onClick={() => navigate("/ferramentas")}>
        <ArrowLeft size={16} /> Voltar para Ferramentas
      </button>

      <div className="tuner-header">
        <h1 className="tuner-title">Afinador</h1>
        <button
          className="tuner-icon-btn"
          onClick={toggleFullscreen}
          aria-label={isFullscreen ? "Sair da tela cheia" : "Tela cheia"}
          title={isFullscreen ? "Sair da tela cheia" : "Tela cheia"}
        >
          {isFullscreen ? <Minimize2 size={20} /> : <Maximize2 size={20} />}
        </button>
      </div>

      <div className="instrument-chips" role="group" aria-label="Instrumento">
        {INSTRUMENTS.map(({ id, name }) => (
          <button
            key={id}
            ref={id === instrument.id ? activeChipRef : null}
            className={`instrument-chip ${id === instrument.id ? "active" : ""}`}
            aria-pressed={id === instrument.id}
            onClick={() => updateSettings({ instrumentId: id }, { restart: true })}
          >
            {name}
          </button>
        ))}
      </div>

      <div className="tuner-grid">
        <div className="glass-panel tuner-container tuner-main">
          <div className="tuner-section">
            {!isChromatic && (
              <button className="tuning-trigger" aria-haspopup="dialog" onClick={() => setIsDialogOpen(true)}>
                <span>
                  <strong>{tuning.name}</strong>
                  <small>{tuning.notes.map((item) => describeNote(item).name).join(" ")}</small>
                </span>
                <ChevronDown size={18} />
              </button>
            )}

            {!isComplete && (
              <div className="tuner-note-display">
                {note ? <>{note.name}<sub className="tuner-octave">{note.octave}</sub></> : "–"}
              </div>
            )}

            <div className={`tuner-instruction ${instruction.tone}`} aria-live="polite">
              <strong>
                {instruction.tone === "up" && <ArrowUp size={22} aria-hidden="true" />}
                {instruction.tone === "down" && <ArrowDown size={22} aria-hidden="true" />}
                {instruction.title}
              </strong>
              <span>{instruction.detail}</span>
            </div>

            {errorMsg && <p className="tuner-error" role="alert">{errorMsg}</p>}

            {isComplete ? (
              <div className="tuner-complete-actions">
                {phase === "tuned" && (
                  <button className="btn btn-secondary" onClick={() => dispatch({ type: "finish" })}>Concluir</button>
                )}
                <button
                  className="btn btn-primary"
                  onClick={() =>
                    dispatch(phase === "tuned" ? { type: "review" } : { type: "configure", ...getSessionConfig(settings) })
                  }
                >
                  {phase === "tuned" ? "Conferir cordas" : "Afinar de novo"}
                </button>
              </div>
            ) : !isListening ? (
              <button className="btn btn-primary tuner-start" onClick={startListening}>
                <Mic size={18} />
                <span>Ativar microfone</span>
              </button>
            ) : (
              <>
                <div className="tuner-meter">
                  <div className="tuner-arc" />
                  <div className="tuner-center-mark" />
                  <div
                    className={`tuner-needle ${isInTune ? "in-tune" : ""} ${reading ? "" : "idle"}`}
                    style={{ transform: `rotate(${needle * 1.5}deg)` }}
                  />
                </div>
                <div className="tuner-scale" aria-hidden="true">
                  <span>Baixa</span>
                  <span className="tuner-reading">
                    {reading ? `${reading.frequency.toFixed(1)} Hz · ${formatCents(reading.cents)}` : ""}
                  </span>
                  <span>Alta</span>
                </div>
              </>
            )}
          </div>

          <div className="tuner-section">
            {!isChromatic && (
              <>
                {session.guided && (
                  <p className="tuner-progress">
                    {phase === "review" ? "Conferência: " : ""}
                    {tuned.length} de {strings.length} cordas afinadas
                  </p>
                )}
                <StringMap
                  strings={strings}
                  activeIndex={isComplete ? null : activeIndex}
                  tuned={tuned}
                  leftHanded={leftHanded}
                  onSelect={(index) => {
                    smoother.reset();
                    dispatch({ type: "select", index });
                  }}
                />
                {instrument.octavePairs && (
                  <p className="tuner-hint">Toque uma corda de cada par por vez, abafando a outra.</p>
                )}
              </>
            )}

            <div className="tuner-actions">
              {isListening && (
                <button className="btn btn-secondary" onClick={stopListening}>
                  <MicOff size={18} />
                  <span>Desativar</span>
                </button>
              )}
              <button
                className="btn btn-secondary"
                disabled={!referenceNote || isComplete}
                onClick={(event) => playReference(noteToFrequency(referenceNote, a4), event.timeStamp)}
              >
                <Volume2 size={18} />
                <span>
                  {referenceNote
                    ? `Ouvir ${describeNote(referenceNote).portuguese}`
                    : "Ouvir nota"}
                </span>
              </button>
            </div>

          </div>
        </div>

        <div className="glass-panel tuner-options">
          <h2>Opções</h2>
          {!isChromatic && (
            <>
              <label className="tuner-option">
                <span>
                  <strong>Modo guiado</strong>
                  <small>
                    {guided
                      ? "Passa para a próxima corda quando a atual fica afinada."
                      : "Reconhece a corda tocada. Toque em uma corda no desenho para fixá-la."}
                  </small>
                </span>
                <input
                  type="checkbox"
                  role="switch"
                  checked={guided}
                  onChange={(event) => updateSettings({ guided: event.target.checked }, { restart: true })}
                />
              </label>
              <label className="tuner-option">
                <span>
                  <strong>Canhoto</strong>
                  <small>Inverte o desenho das cordas. As notas são as mesmas.</small>
                </span>
                <input
                  type="checkbox"
                  role="switch"
                  checked={leftHanded}
                  onChange={(event) => updateSettings({ leftHanded: event.target.checked })}
                />
              </label>
            </>
          )}
          <div className="tuner-option">
            <span>
              <strong>Lá de referência</strong>
              <small>O padrão é 440 Hz.</small>
            </span>
            <div className="a4-stepper">
              <button
                className="tuner-icon-btn"
                aria-label="Diminuir 1 Hz"
                disabled={a4 <= MIN_A4}
                onClick={() => updateSettings({ a4: clampA4(a4 - 1) }, { restart: true })}
              >
                <Minus size={16} />
              </button>
              <output>{a4} Hz</output>
              <button
                className="tuner-icon-btn"
                aria-label="Aumentar 1 Hz"
                disabled={a4 >= MAX_A4}
                onClick={() => updateSettings({ a4: clampA4(a4 + 1) }, { restart: true })}
              >
                <Plus size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {isDialogOpen && (
        <TuningDialog
          instrument={instrument}
          selectedId={tuning.id}
          favorites={favorites}
          onToggleFavorite={toggleFavorite}
          onClose={() => setIsDialogOpen(false)}
          onSelect={(tuningId) => {
            updateSettings({ tuningIds: { ...settings.tuningIds, [instrument.id]: tuningId } }, { restart: true });
            setIsDialogOpen(false);
          }}
        />
      )}
    </div>
  );
};
export default Afinador;

import { useContext, useState, useEffect, useRef } from "react";
import { Mic, MicOff, Volume2, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../../context/AppContext";
import { startMicInput, stopMicInput, playNote } from "../../utils/audioEngine";
import { detectPitch } from "../../utils/pitchDetector";
import { createPitchSmoother } from "../../utils/pitchSmoother";

const IN_TUNE_CENTS = 3;
const SILENCE_AFTER_MS = 1500;

// Notes dictionary for chromatic mapping
const noteStrings = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];

const getNoteFromFrequency = (freq) => {
  const noteNum = 12 * (Math.log(freq / 440) / Math.log(2));
  const roundedNoteNum = Math.round(noteNum) + 69;
  const noteName = noteStrings[roundedNoteNum % 12];
  const centsDev = Math.round((noteNum - Math.round(noteNum)) * 100);
  const octave = Math.floor(roundedNoteNum / 12) - 1;
  return { noteName, octave, centsDev };
};

export const Afinador = () => {
  const navigate = useNavigate();
  const { setIsMetronomePlaying } = useContext(AppContext);
  const [isListening, setIsListening] = useState(false);
  const [frequency, setFrequency] = useState(0);
  const [noteName, setNoteName] = useState("-");
  const [octave, setOctave] = useState(null);
  const [cents, setCents] = useState(0);
  const [inTune, setInTune] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const requestRef = useRef(null);
  const analyserRef = useRef(null);
  const dataArrayRef = useRef(null);
  const lastReadingRef = useRef(0);
  const lastPitchRef = useRef(0);
  const [smoother] = useState(createPitchSmoother);

  // Standard Guitar Tuning references: E2, A2, D3, G3, B3, E4
  const standardStrings = [
    { note: "E4", freq: 329.63, label: "1ª Corda (Mizinha)" },
    { note: "B3", freq: 246.94, label: "2ª Corda (Si)" },
    { note: "G3", freq: 196.00, label: "3ª Corda (Sol)" },
    { note: "D3", freq: 146.83, label: "4ª Corda (Ré)" },
    { note: "A2", freq: 110.00, label: "5ª Corda (Lá)" },
    { note: "E2", freq: 82.41, label: "6ª Corda (Mizão)" }
  ];

  const handleToggleMic = async () => {
    if (isListening) {
      // Stop
      stopListening();
    } else {
      // Start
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
    }
  };

  const stopListening = () => {
    stopMicInput();
    if (requestRef.current) {
      cancelAnimationFrame(requestRef.current);
    }
    analyserRef.current = null;
    setIsListening(false);
    clearReading();
  };

  const clearReading = () => {
    smoother.reset();
    setNoteName("-");
    setOctave(null);
    setCents(0);
    setFrequency(0);
    setInTune(false);
  };

  // Kick off frame loop when isListening becomes true
  useEffect(() => {
    if (!isListening) return;

    const updatePitch = () => {
      if (!analyserRef.current) return;
      requestRef.current = requestAnimationFrame(updatePitch);

      // About 15 readings per second is enough for the needle and light on phones
      const now = performance.now();
      if (now - lastReadingRef.current < 66) return;
      lastReadingRef.current = now;

      const bufferLength = analyserRef.current.fftSize;
      if (!dataArrayRef.current) {
        dataArrayRef.current = new Float32Array(bufferLength);
      }

      analyserRef.current.getFloatTimeDomainData(dataArrayRef.current);
    
      // Call autocorrelation pitch detector
      const sampleRate = analyserRef.current.context.sampleRate;
      const pitchFreq = detectPitch(dataArrayRef.current, sampleRate);

      if (pitchFreq !== -1) {
        lastPitchRef.current = now;
        const stableFreq = smoother.add(pitchFreq);
        const { noteName, octave, centsDev } = getNoteFromFrequency(stableFreq);
        setFrequency(stableFreq);
        setNoteName(noteName);
        setOctave(octave);
        setCents(centsDev);
        setInTune(Math.abs(centsDev) <= IN_TUNE_CENTS);
      } else if (lastPitchRef.current && now - lastPitchRef.current > SILENCE_AFTER_MS) {
        lastPitchRef.current = 0;
        smoother.reset();
        setNoteName("-");
        setOctave(null);
        setCents(0);
        setFrequency(0);
        setInTune(false);
      }
    };

    requestRef.current = requestAnimationFrame(updatePitch);
    return () => cancelAnimationFrame(requestRef.current);
  }, [isListening, smoother]);

  // Clean up on page exit
  useEffect(() => {
    return () => {
      stopMicInput();
    };
  }, []);

  const playReferenceTone = (freq) => {
    playNote(freq, 1.5, "triangle");
  };

  return (
    <div style={{ animation: "fadeIn 0.3s forwards" }}>
      {/* Back link */}
      <button 
        onClick={() => navigate("/ferramentas")} 
        style={{ 
          background: "none", 
          border: "none", 
          display: "flex", 
          alignItems: "center", 
          gap: "0.5rem", 
          color: "var(--text-secondary)", 
          cursor: "pointer", 
          marginBottom: "1.5rem" 
        }}
      >
        <ArrowLeft size={16} /> Voltar para Ferramentas
      </button>

      <div style={{ marginBottom: "2rem", textAlign: "center" }}>
        <h1 style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>Afinador Cromático</h1>
        <p style={{ color: "var(--text-secondary)", maxWidth: "600px", margin: "0 auto" }}>
          Ative seu microfone e toque uma corda do seu instrumento. O afinador irá detectar a nota e indicar se ela está sustenida ou bemol.
        </p>
      </div>

      <div className="tuner-grid">
        {/* Pitch meter visualizer */}
        <div className="glass-panel tuner-container" style={{ margin: 0, width: "100%", maxWidth: "none" }}>
          {/* Note display */}
          <div className="tuner-note-display">
            {noteName}
            {octave !== null && <sub className="tuner-octave">{octave}</sub>}
          </div>

          <div className={`tuner-cents-display ${inTune ? "in-tune" : ""}`}>
            {frequency > 0 ? `${frequency.toFixed(1)} Hz` : isListening ? "Toque uma corda" : "Microfone desligado"}
            {frequency > 0 && ` (${cents > 0 ? `+${cents}` : cents} cents)`}
          </div>

          {/* Needle Arc Gauge */}
          <div className="tuner-meter">
            <div className="tuner-arc" />
            <div className="tuner-center-mark" />
            
            {/* Rotate needle based on cents (-50 to 50 cents maps to -75 to 75 degrees) */}
            <div 
              className="tuner-needle" 
              style={{ 
                transform: `rotate(${cents * 1.5}deg)`,
                background: inTune ? "var(--accent-teal)" : "var(--accent-rose)",
                boxShadow: inTune ? "0 0 12px var(--accent-teal)" : "0 0 10px var(--accent-rose)"
              }} 
            />
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", width: "100%", fontSize: "0.75rem", color: "var(--text-muted)", padding: "0 2rem" }}>
            <span>BEMOL (FALTA)</span>
            <span style={{ color: "var(--accent-teal)" }}>AFINADO</span>
            <span>SUSTENIDO (PASSOU)</span>
          </div>

          {/* Toggle Button */}
          <div style={{ marginTop: "2rem" }}>
            <button 
              onClick={handleToggleMic} 
              className={`btn ${isListening ? "btn-secondary" : "btn-primary"}`}
              style={{ gap: "0.75rem", padding: "0.8rem 1.8rem" }}
            >
              {isListening ? (
                <>
                  <MicOff size={18} />
                  <span>Desativar Afinador</span>
                </>
              ) : (
                <>
                  <Mic size={18} />
                  <span>Ativar Microfone</span>
                </>
              )}
            </button>
          </div>

          {errorMsg && (
            <p style={{ color: "var(--accent-rose)", fontSize: "0.85rem", marginTop: "1rem", maxWidth: "300px" }}>
              {errorMsg}
            </p>
          )}
        </div>

        {/* Reference string player */}
        <div className="glass-panel" style={{ padding: "1.5rem" }}>
          <h2 style={{ fontSize: "1.2rem", marginBottom: "1rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <Volume2 size={18} style={{ color: "var(--accent-indigo)" }} /> Tons de Referência
          </h2>
          <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)", marginBottom: "1.25rem" }}>
            Clique nas cordas abaixo para ouvir a afinação de referência padrão de guitarra (EADGBE).
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            {standardStrings.map((string, idx) => (
              <div 
                key={idx}
                style={{ 
                  display: "flex", 
                  justifyContent: "space-between", 
                  alignItems: "center", 
                  padding: "0.75rem 1rem", 
                  background: "rgba(255,255,255,0.02)", 
                  border: "1px solid var(--border-color)", 
                  borderRadius: "10px" 
                }}
              >
                <div>
                  <span style={{ fontWeight: "700", color: "var(--accent-indigo)", fontSize: "0.95rem" }}>{string.note}</span>
                  <span style={{ fontSize: "0.75rem", color: "var(--text-secondary)", marginLeft: "0.5rem" }}>
                    {string.label} ({string.freq} Hz)
                  </span>
                </div>
                <button 
                  onClick={() => playReferenceTone(string.freq)}
                  className="btn btn-secondary"
                  style={{ width: "32px", height: "32px", borderRadius: "50%", padding: 0 }}
                  title="Tocar Tom"
                  aria-label={`Tocar ${string.note}, ${string.label}`}
                >
                  <Volume2 size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
export default Afinador;

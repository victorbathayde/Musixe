import { useContext, useState, useEffect, useRef } from "react";
import { Play, Pause, ArrowLeft, Plus, Minus, Trash } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../../context/AppContext";
import {
  subscribeToBeats,
  subscribeToSteps,
  updateSequencerGrid,
  unlockAudio
} from "../../utils/audioEngine";
import { createTapTempo } from "../../utils/tapTempo";

export const Metronomo = () => {
  const navigate = useNavigate();
  const {
    activeMetronomeBpm,
    setActiveMetronomeBpm,
    isMetronomePlaying,
    setIsMetronomePlaying,
    beatsPerBar,
    setBeatsPerBar,
    rhythmMode: mode,
    setRhythmMode: setMode
  } = useContext(AppContext);

  const [lastBeat, setLastBeat] = useState(-1);
  const [lastStep, setLastStep] = useState(-1);
  const activeBeat = isMetronomePlaying ? lastBeat : -1;
  const activeStep = isMetronomePlaying ? lastStep : -1;
  const [tapTempo] = useState(createTapTempo);
  const modeRef = useRef(mode);

  // Sequencer Grid State
  const emptyGrid = () => ({
    kick: Array(16).fill(false),
    snare: Array(16).fill(false),
    hihat: Array(16).fill(false),
    cowbell: Array(16).fill(false),
  });

  const [grid, setGrid] = useState(emptyGrid());

  const presets = {
    empty: {
      name: "Limpar Tudo",
      grid: emptyGrid()
    },
    rock: {
      name: "Rock Clássico",
      grid: {
        kick: [true, false, false, false, false, false, false, false, true, false, false, false, false, false, false, false],
        snare: [false, false, false, false, true, false, false, false, false, false, false, false, true, false, false, false],
        hihat: [true, false, true, false, true, false, true, false, true, false, true, false, true, false, true, false],
        cowbell: Array(16).fill(false)
      }
    },
    bossa: {
      name: "Bossa Nova",
      grid: {
        kick: [true, false, false, true, true, false, false, true, true, false, false, true, true, false, false, true],
        snare: [false, false, true, false, false, false, true, false, false, false, true, false, false, false, true, false],
        hihat: Array(16).fill(true),
        cowbell: [true, false, false, false, false, false, false, false, true, false, false, false, false, false, false, false]
      }
    },
    funk: {
      name: "Funk Groove",
      grid: {
        kick: [true, false, false, false, false, false, true, false, false, true, false, false, false, false, true, false],
        snare: [false, false, false, false, true, false, false, false, false, false, false, true, true, false, false, false],
        hihat: [true, true, true, true, true, true, true, true, true, true, true, true, true, true, true, true],
        cowbell: [false, false, false, false, false, false, false, true, false, false, false, false, false, false, false, true]
      }
    }
  };

  const loadPreset = (presetKey) => {
    const selected = presets[presetKey].grid;
    // deep clone
    setGrid({
      kick: [...selected.kick],
      snare: [...selected.snare],
      hihat: [...selected.hihat],
      cowbell: [...selected.cowbell],
    });
  };

  // The AudioToolbar owns playback; this page only follows it
  useEffect(() => subscribeToBeats(setLastBeat), []);
  useEffect(() => subscribeToSteps(setLastStep), []);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  // The drum grid only exists on this page, so leaving it ends the sequencer
  useEffect(() => {
    return () => {
      if (modeRef.current === "sequencer") {
        setIsMetronomePlaying(false);
        setMode("classical");
      }
    };
  }, [setIsMetronomePlaying, setMode]);

  // Sync grid edits while running
  useEffect(() => {
    updateSequencerGrid(grid);
  }, [grid]);

  const togglePlayback = () => {
    if (!isMetronomePlaying) unlockAudio();
    setIsMetronomePlaying(!isMetronomePlaying);
  };

  const adjustBpm = (amount) => {
    setActiveMetronomeBpm(prev => {
      const next = prev + amount;
      return Math.max(40, Math.min(240, next));
    });
  };

  const handleBpmChange = (e) => {
    setActiveMetronomeBpm(parseInt(e.target.value, 10));
  };

  const handleTapTempo = () => {
    const bpm = tapTempo();
    if (bpm) setActiveMetronomeBpm(bpm);
  };

  const toggleGridCell = (instrument, stepIndex) => {
    setGrid(prev => {
      const newRow = [...prev[instrument]];
      newRow[stepIndex] = !newRow[stepIndex];
      return {
        ...prev,
        [instrument]: newRow
      };
    });
  };

  return (
    <div style={{ animation: "fadeIn 0.3s forwards" }}>
      {/* Back Link */}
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
        <h1 style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>Ritmo & Tempo</h1>
        <p style={{ color: "var(--text-secondary)", maxWidth: "500px", margin: "0 auto" }}>
          Alterne entre o metrônomo básico e o sequenciador de ritmos profissional para turbinar sua precisão temporal.
        </p>
      </div>

      {/* Mode Selector Toggles */}
      <div 
        className="glass-panel" 
        style={{ 
          padding: "0.5rem", 
          display: "flex", 
          gap: "0.5rem", 
          maxWidth: "400px", 
          margin: "0 auto 2rem", 
          borderRadius: "12px" 
        }}
      >
        <button 
          className={`btn ${mode === "classical" ? "btn-primary" : "btn-secondary"}`}
          onClick={() => {
            setMode("classical");
            setIsMetronomePlaying(false);
          }}
          style={{ flex: 1, fontSize: "0.85rem" }}
        >
          Metrônomo Clássico
        </button>
        <button 
          className={`btn ${mode === "sequencer" ? "btn-primary" : "btn-secondary"}`}
          onClick={() => {
            setMode("sequencer");
            setIsMetronomePlaying(false);
          }}
          style={{ flex: 1, fontSize: "0.85rem" }}
        >
          Sequenciador (Bateria)
        </button>
      </div>

      {/* Classical Metronome view */}
      {mode === "classical" && (
        <div className="glass-panel metronome-full-container" style={{ margin: "0 auto", maxWidth: "450px" }}>
          {/* Large digital display beat indicator */}
          <div className="metronome-large-display">
            {activeBeat >= 0 ? activeBeat + 1 : "-"}
          </div>

          {/* Beats flashing row */}
          <div className="metronome-beat-indicator-container" style={{ marginBottom: "2rem" }}>
            {Array.from({ length: beatsPerBar }, (_, bIndex) => {
              const isActive = activeBeat === bIndex;
              const isAccented = bIndex === 0;
              return (
                <div 
                  key={bIndex} 
                  className={`metronome-beat-dot ${isActive ? "active" : ""} ${isAccented && isActive ? "accented" : ""}`}
                  style={{ 
                    borderColor: isAccented ? "rgba(210, 177, 46, 0.6)" : "var(--border-color)",
                    borderWidth: isAccented ? "2px" : "1px"
                  }}
                />
              );
            })}
          </div>

          <div className="beats-selector" role="group" aria-label="Tempos por compasso">
            <span>Tempos por compasso</span>
            <div>
              {[2, 3, 4, 5, 6].map((beats) => (
                <button
                  key={beats}
                  className={`btn ${beats === beatsPerBar ? "btn-primary" : "btn-secondary"}`}
                  onClick={() => setBeatsPerBar(beats)}
                  aria-pressed={beats === beatsPerBar}
                >
                  {beats}
                </button>
              ))}
            </div>
          </div>

          {/* BPM slider */}
          <div style={{ width: "100%", marginBottom: "1.5rem" }}>
            <input 
              type="range"
              min="40"
              max="240"
              value={activeMetronomeBpm}
              onChange={handleBpmChange}
              className="bpm-slider"
              style={{ width: "100%", height: "6px" }}
              aria-label="Ajustar batidas por minuto"
            />
          </div>

          {/* BPM fine adjustments panel */}
          <div className="bpm-adjust-row">
            <button className="btn btn-secondary" onClick={() => adjustBpm(-5)} title="Diminuir 5 BPM">-5</button>
            <button className="btn btn-secondary" onClick={() => adjustBpm(-1)} title="Diminuir 1 BPM"><Minus size={14} /></button>
            
            <span className="bpm-large-text">
              {activeMetronomeBpm}
              <span style={{ fontSize: "0.85rem", color: "var(--text-muted)", marginLeft: "0.25rem" }}>BPM</span>
            </span>

            <button className="btn btn-secondary" onClick={() => adjustBpm(1)} title="Aumentar 1 BPM"><Plus size={14} /></button>
            <button className="btn btn-secondary" onClick={() => adjustBpm(5)} title="Aumentar 5 BPM">+5</button>
          </div>

          <div style={{ display: "flex", gap: "1rem", width: "100%" }}>
            <button className="btn btn-secondary" onClick={handleTapTempo} style={{ flex: 1, padding: "0.8rem 0" }}>TAP TEMPO</button>
            <button className="btn btn-primary" onClick={togglePlayback} style={{ flex: 2, padding: "0.8rem 0", gap: "0.5rem" }}>
              {isMetronomePlaying ? <Pause size={18} /> : <Play size={18} />}
              <span>{isMetronomePlaying ? "Pausar" : "Iniciar"}</span>
            </button>
          </div>
        </div>
      )}

      {/* Grid Step Sequencer view */}
      {mode === "sequencer" && (
        <div className="glass-panel" style={{ padding: "1.5rem", maxWidth: "900px", margin: "0 auto" }}>
          {/* Controls Bar */}
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "1rem", marginBottom: "1.5rem", borderBottom: "1px solid var(--border-color)", paddingBottom: "1.25rem" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <button 
                className="btn btn-primary" 
                onClick={togglePlayback}
                style={{ padding: "0.5rem 1.25rem", gap: "0.4rem" }}
              >
                {isMetronomePlaying ? <Pause size={16} /> : <Play size={16} />}
                <span>{isMetronomePlaying ? "Pausar" : "Iniciar"}</span>
              </button>
              
              <button 
                className="btn btn-secondary" 
                onClick={handleTapTempo}
                style={{ padding: "0.5rem 0.8rem", fontSize: "0.8rem" }}
              >
                TAP TEMPO
              </button>
            </div>

            {/* BPM Readout */}
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
              <span style={{ fontSize: "1.1rem", fontWeight: "700" }}>
                {activeMetronomeBpm} <span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>BPM</span>
              </span>
              <input 
                type="range"
                min="40"
                max="240"
                aria-label="Ajustar batidas por minuto"
                value={activeMetronomeBpm}
                onChange={handleBpmChange}
                style={{ width: "120px", accentColor: "var(--accent-indigo)" }}
              />
            </div>

            {/* Presets */}
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "0.5rem" }}>
              <span style={{ fontSize: "0.8rem", color: "var(--text-secondary)", fontWeight: "600" }}>Presets:</span>
              {Object.keys(presets).map((key) => (
                <button 
                  key={key} 
                  className="btn btn-secondary"
                  onClick={() => loadPreset(key)}
                  style={{ padding: "0.3rem 0.6rem", fontSize: "0.75rem" }}
                >
                  {presets[key].name}
                </button>
              ))}
            </div>
          </div>

          {/* 16-Step Grid Sequencer Panel */}
          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", overflowX: "auto" }}>
            {/* Headers row (step counts) */}
            <div style={{ display: "grid", gridTemplateColumns: "120px repeat(16, 1fr)", gap: "4px", minWidth: "720px", alignItems: "center" }}>
              <span className="sequencer-label" style={{ fontSize: "0.8rem", color: "var(--text-muted)", fontWeight: "bold" }}>Instrumento</span>
              {Array(16).fill(0).map((_, idx) => {
                const isStepActive = activeStep === idx;
                const isQuarterNote = idx % 4 === 0;
                return (
                  <span 
                    key={idx} 
                    style={{ 
                      textAlign: "center", 
                      fontSize: "0.75rem", 
                      fontWeight: "bold",
                      color: isStepActive ? "var(--text-primary)" : "var(--text-muted)",
                      padding: "0.25rem",
                      background: isStepActive ? "rgba(210, 177, 46, 0.25)" : "transparent",
                      border: isQuarterNote ? "1px solid rgba(255,255,255,0.05)" : "none",
                      borderRadius: "4px"
                    }}
                  >
                    {idx + 1}
                  </span>
                );
              })}
            </div>

            {/* Instrument Rows */}
            {[
              { id: "kick", label: "🥁 Bumbo (Kick)", color: "#FF4E00" },
              { id: "snare", label: "🥁 Caixa (Snare)", color: "#0070F3" },
              { id: "hihat", label: "⚡ Chimbal (Hi-Hat)", color: "#00B159" },
              { id: "cowbell", label: "🔔 Cowbell", color: "#D2B12E" },
            ].map((inst) => (
              <div 
                key={inst.id} 
                style={{ 
                  display: "grid", 
                  gridTemplateColumns: "120px repeat(16, 1fr)", 
                  gap: "4px", 
                  minWidth: "720px", 
                  alignItems: "center" 
                }}
              >
                <span className="sequencer-label" style={{ fontSize: "0.8rem", fontWeight: "600" }}>{inst.label}</span>
                
                {grid[inst.id].map((cellActive, idx) => {
                  const isCurrent = activeStep === idx;
                  const isQuarter = idx % 4 === 0;
                  
                  return (
                    <button 
                      type="button"
                      key={idx}
                      aria-pressed={cellActive}
                      aria-label={`${inst.label}, passo ${idx + 1}`}
                      onClick={() => toggleGridCell(inst.id, idx)}
                      style={{ 
                        aspectRatio: "1/1",
                        padding: 0,
                        minWidth: 0,
                        borderRadius: "6px",
                        cursor: "pointer",
                        border: isCurrent 
                          ? `2px solid ${inst.color}` 
                          : isQuarter 
                            ? "1px solid rgba(255,255,255,0.15)" 
                            : "1px solid rgba(255,255,255,0.05)",
                        background: cellActive 
                          ? inst.color 
                          : isCurrent 
                            ? "rgba(255,255,255,0.1)" 
                            : "rgba(0,0,0,0.25)",
                        boxShadow: cellActive ? `0 0 8px ${inst.color}` : "none",
                        transition: "all 0.05s ease"
                      }}
                      title={`${inst.label} - Passo ${idx + 1}`}
                    />
                  );
                })}
              </div>
            ))}
          </div>

          <div style={{ marginTop: "1.5rem", borderTop: "1px solid var(--border-color)", paddingTop: "1rem", display: "flex", flexWrap: "wrap", gap: "0.75rem", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>
              Dica: O grid lê da esquerda para a direita em semicolcheias (16 passos = 1 compasso 4/4).
            </span>
            <button 
              className="btn btn-secondary"
              onClick={() => setGrid(emptyGrid())}
              style={{ padding: "0.4rem 0.8rem", fontSize: "0.8rem", gap: "0.4rem" }}
            >
              <Trash size={14} />
              <span>Limpar Grid</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
export default Metronomo;

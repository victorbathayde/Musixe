import React, { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Play, Pause, Sliders, Music, HelpCircle } from "lucide-react";
import { AppContext } from "../context/AppContext";
import {
  startMetronome,
  stopMetronome,
  updateMetronomeBpm,
  updateBeatsPerBar,
  unlockAudio,
  isAudioRunning,
  startSequencer,
  stopSequencer,
  updateSequencerBpm,
  subscribeToBeats
} from "../utils/audioEngine";
import { createTapTempo } from "../utils/tapTempo";

export const AudioToolbar = () => {
  const {
    activeMetronomeBpm,
    setActiveMetronomeBpm,
    isMetronomePlaying,
    setIsMetronomePlaying,
    beatsPerBar,
    rhythmMode,
    notify
  } = useContext(AppContext);

  const [activeBeat, setActiveBeat] = useState(-1);
  const navigate = useNavigate();
  const [tapTempo] = useState(createTapTempo);

  // Sync BPM (declared before playback so the engine starts at the right tempo)
  useEffect(() => {
    updateMetronomeBpm(activeMetronomeBpm);
    updateSequencerBpm(activeMetronomeBpm);
  }, [activeMetronomeBpm]);

  useEffect(() => {
    updateBeatsPerBar(beatsPerBar);
  }, [beatsPerBar]);

  // This component is always mounted, so it is the only one that starts and stops audio
  useEffect(() => {
    if (!isMetronomePlaying) return;

    if (rhythmMode === "sequencer") {
      startSequencer();
    } else {
      startMetronome();
    }

    return () => {
      stopMetronome();
      stopSequencer();
    };
  }, [isMetronomePlaying, rhythmMode]);

  // Se o navegador segurar o som, o usuário precisa saber o que fazer
  useEffect(() => {
    if (!isMetronomePlaying) return;
    const timer = setTimeout(() => {
      if (!isAudioRunning()) notify("O navegador bloqueou o som. Toque na tela para liberar.");
    }, 1200);
    return () => clearTimeout(timer);
  }, [isMetronomePlaying, notify]);

  // Flash on each beat
  useEffect(() => {
    let flashTimer;
    const unsubscribe = subscribeToBeats((beat) => {
      setActiveBeat(beat);
      clearTimeout(flashTimer);
      flashTimer = setTimeout(() => setActiveBeat(-1), 100);
    });
    return () => {
      clearTimeout(flashTimer);
      unsubscribe();
    };
  }, []);

  const togglePlayback = () => {
    if (!isMetronomePlaying) unlockAudio();
    setIsMetronomePlaying(!isMetronomePlaying);
  };

  const handleBpmChange = (e) => {
    setActiveMetronomeBpm(parseInt(e.target.value, 10));
  };

  const handleTapTempo = () => {
    const bpm = tapTempo();
    if (bpm) setActiveMetronomeBpm(bpm);
  };

  return (
    <div className="audio-toolbar">
      {/* Left side: Tool quick launcher */}
      <div className="toolbar-left">
        <button
          className="btn btn-secondary"
          style={{ padding: "0.4rem 0.8rem", fontSize: "0.8rem", borderRadius: "8px" }}
          onClick={() => navigate("/ferramentas/afinador")}
        >
          <Music size={14} />
          <span>Afinador Rápido</span>
        </button>
        <button
          className="btn btn-secondary"
          style={{ padding: "0.4rem 0.8rem", fontSize: "0.8rem", borderRadius: "8px" }}
          onClick={() => navigate("/ferramentas")}
        >
          <Sliders size={14} />
          <span>Ferramentas</span>
        </button>
      </div>

      {/* Center side: Metronome Controller */}
      <div className="toolbar-center">
        <div className="metronome-control">
          {/* Visual Flash */}
          <div
            className={`metronome-visual-flash ${isMetronomePlaying && activeBeat >= 0 ? "active" : ""}`}
            title="Pulso do metrônomo"
          />

          {/* Play Button */}
          <button
            onClick={togglePlayback}
            className="btn btn-primary"
            style={{ width: "36px", height: "36px", borderRadius: "50%", padding: 0 }}
            aria-label={isMetronomePlaying ? "Pausar metrônomo" : "Iniciar metrônomo"}
          >
            {isMetronomePlaying ? <Pause size={16} /> : <Play size={16} style={{ marginLeft: "2px" }} />}
          </button>

          {/* BPM display */}
          <span style={{ fontSize: "0.9rem", fontWeight: "600", minWidth: "64px" }}>
            {activeMetronomeBpm} BPM
          </span>

          {/* BPM Slider */}
          <input
            type="range"
            min="40"
            max="240"
            value={activeMetronomeBpm}
            onChange={handleBpmChange}
            className="bpm-slider"
            aria-label="Ajustar batidas por minuto"
          />

          {/* Tap Tempo Button */}
          <button
            onClick={handleTapTempo}
            className="btn btn-secondary"
            style={{ padding: "0.25rem 0.5rem", fontSize: "0.75rem", borderRadius: "6px" }}
            title="Clique no ritmo da música para descobrir o BPM"
          >
            TAP TEMPO
          </button>
        </div>
      </div>

      {/* Right side: Platform help indicator */}
      <div className="toolbar-right">
        <button
          onClick={() => navigate("/institucional/faq")}
          style={{ background: "none", border: "none", cursor: "pointer", fontSize: "0.75rem", color: "var(--text-secondary)", display: "flex", alignItems: "center", gap: "0.25rem" }}
        >
          <HelpCircle size={12} />
          Precisa de ajuda? Veja o FAQ
        </button>
      </div>
    </div>
  );
};
export default AudioToolbar;

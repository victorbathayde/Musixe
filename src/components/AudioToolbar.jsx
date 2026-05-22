import React, { useContext, useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Play, Pause, Compass, Sliders, Music, HelpCircle } from "lucide-react";
import { AppContext } from "../context/AppContext";
import { startMetronome, stopMetronome, updateMetronomeBpm } from "../utils/audioEngine";

export const AudioToolbar = () => {
  const {
    activeMetronomeBpm,
    setActiveMetronomeBpm,
    isMetronomePlaying,
    setIsMetronomePlaying
  } = useContext(AppContext);

  const [activeBeat, setActiveBeat] = useState(-1);
  const navigate = useNavigate();
  const tapTimes = useRef([]);

  // Handle Beat Trigger
  const handleBeat = (beatNumber) => {
    setActiveBeat(beatNumber);
    // Reset flash shortly after
    setTimeout(() => {
      setActiveBeat(-1);
    }, 100);
  };

  // Sync metronome playback state
  useEffect(() => {
    if (isMetronomePlaying) {
      startMetronome(activeMetronomeBpm, handleBeat);
    } else {
      stopMetronome();
      setActiveBeat(-1);
    }

    return () => {
      stopMetronome();
    };
  }, [isMetronomePlaying]);

  // Sync BPM changes while playing
  useEffect(() => {
    updateMetronomeBpm(activeMetronomeBpm);
  }, [activeMetronomeBpm]);

  const togglePlayback = () => {
    setIsMetronomePlaying(!isMetronomePlaying);
  };

  const handleBpmChange = (e) => {
    setActiveMetronomeBpm(parseInt(e.target.value, 10));
  };

  // Tap Tempo Algorithm
  const handleTapTempo = () => {
    const now = performance.now();
    tapTimes.current.push(now);

    // Keep only last 4 taps
    if (tapTimes.current.length > 4) {
      tapTimes.current.shift();
    }

    if (tapTimes.current.length > 1) {
      const intervals = [];
      for (let i = 1; i < tapTimes.current.length; i++) {
        intervals.push(tapTimes.current[i] - tapTimes.current[i - 1]);
      }
      const avgInterval = intervals.reduce((a, b) => a + b, 0) / intervals.length;
      let calculatedBpm = Math.round(60000 / avgInterval);

      // Clamp BPM to reasonable limits
      calculatedBpm = Math.max(40, Math.min(240, calculatedBpm));
      setActiveMetronomeBpm(calculatedBpm);
    }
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
            className={`metronome-visual-flash ${activeBeat >= 0 ? "active" : ""}`}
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
        <span style={{ fontSize: "0.75rem", color: "var(--text-muted)", display: "flex", alignItems: "center", gap: "0.25rem" }}>
          <HelpCircle size={12} />
          Precisa de ajuda? Pressione FAQ
        </span>
      </div>
    </div>
  );
};
export default AudioToolbar;

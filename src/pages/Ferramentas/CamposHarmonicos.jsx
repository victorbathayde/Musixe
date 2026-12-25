import { useState } from "react";
import { ArrowLeft, Play, Music } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { playChord } from "../../utils/audioEngine";
import { spellScale } from "../../utils/scaleSpelling";

export const CamposHarmonicos = () => {
  const navigate = useNavigate();

  const [activeKey, setActiveKey] = useState("C");
  const [activeMode, setActiveMode] = useState("jonio");

  const keys = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];

  // Base frequency map for note keys (octave 3/4)
  const keyBaseFrequencies = {
    "C": 261.63,
    "C#": 277.18,
    "D": 293.66,
    "D#": 311.13,
    "E": 329.63,
    "F": 349.23,
    "F#": 369.99,
    "G": 196.00,
    "G#": 207.65,
    "A": 220.00,
    "A#": 233.08,
    "B": 246.94
  };

  const keyIndexMap = {
    "C": 0, "C#": 1, "D": 2, "D#": 3, "E": 4, "F": 5, "F#": 6, "G": 7, "G#": 8, "A": 9, "A#": 10, "B": 11
  };

  const getNoteName = (rootIndex, offset) => {
    const targetIdx = (rootIndex + offset) % 12;
    return keys[targetIdx];
  };

  // Definitions for all 7 Grecian modes
  const modesData = {
    jonio: {
      name: "Jônio (Maior Natural)",
      patterns: [
        { degree: "I", offset: 0, quality: "M" },
        { degree: "ii", offset: 2, quality: "m" },
        { degree: "iii", offset: 4, quality: "m" },
        { degree: "IV", offset: 5, quality: "M" },
        { degree: "V", offset: 7, quality: "M" },
        { degree: "vi", offset: 9, quality: "m" },
        { degree: "vii°", offset: 11, quality: "dim" }
      ]
    },
    dorico: {
      name: "Dórico",
      patterns: [
        { degree: "i", offset: 0, quality: "m" },
        { degree: "ii", offset: 2, quality: "m" },
        { degree: "III", offset: 3, quality: "M" },
        { degree: "IV", offset: 5, quality: "M" },
        { degree: "v", offset: 7, quality: "m" },
        { degree: "vi°", offset: 9, quality: "dim" },
        { degree: "VII", offset: 10, quality: "M" }
      ]
    },
    frigio: {
      name: "Frígio",
      patterns: [
        { degree: "i", offset: 0, quality: "m" },
        { degree: "II", offset: 1, quality: "M" },
        { degree: "III", offset: 3, quality: "M" },
        { degree: "iv", offset: 5, quality: "m" },
        { degree: "v°", offset: 7, quality: "dim" },
        { degree: "VI", offset: 8, quality: "M" },
        { degree: "vii", offset: 10, quality: "m" }
      ]
    },
    lidio: {
      name: "Lídio",
      patterns: [
        { degree: "I", offset: 0, quality: "M" },
        { degree: "II", offset: 2, quality: "M" },
        { degree: "iii", offset: 4, quality: "m" },
        { degree: "iv°", offset: 6, quality: "dim" },
        { degree: "V", offset: 7, quality: "M" },
        { degree: "vi", offset: 9, quality: "m" },
        { degree: "vii", offset: 11, quality: "m" }
      ]
    },
    mixolidio: {
      name: "Mixolídio",
      patterns: [
        { degree: "I", offset: 0, quality: "M" },
        { degree: "ii", offset: 2, quality: "m" },
        { degree: "iii°", offset: 4, quality: "dim" },
        { degree: "IV", offset: 5, quality: "M" },
        { degree: "v", offset: 7, quality: "m" },
        { degree: "vi", offset: 9, quality: "m" },
        { degree: "VII", offset: 10, quality: "M" }
      ]
    },
    eolio: {
      name: "Eólio (Menor Natural)",
      patterns: [
        { degree: "i", offset: 0, quality: "m" },
        { degree: "ii°", offset: 2, quality: "dim" },
        { degree: "III", offset: 3, quality: "M" },
        { degree: "iv", offset: 5, quality: "m" },
        { degree: "v", offset: 7, quality: "m" },
        { degree: "VI", offset: 8, quality: "M" },
        { degree: "VII", offset: 10, quality: "M" }
      ]
    },
    locrio: {
      name: "Lócrio",
      patterns: [
        { degree: "i°", offset: 0, quality: "dim" },
        { degree: "II", offset: 1, quality: "M" },
        { degree: "iii", offset: 3, quality: "m" },
        { degree: "iv", offset: 5, quality: "m" },
        { degree: "V", offset: 6, quality: "M" },
        { degree: "VI", offset: 8, quality: "M" },
        { degree: "vii", offset: 10, quality: "m" }
      ]
    }
  };

  const getChordDetails = (rootIndex, pattern, degreeIndex, scale) => {
    const chordRootName = scale[degreeIndex];
    const chordRootFreq = keyBaseFrequencies[getNoteName(rootIndex, pattern.offset)];

    let chordSteps = [0, 4, 7];
    let suffix = "";

    if (pattern.quality === "m") {
      chordSteps = [0, 3, 7];
      suffix = "m";
    } else if (pattern.quality === "dim") {
      chordSteps = [0, 3, 6];
      suffix = "dim";
    }

    const chordName = `${chordRootName}${suffix}`;
    
    // Tríade: a nota do grau e as duas terças seguintes da escala
    const notesInChord = [0, 2, 4].map(step => scale[(degreeIndex + step) % 7]);

    const freqs = chordSteps.map(step => {
      return chordRootFreq * Math.pow(2, step / 12);
    });

    return {
      degree: pattern.degree,
      chordName,
      notes: notesInChord.join(" - "),
      freqs
    };
  };

  const activeIndex = keyIndexMap[activeKey];
  const activePatterns = modesData[activeMode].patterns;
  const activeScale = spellScale(activeKey, activePatterns.map(pat => pat.offset));
  const computedChords = activePatterns.map((pat, idx) => getChordDetails(activeIndex, pat, idx, activeScale));

  const handlePlayChord = (frequencies) => {
    playChord(frequencies, 1.5, "triangle");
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
        <h1 style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>Campos Harmônicos</h1>
        <p style={{ color: "var(--text-secondary)", maxWidth: "600px", margin: "0 auto" }}>
          Explore as relações harmônicas nos 7 Modos Gregos. Clique nos acordes para ouvir e fixar sua sonoridade.
        </p>
      </div>

      {/* Control panel selectors */}
      <div className="glass-panel" style={{ padding: "1.5rem", marginBottom: "2rem" }}>
        {/* Key Selector */}
        <div style={{ marginBottom: "1.5rem", textAlign: "center" }}>
          <h3 style={{ fontSize: "0.9rem", color: "var(--text-secondary)", marginBottom: "0.5rem", fontWeight: "600" }}>
            Selecione o Tom Fundamental (Key):
          </h3>
          <div className="key-selector">
            {keys.map(k => (
              <button 
                key={k} 
                className={`key-btn ${activeKey === k ? "active" : ""}`}
                onClick={() => setActiveKey(k)}
              >
                {k}
              </button>
            ))}
          </div>
        </div>

        {/* Mode Selector Dropdown */}
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "0.5rem" }}>
          <label htmlFor="mode-greg-select" style={{ fontSize: "0.9rem", color: "var(--text-secondary)", fontWeight: "600" }}>
            Selecione o Modo:
          </label>
          <select 
            id="mode-greg-select"
            value={activeMode}
            onChange={(e) => setActiveMode(e.target.value)}
            style={{ 
              background: "rgba(0,0,0,0.2)", 
              border: "1px solid var(--border-color)", 
              color: "var(--text-primary)", 
              padding: "0.4rem 0.8rem", 
              borderRadius: "8px",
              fontSize: "0.9rem",
              outline: "none"
            }}
          >
            {Object.keys(modesData).map(key => (
              <option key={key} value={key}>{modesData[key].name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Grid of Chord Cards */}
      <div>
        <h2 style={{ fontSize: "1.3rem", marginBottom: "1.25rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <Music size={18} style={{ color: "var(--accent-teal)" }} />
          Acordes do Modo de {activeScale[0]} {modesData[activeMode].name}
        </h2>

        <div className="chords-grid">
          {computedChords.map((chord, idx) => (
            <div 
              key={idx}
              className="chord-button-card"
              onClick={() => handlePlayChord(chord.freqs)}
              title="Clique para ouvir"
            >
              <span className="chord-roman">{chord.degree}</span>
              <span className="chord-symbol">{chord.chordName}</span>
              <span className="chord-notes">{chord.notes}</span>
              
              <button 
                className="btn btn-secondary" 
                style={{ width: "28px", height: "28px", borderRadius: "50%", padding: 0, marginTop: "1rem" }}
                aria-label={`Tocar acorde ${chord.chordName}`}
              >
                <Play size={10} style={{ marginLeft: "1px" }} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
export default CamposHarmonicos;

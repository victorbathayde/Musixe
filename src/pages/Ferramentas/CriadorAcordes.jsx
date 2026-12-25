import { useState } from "react";
import { ArrowLeft, Play, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { playChord } from "../../utils/audioEngine";

export const CriadorAcordes = () => {
  const navigate = useNavigate();

  // Strings base notes: E4 (1st), B3, G3, D3, A2, E2 (6th)
  const stringsBase = [
    { label: "E", freq: 329.63 },
    { label: "B", freq: 246.94 },
    { label: "G", freq: 196.00 },
    { label: "D", freq: 146.83 },
    { label: "A", freq: 110.00 },
    { label: "E", freq: 82.41 }
  ];

  const noteNames = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
  const notesMapIndex = { "C": 0, "C#": 1, "D": 2, "D#": 3, "E": 4, "F": 5, "F#": 6, "G": 7, "G#": 8, "A": 9, "A#": 10, "B": 11 };

  // Fret markers positions: 3rd, 5th, 7th, 9th, 12th frets
  const markerFrets = [3, 5, 7, 9, 12];

  // Selected frets state: array of 6 elements representing fret number for each string (index 0=1st string, 5=6th string)
  // -1 means string is muted (x), 0 means open string (o)
  const [selectedFrets, setSelectedFrets] = useState([-1, -1, -1, -1, -1, -1]);

  // Chord presets: [string1, string2, string3, string4, string5, string6]
  const chordPresets = [
    { name: "C Major (Dó Maior)", frets: [0, 1, 0, 2, 3, -1] },
    { name: "G Major (Sol Maior)", frets: [3, 0, 0, 0, 2, 3] },
    { name: "A Minor (Lá Menor)", frets: [0, 1, 2, 2, 0, -1] },
    { name: "E Minor (Mi Menor)", frets: [0, 0, 0, 2, 2, 0] },
    { name: "D Major (Ré Maior)", frets: [2, 3, 2, 0, -1, -1] }
  ];

  const getNoteNameFromFret = (stringIndex, fret) => {
    if (fret === -1) return "X";
    const stringName = stringsBase[stringIndex].label;
    const baseIdx = notesMapIndex[stringName];
    const targetIdx = (baseIdx + fret) % 12;
    return noteNames[targetIdx];
  };

  const getFreqFromFret = (stringIndex, fret) => {
    if (fret === -1) return 0;
    const baseFreq = stringsBase[stringIndex].freq;
    return baseFreq * Math.pow(2, fret / 12);
  };

  const handleCellClick = (stringIdx, fretVal) => {
    setSelectedFrets(prev => {
      const next = [...prev];
      // If click same fret, mute it. Else set fret value.
      next[stringIdx] = next[stringIdx] === fretVal ? -1 : fretVal;
      return next;
    });
  };

  const handlePlayChord = () => {
    // Generate frequencies for unmuted strings in reverse order (strum from 6th to 1st)
    const freqs = [...selectedFrets]
      .map((fret, idx) => getFreqFromFret(idx, fret))
      .reverse(); // strum E2 to E4

    playChord(freqs, 1.5, "triangle");
  };

  const handleApplyPreset = (presetFrets) => {
    setSelectedFrets(presetFrets);
    
    // Play preset after setting state
    const freqs = [...presetFrets]
      .map((fret, idx) => getFreqFromFret(idx, fret))
      .reverse();
    playChord(freqs, 1.5, "triangle");
  };

  const handleClear = () => {
    setSelectedFrets([-1, -1, -1, -1, -1, -1]);
  };

  // Compile active notes list, from the lowest string to the highest
  const activeNotes = selectedFrets
    .map((fret, idx) => fret !== -1 ? getNoteNameFromFret(idx, fret) : null)
    .filter(Boolean)
    .reverse();

  const uniqueNotes = [...new Set(activeNotes)];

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
        <h1 style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>Criador de Acordes</h1>
        <p style={{ color: "var(--text-secondary)", maxWidth: "600px", margin: "0 auto" }}>
          Marque trastes no braço da guitarra virtual para montar um acorde. Descubra as notas e ouça a simulação do dedilhado.
        </p>
      </div>

      {/* Fretboard Canvas container */}
      <div className="glass-panel" style={{ padding: "2rem", marginBottom: "2rem" }}>
        
        {/* Chord stats summary bar */}
        <div className="chord-stats-bar">
          <div>
            <span style={{ fontSize: "0.75rem", color: "var(--text-muted)", fontWeight: "bold" }}>NOTAS ATIVAS:</span>
            <p style={{ fontSize: "1.1rem", fontWeight: "700", color: "var(--accent-teal)" }}>
              {uniqueNotes.length > 0 ? uniqueNotes.join(" - ") : "Nenhuma nota marcada"}
            </p>
          </div>

          <div style={{ display: "flex", gap: "1rem" }}>
            <button className="btn btn-secondary" onClick={handleClear} title="Limpar braço">
              <Trash2 size={16} /> Limpar
            </button>
            <button className="btn btn-primary" onClick={handlePlayChord} style={{ gap: "0.5rem" }} disabled={activeNotes.length === 0}>
              <Play size={16} /> Dedilhar Acorde
            </button>
          </div>
        </div>

        {/* The virtual fretboard */}
        <div className="fretboard-container">
          <div className="fretboard">
            {/* Fret metal bars layout */}
            {Array.from({ length: 13 }).map((_, fIdx) => (
              <div 
                key={fIdx}
                className="fret"
                style={{ left: `${(fIdx * 70) + 50}px`, height: "100%" }}
              />
            ))}

            {/* Fret markers dots */}
            <div className="fret-markers">
              {markerFrets.map(fIdx => (
                <div 
                  key={fIdx}
                  className="fret-marker-dot"
                  style={{ left: `${((fIdx - 1) * 70) + 85}px` }}
                />
              ))}
            </div>

            {/* 6 String rows */}
            {stringsBase.map((str, sIdx) => {
              const selectedFretOnString = selectedFrets[sIdx];
              return (
                <div key={sIdx} className="string-row">
                  {/* String metal wire thickness representation */}
                  <div className="string-wire" style={{ height: `${sIdx * 0.7 + 1}px` }} />

                  {/* Fret triggers cells (0 to 12) */}
                  {Array.from({ length: 13 }).map((_, fIdx) => {
                    const isFretted = selectedFretOnString === fIdx;
                    const noteName = getNoteNameFromFret(sIdx, fIdx);
                    
                    return (
                      <button
                        key={fIdx}
                        className={`fret-note-trigger ${isFretted ? "active" : ""}`}
                        style={{ left: `${(fIdx * 70) + 15}px` }}
                        onClick={() => handleCellClick(sIdx, fIdx)}
                        title={`${sIdx + 1}ª corda, ${fIdx === 0 ? "solta" : `traste ${fIdx}`} (${noteName})`}
                        aria-label={`${sIdx + 1}ª corda, ${fIdx === 0 ? "solta" : `traste ${fIdx}`}, nota ${noteName}`}
                        aria-pressed={isFretted}
                      >
                        {isFretted ? noteName : ""}
                      </button>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.75rem", color: "var(--text-muted)" }}>
          <span>Pestana (corda solta)</span>
          <span>Trastes 1 a 12</span>
        </div>
      </div>

      {/* Chord Presets panels */}
      <div className="glass-panel" style={{ padding: "1.5rem" }}>
        <h2 style={{ fontSize: "1.2rem", marginBottom: "1rem" }}>Presets de Acordes Comuns</h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
          {chordPresets.map((preset, idx) => (
            <button
              key={idx}
              className="btn btn-secondary"
              style={{ padding: "0.5rem 1rem", fontSize: "0.85rem" }}
              onClick={() => handleApplyPreset(preset.frets)}
            >
              {preset.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
export default CriadorAcordes;

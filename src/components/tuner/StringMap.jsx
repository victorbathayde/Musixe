import { Check } from "lucide-react";
import { describeNote } from "../../utils/noteMath";

// Cordas do instrumento vistas de frente. Nos instrumentos de pares, cada coluna é um par.
export const StringMap = ({ strings, activeIndex, tuned, leftHanded, onSelect }) => {
  const columns = [];
  strings.forEach((string, index) => {
    const last = columns.at(-1);
    if (last?.number === string.number) last.items.push({ ...string, index });
    else columns.push({ number: string.number, items: [{ ...string, index }] });
  });
  if (leftHanded) columns.reverse();

  return (
    <div className="string-map" role="group" aria-label="Cordas do instrumento">
      {columns.map(({ number, items }) => (
        <div key={number} className="string-column">
          <span className="string-number">{number}ª</span>
          <div className="string-lines">
            {items.map(({ index }) => (
              <span
                key={index}
                className={`string-line ${tuned.includes(index) ? "tuned" : ""} ${index === activeIndex ? "active" : ""}`}
                style={{ width: `${1 + number * 0.5}px` }}
              />
            ))}
          </div>
          {items.map(({ index, note, label }) => {
            const { name, octave } = describeNote(note);
            const isTuned = tuned.includes(index);
            return (
              <button
                key={index}
                className={`string-btn ${isTuned ? "tuned" : ""} ${index === activeIndex ? "active" : ""}`}
                aria-pressed={index === activeIndex}
                aria-label={`${label}, ${name}${octave}${isTuned ? ", afinada" : ""}`}
                onClick={() => onSelect(index)}
              >
                <span>{name}<sub>{octave}</sub></span>
                {isTuned && <Check size={12} strokeWidth={3} />}
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
};

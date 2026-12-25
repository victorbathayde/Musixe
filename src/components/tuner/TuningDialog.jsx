import { useEffect, useRef } from "react";
import { Check, Star, X } from "lucide-react";
import { describeNote } from "../../utils/noteMath";

// Painel de afinações: sobe da base da tela no celular e abre centralizado no computador
export const TuningDialog = ({ instrument, selectedId, favorites, onSelect, onToggleFavorite, onClose }) => {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  const isFavorite = ({ id }) => favorites.includes(`${instrument.id}/${id}`);
  const ordered = [
    ...instrument.tunings.filter(isFavorite),
    ...instrument.tunings.filter((tuning) => !isFavorite(tuning))
  ];

  return (
    <dialog
      ref={dialogRef}
      className="tuning-dialog"
      aria-labelledby="tuning-dialog-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => event.target === dialogRef.current && onClose()}
    >
      <div className="tuning-dialog-content">
        <div className="tuning-dialog-header">
          <h2 id="tuning-dialog-title">Afinações · {instrument.name}</h2>
          <button className="tuner-icon-btn" onClick={onClose} aria-label="Fechar">
            <X size={20} />
          </button>
        </div>
        <ul className="tuning-list">
          {ordered.map((tuning) => {
            const isSelected = tuning.id === selectedId;
            const favorite = isFavorite(tuning);
            return (
              <li key={tuning.id} className={isSelected ? "selected" : ""}>
                <button className="tuning-option" aria-pressed={isSelected} onClick={() => onSelect(tuning.id)}>
                  <span>
                    <strong>{tuning.name}</strong>
                    <small>{tuning.notes.map((note) => describeNote(note).name).join(" ")}</small>
                  </span>
                  {isSelected && <Check size={18} />}
                </button>
                <button
                  className={`tuner-icon-btn ${favorite ? "active" : ""}`}
                  aria-pressed={favorite}
                  aria-label={`Favoritar ${tuning.name}`}
                  onClick={() => onToggleFavorite(tuning.id)}
                >
                  <Star size={18} fill={favorite ? "currentColor" : "none"} />
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </dialog>
  );
};

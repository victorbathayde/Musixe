import React from "react";
import { useNavigate } from "react-router-dom";
import { Star } from "lucide-react";
import { mockCourses } from "../../data/mockData";

export const Objetivos = () => {
  const navigate = useNavigate();

  const objectives = [
    { id: "improvisacao", title: "Improvisação", desc: "Aprenda a solar livremente e criar melodias instantâneas em qualquer tom." },
    { id: "teoria", title: "Teoria Musical", desc: "Compreenda a formação de acordes, leitura e estrutura das escalas." },
    { id: "tecnica", title: "Técnica Avançada", desc: "Aprimore velocidade, digitação, respiração vocal e mecânicas corporais." },
    { id: "repertorio", title: "Repertório", desc: "Foco prático em aprender músicas consagradas passo a passo." }
  ];

  return (
    <div style={{ animation: "fadeIn 0.3s forwards" }}>
      <div style={{ marginBottom: "2.5rem" }}>
        <h1 style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>Cursos por Objetivo</h1>
        <p style={{ color: "var(--text-secondary)" }}>
          Filtre os cursos com base no seu objetivo imediato de estudos e desenvolva habilidades específicas.
        </p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "2rem" }}>
        {objectives.map(obj => {
          const matchingCourses = mockCourses.filter(c => c.objective.toLowerCase() === obj.id.toLowerCase());
          return (
            <div key={obj.id} className="glass-panel" style={{ padding: "1.5rem", display: "flex", flexDirection: "column" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.75rem" }}>
                <Star size={18} style={{ color: "var(--accent-rose)" }} />
                <h3 style={{ fontSize: "1.2rem", margin: 0 }}>{obj.title}</h3>
              </div>
              <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", marginBottom: "1.5rem" }}>
                {obj.desc}
              </p>

              <div style={{ display: "flex", flexDirection: "column", gap: "1rem", marginTop: "auto" }}>
                {matchingCourses.map(course => (
                  <div 
                    key={course.id}
                    onClick={() => navigate(`/curso/${course.id}`)}
                    style={{ 
                      display: "flex", 
                      alignItems: "center", 
                      gap: "0.75rem", 
                      padding: "0.5rem", 
                      background: "rgba(255,255,255,0.02)", 
                      border: "1px solid var(--border-color)", 
                      borderRadius: "8px",
                      cursor: "pointer",
                      transition: "background 0.2s"
                    }}
                    onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,0.05)"}
                    onMouseLeave={e => e.currentTarget.style.background = "rgba(255,255,255,0.02)"}
                  >
                    <img src={course.thumbnail} alt={course.title} style={{ width: "60px", height: "40px", objectFit: "cover", borderRadius: "4px" }} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <h4 style={{ fontSize: "0.85rem", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                        {course.title}
                      </h4>
                      <span style={{ fontSize: "0.7rem", color: "var(--text-secondary)" }}>
                        {course.instrument.toUpperCase()} • {course.level}
                      </span>
                    </div>
                  </div>
                ))}
                {matchingCourses.length === 0 && (
                  <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", fontStyle: "italic" }}>
                    Cursos específicos em breve...
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
export default Objetivos;

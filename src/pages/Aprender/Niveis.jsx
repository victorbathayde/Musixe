import React from "react";
import { useNavigate } from "react-router-dom";
import { Layers } from "lucide-react";
import { mockCourses } from "../../data/mockData";

export const Niveis = () => {
  const navigate = useNavigate();

  const levels = [
    { id: "iniciante", title: "Iniciante", desc: "Perfeito para quem está aprendendo a segurar o instrumento, afinação e acordes fundamentais." },
    { id: "intermediario", title: "Intermediário", desc: "Aprofunde em técnicas, escalas clássicas, pestanas e levadas estruturadas." },
    { id: "avancado", title: "Avançado", desc: "Domine harmonia complexa, improvisação livre de alta técnica e virtuosismo." }
  ];

  return (
    <div style={{ animation: "fadeIn 0.3s forwards" }}>
      <div style={{ marginBottom: "2.5rem" }}>
        <h1 style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>Cursos por Nível</h1>
        <p style={{ color: "var(--text-secondary)" }}>
          Selecione seu nível de experiência para filtrar cursos adequados que combinem com seus conhecimentos.
        </p>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "2.5rem" }}>
        {levels.map(level => {
          const matchingCourses = mockCourses.filter(c => c.level.toLowerCase() === level.id.toLowerCase());
          return (
            <div key={level.id} className="glass-panel" style={{ padding: "2rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1rem" }}>
                <span className={`badge badge-${level.id}`} style={{ fontSize: "0.9rem" }}>{level.title}</span>
                <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)", margin: 0 }}>{level.desc}</p>
              </div>

              <div className="card-grid">
                {matchingCourses.map(course => (
                  <div 
                    key={course.id} 
                    className="course-card"
                    onClick={() => navigate(`/curso/${course.id}`)}
                  >
                    <div className="course-card-thumb">
                      <img src={course.thumbnail} alt={course.title} />
                    </div>
                    <div className="course-card-body">
                      <div className="course-card-meta">
                        <span className="badge" style={{ background: "rgba(255,255,255,0.05)" }}>{course.instrument.toUpperCase()}</span>
                        <span>{course.duration}</span>
                      </div>
                      <h3 className="course-card-title">{course.title}</h3>
                      <p className="course-card-desc">{course.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
export default Niveis;

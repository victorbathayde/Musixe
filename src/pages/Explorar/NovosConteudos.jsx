import React from "react";
import { useNavigate } from "react-router-dom";
import { Sparkles } from "lucide-react";
import { mockCourses } from "../../data/mockData";

export const NovosConteudos = () => {
  const navigate = useNavigate();

  return (
    <div style={{ animation: "fadeIn 0.3s forwards" }}>
      <div style={{ marginBottom: "2.5rem" }}>
        <h1 style={{ fontSize: "2rem", marginBottom: "0.5rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <Sparkles size={28} style={{ color: "var(--accent-teal)" }} /> Novidades da Plataforma
        </h1>
        <p style={{ color: "var(--text-secondary)" }}>
          Novos cursos, lições e desafios lançados recentemente para expandir seu repertório e aprimorar seus estudos.
        </p>
      </div>

      <div className="card-grid">
        {mockCourses.map(course => (
          <div 
            key={course.id} 
            className="course-card"
            onClick={() => navigate(`/curso/${course.id}`)}
          >
            <div className="course-card-thumb" style={{ position: "relative" }}>
              <img src={course.thumbnail} alt={course.title} />
              <div 
                style={{ 
                  position: "absolute", 
                  top: "10px", 
                  right: "10px", 
                  background: "var(--accent-teal)", 
                  padding: "0.2rem 0.5rem",
                  borderRadius: "4px", 
                  fontSize: "0.7rem",
                  fontWeight: "bold",
                  color: "#fff",
                  boxShadow: "0 2px 6px rgba(0,0,0,0.5)"
                }}
              >
                NOVO
              </div>
            </div>
            <div className="course-card-body">
              <div className="course-card-meta">
                <span className={`badge badge-${course.level}`}>{course.level}</span>
                <span>{course.duration}</span>
              </div>
              <h3 className="course-card-title">{course.title}</h3>
              <p className="course-card-desc">{course.description}</p>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "auto", fontSize: "0.8rem", color: "var(--text-secondary)" }}>
                <span>Prof: {course.teacherId.split("-").map(n => n.charAt(0).toUpperCase() + n.slice(1)).join(" ")}</span>
                <span style={{ color: "gold", fontWeight: "bold" }}>★ {course.rating}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
export default NovosConteudos;

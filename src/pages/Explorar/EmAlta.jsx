import React from "react";
import { useNavigate } from "react-router-dom";
import { Flame } from "lucide-react";
import { mockCourses } from "../../data/mockData";

export const EmAlta = () => {
  const navigate = useNavigate();

  // Sort by rating desc
  const trendingCourses = [...mockCourses].sort((a, b) => b.rating - a.rating);

  return (
    <div style={{ animation: "fadeIn 0.3s forwards" }}>
      <div style={{ marginBottom: "2.5rem" }}>
        <h1 style={{ fontSize: "2rem", marginBottom: "0.5rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <Flame size={28} style={{ color: "#f97316" }} /> Em Alta na Musixe
        </h1>
        <p style={{ color: "var(--text-secondary)" }}>
          Cursos com maior engajamento, melhor avaliação dos estudantes e recomendados pelos instrutores esta semana.
        </p>
      </div>

      <div className="card-grid">
        {trendingCourses.map((course, index) => (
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
                  left: "10px", 
                  background: "var(--accent-gradient)", 
                  width: "28px", 
                  height: "28px", 
                  borderRadius: "50%", 
                  display: "flex", 
                  alignItems: "center", 
                  justifyContent: "center",
                  fontSize: "0.85rem",
                  fontWeight: "bold",
                  color: "#fff",
                  boxShadow: "0 4px 10px rgba(0,0,0,0.5)"
                }}
              >
                #{index + 1}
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
export default EmAlta;

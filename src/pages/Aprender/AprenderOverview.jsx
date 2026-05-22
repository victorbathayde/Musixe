import React from "react";
import { useNavigate, Link } from "react-router-dom";
import { Trophy, Guitar, BarChart2, Star, BookOpen, Layers } from "lucide-react";
import { mockCourses } from "../../data/mockData";

export const AprenderOverview = () => {
  const navigate = useNavigate();

  return (
    <div style={{ animation: "fadeIn 0.3s forwards" }}>
      <div style={{ marginBottom: "2rem" }}>
        <h1 style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>Aprender Central</h1>
        <p style={{ color: "var(--text-secondary)" }}>
          Selecione como deseja progredir hoje. Oferecemos múltiplos caminhos para alcançar seus objetivos musicais.
        </p>
      </div>

      {/* Grid of entry paths */}
      <div 
        style={{ 
          display: "grid", 
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", 
          gap: "1.5rem", 
          marginBottom: "3rem" 
        }}
      >
        <Link to="/aprender/trilhas" className="glass-panel instrument-card" style={{ padding: "2rem 1.5rem" }}>
          <Trophy size={36} style={{ color: "var(--accent-violet)", marginBottom: "1rem" }} />
          <h3 style={{ marginBottom: "0.5rem" }}>Trilhas Guiadas</h3>
          <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)", textAlign: "center" }}>
            Caminhos estruturados passo a passo do iniciante ao avançado.
          </p>
        </Link>

        <Link to="/aprender/instrumentos" className="glass-panel instrument-card" style={{ padding: "2rem 1.5rem" }}>
          <Guitar size={36} style={{ color: "var(--accent-teal)", marginBottom: "1rem" }} />
          <h3 style={{ marginBottom: "0.5rem" }}>Instrumentos</h3>
          <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)", textAlign: "center" }}>
            Explore cursos organizados pelo instrumento que você quer dominar.
          </p>
        </Link>

        <Link to="/aprender/niveis" className="glass-panel instrument-card" style={{ padding: "2rem 1.5rem" }}>
          <Layers size={36} style={{ color: "var(--accent-indigo)", marginBottom: "1rem" }} />
          <h3 style={{ marginBottom: "0.5rem" }}>Níveis</h3>
          <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)", textAlign: "center" }}>
            Filtre os cursos adequados para a sua experiência atual.
          </p>
        </Link>

        <Link to="/aprender/objetivos" className="glass-panel instrument-card" style={{ padding: "2rem 1.5rem" }}>
          <Star size={36} style={{ color: "var(--accent-rose)", marginBottom: "1rem" }} />
          <h3 style={{ marginBottom: "0.5rem" }}>Objetivos</h3>
          <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)", textAlign: "center" }}>
            Encontre aulas focadas em Improvisação, Teoria, Técnica e Repertório.
          </p>
        </Link>
      </div>

      {/* Recommended Courses list */}
      <div>
        <h2 style={{ fontSize: "1.5rem", marginBottom: "1.25rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <BookOpen size={20} style={{ color: "var(--accent-indigo)" }} />
          Todos os Cursos Disponíveis
        </h2>

        <div className="card-grid">
          {mockCourses.map(course => (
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
                  <span className={`badge badge-${course.level}`}>{course.level}</span>
                  <span>{course.duration}</span>
                </div>
                <h3 className="course-card-title">{course.title}</h3>
                <p className="course-card-desc">{course.description}</p>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "auto", fontSize: "0.8rem", color: "var(--text-secondary)" }}>
                  <span>Instrutor: {course.teacherId.split("-").map(n => n.charAt(0).toUpperCase() + n.slice(1)).join(" ")}</span>
                  <span style={{ color: "gold", fontWeight: "bold" }}>★ {course.rating}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
export default AprenderOverview;

import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Star, Users, MessageSquare } from "lucide-react";
import { mockTeachers, mockCourses } from "../../data/mockData";

export const ProfessorPerfil = () => {
  const { teacherId } = useParams();
  const navigate = useNavigate();

  const teacher = mockTeachers.find(t => t.id === teacherId);
  const teacherCourses = mockCourses.filter(c => c.teacherId === teacherId);

  if (!teacher) {
    return (
      <div className="glass-panel" style={{ padding: "3rem", textAlign: "center" }}>
        <h2>Professor não encontrado</h2>
        <button className="btn btn-primary" onClick={() => navigate("/explorar/professores")}>
          Voltar a Professores
        </button>
      </div>
    );
  }

  return (
    <div style={{ animation: "fadeIn 0.3s forwards" }}>
      <button 
        onClick={() => navigate(-1)} 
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
        <ArrowLeft size={16} /> Voltar
      </button>

      {/* Profile Header */}
      <div className="glass-panel" style={{ padding: "2.5rem", display: "flex", gap: "2.5rem", alignItems: "center", marginBottom: "2.5rem" }}>
        <img 
          src={teacher.avatar} 
          alt={teacher.name} 
          style={{ width: "130px", height: "130px", borderRadius: "50%", objectFit: "cover", border: "4px solid var(--accent-indigo)" }}
        />
        <div style={{ flex: 1 }}>
          <span style={{ fontSize: "0.85rem", color: "var(--accent-teal)", fontWeight: "bold", textTransform: "uppercase" }}>
            Instrutor Certificado
          </span>
          <h1 style={{ fontSize: "2rem", margin: "0.25rem 0 0.5rem" }}>{teacher.name}</h1>
          <p style={{ fontSize: "1rem", color: "var(--accent-indigo)", fontWeight: "600", marginBottom: "1rem" }}>
            {teacher.specialty}
          </p>

          <div style={{ display: "flex", gap: "2rem", fontSize: "0.9rem", color: "var(--text-secondary)" }}>
            <span style={{ display: "flex", alignItems: "center", gap: "0.35rem" }}>
              <Star size={16} style={{ color: "gold" }} /> {teacher.rating} / 5.0
            </span>
            <span style={{ display: "flex", alignItems: "center", gap: "0.35rem" }}>
              <Users size={16} /> {teacher.studentsCount.toLocaleString()} alunos formados
            </span>
          </div>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: "2rem" }}>
        {/* Bio info */}
        <div>
          <h2 style={{ fontSize: "1.4rem", marginBottom: "1rem" }}>Sobre o Professor</h2>
          <div className="glass-panel" style={{ padding: "1.5rem", lineHeight: "1.7", color: "var(--text-secondary)" }}>
            <p>{teacher.bio}</p>
          </div>
        </div>

        {/* Courses list */}
        <div>
          <h2 style={{ fontSize: "1.4rem", marginBottom: "1rem" }}>Cursos Ministrados</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            {teacherCourses.map(course => (
              <div 
                key={course.id}
                onClick={() => navigate(`/curso/${course.id}`)}
                className="glass-panel"
                style={{ 
                  padding: "1rem", 
                  display: "flex", 
                  gap: "1rem", 
                  alignItems: "center", 
                  cursor: "pointer",
                  transition: "background 0.2s"
                }}
                onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,0.04)"}
                onMouseLeave={e => e.currentTarget.style.background = "var(--glass-bg)"}
              >
                <img src={course.thumbnail} alt={course.title} style={{ width: "90px", height: "60px", objectFit: "cover", borderRadius: "6px" }} />
                <div>
                  <h4 style={{ fontSize: "0.9rem", fontWeight: "600" }}>{course.title}</h4>
                  <span style={{ fontSize: "0.75rem", color: "var(--text-secondary)" }}>
                    {course.instrument.toUpperCase()} • {course.level}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
export default ProfessorPerfil;

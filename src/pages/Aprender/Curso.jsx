import { useContext, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { BookOpen, Clock, CheckCircle2, Circle, FileText, ArrowLeft } from "lucide-react";
import { AppContext } from "../../context/AppContext";
import { mockCourses } from "../../data/mockData";

export const Curso = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const { completedLessons, notify } = useContext(AppContext);
  const [selectedModule, setSelectedModule] = useState("todos");

  // Find course details
  const course = mockCourses.find(c => c.id === courseId);

  if (!course) {
    return (
      <div className="glass-panel" style={{ padding: "3rem", textAlign: "center" }}>
        <h2>Curso não encontrado</h2>
        <button className="btn btn-primary" onClick={() => navigate("/")} style={{ marginTop: "1rem" }}>
          Voltar ao Início
        </button>
      </div>
    );
  }

  // Group into modules
  const getModulesList = () => {
    if (course.lessons.length <= 2) {
      return [
        { id: "todos", name: "Todas as Aulas" },
        { id: "modulo-1", name: "Módulo 1: Fundamentos", lessons: course.lessons }
      ];
    }
    return [
      { id: "todos", name: "Todas as Aulas" },
      { id: "modulo-1", name: "Módulo 1: Teoria Básica", lessons: course.lessons.slice(0, 2) },
      { id: "modulo-2", name: "Módulo 2: Técnicas e Prática", lessons: course.lessons.slice(2) }
    ];
  };

  const modulesList = getModulesList();
  
  const displayedLessons = selectedModule === "todos" 
    ? course.lessons 
    : modulesList.find(m => m.id === selectedModule)?.lessons || course.lessons;

  // Calculate completed lessons statistics
  const totalLessons = course.lessons.length;
  const completedCount = course.lessons.filter(l => completedLessons.includes(l.id)).length;
  const progressPct = Math.round((completedCount / totalLessons) * 100);

  // Find next lesson to take
  const nextLessonIndex = course.lessons.findIndex(l => !completedLessons.includes(l.id));
  const nextLessonId = nextLessonIndex >= 0 ? course.lessons[nextLessonIndex].id : course.lessons[0].id;

  const handleStartLesson = (lessonId) => {
    navigate(`/aula/${lessonId}`);
  };

  return (
    <div style={{ animation: "fadeIn 0.3s forwards" }}>
      {/* Back button */}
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

      {/* Course Header Banner */}
      <div className="course-header glass-panel" style={{ padding: "2rem" }}>
        <div className="course-header-banner">
          <img src={course.thumbnail} alt={course.title} />
        </div>
        <div className="course-header-info">
          <div style={{ display: "flex", gap: "0.5rem", marginBottom: "0.5rem" }}>
            <span className={`badge badge-${course.level}`}>{course.level}</span>
            <span className="badge" style={{ background: "rgba(255,255,255,0.05)" }}>
              {course.instrument.toUpperCase()}
            </span>
          </div>
          <h1 className="course-header-title" style={{ margin: 0 }}>{course.title}</h1>
          
          <div className="course-header-meta" style={{ marginTop: "1rem" }}>
            <span style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}>
              <Clock size={16} /> {course.duration}
            </span>
            <span style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}>
              <BookOpen size={16} /> {totalLessons} aulas
            </span>
            <span>Instrutor: <strong>{course.teacherId.split("-").map(n => n.charAt(0).toUpperCase() + n.slice(1)).join(" ")}</strong></span>
          </div>

          {/* Progress row */}
          <div style={{ marginTop: "1.5rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.5rem", fontSize: "0.9rem" }}>
              <span>Progresso geral: <strong>{progressPct}%</strong> ({completedCount}/{totalLessons} aulas concluídas)</span>
            </div>
            <div className="course-progress-bar-container">
              <div className="course-progress-bar" style={{ width: `${progressPct}%` }} />
            </div>
          </div>

          {/* Call to action */}
          <div style={{ marginTop: "1.5rem" }}>
            <button 
              className="btn btn-primary"
              onClick={() => handleStartLesson(nextLessonId)}
            >
              {completedCount === 0 ? "Iniciar Curso" : progressPct === 100 ? "Reassistir Aulas" : "Continuar Curso"}
            </button>
          </div>
        </div>
      </div>

      <div className="split-grid" style={{ "--cols": "2.2fr 1fr", marginTop: "2.5rem" }}>
        {/* Syllabus Section */}
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.75rem", marginBottom: "1.25rem" }}>
            <h2 style={{ fontSize: "1.4rem", margin: 0 }}>Grade Curricular</h2>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", flexWrap: "wrap", minWidth: 0 }}>
              <label htmlFor="modulo-select" style={{ fontSize: "0.85rem", color: "var(--text-secondary)", fontWeight: "600" }}>Filtrar Módulo:</label>
              <select 
                id="modulo-select"
                value={selectedModule}
                onChange={(e) => setSelectedModule(e.target.value)}
                style={{ 
                  background: "rgba(0,0,0,0.2)", 
                  border: "1px solid var(--border-color)", 
                  color: "var(--text-primary)", 
                  padding: "0.3rem 0.6rem", 
                  borderRadius: "6px",
                  fontSize: "0.85rem",
                  outline: "none"
                }}
              >
                {modulesList.map(m => (
                  <option key={m.id} value={m.id}>{m.name}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="syllabus-list">
            {displayedLessons.map((lesson) => {
              const isCompleted = completedLessons.includes(lesson.id);
              const originalIdx = course.lessons.findIndex(l => l.id === lesson.id);
              return (
                <div 
                  key={lesson.id} 
                  className="syllabus-item"
                  onClick={() => handleStartLesson(lesson.id)}
                >
                  <div className="syllabus-item-left">
                    <span className="syllabus-item-num">{String(originalIdx + 1).padStart(2, "0")}</span>
                    <div>
                      <h4 className="syllabus-item-title">{lesson.title}</h4>
                      <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)", marginTop: "0.25rem" }}>
                        {lesson.summary}
                      </p>
                    </div>
                  </div>
                  <div className="syllabus-item-right">
                    <span style={{ fontSize: "0.85rem" }}>{lesson.duration}</span>
                    {isCompleted ? (
                      <CheckCircle2 size={20} style={{ color: "var(--accent-teal)" }} />
                    ) : (
                      <Circle size={20} style={{ color: "var(--text-muted)" }} />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Sidebar Materials Section */}
        <div>
          <h2 style={{ fontSize: "1.4rem", marginBottom: "1.25rem" }}>Materiais do Curso</h2>
          <div className="glass-panel" style={{ padding: "1.5rem" }}>
            {course.materials && course.materials.length > 0 ? (
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                {course.materials.map((file, idx) => (
                  <div 
                    key={idx}
                    style={{ 
                      display: "flex", 
                      alignItems: "center", 
                      justifyContent: "space-between", 
                      padding: "0.75rem", 
                      background: "rgba(255,255,255,0.02)", 
                      borderRadius: "8px",
                      border: "1px solid var(--border-color)"
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                      <FileText size={20} style={{ color: "var(--accent-indigo)" }} />
                      <div>
                        <p style={{ fontSize: "0.85rem", fontWeight: "600" }}>{file.name}</p>
                        <span style={{ fontSize: "0.75rem", color: "var(--text-secondary)" }}>{file.size}</span>
                      </div>
                    </div>
                    <button 
                      className="btn btn-secondary" 
                      style={{ padding: "0.25rem 0.5rem", fontSize: "0.75rem" }}
                      onClick={() => notify(`Demonstração: "${file.name}" não está disponível para download.`)}
                    >
                      Baixar
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>
                Não há materiais para download cadastrados neste curso.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
export default Curso;

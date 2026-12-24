import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Filter } from "lucide-react";
import { mockCourses } from "../../data/mockData";
import { matchesSearch } from "../../utils/search";

export const InstrumentoDetalhe = () => {
  const { instrumento } = useParams();
  const navigate = useNavigate();

  // Filters State
  const [selectedLevel, setSelectedLevel] = useState("todos");
  const [selectedObjective, setSelectedObjective] = useState("todos");
  const [searchQuery, setSearchQuery] = useState("");

  // Format instrument name
  const instrumentName = instrumento.charAt(0).toUpperCase() + instrumento.slice(1);

  // Fetch courses matching instrument
  const filteredCourses = mockCourses.filter(course => {
    const matchInstrument = course.instrument.toLowerCase() === instrumento.toLowerCase();
    const matchLevel = selectedLevel === "todos" || course.level.toLowerCase() === selectedLevel.toLowerCase();
    const matchObjective = selectedObjective === "todos" || course.objective.toLowerCase() === selectedObjective.toLowerCase();
    const matchSearch = matchesSearch(searchQuery, [
      course.title,
      course.description,
      ...course.lessons.flatMap(l => [l.title, ...l.assuntos])
    ]);
    return matchInstrument && matchLevel && matchObjective && matchSearch;
  });

  // Unique techniques for this instrument
  const techniquesMap = {
    guitarra: ["Blues", "Pentatônica", "Bends", "Improvisação", "Rock Clássico", "Palhetada Alternada"],
    teclado: ["Bossa Nova", "Tétrades", "Ritmo de Samba", "Jazz Voicings", "Leitura de Partitura"],
    voz: ["Belting", "Apoio Diafragmático", "Vibrato", "Afinamento", "Controle de Ar"],
    violao: ["Dedilhado", "Batida MPB", "Pestana", "Ritmo Sertanejo"],
    bateria: ["Rudimentos", "Groove Brasileiro", "Polirritmia", "Viradas Rápidas"]
  };

  const techniques = techniquesMap[instrumento.toLowerCase()] || ["Teoria", "Prática", "Repertório"];

  return (
    <div style={{ animation: "fadeIn 0.3s forwards" }}>
      {/* Page Header */}
      <div style={{ marginBottom: "2rem" }}>
        <span style={{ fontSize: "0.85rem", color: "var(--accent-teal)", fontWeight: "bold", textTransform: "uppercase" }}>
          Explorando Instrumento
        </span>
        <h1 style={{ fontSize: "2.2rem", margin: "0.25rem 0 0.5rem" }}>{instrumentName}</h1>
        <p style={{ color: "var(--text-secondary)" }}>
          Aprenda a tocar ou aprimore sua performance em {instrumentName} com cursos estruturados por níveis, objetivos e focados em técnicas específicas.
        </p>
      </div>

      {/* Filter Bar Layout */}
      <div 
        className="glass-panel" 
        style={{ 
          padding: "1.25rem", 
          marginBottom: "2rem", 
          display: "flex", 
          flexWrap: "wrap", 
          gap: "1.5rem", 
          alignItems: "center" 
        }}
      >
        <span style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.9rem", fontWeight: "600", color: "var(--text-secondary)" }}>
          <Filter size={16} /> Filtrar por:
        </span>

        {/* Nivel Selector */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <label htmlFor="level-select" style={{ fontSize: "0.85rem", color: "var(--text-muted)", fontWeight: "600" }}>Nível:</label>
          <select 
            id="level-select"
            value={selectedLevel}
            onChange={(e) => setSelectedLevel(e.target.value)}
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
            <option value="todos">Todos</option>
            <option value="iniciante">Iniciante</option>
            <option value="intermediario">Intermediário</option>
            <option value="avancado">Avançado</option>
          </select>
        </div>

        {/* Objetivo Selector */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <label htmlFor="objective-select" style={{ fontSize: "0.85rem", color: "var(--text-muted)", fontWeight: "600" }}>Objetivo:</label>
          <select 
            id="objective-select"
            value={selectedObjective}
            onChange={(e) => setSelectedObjective(e.target.value)}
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
            <option value="todos">Todos</option>
            <option value="improvisacao">Improvisação</option>
            <option value="teoria">Teoria</option>
            <option value="tecnica">Técnica</option>
            <option value="repertorio">Repertório</option>
          </select>
        </div>

        {/* Search Input */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", flex: 1, minWidth: "220px" }}>
          <label htmlFor="course-search-input" style={{ fontSize: "0.85rem", color: "var(--text-muted)", fontWeight: "600" }}>Buscar:</label>
          <input 
            id="course-search-input"
            type="text" 
            placeholder="Buscar cursos..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{ 
              background: "rgba(0,0,0,0.2)", 
              border: "1px solid var(--border-color)", 
              color: "var(--text-primary)", 
              padding: "0.3rem 0.6rem", 
              borderRadius: "6px",
              fontSize: "0.85rem",
              outline: "none",
              width: "100%"
            }}
          />
        </div>
      </div>

      {/* Techniques tags section */}
      <div className="dashboard-section">
        <h3 style={{ fontSize: "1.1rem", marginBottom: "0.75rem", color: "var(--text-secondary)" }}>Técnicas em Foco</h3>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginBottom: "2rem" }}>
          {techniques.map((tech, idx) => (
            <button 
              key={idx} 
              type="button"
              aria-pressed={searchQuery === tech}
              style={{ 
                padding: "0.4rem 0.8rem", 
                borderRadius: "20px", 
                background: "rgba(255,255,255,0.02)", 
                border: `1px solid ${searchQuery === tech ? "var(--accent-indigo)" : "var(--border-color)"}`,
                fontSize: "0.8rem",
                fontWeight: "500",
                cursor: "pointer"
              }}
              onClick={() => setSearchQuery(searchQuery === tech ? "" : tech)}
            >
              #{tech}
            </button>
          ))}
        </div>
      </div>

      {/* Trilhas Section */}
      <div className="dashboard-section" style={{ marginBottom: "2.5rem" }}>
        <h2 style={{ fontSize: "1.4rem", marginBottom: "1.25rem" }}>Trilhas de Aprendizado</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.5rem" }}>
          {[
            { id: "iniciante", title: `Trilha Iniciante de ${instrumentName}`, desc: "Domine a postura, afinação básica, seus primeiros acordes e ritmos essenciais.", duration: "8h de aulas", lessons: 12 },
            { id: "intermediario", title: `Trilha Intermediária de ${instrumentName}`, desc: "Aprofunde-se em escalas de improvisação, acordes complexos e levadas sincopadas.", duration: "14h de aulas", lessons: 18 },
            { id: "avancado", title: `Trilha Avançada de ${instrumentName}`, desc: "Estudo aprofundado de solos rápidos, harmonia funcional e arranjos expressivos.", duration: "20h de aulas", lessons: 24 }
          ].map(trilha => (
            <div 
              key={trilha.id} 
              className="glass-panel" 
              style={{ padding: "1.5rem", display: "flex", flexDirection: "column", cursor: "pointer" }}
              onClick={() => navigate("/aprender/trilhas")}
              onMouseEnter={e => e.currentTarget.style.borderColor = "var(--accent-indigo)"}
              onMouseLeave={e => e.currentTarget.style.borderColor = "var(--border-color)"}
            >
              <span className={`badge badge-${trilha.id}`} style={{ alignSelf: "flex-start", marginBottom: "0.75rem" }}>
                {trilha.id.toUpperCase()}
              </span>
              <h3 style={{ fontSize: "1.1rem", fontWeight: "600", marginBottom: "0.5rem" }}>{trilha.title}</h3>
              <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)", marginBottom: "1.25rem", flex: 1 }}>{trilha.desc}</p>
              
              <div style={{ borderTop: "1px solid var(--border-color)", paddingTop: "0.75rem", display: "flex", justifyContent: "space-between", fontSize: "0.75rem", color: "var(--text-muted)" }}>
                <span>{trilha.duration}</span>
                <span>{trilha.lessons} aulas</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Courses matching parameters */}
      <div className="dashboard-section">
        <h2 style={{ fontSize: "1.4rem", marginBottom: "1.25rem" }}>Cursos Disponíveis</h2>
        {filteredCourses.length > 0 ? (
          <div className="card-grid">
            {filteredCourses.map(course => (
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
                    <span>Prof: {course.teacherId.split("-").map(n => n.charAt(0).toUpperCase() + n.slice(1)).join(" ")}</span>
                    <span style={{ color: "gold", fontWeight: "bold" }}>★ {course.rating}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="glass-panel" style={{ padding: "3rem", textAlign: "center", color: "var(--text-secondary)" }}>
            <p>Nenhum curso encontrado com esses filtros específicos. Tente ajustar os seletores acima.</p>
          </div>
        )}
      </div>
    </div>
  );
};
export default InstrumentoDetalhe;

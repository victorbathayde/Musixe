import { useContext, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Trophy, Award, Play, ArrowRight, BookOpen, FileText, HelpCircle } from "lucide-react";
import { AppContext } from "../context/AppContext";
import { mockCourses, mockLeaderboard, mockBlogPosts } from "../data/mockData";
import { searchContent } from "../utils/search";
import { copyText } from "../utils/clipboard";

export const Home = () => {
  const { userStats, completedLessons, annotations, notify } = useContext(AppContext);
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");

  // Find in-progress courses (specifically the Guitar Blues course for high-fidelity demonstration)
  const guitarCourse = mockCourses.find(c => c.id === "guitarra-iniciante-blues");
  
  // Calculate progress on the blues course
  const totalLessons = guitarCourse ? guitarCourse.lessons.length : 1;
  const completedInCourse = guitarCourse 
    ? guitarCourse.lessons.filter(l => completedLessons.includes(l.id)).length 
    : 0;
  const progressPct = Math.round((completedInCourse / totalLessons) * 100);
  const nextLesson = guitarCourse?.lessons.find(l => !completedLessons.includes(l.id)) ?? guitarCourse?.lessons[0];

  const handleStartLesson = (lessonId) => {
    navigate(`/aula/${lessonId}`);
  };

  const searchResults = searchContent(searchQuery).slice(0, 8);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchResults.length > 0) navigate(searchResults[0].path);
  };

  const handleCopyCode = async () => {
    const copied = await copyText("MUSIXE-AMIGO-5400");
    notify(copied ? "Código copiado!" : "Não foi possível copiar. Selecione o código e copie manualmente.");
  };

  // Keep the user's row in sync with their name and points
  const leaderboard = mockLeaderboard
    .map(user => user.name.startsWith("Você")
      ? { ...user, name: `Você (${userStats.name})`, points: userStats.colcheias }
      : user)
    .sort((a, b) => b.points - a.points)
    .map((user, idx) => ({ ...user, rank: idx + 1 }));

  // Mock Q&As for the "Dúvidas Respondidas" section
  const mockQA = [
    {
      id: "qa-1",
      question: "Qual a melhor palheta para iniciantes na guitarra?",
      answer: "Recomendamos palhetas médias (entre 0.7mm e 0.88mm), pois oferecem flexibilidade para batidas e firmeza para solar.",
      teacher: "Gustavo Guerra"
    },
    {
      id: "qa-2",
      question: "Como treinar a independência da mão esquerda no teclado?",
      answer: "Pratique escalas lentamente com o metrônomo marcando apenas as batidas da mão esquerda, acelerando aos poucos.",
      teacher: "Marcos Valle"
    }
  ];

  return (
    <div style={{ animation: "fadeIn 0.3s forwards" }}>
      {/* Welcome Banner */}
      <div className="glass-panel welcome-banner">
        <div>
          <h1 style={{ fontSize: "2rem", margin: "0 0 0.5rem" }}>Olá, {userStats.name}! 👋</h1>
          <p style={{ color: "var(--text-secondary)", fontSize: "1rem" }}>
            Você está mantendo uma sequência fantástica de <span style={{ color: "#f97316", fontWeight: "bold" }}>{userStats.activeStreak} dias</span> de estudos. Vamos praticar?
          </p>
        </div>
        <div style={{ display: "flex", gap: "1rem" }}>
          <button className="btn btn-primary" onClick={() => navigate("/aprender/trilhas")}>
            Continuar Estudos
          </button>
        </div>
      </div>

      {/* Dynamic Active Focus Widget */}
      {guitarCourse && (
        <div className="glass-panel" style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          flexWrap: 'wrap',
          gap: '1rem',
          marginBottom: '1.5rem', 
          padding: '1.5rem', 
          borderLeft: '4px solid var(--accent-teal)',
          background: 'linear-gradient(to right, rgba(20, 184, 166, 0.1), rgba(0,0,0,0.2))'
        }}>
          <div>
            <span className="badge badge-intermediario" style={{ marginBottom: "0.75rem", display: "inline-block" }}>Em andamento</span>
            <h2 style={{ fontSize: "1.4rem", margin: "0 0 0.25rem 0", display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <span>🎸</span> Foco Atual: {guitarCourse.title}
            </h2>
            <p style={{ color: "var(--text-secondary)", margin: 0, fontSize: "0.95rem" }}>
              Você completou {progressPct}% deste curso. Mande ver!
            </p>
          </div>
          <div>
            <button className="btn btn-primary" onClick={() => handleStartLesson(nextLesson.id)} style={{ display: "flex", alignItems: "center", gap: "0.5rem", padding: "0.75rem 1.5rem" }}>
              <Play size={18} fill="currentColor" />
              Retomar Aula
            </button>
          </div>
        </div>
      )}

      {/* Global Search Bar Section */}
      <div className="glass-panel" style={{ padding: "1.5rem", marginBottom: "2rem" }}>
        <h3 style={{ fontSize: "1.1rem", marginBottom: "0.75rem", fontWeight: "600" }}>
          O que você quer aprender hoje?
        </h3>
        <form onSubmit={handleSearchSubmit} style={{ display: "flex", gap: "0.75rem" }}>
          <input 
            type="text" 
            placeholder="Pesquise por instrumentos, aulas, professores, etc..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Pesquisar no Musixe"
            style={{ 
              flex: 1, 
              minWidth: 0,
              padding: "0.75rem 1rem", 
              borderRadius: "8px", 
              border: "1px solid var(--border-color)", 
              background: "rgba(0,0,0,0.2)",
              color: "var(--text-primary)",
              fontSize: "0.95rem",
              outline: "none"
            }} 
          />
          <button type="submit" className="btn btn-primary" style={{ padding: "0 1.5rem" }}>
            Buscar
          </button>
        </form>
        {searchQuery.trim() && (
          <div className="search-results" aria-live="polite">
            {searchResults.length > 0 ? (
              searchResults.map(result => (
                <Link key={`${result.type}-${result.id}`} to={result.path} className="search-result">
                  <span className="search-result-type">{result.type}</span>
                  <span>{result.title}</span>
                </Link>
              ))
            ) : (
              <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)" }}>
                Nada encontrado para "{searchQuery.trim()}". Tente "blues", "teclado" ou "voz".
              </p>
            )}
          </div>
        )}
      </div>

      <div className="dashboard-grid">
        {/* Left main content */}
        <div>
          {/* Continue Section / Last Lesson */}
          <div className="dashboard-section">
            <div className="section-header">
              <h2 className="section-title">
                <Play size={20} style={{ color: "var(--accent-indigo)" }} />
                Continue de onde parou
              </h2>
            </div>
            
            <div className="glass-panel continue-banner">
              <img 
                src={guitarCourse.thumbnail} 
                alt={guitarCourse.title} 
              />
              <div className="continue-banner-body">
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.25rem" }}>
                  <span className="badge badge-iniciante">Guitarra</span>
                  <span style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>{progressPct}% concluído</span>
                </div>
                <h3 style={{ fontSize: "1.2rem", marginBottom: "0.5rem" }}>{guitarCourse.title}</h3>
                <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", marginBottom: "1rem" }}>
                  Próxima aula: {nextLesson.title}
                </p>
                <div className="course-progress-bar-container" style={{ marginBottom: "1rem" }}>
                  <div className="course-progress-bar" style={{ width: `${progressPct}%` }} />
                </div>
              </div>
              <button 
                className="btn btn-primary continue-banner-btn" 
                onClick={() => handleStartLesson(nextLesson.id)}
              >
                Continuar Assistindo
              </button>
            </div>
          </div>

          {/* Recommended section */}
          <div className="dashboard-section">
            <div className="section-header">
              <h2 className="section-title">Recomendado para você</h2>
              <Link to="/aprender" style={{ color: "var(--accent-indigo)", textDecoration: "none", fontSize: "0.9rem", display: "flex", alignItems: "center", gap: "0.25rem" }}>
                Ver mais <ArrowRight size={14} />
              </Link>
            </div>
            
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
                      <span>Prof: {course.teacherId.split("-").map(n => n.charAt(0).toUpperCase() + n.slice(1)).join(" ")}</span>
                      <span style={{ color: "gold", fontWeight: "bold" }}>★ {course.rating}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Musixe Blog Integrated Feed */}
          <div className="dashboard-section">
            <div className="section-header">
              <h2 className="section-title">
                <BookOpen size={20} style={{ color: "var(--accent-teal)" }} />
                Novidades do Musixe Blog
              </h2>
              <Link to="/explorar/blog" style={{ color: "var(--accent-indigo)", textDecoration: "none", fontSize: "0.9rem" }}>
                Ver todos os artigos
              </Link>
            </div>
            <div className="card-grid">
              {mockBlogPosts.map(post => (
                <div 
                  key={post.id}
                  className="course-card" 
                  onClick={() => navigate(`/explorar/blog/${post.id}`)}
                  style={{ cursor: "pointer" }}
                >
                  <div className="course-card-thumb">
                    <img src={post.thumbnail} alt={post.title} />
                  </div>
                  <div className="course-card-body">
                    <span style={{ fontSize: "0.75rem", color: "var(--accent-teal)", fontWeight: "bold" }}>ARTIGO</span>
                    <h3 className="course-card-title" style={{ marginTop: "0.25rem" }}>{post.title}</h3>
                    <p className="course-card-desc">{post.summary}</p>
                    <div style={{ marginTop: "auto", fontSize: "0.8rem", color: "var(--text-secondary)", display: "flex", justifyContent: "space-between" }}>
                      <span>Por: {post.author}</span>
                      <span>{post.date}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dúvidas Respondidas recentemente */}
          <div className="dashboard-section">
            <div className="section-header">
              <h2 className="section-title">
                <HelpCircle size={20} style={{ color: "var(--accent-violet)" }} />
                Dúvidas Respondidas
              </h2>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {mockQA.map(qa => (
                <div key={qa.id} className="glass-panel" style={{ padding: "1.25rem" }}>
                  <p style={{ fontWeight: "700", fontSize: "0.95rem", color: "var(--text-primary)", marginBottom: "0.5rem" }}>
                    ❓ {qa.question}
                  </p>
                  <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", lineHeight: "1.6" }}>
                    {qa.answer}
                  </p>
                  <div style={{ marginTop: "0.75rem", fontSize: "0.75rem", color: "var(--text-muted)", display: "flex", gap: "0.5rem" }}>
                    <span>Professor/a respondente: <strong>{qa.teacher}</strong></span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Sidebar content */}
        <div>
          {/* Minhas Anotações widget */}
          <div className="dashboard-section">
            <div className="section-header">
              <h2 className="section-title">
                <FileText size={20} style={{ color: "var(--accent-teal)" }} />
                Minhas Anotações Recentes
              </h2>
            </div>
            <div className="glass-panel" style={{ padding: "1.25rem" }}>
              {Object.keys(annotations).filter(k => annotations[k]).length > 0 ? (
                <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                  {Object.keys(annotations).filter(k => annotations[k]).slice(0, 2).map(key => (
                    <div 
                      key={key} 
                      style={{ padding: "0.75rem", background: "rgba(255,255,255,0.02)", border: "1px solid var(--border-color)", borderRadius: "6px", cursor: "pointer" }}
                      onClick={() => navigate(`/aula/${key}`)}
                    >
                      <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)", fontStyle: "italic", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                        "{annotations[key]}"
                      </p>
                      <span style={{ fontSize: "0.7rem", color: "var(--accent-indigo)" }}>Clique para ver aula</span>
                    </div>
                  ))}
                  <button 
                    className="btn btn-secondary" 
                    style={{ width: "100%", fontSize: "0.8rem" }}
                    onClick={() => navigate("/minha-jornada")}
                  >
                    Ver Caderno Completo
                  </button>
                </div>
              ) : (
                <div style={{ textAlign: "center", color: "var(--text-secondary)" }}>
                  <p style={{ fontSize: "0.85rem", fontStyle: "italic" }}>
                    Nenhuma anotação criada ainda. Pratique e adicione anotações na tela de aula!
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Certificados Conquistados widget */}
          <div className="dashboard-section">
            <div className="section-header">
              <h2 className="section-title">
                <Award size={20} style={{ color: "var(--accent-teal)" }} />
                Certificados Conquistados
              </h2>
            </div>
            <div className="glass-panel" style={{ padding: "1.25rem" }}>
              {userStats.certificates && userStats.certificates.length > 0 ? (
                <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                  {userStats.certificates.map(cert => (
                    <div key={cert.id} style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                      <span style={{ fontSize: "1.5rem" }}>🎓</span>
                      <div>
                        <h4 style={{ fontSize: "0.85rem", margin: 0 }}>{cert.courseTitle}</h4>
                        <span style={{ fontSize: "0.7rem", color: "var(--text-secondary)" }}>Emitido: {cert.date}</span>
                      </div>
                    </div>
                  ))}
                  <button 
                    className="btn btn-secondary" 
                    style={{ width: "100%", marginTop: "0.5rem", fontSize: "0.8rem" }}
                    onClick={() => navigate("/minha-jornada")}
                  >
                    Gerenciar Certificados
                  </button>
                </div>
              ) : (
                <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", fontStyle: "italic", textAlign: "center" }}>
                  Nenhum certificado obtido ainda. Termine um curso de instrumento para emitir!
                </p>
              )}
            </div>
          </div>

          {/* Leaderboard widget */}
          <div className="dashboard-section">
            <div className="section-header">
              <h2 className="section-title">
                <Trophy size={20} style={{ color: "gold" }} />
                Ranking Semanal
              </h2>
            </div>
            <div className="glass-panel" style={{ padding: "1.25rem" }}>
              <div className="leaderboard-list">
                {leaderboard.map(user => (
                  <div 
                    key={user.rank} 
                    className={`leaderboard-item ${user.name.includes("Você") ? "me" : ""}`}
                  >
                    <span className="leaderboard-rank">{user.rank}</span>
                    <div className="leaderboard-user">
                      <img src={user.avatar} alt={user.name} className="leaderboard-user-avatar" />
                      <span style={{ fontSize: "0.9rem", fontWeight: user.name.includes("Você") ? "700" : "500" }}>
                        {user.name}
                      </span>
                    </div>
                    <span className="leaderboard-points">{user.points} pts</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Indicações referral widget */}
          <div className="dashboard-section">
            <div className="glass-panel" style={{ 
              padding: "1.25rem", 
              background: "linear-gradient(135deg, rgba(0, 180, 216, 0.15) 0%, rgba(210, 177, 46, 0.05) 100%)",
              border: "1px solid var(--border-color)"
            }}>
              <h3 style={{ fontSize: "1.1rem", marginBottom: "0.5rem", color: "var(--accent-teal)", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <span>🎁</span> Indique Amigos
              </h3>
              <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)", marginBottom: "1rem" }}>
                Compartilhe seu link exclusivo. Quando um amigo se matricular, ambos ganham <strong style={{ color: "var(--text-primary)" }}>1.000 colcheias</strong>!
              </p>
              <div style={{ display: "flex", gap: "0.5rem" }}>
                <input 
                  type="text" 
                  value="MUSIXE-AMIGO-5400" 
                  readOnly 
                  style={{ 
                    flex: 1, 
                    minWidth: 0,
                    background: "rgba(0,0,0,0.3)", 
                    border: "1px solid var(--border-color)", 
                    borderRadius: "6px", 
                    padding: "0.3rem 0.6rem", 
                    fontSize: "0.8rem",
                    color: "var(--text-secondary)",
                    fontFamily: "monospace"
                  }} 
                />
                <button 
                  className="btn btn-primary" 
                  style={{ padding: "0.3rem 0.8rem", fontSize: "0.8rem", borderRadius: "6px" }}
                  onClick={() => handleCopyCode()}
                >
                  Copiar
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Environmental Disclaimer Rodapé */}
      <div 
        className="glass-panel" 
        style={{ 
          marginTop: "3rem", 
          padding: "1.5rem", 
          textAlign: "center", 
          background: "linear-gradient(135deg, rgba(0, 177, 89, 0.1) 0%, rgba(0, 180, 216, 0.02) 100%)",
          border: "1px solid rgba(0, 177, 89, 0.15)"
        }}
      >
        <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)", margin: 0 }}>
          🌳 <strong>Apoiamos o meio ambiente</strong> — Parceria oficial com <strong>OneTreePlanted</strong>. Plantamos uma árvore nativa para cada certificado de curso emitido pela Musixe!
        </p>
      </div>
    </div>
  );
};
export default Home;

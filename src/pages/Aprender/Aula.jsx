import { useContext, useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Play, CheckCircle2, ChevronRight, ChevronLeft, FileText, Send, Heart, ArrowLeft, ChevronDown, ChevronUp, Sidebar, Loader2 } from "lucide-react";
import { AppContext } from "../../context/AppContext";
import { mockCourses } from "../../data/mockData";
import { startSolChat } from "../../utils/solAiService";

// Mostra **trechos** da Sol em negrito
const renderBold = (text) =>
  text.split(/\*\*(.+?)\*\*/g).map((part, idx) => (idx % 2 ? <strong key={idx}>{part}</strong> : part));

export const Aula = () => {
  const { lessonId } = useParams();
  const navigate = useNavigate();

  const {
    completedLessons,
    favorites,
    toggleLessonComplete,
    toggleFavorite,
    annotations,
    saveAnnotation,
    qaThreads,
    addQuestion,
    notify
  } = useContext(AppContext);

  // Active state variables
  const [isPlaying, setIsPlaying] = useState(false);
  const [noteInput, setNoteInput] = useState(annotations[lessonId] || "");
  const [questionInput, setQuestionInput] = useState("");
  const [activeTab, setActiveTab] = useState("topics"); // "materials" | "topics" | "qa" | "sol-ia"
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Sol AI State
  const [solChatSession, setSolChatSession] = useState(null);
  const [solMessages, setSolMessages] = useState([]);
  const [solInput, setSolInput] = useState("");
  const [isSolTyping, setIsSolTyping] = useState(false);
  const solListRef = useRef(null);

  // Sidebar modules expanded state
  const [expandedModules, setExpandedModules] = useState({
    "modulo-1": true,
    "modulo-2": true
  });

  // Find course and lesson from parameters
  let activeCourse = null;
  let activeLesson = null;
  let lessonIndex = -1;

  for (const course of mockCourses) {
    const idx = course.lessons.findIndex(l => l.id === lessonId);
    if (idx >= 0) {
      activeCourse = course;
      activeLesson = course.lessons[idx];
      lessonIndex = idx;
      break;
    }
  }

  // Keep the latest message in view without scrolling the page
  useEffect(() => {
    const list = solListRef.current;
    if (list) list.scrollTop = list.scrollHeight;
  }, [solMessages, isSolTyping, activeTab]);

  const openSolTab = () => {
    setActiveTab("sol-ia");
    if (solChatSession) return;

    try {
      setSolChatSession(startSolChat(activeCourse, activeLesson, qaThreads[activeLesson.id]));
      setSolMessages([
        { role: "model", text: `Olá! Eu sou a **Sol IA**, sua tutora musical particular.\n\nEstou por dentro da aula "${activeLesson.title}" e do material de apoio. Como posso ajudar com seus estudos hoje?` }
      ]);
    } catch (e) {
      console.error("Error starting Sol Chat:", e);
      setSolMessages([{ role: "model", text: "Não consegui iniciar a conversa agora. Tente novamente em instantes." }]);
    }
  };

  const handleSendSolMessage = async (e) => {
    e.preventDefault();
    if (!solInput.trim() || !solChatSession || isSolTyping) return;

    const userText = solInput.trim();
    setSolInput("");
    setSolMessages(prev => [...prev, { role: "user", text: userText }]);
    setIsSolTyping(true);

    try {
      const result = await solChatSession.sendMessage(userText);
      const responseText = result.response.text();
      setSolMessages(prev => [...prev, { role: "model", text: responseText }]);
    } catch (err) {
      console.error(err);
      setSolMessages(prev => [...prev, { role: "model", text: "Ops, ocorreu um erro de conexão. Tente novamente!" }]);
    } finally {
      setIsSolTyping(false);
    }
  };

  if (!activeCourse || !activeLesson) {
    return (
      <div className="glass-panel" style={{ padding: "3rem", textAlign: "center" }}>
        <h2>Aula não encontrada</h2>
        <button className="btn btn-primary" onClick={() => navigate("/")} style={{ marginTop: "1rem" }}>
          Voltar ao Início
        </button>
      </div>
    );
  }

  const isCompleted = completedLessons.includes(activeLesson.id);
  const isFavorited = favorites.includes(activeLesson.id);

  const handleNoteSave = (e) => {
    const val = e.target.value;
    setNoteInput(val);
    saveAnnotation(activeLesson.id, val);
  };

  const handleAskQuestion = (e) => {
    e.preventDefault();
    if (!questionInput.trim()) return;
    addQuestion(activeLesson.id, questionInput);
    setQuestionInput("");
  };

  const toggleModule = (modId) => {
    setExpandedModules(prev => ({
      ...prev,
      [modId]: !prev[modId]
    }));
  };

  // Group lessons into simulated modules
  const getModules = () => {
    const lessons = activeCourse.lessons;
    if (lessons.length <= 2) {
      return [
        { id: "modulo-1", title: "Módulo 1: Fundamentos", lessons: lessons }
      ];
    }
    // Group into 2 modules
    return [
      { id: "modulo-1", title: "Módulo 1: Teoria Básica", lessons: lessons.slice(0, 2) },
      { id: "modulo-2", title: "Módulo 2: Técnicas e Prática", lessons: lessons.slice(2) }
    ];
  };

  const modules = getModules();

  return (
    <div style={{ animation: "fadeIn 0.3s forwards" }}>
      {/* Breadcrumb nav top bar with Sidebar collapse toggle */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.5rem", flexWrap: "wrap", gap: "0.75rem" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <button 
            onClick={() => navigate(`/curso/${activeCourse.id}`)} 
            style={{ background: "none", border: "none", display: "flex", alignItems: "center", gap: "0.25rem", color: "var(--text-secondary)", cursor: "pointer", fontSize: "0.85rem" }}
          >
            <ArrowLeft size={14} /> {activeCourse.title}
          </button>
          <span style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}><ChevronRight size={14} /></span>
          <span style={{ fontSize: "0.85rem", color: "var(--text-primary)" }}>Aula {lessonIndex + 1}: {activeLesson.title}</span>
        </div>

        <button 
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="btn btn-secondary"
          style={{ padding: "0.4rem 0.8rem", fontSize: "0.8rem", display: "flex", alignItems: "center", gap: "0.4rem" }}
          title={sidebarOpen ? "Ocultar painel lateral" : "Mostrar painel lateral"}
        >
          <Sidebar size={15} />
          <span>{sidebarOpen ? "Ocultar Painel" : "Mostrar Painel"}</span>
        </button>
      </div>

      <div className="lesson-layout">
        {/* Main Column */}
        <div className="lesson-main-scroll">
          {/* Player Mock */}
          <div className="lesson-player-container">
            <div className="lesson-player-mock">
              {isPlaying ? (
                <div 
                  className="visualizer-container" 
                  style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "1rem" }}
                  onClick={() => setIsPlaying(false)}
                >
                  <div className="audio-visualizer">
                    <div className="visualizer-bar" />
                    <div className="visualizer-bar" />
                    <div className="visualizer-bar" />
                    <div className="visualizer-bar" />
                    <div className="visualizer-bar" />
                  </div>
                  <span style={{ fontSize: "0.85rem", color: "var(--text-secondary)", fontWeight: "500" }}>
                    Vídeo da aula sendo executado. Clique na tela para pausar.
                  </span>
                </div>
              ) : (
                <div className="lesson-player-overlay" onClick={() => setIsPlaying(true)}>
                  <div className="play-circle-btn">
                    <Play size={32} style={{ marginLeft: "4px" }} />
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Details header */}
          <div className="lesson-details-header">
            <div>
              <h1 style={{ fontSize: "1.6rem", margin: "0 0 0.5rem" }}>{activeLesson.title}</h1>
              <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)" }}>{activeLesson.summary}</p>
            </div>
            
            <div className="lesson-actions">
              {/* Favorite Button with Heart Icon */}
              <button 
                className={`btn ${isFavorited ? "btn-primary" : "btn-secondary"}`}
                style={{ padding: "0.5rem 0.8rem", fontSize: "0.85rem", display: "flex", alignItems: "center", gap: "0.4rem" }}
                onClick={() => toggleFavorite(activeLesson.id)}
              >
                <Heart size={16} fill={isFavorited ? "var(--text-primary-dark)" : "none"} style={{ color: isFavorited ? "var(--text-primary-dark)" : "inherit" }} />
                <span>{isFavorited ? "Salva nos Favoritos" : "Favoritar Aula"}</span>
              </button>

              {/* Complete lesson */}
              <button 
                className={`btn ${isCompleted ? "btn-secondary" : "btn-primary"}`}
                style={{ 
                  padding: "0.5rem 1rem", 
                  fontSize: "0.85rem",
                  borderColor: isCompleted ? "var(--accent-teal)" : "transparent"
                }}
                onClick={() => toggleLessonComplete(activeLesson.id, activeCourse.id)}
              >
                <CheckCircle2 size={16} style={{ color: isCompleted ? "var(--accent-teal)" : "inherit" }} />
                <span>{isCompleted ? "Concluída!" : "Concluir Aula"}</span>
              </button>
            </div>
          </div>

          {/* Tabs header */}
          <div className="tabs-header-container" style={{ display: "flex", gap: "0.5rem", borderBottom: "1px solid var(--border-color)", marginBottom: "1.5rem", overflowX: "auto" }}>
            <button 
              className={`tab-btn ${activeTab === "topics" ? "active" : ""}`}
              onClick={() => setActiveTab("topics")}
              style={{
                background: "none",
                border: "none",
                borderBottom: activeTab === "topics" ? "2px solid var(--accent-indigo)" : "2px solid transparent",
                color: activeTab === "topics" ? "var(--text-primary)" : "var(--text-secondary)",
                padding: "0.75rem 1rem",
                fontWeight: "700",
                fontSize: "0.9rem",
                cursor: "pointer",
                transition: "all var(--transition-fast) ease",
                whiteSpace: "nowrap"
              }}
            >
              📝 Tópicos
            </button>
            <button 
              className={`tab-btn ${activeTab === "materials" ? "active" : ""}`}
              onClick={() => setActiveTab("materials")}
              style={{
                background: "none",
                border: "none",
                borderBottom: activeTab === "materials" ? "2px solid var(--accent-indigo)" : "2px solid transparent",
                color: activeTab === "materials" ? "var(--text-primary)" : "var(--text-secondary)",
                padding: "0.75rem 1rem",
                fontWeight: "700",
                fontSize: "0.9rem",
                cursor: "pointer",
                transition: "all var(--transition-fast) ease",
                whiteSpace: "nowrap"
              }}
            >
              📁 Materiais
            </button>
            <button 
              className={`tab-btn ${activeTab === "qa" ? "active" : ""}`}
              onClick={() => setActiveTab("qa")}
              style={{
                background: "none",
                border: "none",
                borderBottom: activeTab === "qa" ? "2px solid var(--accent-indigo)" : "2px solid transparent",
                color: activeTab === "qa" ? "var(--text-primary)" : "var(--text-secondary)",
                padding: "0.75rem 1rem",
                fontWeight: "700",
                fontSize: "0.9rem",
                cursor: "pointer",
                transition: "all var(--transition-fast) ease",
                whiteSpace: "nowrap"
              }}
            >
              🙋 Fórum
            </button>
            <button 
              className={`tab-btn ${activeTab === "sol-ia" ? "active" : ""}`}
              onClick={openSolTab}
              style={{
                background: "none",
                border: "none",
                borderBottom: activeTab === "sol-ia" ? "2px solid var(--accent-teal)" : "2px solid transparent",
                color: activeTab === "sol-ia" ? "var(--accent-teal)" : "var(--text-secondary)",
                padding: "0.75rem 1rem",
                fontWeight: "700",
                fontSize: "0.9rem",
                cursor: "pointer",
                transition: "all var(--transition-fast) ease",
                whiteSpace: "nowrap",
                display: "flex",
                alignItems: "center",
                gap: "0.4rem"
              }}
            >
              <span style={{ fontSize: "1.1rem" }}>✨</span> Sol IA
            </button>
          </div>

          {/* Tab Panel Content Container */}
          <div className="glass-panel" style={{ padding: "1.5rem", marginBottom: "2rem" }}>
            {activeTab === "topics" && (
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                {activeLesson.assuntos && activeLesson.assuntos.length > 0 ? (
                  activeLesson.assuntos.map((tag, idx) => (
                    <span 
                      key={idx}
                      style={{ 
                        padding: "0.3rem 0.75rem", 
                        background: "rgba(210, 177, 46, 0.1)", 
                        border: "1px solid rgba(210, 177, 46, 0.2)", 
                        borderRadius: "20px",
                        fontSize: "0.8rem",
                        color: "var(--text-primary)"
                      }}
                    >
                      {tag}
                    </span>
                  ))
                ) : (
                  <p style={{ color: "var(--text-secondary)", fontSize: "0.85rem", margin: 0 }}>Nenhum assunto marcado.</p>
                )}
              </div>
            )}

            {activeTab === "materials" && (
              <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                {activeLesson.materials && activeLesson.materials.length > 0 ? (
                  activeLesson.materials.map((file, idx) => (
                    <div 
                      key={idx}
                      style={{ padding: "0.75rem", display: "flex", justifyContent: "space-between", alignItems: "center", background: "rgba(0,0,0,0.15)", borderRadius: "8px" }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                        <FileText size={18} style={{ color: "var(--accent-indigo)" }} />
                        <span style={{ fontSize: "0.85rem" }}>{file}</span>
                      </div>
                      <button 
                        className="btn btn-secondary" 
                        style={{ padding: "0.2rem 0.5rem", fontSize: "0.75rem" }}
                        onClick={() => notify(`Demonstração: "${file}" não está disponível para download.`)}
                      >
                        Baixar PDF
                      </button>
                    </div>
                  ))
                ) : (
                  <p style={{ color: "var(--text-secondary)", fontSize: "0.85rem", margin: 0 }}>Não há arquivos para download nesta aula.</p>
                )}
              </div>
            )}

            {activeTab === "qa" && (
              <div>
                <form onSubmit={handleAskQuestion} style={{ display: "flex", gap: "0.75rem", marginBottom: "1.5rem" }}>
                  <textarea 
                    className="form-control" 
                    placeholder="Escreva sua dúvida musical aqui para o professor responder..." 
                    value={questionInput}
                    onChange={(e) => setQuestionInput(e.target.value)}
                    style={{ flex: 1, minHeight: "60px", resize: "vertical" }}
                  />
                  <button className="btn btn-primary" style={{ padding: "0 1.25rem", display: "flex", alignItems: "center", justifyContent: "center" }} aria-label="Enviar pergunta">
                    <Send size={18} />
                  </button>
                </form>

                <h4 style={{ fontSize: "1rem", marginBottom: "0.75rem", fontWeight: "600", borderBottom: "1px solid var(--border-color)", paddingBottom: "0.5rem" }}>
                  Dúvidas dos Alunos
                </h4>

                <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                  {qaThreads[activeLesson.id] && qaThreads[activeLesson.id].length > 0 ? (
                    qaThreads[activeLesson.id].map((thread, idx) => (
                      <div key={idx} style={{ padding: "1rem", background: "rgba(255,255,255,0.02)", borderRadius: "8px", border: "1px solid var(--border-color)" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.5rem" }}>
                          <div style={{ width: "24px", height: "24px", borderRadius: "50%", background: "var(--accent-indigo)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.7rem", fontWeight: "bold" }}>
                            {thread.author.charAt(0)}
                          </div>
                          <strong style={{ fontSize: "0.85rem" }}>{thread.author}</strong>
                        </div>
                        <p style={{ fontSize: "0.9rem", paddingLeft: "1.75rem", margin: 0 }}>{thread.question}</p>
                        
                        {thread.answer ? (
                          <div style={{ marginTop: "0.75rem", paddingLeft: "1.75rem", borderLeft: "2px solid var(--accent-teal)" }}>
                            <span style={{ fontSize: "0.75rem", color: "var(--accent-teal)", fontWeight: "bold" }}>✓ RESPOSTA DO SUPORTE MUSIXE:</span>
                            <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", marginTop: "0.25rem", margin: 0 }}>{thread.answer}</p>
                          </div>
                        ) : (
                          <p style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginTop: "0.5rem", paddingLeft: "1.75rem", fontStyle: "italic", margin: 0 }}>
                            Aguardando resposta do professor...
                          </p>
                        )}
                      </div>
                    ))
                  ) : (
                    <p style={{ color: "var(--text-secondary)", fontSize: "0.85rem", fontStyle: "italic", margin: 0 }}>
                      Nenhuma dúvida postada para esta aula ainda. Caso tenha dúvidas, escreva no formulário acima!
                    </p>
                  )}
                </div>
              </div>
            )}

            {activeTab === "sol-ia" && (
              <div className="sol-ia-panel" style={{ display: "flex", flexDirection: "column", height: "500px", animation: "fadeIn 0.3s forwards" }}>
                <div ref={solListRef} className="sol-messages" style={{ flex: 1, overflowY: "auto", padding: "1.5rem", background: "rgba(0,0,0,0.2)", borderRadius: "12px", border: "1px solid rgba(20, 184, 166, 0.2)", marginBottom: "1rem", display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                  {solMessages.map((msg, idx) => (
                    <div key={idx} style={{ display: "flex", gap: "1rem", alignSelf: msg.role === "user" ? "flex-end" : "flex-start", maxWidth: "85%" }}>
                      {msg.role === "model" && (
                        <div style={{ width: "40px", height: "40px", borderRadius: "50%", background: "var(--bg-card)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, boxShadow: "0 0 15px rgba(20, 184, 166, 0.4)", overflow: "hidden", border: "1px solid var(--accent-teal)" }}>
                          <img src="/images/Sol.png" alt="Sol IA" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                        </div>
                      )}
                      <div style={{ 
                        background: msg.role === "user" ? "var(--accent-indigo)" : "rgba(255,255,255,0.05)", 
                        padding: "1rem 1.25rem", 
                        borderRadius: "16px", 
                        borderTopLeftRadius: msg.role === "model" ? "4px" : "16px",
                        borderBottomRightRadius: msg.role === "user" ? "4px" : "16px",
                        border: msg.role === "model" ? "1px solid rgba(255,255,255,0.05)" : "none",
                        color: msg.role === "user" ? "#fff" : "var(--text-primary)"
                      }}>
                        <p style={{ margin: 0, fontSize: "0.95rem", lineHeight: "1.5", whiteSpace: "pre-wrap" }}>
                          {renderBold(msg.text)}
                        </p>
                      </div>
                    </div>
                  ))}
                  {isSolTyping && (
                    <div style={{ display: "flex", gap: "1rem", alignSelf: "flex-start" }}>
                      <div style={{ width: "40px", height: "40px", borderRadius: "50%", background: "var(--bg-card)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, overflow: "hidden", border: "1px solid var(--accent-teal)" }}>
                        <img src="/images/Sol.png" alt="Sol IA" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                      </div>
                      <div style={{ background: "rgba(255,255,255,0.05)", padding: "1rem 1.25rem", borderRadius: "16px", borderTopLeftRadius: "4px", display: "flex", alignItems: "center" }}>
                        <Loader2 size={18} className="spin-animation" style={{ color: "var(--accent-teal)" }} />
                        <span style={{ fontSize: "0.85rem", color: "var(--text-secondary)", marginLeft: "0.5rem" }}>Sol está digitando...</span>
                      </div>
                    </div>
                  )}
                </div>
                <form onSubmit={handleSendSolMessage} style={{ display: "flex", gap: "0.75rem" }}>
                  <input 
                    type="text" 
                    className="form-control" 
                    placeholder="Pergunte à Sol sobre a aula..." 
                    value={solInput}
                    onChange={(e) => setSolInput(e.target.value)}
                    disabled={isSolTyping || !solChatSession}
                    style={{ flex: 1, borderRadius: "24px", padding: "0.8rem 1.25rem", background: "rgba(0,0,0,0.3)" }}
                  />
                  <button type="submit" disabled={isSolTyping || !solInput.trim()} className="btn btn-primary" style={{ borderRadius: "50%", width: "46px", height: "46px", padding: 0, display: "flex", alignItems: "center", justifyContent: "center", background: "linear-gradient(135deg, var(--accent-teal), var(--accent-indigo))", border: "none", opacity: (!solInput.trim() || isSolTyping) ? 0.5 : 1 }} aria-label="Enviar para Sol IA">
                    <Send size={18} />
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>

        {/* Right Sidebar Column */}
        <div className={`lesson-sidebar ${sidebarOpen ? "" : "collapsed"}`}>
          {/* Private Notes Panel */}
          <div>
            <h3 style={{ fontSize: "1.1rem", marginBottom: "0.75rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <span>✍️</span> Minhas Anotações
            </h3>
            <div className="glass-panel" style={{ padding: "1rem" }}>
              <textarea 
                className="form-control" 
                placeholder="Suas anotações privadas são salvas automaticamente..."
                value={noteInput}
                onChange={handleNoteSave}
                style={{ minHeight: "100px", fontSize: "0.85rem", background: "rgba(0,0,0,0.15)" }}
              />
              <span style={{ fontSize: "0.7rem", color: "var(--text-muted)", marginTop: "0.5rem", display: "block", textAlign: "right" }}>
                Auto-salvo localmente.
              </span>
            </div>
          </div>

          {/* Playlist / Grouped Modules Hierarchy */}
          <div>
            <h3 style={{ fontSize: "1.1rem", marginBottom: "0.75rem" }}>Índice do Curso</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              {modules.map((mod) => {
                const isOpen = expandedModules[mod.id];
                return (
                  <div key={mod.id} className="glass-panel" style={{ padding: 0, overflow: "hidden" }}>
                    <div 
                      onClick={() => toggleModule(mod.id)}
                      style={{ 
                        padding: "0.75rem 1rem", 
                        display: "flex", 
                        justifyContent: "space-between", 
                        alignItems: "center", 
                        cursor: "pointer",
                        background: "rgba(255,255,255,0.02)",
                        fontWeight: "700",
                        fontSize: "0.85rem"
                      }}
                    >
                      <span>{mod.title}</span>
                      {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </div>

                    {isOpen && (
                      <div style={{ borderTop: "1px solid var(--border-color)" }}>
                        {mod.lessons.map((lesson) => {
                          const isActive = lesson.id === activeLesson.id;
                          const isLessonDone = completedLessons.includes(lesson.id);
                          // Absolute index calculation in original lessons
                          const globalIdx = activeCourse.lessons.findIndex(l => l.id === lesson.id);
                          
                          return (
                            <div 
                              key={lesson.id} 
                              className={`playlist-item ${isActive ? "active" : ""}`}
                              onClick={() => {
                                if (!isActive) navigate(`/aula/${lesson.id}`);
                              }}
                              style={{ borderBottom: "1px solid rgba(255,255,255,0.01)" }}
                            >
                              {isLessonDone ? (
                                <CheckCircle2 size={15} style={{ color: "var(--accent-teal)" }} />
                              ) : (
                                <div style={{ width: "15px", height: "15px", borderRadius: "50%", border: "1px solid var(--text-muted)" }} />
                              )}
                              <div style={{ flex: 1 }}>
                                <p style={{ fontSize: "0.8rem", fontWeight: isActive ? "700" : "500", color: isActive ? "var(--text-primary)" : "var(--text-secondary)", margin: 0 }}>
                                  Aula {globalIdx + 1}: {lesson.title}
                                </p>
                                <span style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}>{lesson.duration}</span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Aula;

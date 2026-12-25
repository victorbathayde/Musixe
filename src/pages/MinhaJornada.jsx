import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Share2, CreditCard } from "lucide-react";
import { AppContext } from "../context/AppContext";
import { mockCourses } from "../data/mockData";
import { copyText } from "../utils/clipboard";

export const MinhaJornada = () => {
  const navigate = useNavigate();
  const {
    userStats,
    updateProfile,
    notify,
    completedLessons,
    favorites,
    annotations
  } = useContext(AppContext);

  // Initialize with 'progresso' to match the wireframe specification
  const [activeSection, setActiveSection] = useState("progresso");

  // Form State
  const [profileName, setProfileName] = useState(userStats.name);
  const [profileEmail, setProfileEmail] = useState(userStats.email);
  const [selectedInst, setSelectedInst] = useState(userStats.favoriteInstrument);

  const handleSaveProfile = (e) => {
    e.preventDefault();
    updateProfile({
      name: profileName.trim() || userStats.name,
      email: profileEmail,
      favoriteInstrument: selectedInst
    });
    notify("Preferências salvas!");
  };

  const handleCopyReferral = async () => {
    const copied = await copyText("https://musixe.com/ref/victor5400");
    notify(copied ? "Link copiado!" : "Não foi possível copiar. Selecione o link e copie manualmente.");
  };

  // Find all lessons that are favorited
  const favoritedLessonsList = [];
  mockCourses.forEach(course => {
    course.lessons.forEach(lesson => {
      if (favorites.includes(lesson.id)) {
        favoritedLessonsList.push({
          ...lesson,
          courseTitle: course.title
        });
      }
    });
  });

  return (
    <div style={{ animation: "fadeIn 0.3s forwards" }}>
      <div style={{ marginBottom: "2rem" }}>
        <h1 style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>Minha Jornada</h1>
        <p style={{ color: "var(--text-secondary)" }}>
          Acompanhe seu desempenho acadêmico, revise materiais de aula e personalize suas preferências.
        </p>
      </div>

      <div className="journey-layout">
        {/* Navigation list matching sitemap exactly */}
        <nav className="journey-sidebar-nav" aria-label="Navegação da jornada do usuário">
          <button 
            className={`journey-nav-btn ${activeSection === "progresso" ? "active" : ""}`}
            onClick={() => setActiveSection("progresso")}
          >
            Progresso
          </button>
          <button 
            className={`journey-nav-btn ${activeSection === "favoritos" ? "active" : ""}`}
            onClick={() => setActiveSection("favoritos")}
          >
            Favoritos ({favoritedLessonsList.length})
          </button>
          <button 
            className={`journey-nav-btn ${activeSection === "anotacoes" ? "active" : ""}`}
            onClick={() => setActiveSection("anotacoes")}
          >
            Anotações
          </button>
          <button 
            className={`journey-nav-btn ${activeSection === "certificados" ? "active" : ""}`}
            onClick={() => setActiveSection("certificados")}
          >
            Certificados ({userStats.certificates.length})
          </button>
          <button 
            className={`journey-nav-btn ${activeSection === "conquistas" ? "active" : ""}`}
            onClick={() => setActiveSection("conquistas")}
          >
            Conquistas
          </button>
          <button 
            className={`journey-nav-btn ${activeSection === "indicacoes" ? "active" : ""}`}
            onClick={() => setActiveSection("indicacoes")}
          >
            Indicações
          </button>
          <button 
            className={`journey-nav-btn ${activeSection === "assinatura" ? "active" : ""}`}
            onClick={() => setActiveSection("assinatura")}
          >
            Assinatura
          </button>
          <button 
            className={`journey-nav-btn ${activeSection === "configuracoes" ? "active" : ""}`}
            onClick={() => setActiveSection("configuracoes")}
          >
            Configurações
          </button>
        </nav>

        {/* Content Area */}
        <div className="glass-panel" style={{ padding: "2rem", minHeight: "400px" }}>
          
          {/* TAB: Progresso */}
          {activeSection === "progresso" && (
            <div>
              <h2 style={{ fontSize: "1.4rem", marginBottom: "1.5rem", borderBottom: "1px solid var(--border-color)", paddingBottom: "0.5rem" }}>
                Meu Progresso de Estudo
              </h2>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1.5rem", marginBottom: "2rem" }}>
                <div style={{ padding: "1.25rem", background: "var(--bg-trans-white-2)", border: "1px solid var(--border-color)", borderRadius: "12px" }}>
                  <span style={{ fontSize: "0.75rem", color: "var(--text-muted)", fontWeight: "bold", textTransform: "uppercase" }}>Pontos de Prática</span>
                  <p style={{ fontSize: "1.8rem", fontWeight: "800", color: "var(--accent-violet)", marginTop: "0.25rem" }}>
                    {userStats.colcheias} <span style={{ fontSize: "0.9rem", fontWeight: "normal" }}>colcheias</span>
                  </p>
                </div>
                <div style={{ padding: "1.25rem", background: "var(--bg-trans-white-2)", border: "1px solid var(--border-color)", borderRadius: "12px" }}>
                  <span style={{ fontSize: "0.75rem", color: "var(--text-muted)", fontWeight: "bold", textTransform: "uppercase" }}>Ofensiva Diária</span>
                  <p style={{ fontSize: "1.8rem", fontWeight: "800", color: "#f97316", marginTop: "0.25rem" }}>{userStats.activeStreak} dias</p>
                </div>
                <div style={{ padding: "1.25rem", background: "var(--bg-trans-white-2)", border: "1px solid var(--border-color)", borderRadius: "12px" }}>
                  <span style={{ fontSize: "0.75rem", color: "var(--text-muted)", fontWeight: "bold", textTransform: "uppercase" }}>Aulas Praticadas</span>
                  <p style={{ fontSize: "1.8rem", fontWeight: "800", color: "var(--accent-teal)", marginTop: "0.25rem" }}>{completedLessons.length} concluídas</p>
                </div>
              </div>

              <h3 style={{ fontSize: "1.1rem", marginBottom: "1rem" }}>Status de Habilidades</h3>
              <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", lineHeight: "1.6" }}>
                Você está atualmente no nível <strong>{userStats.level}</strong>. Continue concluindo lições nas suas trilhas para aumentar a precisão dos seus treinos de ouvido e agilidade.
              </p>
            </div>
          )}

          {/* TAB: Favoritos */}
          {activeSection === "favoritos" && (
            <div>
              <h2 style={{ fontSize: "1.4rem", marginBottom: "1.5rem", borderBottom: "1px solid var(--border-color)", paddingBottom: "0.5rem" }}>
                Aulas Favoritas
              </h2>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                {favoritedLessonsList.length > 0 ? (
                  favoritedLessonsList.map(lesson => (
                    <div 
                      key={lesson.id} 
                      onClick={() => navigate(`/aula/${lesson.id}`)}
                      style={{ 
                        display: "flex", 
                        justifyContent: "space-between", 
                        alignItems: "center", 
                        padding: "1rem", 
                        background: "var(--bg-trans-white-2)", 
                        border: "1px solid var(--border-color)", 
                        borderRadius: "10px", 
                        cursor: "pointer",
                        transition: "background 0.2s"
                      }}
                      onMouseEnter={e => e.currentTarget.style.background = "var(--bg-trans-white-4)"}
                      onMouseLeave={e => e.currentTarget.style.background = "var(--bg-trans-white-2)"}
                    >
                      <div>
                        <p style={{ fontWeight: "600", fontSize: "0.95rem" }}>{lesson.title}</p>
                        <span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>Curso: {lesson.courseTitle}</span>
                      </div>
                      <span style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>{lesson.duration}</span>
                    </div>
                  ))
                ) : (
                  <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", fontStyle: "italic" }}>
                    Você ainda não favoritou nenhuma aula. Salve-as clicando em "Favoritar Aula" dentro de qualquer aula.
                  </p>
                )}
              </div>
            </div>
          )}

          {/* TAB: Anotações */}
          {activeSection === "anotacoes" && (
            <div>
              <h2 style={{ fontSize: "1.4rem", marginBottom: "1.5rem", borderBottom: "1px solid var(--border-color)", paddingBottom: "0.5rem" }}>
                Caderno de Anotações
              </h2>
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                {Object.keys(annotations).filter(key => annotations[key]).length > 0 ? (
                  Object.keys(annotations).map(key => {
                    if (!annotations[key]) return null;
                    
                    let title = "Anotação de Aula";
                    for (const course of mockCourses) {
                      const lesson = course.lessons.find(l => l.id === key);
                      if (lesson) {
                        title = lesson.title;
                        break;
                      }
                    }

                    return (
                      <div key={key} style={{ padding: "1.25rem", background: "var(--bg-trans-white-2)", border: "1px solid var(--border-color)", borderRadius: "10px" }}>
                        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.5rem" }}>
                          <h4 style={{ fontSize: "0.95rem", fontWeight: "600" }}>{title}</h4>
                          <button 
                            className="btn btn-secondary" 
                            style={{ padding: "0.2rem 0.5rem", fontSize: "0.7rem", borderRadius: "4px" }}
                            onClick={() => navigate(`/aula/${key}`)}
                          >
                            Rever Aula
                          </button>
                        </div>
                        <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", whiteSpace: "pre-wrap" }}>
                          {annotations[key]}
                        </p>
                      </div>
                    );
                  })
                ) : (
                  <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", fontStyle: "italic" }}>
                    Nenhuma anotação criada ainda. Crie anotações na barra lateral enquanto assiste suas aulas.
                  </p>
                )}
              </div>
            </div>
          )}

          {/* TAB: Certificados */}
          {activeSection === "certificados" && (
            <div>
              <h2 style={{ fontSize: "1.4rem", marginBottom: "1.5rem", borderBottom: "1px solid var(--border-color)", paddingBottom: "0.5rem" }}>
                Certificados de Conclusão
              </h2>
              {userStats.certificates.length > 0 ? (
                userStats.certificates.map(cert => (
                  <div key={cert.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "1.25rem", background: "var(--accent-teal-trans-10)", border: "1px solid var(--accent-teal-trans-15)", borderRadius: "12px", marginBottom: "1rem" }}>
                    <div>
                      <p style={{ fontWeight: "700", fontSize: "1rem", color: "var(--text-primary)" }}>{cert.courseTitle}</p>
                      <span style={{ fontSize: "0.75rem", color: "var(--text-secondary)" }}>Emitido em {cert.date} • Carga horária: {cert.duration}</span>
                    </div>
                    <button 
                      className="btn btn-secondary"
                      style={{ fontSize: "0.8rem", borderColor: "var(--accent-teal)", color: "var(--accent-teal)" }}
                      onClick={() => notify("Demonstração: o download do certificado não está disponível.")}
                    >
                      Baixar PDF
                    </button>
                  </div>
                ))
              ) : (
                <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", fontStyle: "italic" }}>
                  Nenhum certificado disponível. Complete 100% das aulas de um curso para emitir seu certificado.
                </p>
              )}
            </div>
          )}

          {/* TAB: Conquistas */}
          {activeSection === "conquistas" && (
            <div>
              <h2 style={{ fontSize: "1.4rem", marginBottom: "1.5rem", borderBottom: "1px solid var(--border-color)", paddingBottom: "0.5rem" }}>
                Suas Conquistas
              </h2>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: "1rem" }}>
                {userStats.achievements.map(ach => (
                  <div 
                    key={ach.id} 
                    className={`badge-card ${ach.unlocked ? "" : "locked"}`}
                    style={{ background: "var(--bg-trans-white-2)", padding: "1.25rem", borderRadius: "12px", textAlign: "center" }}
                  >
                    <span style={{ fontSize: "2.5rem", display: "block", marginBottom: "0.5rem" }}>{ach.icon}</span>
                    <div>
                      <h4 style={{ fontSize: "0.85rem", fontWeight: "600", color: "var(--text-primary)" }}>{ach.title}</h4>
                      <p style={{ fontSize: "0.75rem", color: "var(--text-secondary)", marginTop: "0.25rem" }}>{ach.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB: Indicações */}
          {activeSection === "indicacoes" && (
            <div>
              <h2 style={{ fontSize: "1.4rem", marginBottom: "1.5rem", borderBottom: "1px solid var(--border-color)", paddingBottom: "0.5rem" }}>
                Programa de Indicações
              </h2>
              <div style={{ textAlign: "center", padding: "1.5rem 0" }}>
                <Share2 size={48} style={{ color: "var(--accent-indigo)", marginBottom: "1rem" }} />
                <h3 style={{ fontSize: "1.2rem", marginBottom: "0.5rem" }}>Compartilhe a Musixe com seus amigos</h3>
                <p style={{ color: "var(--text-secondary)", fontSize: "0.85rem", maxWidth: "450px", margin: "0 auto 1.5rem", lineHeight: "1.6" }}>
                  Envie seu link exclusivo. Cada amigo que se cadastrar garante <strong>500 Colcheias extras</strong> para você subir de posição no ranking!
                </p>

                <div className="glass-panel" style={{ display: "flex", gap: "0.5rem", padding: "0.5rem 1rem", maxWidth: "400px", margin: "0 auto", alignItems: "center" }}>
                  <span style={{ fontSize: "0.8rem", color: "var(--text-secondary)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", flex: 1 }}>
                    https://musixe.com/ref/victor5400
                  </span>
                  <button 
                    className="btn btn-primary" 
                    style={{ padding: "0.3rem 0.8rem", fontSize: "0.75rem" }}
                    onClick={handleCopyReferral}
                  >
                    Copiar
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB: Assinatura */}
          {activeSection === "assinatura" && (
            <div>
              <h2 style={{ fontSize: "1.4rem", marginBottom: "1.5rem", borderBottom: "1px solid var(--border-color)", paddingBottom: "0.5rem" }}>
                Plano de Assinatura
              </h2>
              <div className="glass-panel" style={{ padding: "1.5rem", display: "flex", justifyContent: "space-between", alignItems: "center", borderLeft: "4px solid var(--accent-indigo)", background: "var(--accent-indigo-trans-2)" }}>
                <div>
                  <span style={{ fontSize: "0.75rem", color: "var(--accent-indigo)", fontWeight: "bold", textTransform: "uppercase" }}>Plano Atual</span>
                  <h3 style={{ fontSize: "1.3rem", fontWeight: "800", color: "var(--text-primary)", marginTop: "0.25rem" }}>Musixe Pro (Anual)</h3>
                  <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)", marginTop: "0.5rem" }}>
                    Próxima renovação em 14 de Novembro de 2026 via Cartão de Crédito
                  </p>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <CreditCard size={20} style={{ color: "var(--accent-teal)" }} />
                  <span style={{ color: "var(--accent-teal)", fontWeight: "bold", fontSize: "0.85rem" }}>ATIVO</span>
                </div>
              </div>
            </div>
          )}

          {/* TAB: Configurações */}
          {activeSection === "configuracoes" && (
            <div>
              <h2 style={{ fontSize: "1.4rem", marginBottom: "1.5rem", borderBottom: "1px solid var(--border-color)", paddingBottom: "0.5rem" }}>
                Configurações da Conta
              </h2>
              <form onSubmit={handleSaveProfile}>
                <div className="form-group">
                  <label htmlFor="user-name-input">Nome Completo</label>
                  <input 
                    type="text" 
                    id="user-name-input"
                    className="form-control" 
                    value={profileName}
                    onChange={(e) => setProfileName(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="user-email-input">E-mail de Cadastro</label>
                  <input 
                    type="email" 
                    id="user-email-input"
                    className="form-control" 
                    value={profileEmail}
                    onChange={(e) => setProfileEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="user-instrument-select">Instrumento Favorito</label>
                  <select 
                    id="user-instrument-select"
                    className="form-control"
                    value={selectedInst}
                    onChange={(e) => setSelectedInst(e.target.value)}
                  >
                    <option value="Guitarra">Guitarra</option>
                    <option value="Violão">Violão</option>
                    <option value="Teclado">Teclado</option>
                    <option value="Bateria">Bateria</option>
                    <option value="Voz">Voz</option>
                  </select>
                </div>

                <button type="submit" className="btn btn-primary" style={{ marginTop: "1rem" }}>
                  Salvar Preferências
                </button>
              </form>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
export default MinhaJornada;

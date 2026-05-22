import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { BarChart3, Award, FileDown, CheckCircle2 } from "lucide-react";
import { AppContext } from "../../context/AppContext";
import { mockCourses } from "../../data/mockData";

export const Progresso = () => {
  const { userStats, completedLessons } = useContext(AppContext);
  const navigate = useNavigate();

  return (
    <div style={{ animation: "fadeIn 0.3s forwards" }}>
      <div style={{ marginBottom: "2rem" }}>
        <h1 style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>Meu Progresso de Estudos</h1>
        <p style={{ color: "var(--text-secondary)" }}>
          Acompanhe suas estatísticas de aprendizado, carga horária concluída e baixe seus certificados oficiais.
        </p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1.5fr", gap: "2rem" }}>
        {/* Statistics panel */}
        <div>
          <h2 style={{ fontSize: "1.4rem", marginBottom: "1.25rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <BarChart3 size={20} style={{ color: "var(--accent-indigo)" }} /> Estatísticas Gerais
          </h2>
          
          <div className="glass-panel" style={{ padding: "1.5rem", display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid var(--border-color)", paddingBottom: "0.75rem" }}>
              <span style={{ color: "var(--text-secondary)" }}>Nível de Perfil:</span>
              <strong style={{ color: "var(--accent-teal)" }}>{userStats.level}</strong>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid var(--border-color)", paddingBottom: "0.75rem" }}>
              <span style={{ color: "var(--text-secondary)" }}>Aulas Assistidas:</span>
              <strong>{completedLessons.length} aulas</strong>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid var(--border-color)", paddingBottom: "0.75rem" }}>
              <span style={{ color: "var(--text-secondary)" }}>Dias Consecutivos (Streak):</span>
              <strong style={{ color: "#f97316" }}>{userStats.activeStreak} dias</strong>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid var(--border-color)", paddingBottom: "0.75rem" }}>
              <span style={{ color: "var(--text-secondary)" }}>Saldo de Colcheias:</span>
              <strong style={{ color: "var(--accent-violet)" }}>{userStats.colcheias} pts</strong>
            </div>
          </div>
        </div>

        {/* Certificates panel */}
        <div>
          <h2 style={{ fontSize: "1.4rem", marginBottom: "1.25rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <Award size={20} style={{ color: "var(--accent-teal)" }} /> Certificados Conquistados
          </h2>
          
          <div className="glass-panel" style={{ padding: "1.5rem" }}>
            {userStats.certificates && userStats.certificates.length > 0 ? (
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                {userStats.certificates.map(cert => (
                  <div 
                    key={cert.id}
                    style={{ 
                      padding: "1rem", 
                      background: "rgba(255,255,255,0.02)", 
                      border: "1px solid var(--border-color)", 
                      borderRadius: "12px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between"
                    }}
                  >
                    <div>
                      <h4 style={{ fontSize: "0.95rem", fontWeight: "600", color: "var(--text-primary)" }}>
                        {cert.courseTitle}
                      </h4>
                      <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)", marginTop: "0.25rem" }}>
                        Concluído em {cert.date} • Duração: {cert.duration}
                      </p>
                    </div>
                    <button 
                      className="btn btn-secondary" 
                      style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.8rem", padding: "0.4rem 0.8rem" }}
                      onClick={() => alert(`Gerando PDF do certificado para: ${cert.courseTitle}`)}
                    >
                      <FileDown size={14} /> PDF
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div style={{ textAlign: "center", color: "var(--text-secondary)", padding: "1.5rem" }}>
                <p>Nenhum certificado disponível ainda. Conclua 100% das lições de um curso para desbloquear.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
export default Progresso;

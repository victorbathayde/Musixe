import { useContext } from "react";
import { Users, Award, Shield } from "lucide-react";
import { AppContext } from "../../context/AppContext";

export const Comunidade = () => {
  const { notify } = useContext(AppContext);

  return (
    <div style={{ animation: "fadeIn 0.3s forwards" }}>
      <div style={{ marginBottom: "2.5rem" }}>
        <h1 style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>Comunidade de Músicos</h1>
        <p style={{ color: "var(--text-secondary)" }}>
          Conecte-se com milhares de alunos, tire dúvidas com monitores, compartilhe seus vídeos tocando e faça parcerias musicais.
        </p>
      </div>

      <div className="split-grid" style={{ "--cols": "1.5fr 1fr" }}>
        {/* Main invitation column */}
        <div className="glass-panel" style={{ padding: "2.5rem", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center" }}>
          <div style={{ 
            width: "72px", 
            height: "72px", 
            borderRadius: "50%", 
            background: "var(--accent-indigo-trans-12)", 
            display: "flex", 
            alignItems: "center", 
            justifyContent: "center",
            color: "var(--accent-indigo)",
            fontSize: "2.5rem",
            marginBottom: "1.5rem"
          }}>
            💬
          </div>
          <h2 style={{ fontSize: "1.8rem", marginBottom: "1rem" }}>Nosso Servidor no Discord</h2>
          <p style={{ color: "var(--text-secondary)", maxWidth: "500px", marginBottom: "2rem", lineHeight: "1.6" }}>
            Participe do nosso servidor oficial para interagir em tempo real, participar de jam sessions semanais e receber feedbacks diretos dos nossos professores.
          </p>
          <a 
            href="https://discord.gg/musixe-mock" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="btn btn-primary"
            style={{ padding: "0.8rem 2rem", textDecoration: "none" }}
            onClick={(e) => { e.preventDefault(); notify("Demonstração: o servidor do Discord ainda não existe."); }}
          >
            Entrar no Discord Oficial
          </a>
        </div>

        {/* Info rules column */}
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <div className="glass-panel" style={{ padding: "1.25rem", display: "flex", gap: "1rem" }}>
            <Users size={24} style={{ color: "var(--accent-teal)", flexShrink: 0 }} />
            <div>
              <h4 style={{ fontSize: "0.95rem", fontWeight: "600", marginBottom: "0.25rem" }}>Grupos de Estudos</h4>
              <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>
                Canais separados por instrumento para você compartilhar cronogramas e tirar dúvidas comuns.
              </p>
            </div>
          </div>

          <div className="glass-panel" style={{ padding: "1.25rem", display: "flex", gap: "1rem" }}>
            <Award size={24} style={{ color: "var(--accent-violet)", flexShrink: 0 }} />
            <div>
              <h4 style={{ fontSize: "0.95rem", fontWeight: "600", marginBottom: "0.25rem" }}>Desafios Mensais</h4>
              <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>
                Grave um vídeo tocando o tema do mês para concorrer a colcheias extras e prêmios.
              </p>
            </div>
          </div>

          <div className="glass-panel" style={{ padding: "1.25rem", display: "flex", gap: "1rem" }}>
            <Shield size={24} style={{ color: "var(--accent-rose)", flexShrink: 0 }} />
            <div>
              <h4 style={{ fontSize: "0.95rem", fontWeight: "600", marginBottom: "0.25rem" }}>Ambiente Seguro</h4>
              <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>
                Moderação ativa constante para garantir conversas construtivas, respeitosas e motivadoras.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Comunidade;

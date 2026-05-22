import React from "react";
import { useNavigate } from "react-router-dom";
import { Trophy, Compass, Star } from "lucide-react";

export const Trilhas = () => {
  const navigate = useNavigate();

  const paths = [
    {
      id: "iniciante",
      title: "Trilha Iniciante: Primeiros Acordes",
      desc: "Ideal para quem nunca tocou ou está começando do absoluto zero. Aprenda postura, digitação básica, acordes maiores/menores e levadas rítmicas fundamentais.",
      count: "15 Cursos • 60 Aulas",
      duration: "~12 horas",
      level: "iniciante",
      color: "var(--accent-teal)"
    },
    {
      id: "intermediario",
      title: "Trilha Intermediária: Prática & Fluência",
      desc: "Para quem já domina o básico e quer ganhar agilidade. Foco em escalas (pentatônica, maior, menor), pestanas complexas, introdução à harmonia funcional e solos simples.",
      count: "22 Cursos • 95 Aulas",
      duration: "~25 horas",
      level: "intermediario",
      color: "var(--accent-indigo)"
    },
    {
      id: "avancado",
      title: "Trilha Avançada: Improvisação & Virtuosismo",
      desc: "Destinada a músicos experientes. Explore técnicas avançadas (sweep picking, tapping vocal, modos gregos), harmonia sofisticada, improvisação livre e performance profissional.",
      count: "18 Cursos • 80 Aulas",
      duration: "~30 horas",
      level: "avancado",
      color: "var(--accent-violet)"
    }
  ];

  return (
    <div style={{ animation: "fadeIn 0.3s forwards" }}>
      <div style={{ marginBottom: "2.5rem" }}>
        <h1 style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>Trilhas de Aprendizado</h1>
        <p style={{ color: "var(--text-secondary)" }}>
          Nossas trilhas oferecem uma progressão passo a passo projetada pedagogicamente para garantir sua evolução técnica sem lacunas de conhecimento.
        </p>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
        {paths.map(path => (
          <div 
            key={path.id}
            className="glass-panel trilha-card"
          >
            {/* Visual indicator badge icon */}
            <div style={{ flexShrink: 0 }}>
              <img 
                src={`/images/trilhas/${path.id}.png`} 
                alt={path.title}
                style={{ 
                  width: "140px", 
                  height: "140px", 
                  borderRadius: "16px", 
                  objectFit: "cover",
                  border: `1px solid rgba(255,255,255,0.1)`,
                  boxShadow: `0 12px 30px rgba(0,0,0,0.5)`,
                  filter: "grayscale(100%) contrast(1.1)"
                }} 
              />
            </div>

            {/* Path description info */}
            <div>
              <span className={`badge badge-${path.level}`} style={{ marginBottom: "0.5rem" }}>
                Nível {path.level}
              </span>
              <h3 style={{ fontSize: "1.4rem", marginBottom: "0.5rem" }}>{path.title}</h3>
              <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)", marginBottom: "0.75rem" }}>
                {path.desc}
              </p>
              <div style={{ display: "flex", gap: "1.5rem", fontSize: "0.8rem", color: "var(--text-muted)", fontWeight: "600" }}>
                <span>{path.count}</span>
                <span>•</span>
                <span>Tempo estimado: {path.duration}</span>
              </div>
            </div>

            {/* Action button */}
            <div style={{ textAlign: "right" }}>
              <button 
                className="btn btn-primary"
                onClick={() => navigate(`/aprender/instrumentos`)}
                style={{ width: "100%" }}
              >
                Ver Trilha
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
export default Trilhas;

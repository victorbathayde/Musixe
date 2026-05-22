import React from "react";
import { Link } from "react-router-dom";
import { Guitar, Music, Disc } from "lucide-react";

export const Instrumentos = () => {
  const instruments = [
    { id: "guitarra", name: "Guitarra", icon: "🎸", count: "12 Cursos", desc: "Do rock clássico ao jazz contemporâneo. Domine improvisação e solos." },
    { id: "violao", name: "Violão", icon: "🪕", count: "8 Cursos", desc: "Aprenda levadas de MPB, pop, dedilhados clássicos e sertanejo." },
    { id: "teclado", name: "Teclado", icon: "🎹", count: "10 Cursos", desc: "Teoria prática, leitura, harmonias sofisticadas e piano popular." },
    { id: "bateria", name: "Bateria", icon: "🥁", count: "6 Cursos", desc: "Coordenação motora, rítmica precisa e condução de grooves." },
    { id: "voz", name: "Voz", icon: "🎤", count: "9 Cursos", desc: "Fisiologia da voz, afinação, belting, ressonâncias e interpretação." },
    { id: "luthieria", name: "Luthieria", icon: "🛠️", count: "3 Cursos", desc: "Aprenda a regular, consertar e construir seus próprios instrumentos." },
    { id: "audio", name: "Áudio & Produção", icon: "🎧", count: "5 Cursos", desc: "Gravação, mixagem, masterização e produção musical." },
    { id: "teoria", name: "Teoria Musical", icon: "🎼", count: "7 Cursos", desc: "Leitura de partitura, harmonia funcional e percepção." }
  ];

  return (
    <div style={{ animation: "fadeIn 0.3s forwards" }}>
      <div style={{ marginBottom: "2.5rem" }}>
        <h1 style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>Catálogo de Categorias</h1>
        <p style={{ color: "var(--text-secondary)" }}>
          Explore todas as nossas escolas. Escolha uma área de interesse para visualizar os cursos, trilhas especializadas e técnicas disponíveis.
        </p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.5rem" }}>
        {instruments.map(inst => (
          <Link 
            key={inst.id} 
            to={`/aprender/instrumentos/${inst.id}`} 
            className="glass-panel"
            style={{ 
              padding: "2rem", 
              textDecoration: "none", 
              color: "inherit",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              transition: "all 0.2s ease"
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = "translateY(-4px)";
              e.currentTarget.style.borderColor = "var(--accent-indigo)";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = "none";
              e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.08)";
            }}
          >
            <span style={{ fontSize: "3.5rem", marginBottom: "1rem", filter: "drop-shadow(0 0 10px rgba(210, 177, 46,0.3))" }}>
              {inst.icon}
            </span>
            <h3 style={{ fontSize: "1.3rem", marginBottom: "0.5rem" }}>{inst.name}</h3>
            <span 
              className="badge" 
              style={{ 
                background: "var(--accent-indigo-trans-12)", 
                color: "var(--accent-indigo)", 
                fontSize: "0.75rem", 
                marginBottom: "1rem" 
              }}
            >
              {inst.count}
            </span>
            <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>
              {inst.desc}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
};
export default Instrumentos;

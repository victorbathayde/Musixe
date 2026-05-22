import React from "react";
import { Link } from "react-router-dom";
import { Activity, Disc, Layers, Sliders } from "lucide-react";

export const FerramentasList = () => {
  const tools = [
    {
      id: "afinador",
      title: "Afinador Cromático",
      desc: "Afine seu instrumento em tempo real usando o microfone do dispositivo. Algoritmo de autocorrelação preciso para guitarra, violão, contrabaixo e violino.",
      icon: "🎙️",
      link: "/ferramentas/afinador",
      color: "var(--accent-rose)"
    },
    {
      id: "metronomo",
      title: "Metrônomo Profissional",
      desc: "Treine seu tempo rítmico de forma precisa com assinaturas de tempo ajustáveis, tap tempo dinâmico e osciladores Web Audio estáveis.",
      icon: "⏱️",
      link: "/ferramentas/metronomo",
      color: "var(--accent-indigo)"
    },
    {
      id: "campos-harmonicos",
      title: "Campos Harmônicos",
      desc: "Explore a sonoridade dos acordes dentro de tonalidades maiores e menores. Visualize graus de escalas, funções harmônicas e ouça os acordes sintetizados.",
      icon: "🎼",
      link: "/ferramentas/campos-harmonicos",
      color: "var(--accent-teal)"
    },
    {
      id: "acordes",
      title: "Criador de Acordes",
      desc: "Monte formas de acordes diretamente em um braço de guitarra virtual. Descubra notas, intervalos e ouça o dedilhado simulado com som polifônico.",
      icon: "🎸",
      link: "/ferramentas/acordes",
      color: "var(--accent-violet)"
    }
  ];

  return (
    <div style={{ animation: "fadeIn 0.3s forwards" }}>
      <div style={{ marginBottom: "2.5rem" }}>
        <h1 style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>Laboratório de Ferramentas</h1>
        <p style={{ color: "var(--text-secondary)" }}>
          Utilitários interativos de áudio desenvolvidos para dar suporte às suas sessões de estudo diárias. Todos os geradores sonoros operam localmente via Web Audio.
        </p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "2rem" }}>
        {tools.map(tool => (
          <Link 
            key={tool.id} 
            to={tool.link} 
            className="glass-panel"
            style={{ 
              padding: "2rem", 
              textDecoration: "none", 
              color: "inherit",
              display: "flex",
              flexDirection: "column",
              transition: "all 0.2s ease"
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = "translateY(-4px)";
              e.currentTarget.style.borderColor = tool.color;
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = "none";
              e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.08)";
            }}
          >
            <span style={{ fontSize: "2.5rem", marginBottom: "1rem", filter: `drop-shadow(0 0 10px ${tool.color})` }}>
              {tool.icon}
            </span>
            <h3 style={{ fontSize: "1.2rem", marginBottom: "0.5rem" }}>{tool.title}</h3>
            <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", marginBottom: "1.5rem", flex: 1 }}>
              {tool.desc}
            </p>
            <span 
              className="btn btn-outline-accent" 
              style={{ 
                alignSelf: "flex-start", 
                borderColor: tool.color, 
                color: tool.color, 
                padding: "0.4rem 0.8rem", 
                fontSize: "0.8rem" 
              }}
            >
              Abrir Ferramenta
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
};
export default FerramentasList;

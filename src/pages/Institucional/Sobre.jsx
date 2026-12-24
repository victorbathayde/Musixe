import React from "react";
import { Info, ShieldCheck, Heart } from "lucide-react";

export const Sobre = () => {
  return (
    <div style={{ animation: "fadeIn 0.3s forwards", maxWidth: "800px", margin: "0 auto" }}>
      <div style={{ marginBottom: "2.5rem", textAlign: "center" }}>
        <h1 style={{ fontSize: "2.2rem", marginBottom: "0.5rem" }}>Sobre a Musixe</h1>
        <p style={{ color: "var(--text-secondary)" }}>
          Transformando o aprendizado de música através de tecnologia inteligente e metodologia prática moderna.
        </p>
      </div>

      {/* Philosophy */}
      <div className="glass-panel" style={{ padding: "2rem", marginBottom: "2rem", lineHeight: "1.7", color: "var(--text-secondary)" }}>
        <h2 style={{ fontSize: "1.4rem", color: "var(--text-primary)", marginBottom: "1rem" }}>Nossa Filosofia de Ensino</h2>
        <p style={{ marginBottom: "1rem" }}>
          Acreditamos que a música deve ser acessível, divertida e focada na prática imediata. Esqueça métodos tediosos baseados unicamente em leitura teórica por meses antes de tocar seu primeiro acorde.
        </p>
        <p>
          Combinamos ferramentas interativas integradas (metrônomo inteligente, afinador em tempo real, campos harmônicos dinâmicos) com videoaulas diretas ministradas por referências do mercado, para que você aprenda tocando desde o primeiro dia.
        </p>
      </div>

      {/* Pillars Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1.5rem" }}>
        <div className="glass-panel" style={{ padding: "1.5rem", textAlign: "center" }}>
          <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>🚀</div>
          <h3 style={{ fontSize: "1.1rem", marginBottom: "0.5rem" }}>Evolução Rápida</h3>
          <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>
            Cronogramas pedagogicamente testados para acelerar a destreza motora e independência nas mãos.
          </p>
        </div>

        <div className="glass-panel" style={{ padding: "1.5rem", textAlign: "center" }}>
          <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>🛡️</div>
          <h3 style={{ fontSize: "1.1rem", marginBottom: "0.5rem" }}>Qualidade Premium</h3>
          <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>
            Vídeos em altíssima definição, áudio cristalino e monitores dedicados a tirar dúvidas no fórum.
          </p>
        </div>

        <div className="glass-panel" style={{ padding: "1.5rem", textAlign: "center" }}>
          <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>🤝</div>
          <h3 style={{ fontSize: "1.1rem", marginBottom: "0.5rem" }}>Comunidade</h3>
          <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>
            Ambiente acolhedor focado em parcerias e motivação contínua ao longo de toda a jornada.
          </p>
        </div>
      </div>
    </div>
  );
};
export default Sobre;

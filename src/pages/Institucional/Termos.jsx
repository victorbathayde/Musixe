import React from "react";

export const Termos = () => {
  return (
    <div style={{ animation: "fadeIn 0.3s forwards", maxWidth: "800px", margin: "0 auto", lineHeight: "1.7" }}>
      <h1 style={{ fontSize: "2rem", marginBottom: "1.5rem" }}>Termos e Condições de Uso</h1>
      <div className="glass-panel" style={{ padding: "2rem", color: "var(--text-secondary)", display: "flex", flexDirection: "column", gap: "1rem" }}>
        <p><strong>Última atualização: 20 de Maio de 2026</strong></p>
        <p>
          Ao acessar e utilizar a plataforma Musixe, você concorda em cumprir e estar vinculado aos seguintes termos de uso.
        </p>
        <h3 style={{ color: "var(--text-primary)", marginTop: "1rem" }}>1. Uso da Plataforma</h3>
        <p>
          Nossos conteúdos, cursos e ferramentas interativas são destinados para uso pessoal e não comercial. A reprodução parcial ou total dos vídeos das lições é estritamente proibida.
        </p>
        <h3 style={{ color: "var(--text-primary)", marginTop: "1rem" }}>2. Ferramentas Digitais</h3>
        <p>
          As ferramentas de afinador, metrônomo e geradores de acordes são utilitários de estudo disponibilizados localmente. A precisão da detecção do afinador depende diretamente das especificações técnicas do microfone do dispositivo utilizado.
        </p>
      </div>
    </div>
  );
};
export default Termos;

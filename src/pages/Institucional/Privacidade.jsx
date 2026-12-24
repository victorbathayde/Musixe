import React from "react";

export const Privacidade = () => {
  return (
    <div style={{ animation: "fadeIn 0.3s forwards", maxWidth: "800px", margin: "0 auto", lineHeight: "1.7" }}>
      <h1 style={{ fontSize: "2rem", marginBottom: "1.5rem" }}>Política de Privacidade</h1>
      <div className="glass-panel" style={{ padding: "2rem", color: "var(--text-secondary)", display: "flex", flexDirection: "column", gap: "1rem" }}>
        <p><strong>Última atualização: 20 de Maio de 2026</strong></p>
        <p>
          Na Musixe, a privacidade dos nossos usuários é de extrema importância. Este documento descreve as informações pessoais que coletamos e como as utilizamos.
        </p>
        <h3 style={{ color: "var(--text-primary)", marginTop: "1rem" }}>1. Coleta de Informações</h3>
        <p>
          Coletamos informações básicas como seu nome, e-mail e preferências de estudo para personalizar o conteúdo da plataforma e registrar seu progresso nos cursos e ranking semanal.
        </p>
        <h3 style={{ color: "var(--text-primary)", marginTop: "1rem" }}>2. Uso de Dados de Microfone</h3>
        <p>
          Nossa ferramenta de <strong>Afinador</strong> solicita acesso ao microfone do seu dispositivo. Esses dados de áudio são analisados localmente em tempo real no seu navegador usando a Web Audio API para detectar a frequência fundamental das notas e não são enviados para nenhum servidor ou armazenados externamente.
        </p>
      </div>
    </div>
  );
};
export default Privacidade;

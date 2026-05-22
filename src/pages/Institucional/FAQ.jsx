import React, { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

export const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      q: "O que são as Colcheias?",
      a: "Colcheias são a pontuação de aprendizado da Musixe. Você ganha colcheias ao concluir lições, manter sequências de estudo (streaks) e completar conquistas. Elas servem para registrar seu engajamento no ranking semanal."
    },
    {
      q: "Como funciona a sequência diária (Streak)?",
      a: "Sua sequência é mantida ao assistir pelo menos uma aula completa ou interagir com uma das ferramentas da plataforma por mais de 5 minutos todos os dias. Fique atento para não perder seu progresso!"
    },
    {
      q: "Preciso de um instrumento físico para fazer as aulas?",
      a: "Para praticar e fixar as aulas, recomendamos fortemente ter o instrumento físico. No entanto, você pode aprender a parte de harmonia, teoria e ritmo usando nossos sintetizadores e ferramentas interativas virtuais."
    },
    {
      q: "Onde baixo os materiais de apoio?",
      a: "Dentro de cada curso ou aula específica, há uma aba dedicada chamada 'Materiais' onde listamos PDFs de tablaturas, cifras, partituras e backing tracks para download."
    }
  ];

  const toggleAccordion = (index) => {
    if (openIndex === index) {
      setOpenIndex(null);
    } else {
      setOpenIndex(index);
    }
  };

  return (
    <div style={{ animation: "fadeIn 0.3s forwards", maxWidth: "800px", margin: "0 auto" }}>
      <div style={{ marginBottom: "2.5rem", textAlign: "center" }}>
        <h1 style={{ fontSize: "2.2rem", marginBottom: "0.5rem" }}>Perguntas Frequentes</h1>
        <p style={{ color: "var(--text-secondary)" }}>
          Tire suas dúvidas sobre o funcionamento da plataforma, ranking, ferramentas e cronogramas de estudo.
        </p>
      </div>

      <div className="faq-list">
        {faqs.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={idx} className="faq-item">
              <div 
                className="faq-question"
                onClick={() => toggleAccordion(idx)}
                style={{ color: isOpen ? "var(--accent-indigo)" : "var(--text-primary)" }}
              >
                <span>{faq.q}</span>
                {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
              </div>
              {isOpen && (
                <div className="faq-answer">
                  {faq.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
export default FAQ;

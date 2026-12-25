import { useContext, useState } from "react";
import { Send, Phone, Mail, MapPin } from "lucide-react";
import { AppContext } from "../../context/AppContext";

export const Contato = () => {
  const { notify } = useContext(AppContext);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    notify("Demonstração: o formulário funciona, mas a mensagem não é enviada.");
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <div style={{ animation: "fadeIn 0.3s forwards", maxWidth: "900px", margin: "0 auto" }}>
      <div style={{ marginBottom: "2.5rem", textAlign: "center" }}>
        <h1 style={{ fontSize: "2.2rem", marginBottom: "0.5rem" }}>Fale Conosco</h1>
        <p style={{ color: "var(--text-secondary)" }}>
          Precisa de suporte com assinatura, dúvidas técnicas ou sugestões de novos conteúdos? Envie uma mensagem.
        </p>
      </div>

      <div className="split-grid" style={{ "--cols": "1.2fr 1fr" }}>
        {/* Form panel */}
        <div className="glass-panel" style={{ padding: "2rem" }}>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="contact-name">Seu Nome</label>
              <input 
                type="text" 
                id="contact-name"
                className="form-control" 
                placeholder="Insira seu nome completo" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-email">Seu E-mail</label>
              <input 
                type="email" 
                id="contact-email"
                className="form-control" 
                placeholder="nome@exemplo.com" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-msg">Mensagem</label>
              <textarea 
                id="contact-msg"
                className="form-control" 
                placeholder="Escreva sua mensagem em detalhes..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: "100%", marginTop: "1rem" }}>
              <Send size={16} /> Enviar Mensagem
            </button>
          </form>
        </div>

        {/* Contact info channels */}
        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          <h2 style={{ fontSize: "1.3rem" }}>Outros Canais</h2>
          
          <div className="glass-panel" style={{ padding: "1.25rem", display: "flex", gap: "1rem", alignItems: "center" }}>
            <Mail size={24} style={{ color: "var(--accent-indigo)" }} />
            <div>
              <h4 style={{ fontSize: "0.9rem", fontWeight: "600" }}>E-mail para suporte</h4>
              <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>suporte@musixe-app.com</p>
            </div>
          </div>

          <div className="glass-panel" style={{ padding: "1.25rem", display: "flex", gap: "1rem", alignItems: "center" }}>
            <Phone size={24} style={{ color: "var(--accent-teal)" }} />
            <div>
              <h4 style={{ fontSize: "0.9rem", fontWeight: "600" }}>Telefone institucional</h4>
              <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>+55 (11) 4002-8922</p>
            </div>
          </div>

          <div className="glass-panel" style={{ padding: "1.25rem", display: "flex", gap: "1rem", alignItems: "center" }}>
            <MapPin size={24} style={{ color: "var(--accent-rose)" }} />
            <div>
              <h4 style={{ fontSize: "0.9rem", fontWeight: "600" }}>Sede Corporativa</h4>
              <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>Av. Paulista, 1000 - São Paulo, SP</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Contato;

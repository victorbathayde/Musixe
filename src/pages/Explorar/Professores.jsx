import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Star, MessageSquare } from "lucide-react";
import { mockTeachers } from "../../data/mockData";

export const Professores = () => {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const filteredTeachers = mockTeachers.filter(t => 
    t.name.toLowerCase().includes(search.toLowerCase()) ||
    t.specialty.toLowerCase().includes(search.toLowerCase()) ||
    t.instruments.some(inst => inst.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div style={{ animation: "fadeIn 0.3s forwards" }}>
      <div style={{ marginBottom: "2rem" }}>
        <h1 style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>Nossos Professores</h1>
        <p style={{ color: "var(--text-secondary)" }}>
          Estude com referências do mercado musical. Nossos instrutores são músicos experientes atuando ativamente nos palcos e estúdios.
        </p>
      </div>

      {/* Search filter bar */}
      <div className="glass-panel" style={{ padding: "1rem", marginBottom: "2.5rem", display: "flex", gap: "0.75rem", maxWidth: "450px" }}>
        <Search size={18} style={{ color: "var(--text-muted)", marginTop: "2px" }} />
        <input 
          type="text" 
          placeholder="Buscar professor por nome ou instrumento..." 
          className="form-control"
          style={{ background: "none", border: "none", padding: 0 }}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Grid of teachers */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "1.5rem" }}>
        {filteredTeachers.map(t => (
          <div 
            key={t.id} 
            className="glass-panel" 
            style={{ 
              padding: "1.5rem", 
              display: "flex", 
              flexDirection: "column", 
              alignItems: "center", 
              textAlign: "center",
              cursor: "pointer",
              transition: "transform 0.2s"
            }}
            onClick={() => navigate(`/professor/${t.id}`)}
            onMouseEnter={e => e.currentTarget.style.transform = "translateY(-4px)"}
            onMouseLeave={e => e.currentTarget.style.transform = "none"}
          >
            <img 
              src={t.avatar} 
              alt={t.name} 
              style={{ width: "90px", height: "90px", borderRadius: "50%", objectFit: "cover", border: "3px solid var(--accent-indigo)", marginBottom: "1rem" }} 
            />
            <h3 style={{ fontSize: "1.2rem", marginBottom: "0.25rem" }}>{t.name}</h3>
            <span style={{ fontSize: "0.8rem", color: "var(--accent-teal)", fontWeight: "600", marginBottom: "0.75rem" }}>{t.specialty}</span>
            
            <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", justifyContent: "center", marginBottom: "1rem" }}>
              {t.instruments.map((inst, idx) => (
                <span key={idx} className="badge" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid var(--border-color)", fontSize: "0.7rem", color: "var(--text-secondary)" }}>
                  {inst}
                </span>
              ))}
            </div>

            <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)", marginBottom: "1.25rem", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
              {t.bio}
            </p>

            <div style={{ marginTop: "auto", width: "100%", borderTop: "1px solid var(--border-color)", paddingTop: "0.75rem", display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "0.8rem", color: "var(--text-muted)" }}>
              <span style={{ color: "gold", fontWeight: "bold" }}>★ {t.rating}</span>
              <span>{t.studentsCount.toLocaleString()} alunos</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
export default Professores;

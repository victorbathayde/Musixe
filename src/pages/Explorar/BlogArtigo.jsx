import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, User, Calendar, Clock } from "lucide-react";
import { mockBlogPosts } from "../../data/mockData";

export const BlogArtigo = () => {
  const { postId } = useParams();
  const navigate = useNavigate();

  const post = mockBlogPosts.find(p => p.id === postId);
  
  // Find related posts matching relatedPosts IDs in mockData
  const relatedPosts = mockBlogPosts.filter(p => post?.relatedPosts?.includes(p.id));

  if (!post) {
    return (
      <div className="glass-panel" style={{ padding: "3rem", textAlign: "center" }}>
        <h2>Artigo não encontrado</h2>
        <button className="btn btn-primary" onClick={() => navigate("/explorar/blog")} style={{ marginTop: "1rem" }}>
          Voltar ao Blog
        </button>
      </div>
    );
  }

  return (
    <div style={{ animation: "fadeIn 0.3s forwards", maxWidth: "800px", margin: "0 auto" }}>
      <button 
        onClick={() => navigate(-1)} 
        style={{ 
          background: "none", 
          border: "none", 
          display: "flex", 
          alignItems: "center", 
          gap: "0.5rem", 
          color: "var(--text-secondary)", 
          cursor: "pointer", 
          marginBottom: "1.5rem" 
        }}
      >
        <ArrowLeft size={16} /> Voltar ao Blog
      </button>

      {/* Post Header */}
      <div style={{ marginBottom: "2rem" }}>
        <div style={{ display: "flex", gap: "0.5rem", marginBottom: "0.75rem" }}>
          {post.tags ? post.tags.map((tag, idx) => (
            <span key={idx} className="badge" style={{ background: "rgba(210, 177, 46,0.15)", color: "var(--accent-indigo)" }}>
              {tag}
            </span>
          )) : (
            <span className="badge" style={{ background: "rgba(210, 177, 46,0.15)", color: "var(--accent-indigo)" }}>Estudo</span>
          )}
        </div>
        <h1 style={{ fontSize: "2.4rem", lineHeight: "1.2", marginBottom: "1rem" }}>{post.title}</h1>
        
        <div style={{ display: "flex", gap: "1.5rem", fontSize: "0.85rem", color: "var(--text-secondary)" }}>
          <span style={{ display: "flex", alignItems: "center", gap: "0.35rem" }}>
            <User size={14} /> {post.author}
          </span>
          <span style={{ display: "flex", alignItems: "center", gap: "0.35rem" }}>
            <Calendar size={14} /> {post.date}
          </span>
          <span style={{ display: "flex", alignItems: "center", gap: "0.35rem" }}>
            <Clock size={14} /> 5 min de leitura
          </span>
        </div>
      </div>

      {/* Cover Image */}
      <div style={{ width: "100%", height: "350px", borderRadius: "16px", overflow: "hidden", marginBottom: "2.5rem", boxShadow: "0 10px 30px rgba(0,0,0,0.5)" }}>
        <img src={post.thumbnail} alt={post.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>

      {/* Content */}
      <div 
        className="glass-panel" 
        style={{ 
          padding: "2.5rem", 
          lineHeight: "1.8", 
          fontSize: "1.05rem", 
          color: "var(--text-primary)", 
          display: "flex", 
          flexDirection: "column", 
          gap: "1.5rem",
          marginBottom: "3rem"
        }}
      >
        <p style={{ fontSize: "1.2rem", fontWeight: "500", color: "var(--text-primary)", lineHeight: "1.6" }}>
          {post.summary}
        </p>
        <p>
          Para evoluir de forma consistente, a regularidade é muito mais importante do que a quantidade bruta de horas acumuladas em um único dia. Praticar 20 minutos focados diariamente traz melhores resultados do que estudar 3 horas seguidas apenas aos finais de semana.
        </p>
        <blockquote style={{ borderLeft: "4px solid var(--accent-indigo)", paddingLeft: "1.25rem", fontStyle: "italic", color: "var(--text-secondary)", margin: "1rem 0" }}>
          "A música é a arte do tempo. Organizar seu tempo de estudo de forma estruturada é a chave secreta para a excelência técnica."
        </blockquote>
        <p>
          Certifique-se de iniciar seus treinos sempre com exercícios simples de aquecimento físico para proteger seus tendões e articulações. Dedique a primeira metade do seu tempo para focar em novos desafios e a segunda metade para se divertir tocando repertórios que você já domina.
        </p>
      </div>

      {/* Related Content section */}
      {relatedPosts.length > 0 && (
        <div style={{ borderTop: "1px solid var(--border-color)", paddingTop: "2rem", marginBottom: "2rem" }}>
          <h3 style={{ fontSize: "1.3rem", marginBottom: "1.25rem" }}>Artigos Relacionados</h3>
          <div className="card-grid" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))" }}>
            {relatedPosts.map(rel => (
              <div 
                key={rel.id} 
                className="course-card"
                onClick={() => navigate(`/explorar/blog/${rel.id}`)}
              >
                <div className="course-card-thumb" style={{ height: "140px" }}>
                  <img src={rel.thumbnail} alt={rel.title} />
                </div>
                <div className="course-card-body" style={{ padding: "1rem" }}>
                  <h4 style={{ fontSize: "0.95rem", fontWeight: "600", marginBottom: "0.5rem", lineHeight: "1.3" }}>
                    {rel.title}
                  </h4>
                  <p style={{ fontSize: "0.75rem", color: "var(--text-secondary)" }}>
                    {rel.summary}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
export default BlogArtigo;

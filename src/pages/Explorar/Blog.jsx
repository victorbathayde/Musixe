import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Calendar, Star } from "lucide-react";
import { mockBlogPosts } from "../../data/mockData";
import { matchesSearch } from "../../utils/search";

export const Blog = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const featuredPost = mockBlogPosts.find(post => post.isFeatured);
  const ultimosPosts = mockBlogPosts.filter(post => post.section === "ultimos");
  const isSearching = search.trim() !== "";
  const foundPosts = mockBlogPosts.filter(post => matchesSearch(search, [post.title, post.summary, ...post.tags]));
  const acessadosPosts = mockBlogPosts.filter(post => post.section === "acessados");

  return (
    <div style={{ animation: "fadeIn 0.3s forwards" }}>
      {/* Centered Header */}
      <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
        <h1 style={{ fontSize: "2.5rem", marginBottom: "0.5rem", letterSpacing: "-0.5px" }}>NOSSO BLOG</h1>
        <p style={{ color: "var(--text-secondary)", fontSize: "1.2rem", fontWeight: "500" }}>
          Conteúdo Musical de Verdade
        </p>
      </div>

      {/* Search Bar with Filter Button */}
      <div style={{ display: "flex", justifyContent: "center", marginBottom: "4rem" }}>
        <div style={{ 
          display: "flex", 
          alignItems: "center", 
          background: "var(--bg-card)", 
          borderRadius: "50px", 
          padding: "0.25rem 0.25rem 0.25rem 1.5rem", 
          width: "100%", 
          maxWidth: "600px",
          border: "1px solid var(--border-color)",
          boxShadow: "0 4px 20px rgba(0,0,0,0.1)"
        }}>
          <Search size={18} style={{ color: "var(--text-muted)" }} />
          <input 
            type="text" 
            placeholder="Pesquise por um assunto aqui" 
            aria-label="Pesquisar no blog"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ 
              background: "none", 
              border: "none", 
              outline: "none", 
              padding: "0.75rem 1rem", 
              flex: 1, 
              minWidth: 0,
              color: "var(--text-primary)",
              fontSize: "1rem"
            }}
          />
          <button type="button" onClick={() => setSearch("")} disabled={!isSearching} style={{ 
            opacity: isSearching ? 1 : 0.5,
            background: "#eab308",
            color: "#000", 
            border: "none", 
            borderRadius: "50px", 
            padding: "0.75rem 2rem", 
            fontWeight: "600",
            cursor: "pointer",
            transition: "all 0.2s"
          }}>
            Limpar
          </button>
        </div>
      </div>

      {isSearching ? (
        <div style={{ marginBottom: "2rem" }}>
          <h3 style={{ fontSize: "1.3rem", marginBottom: "1.5rem", fontWeight: "600" }}>
            {foundPosts.length > 0 ? `Resultados (${foundPosts.length})` : "Nenhum artigo encontrado"}
          </h3>
          <div className="blog-grid">
            {foundPosts.map(post => <BlogCard key={post.id} post={post} navigate={navigate} />)}
          </div>
        </div>
      ) : (
      <>
      {/* Hero Banner (Featured) */}
      {featuredPost && (
        <div 
          className="glass-panel blog-hero" 
          onClick={() => navigate(`/explorar/blog/${featuredPost.id}`)}
          style={{ 
            position: "relative",
            borderRadius: "16px",
            overflow: "hidden",
            marginBottom: "4rem",
            cursor: "pointer",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          {/* Background Image with Overlay */}
          <div style={{
            position: "absolute",
            top: 0, left: 0, right: 0, bottom: 0,
            backgroundImage: `url(${featuredPost.thumbnail})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            zIndex: 0
          }} />
          <div style={{
            position: "absolute",
            top: 0, left: 0, right: 0, bottom: 0,
            background: "linear-gradient(to right, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.3) 100%)",
            zIndex: 1
          }} />

          {/* Content */}
          <div style={{ position: "relative", zIndex: 2, maxWidth: "600px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "#eab308", marginBottom: "1rem", fontSize: "0.9rem", fontWeight: "600" }}>
              <Star size={16} fill="currentColor" /> Destaque
            </div>
            <div style={{ color: "rgba(255,255,255,0.7)", marginBottom: "0.5rem", fontSize: "0.85rem", letterSpacing: "1px" }}>
              {featuredPost.tags[0]}
            </div>
            <h2 style={{ fontSize: "clamp(1.6rem, 6vw, 2.5rem)", color: "#fff", marginBottom: "1.5rem", lineHeight: 1.2 }}>
              {featuredPost.title}
            </h2>
            <button style={{
              background: "transparent",
              border: "1px solid rgba(255,255,255,0.5)",
              color: "#fff",
              padding: "0.5rem 1.5rem",
              borderRadius: "50px",
              fontSize: "0.9rem",
              cursor: "pointer",
              transition: "all 0.2s"
            }}>
              Ler agora
            </button>
          </div>
        </div>
      )}

      {/* Últimos Posts Section */}
      <div style={{ marginBottom: "4rem" }}>
        <h3 style={{ fontSize: "1.3rem", marginBottom: "1.5rem", fontWeight: "600" }}>
          Últimos Posts
        </h3>
        <div className="blog-grid">
          {ultimosPosts.map(post => <BlogCard key={post.id} post={post} navigate={navigate} />)}
        </div>
      </div>

      {/* Mais Acessados Section */}
      <div style={{ marginBottom: "2rem" }}>
        <h3 style={{ fontSize: "1.3rem", marginBottom: "1.5rem", fontWeight: "600" }}>
          Mais Acessados
        </h3>
        <div className="blog-grid">
          {acessadosPosts.map(post => <BlogCard key={post.id} post={post} navigate={navigate} />)}
        </div>
      </div>
      </>
      )}
    </div>
  );
};

const BlogCard = ({ post, navigate }) => {
  return (
    <div 
      className="glass-panel"
      onClick={() => navigate(`/explorar/blog/${post.id}`)}
      style={{ 
        cursor: "pointer", 
        overflow: "hidden", 
        display: "flex", 
        flexDirection: "column",
        transition: "transform 0.2s",
        border: "none",
        position: "relative"
      }}
      onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-4px)"}
      onMouseLeave={(e) => e.currentTarget.style.transform = "none"}
    >
      <div style={{ height: "200px", width: "100%", overflow: "hidden" }}>
        <img 
          src={post.thumbnail} 
          alt={post.title} 
          style={{ width: "100%", height: "100%", objectFit: "cover" }} 
        />
      </div>

      <div style={{ 
        padding: "1.5rem", 
        background: `linear-gradient(to top, ${post.themeColor}66, ${post.themeColor}11)`,
        borderTop: `3px solid ${post.themeColor}`,
        flex: 1,
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-start"
      }}>
        <h4 style={{ fontSize: "1.2rem", marginBottom: "0.75rem", lineHeight: 1.3, color: "var(--text-primary)" }}>
          {post.title}
        </h4>
        <div style={{ fontSize: "0.85rem", color: "var(--text-primary)", opacity: 0.8, marginBottom: "0.5rem" }}>
          Por {post.author}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "0.3rem", fontSize: "0.75rem", color: "var(--text-primary)", opacity: 0.6 }}>
          <Calendar size={12} /> {post.date}
        </div>
      </div>
    </div>
  );
};

export default Blog;

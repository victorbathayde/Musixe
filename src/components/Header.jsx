import { useContext, useState, useRef, useEffect } from "react";
import { useLocation, Link, useNavigate } from "react-router-dom";
import { Menu, Flame, Music, Moon, Type, LogOut, User } from "lucide-react";
import { AppContext } from "../context/AppContext";

// Trechos de endereço que agrupam páginas, mas não têm página própria
const SECTIONS_WITHOUT_PAGE = ["/explorar", "/institucional", "/curso", "/aula", "/professor"];

export const Header = ({ toggleSidebar }) => {
  const { userStats, toggleTheme, notify } = useContext(AppContext);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const profileRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setIsProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
  const location = useLocation();
  const navigate = useNavigate();

  const increaseFont = () => {
    const currentSize = parseFloat(window.getComputedStyle(document.documentElement).fontSize) || 16;
    if (currentSize < 24) {
      document.documentElement.style.fontSize = `${currentSize + 2}px`;
    }
  };

  const decreaseFont = () => {
    const currentSize = parseFloat(window.getComputedStyle(document.documentElement).fontSize) || 16;
    if (currentSize > 12) {
      document.documentElement.style.fontSize = `${currentSize - 2}px`;
    }
  };

  // Simple Breadcrumb parser
  const getBreadcrumbs = () => {
    const pathnames = location.pathname.split("/").filter((x) => x);
    if (pathnames.length === 0) return <span className="breadcrumb-current">Início</span>;

    return (
      <div className="breadcrumbs" style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>
        <Link to="/" style={{ color: "var(--accent-indigo)", textDecoration: "none" }}>Início</Link>
        {pathnames.map((value, index) => {
          const to = `/${pathnames.slice(0, index + 1).join("/")}`;
          const isLast = index === pathnames.length - 1;
          const displayValue = value.charAt(0).toUpperCase() + value.slice(1).replace("-", " ");
          
          return (
            <span key={to}>
              <span style={{ margin: "0 0.5rem", color: "var(--text-muted)" }}>/</span>
              {isLast ? (
                <span className="breadcrumb-current" style={{ color: "var(--text-primary)" }}>{displayValue}</span>
              ) : SECTIONS_WITHOUT_PAGE.includes(to) ? (
                <span>{displayValue}</span>
              ) : (
                <Link to={to} style={{ color: "var(--accent-indigo)", textDecoration: "none" }}>{displayValue}</Link>
              )}
            </span>
          );
        })}
      </div>
    );
  };

  return (
    <header className="app-header glass-panel" style={{ borderRadius: 0, borderTop: 0, borderLeft: 0, borderRight: 0 }}>
      <div className="header-left">
        <button 
          className="sidebar-toggle" 
          onClick={toggleSidebar}
          aria-label="Alternar barra lateral"
        >
          <Menu />
        </button>
        {getBreadcrumbs()}
      </div>

      <div className="header-right">
        {/* Search foi removido para focar na home central */}

        {/* User stats */}
        <div className="header-stats">
          <div 
            className="stat-pill stat-pill-colcheias" 
            title="Seu saldo de colcheias. Conclua lições e desafios para ganhar mais!"
            onClick={() => navigate("/minha-jornada")}
          >
            <Music size={16} />
            <span>{userStats.colcheias} <span className="stat-label">colcheias</span></span>
          </div>

          <div className="stat-pill stat-pill-streak" title="Sua ofensiva diária de estudos!">
            <Flame size={16} />
            <span>{userStats.activeStreak} <span className="stat-label">dias</span></span>
          </div>
        </div>

        {/* Profile Dropdown */}
        <div className="header-profile-container" ref={profileRef} style={{ position: "relative" }}>
          <div 
            className="header-profile" 
            onClick={() => setIsProfileOpen(!isProfileOpen)}
            style={{ cursor: "pointer" }}
          >
            <img 
              className="profile-avatar" 
              src="https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&q=80&w=80&h=80" 
              alt={`Foto de perfil de ${userStats.name}`}
            />
            <span className="profile-name">{userStats.name}</span>
          </div>

          {/* Dropdown Menu */}
          {isProfileOpen && (
            <div className="glass-panel profile-dropdown" style={{
              position: "absolute",
              top: "calc(100% + 15px)",
              right: 0,
              width: "240px",
              padding: "0.5rem 0",
              zIndex: 100,
              display: "flex",
              flexDirection: "column",
              animation: "fadeIn 0.2s ease",
              boxShadow: "0 12px 30px rgba(0,0,0,0.5)"
            }}>
              <div style={{ padding: "0.75rem 1.25rem", borderBottom: "1px solid var(--border-color)", marginBottom: "0.5rem" }}>
                <strong style={{ display: "block", fontSize: "0.95rem" }}>{userStats.name}</strong>
                <span style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>Plano Pro</span>
              </div>
              
              <button className="dropdown-item" onClick={() => { navigate("/minha-jornada"); setIsProfileOpen(false); }}>
                <User size={16} /> Meu Perfil
              </button>
              
              <div style={{ margin: "0.5rem 0", borderBottom: "1px solid var(--border-color)" }}></div>
              
              <button className="dropdown-item" onClick={toggleTheme}>
                <Moon size={16} /> Modo Claro/Escuro
              </button>
              
              <div className="dropdown-item" style={{ display: "flex", justifyContent: "space-between", cursor: "default" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}><Type size={16} /> Tamanho do Texto</div>
                <div style={{ display: "flex", gap: "0.5rem" }}>
                  <button onClick={(e) => { e.stopPropagation(); decreaseFont(); }} style={{ background: "var(--bg-card)", border: "1px solid var(--border-color)", borderRadius: "4px", width: "24px", height: "24px", cursor: "pointer", color: "var(--text-primary)", display: "flex", alignItems: "center", justifyContent: "center" }}>-</button>
                  <button onClick={(e) => { e.stopPropagation(); increaseFont(); }} style={{ background: "var(--bg-card)", border: "1px solid var(--border-color)", borderRadius: "4px", width: "24px", height: "24px", cursor: "pointer", color: "var(--text-primary)", display: "flex", alignItems: "center", justifyContent: "center" }}>+</button>
                </div>
              </div>

              <div style={{ margin: "0.5rem 0", borderBottom: "1px solid var(--border-color)" }}></div>
              
              <button className="dropdown-item" style={{ color: "#ef4444" }} onClick={() => { setIsProfileOpen(false); notify("Demonstração: não há login para sair."); }}>
                <LogOut size={16} /> Sair
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
export default Header;

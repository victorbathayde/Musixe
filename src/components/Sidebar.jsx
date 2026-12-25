import React, { useContext } from "react";
import { NavLink, Link } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import {
  Home,
  LayoutDashboard,
  Library,
  Compass,
  Sliders,
  GraduationCap,
  Route,
  Info,
  HelpCircle,
  Phone,
  ShieldAlert,
  FileText,
  Guitar,
  Trophy,
  Share2
} from "lucide-react";

export const Sidebar = ({ isCollapsed, toggleCollapse }) => {
  const { theme } = useContext(AppContext);
  const logoSrc = isCollapsed 
    ? (theme === "light" ? "/shortlogo_lightmode.png" : "/shortlogo_darkmode.png")
    : (theme === "light" ? "/logo_lightmode.png" : "/logo_darkmode.png");

  const handleNavClick = (e) => {
    if (window.innerWidth <= 768 && e.target.closest("a")) {
      toggleCollapse();
    }
  };

  return (
    <aside 
      className={`sidebar glass-panel ${isCollapsed ? "collapsed" : ""}`}
      onClick={handleNavClick}
    >
      <div className="sidebar-logo" style={{ display: "flex", justifyContent: isCollapsed ? "center" : "flex-start", padding: isCollapsed ? "0" : "0 1.5rem" }}>
        <Link to="/" style={{ display: "inline-flex", textDecoration: "none" }}>
          <img 
            src={logoSrc} 
            alt="Musixe Logo" 
            style={{ 
              height: isCollapsed ? "28px" : "32px", 
              width: "auto",
              maxWidth: "100%",
              objectFit: "contain",
              transition: "all var(--transition-normal)"
            }} 
          />
        </Link>
      </div>

      <nav className="sidebar-scroll" aria-label="Navegação Principal">
        {/* Core Home */}
        <div className="sidebar-group">
          <NavLink
            to="/"
            end
            className={({ isActive }) => `sidebar-item ${isActive ? "active" : ""}`}
            title="Início"
          >
            <Home className="sidebar-item-icon" />
            <span className="sidebar-item-text">Início</span>
          </NavLink>
        </div>

        {/* Aprender (Core Product) */}
        <div className="sidebar-group">
          <h3 className="sidebar-group-title">Aprender</h3>
          <NavLink
            to="/aprender"
            end
            className={({ isActive }) => `sidebar-item ${isActive ? "active" : ""}`}
            title="Aprender Central"
          >
            <LayoutDashboard className="sidebar-item-icon" />
            <span className="sidebar-item-text">Visão Geral</span>
          </NavLink>
          <NavLink
            to="/aprender/trilhas"
            className={({ isActive }) => `sidebar-item ${isActive ? "active" : ""}`}
            title="Trilhas de Aprendizado"
          >
            <Trophy className="sidebar-item-icon" />
            <span className="sidebar-item-text">Trilhas</span>
          </NavLink>
          <NavLink
            to="/aprender/instrumentos"
            className={({ isActive }) => `sidebar-item ${isActive ? "active" : ""}`}
            title="Catálogo Completo"
          >
            <Library className="sidebar-item-icon" />
            <span className="sidebar-item-text">Catálogo</span>
          </NavLink>
        </div>

        {/* Explorar (Discovery) */}
        <div className="sidebar-group">
          <h3 className="sidebar-group-title">Explorar</h3>
          <NavLink
            to="/explorar/professores"
            className={({ isActive }) => `sidebar-item ${isActive ? "active" : ""}`}
            title="Professores"
          >
            <GraduationCap className="sidebar-item-icon" />
            <span className="sidebar-item-text">Professores</span>
          </NavLink>
          <NavLink
            to="/explorar/blog"
            className={({ isActive }) => `sidebar-item ${isActive ? "active" : ""}`}
            title="Blog"
          >
            <Compass className="sidebar-item-icon" />
            <span className="sidebar-item-text">Blog & Artigos</span>
          </NavLink>
          <NavLink
            to="/explorar/comunidade"
            className={({ isActive }) => `sidebar-item ${isActive ? "active" : ""}`}
            title="Comunidade"
          >
            <Share2 className="sidebar-item-icon" />
            <span className="sidebar-item-text">Comunidade</span>
          </NavLink>
        </div>

        {/* Ferramentas (Utility) */}
        <div className="sidebar-group">
          <h3 className="sidebar-group-title">Ferramentas</h3>
          <NavLink
            to="/ferramentas"
            className={({ isActive }) => `sidebar-item ${isActive ? "active" : ""}`}
            title="Utilitários"
          >
            <Sliders className="sidebar-item-icon" />
            <span className="sidebar-item-text">Ferramentas</span>
          </NavLink>
        </div>

        {/* Minha Jornada (User Portolio) */}
        <div className="sidebar-group">
          <h3 className="sidebar-group-title">Minha Jornada</h3>
          <NavLink
            to="/minha-jornada"
            className={({ isActive }) => `sidebar-item ${isActive ? "active" : ""}`}
            title="Sua Jornada"
          >
            <Route className="sidebar-item-icon" />
            <span className="sidebar-item-text">Meu Espaço</span>
          </NavLink>
        </div>

        {/* Institucional (Support) */}
        <div className="sidebar-group">
          <h3 className="sidebar-group-title">Suporte</h3>
          <NavLink
            to="/institucional/sobre"
            className={({ isActive }) => `sidebar-item ${isActive ? "active" : ""}`}
            title="Sobre nós"
          >
            <Info className="sidebar-item-icon" />
            <span className="sidebar-item-text">Sobre a Musixe</span>
          </NavLink>
          <NavLink
            to="/institucional/faq"
            className={({ isActive }) => `sidebar-item ${isActive ? "active" : ""}`}
            title="Perguntas Frequentes"
          >
            <HelpCircle className="sidebar-item-icon" />
            <span className="sidebar-item-text">FAQ</span>
          </NavLink>
          <NavLink
            to="/institucional/contato"
            className={({ isActive }) => `sidebar-item ${isActive ? "active" : ""}`}
            title="Fale Conosco"
          >
            <Phone className="sidebar-item-icon" />
            <span className="sidebar-item-text">Contato</span>
          </NavLink>
          <NavLink
            to="/institucional/privacidade"
            className={({ isActive }) => `sidebar-item ${isActive ? "active" : ""}`}
            title="Política de Privacidade"
          >
            <ShieldAlert className="sidebar-item-icon" />
            <span className="sidebar-item-text">Privacidade</span>
          </NavLink>
          <NavLink
            to="/institucional/termos"
            className={({ isActive }) => `sidebar-item ${isActive ? "active" : ""}`}
            title="Termos e Condições"
          >
            <FileText className="sidebar-item-icon" />
            <span className="sidebar-item-text">Termos de Uso</span>
          </NavLink>
        </div>
      </nav>
    </aside>
  );
};
export default Sidebar;

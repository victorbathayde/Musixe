import { useState } from "react";
import { HashRouter as Router, Routes, Route, Navigate, useParams } from "react-router-dom";
import { AppProvider } from "./context/AppContext";

// Components
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import AudioToolbar from "./components/AudioToolbar";
import ScrollToTop from "./components/ScrollToTop";
import Toast from "./components/Toast";

// Pages
import Home from "./pages/Home";

// Aprender
import AprenderOverview from "./pages/Aprender/AprenderOverview";
import Trilhas from "./pages/Aprender/Trilhas";
import Instrumentos from "./pages/Aprender/Instrumentos";
import InstrumentoDetalhe from "./pages/Aprender/InstrumentoDetalhe";
import Curso from "./pages/Aprender/Curso";
import Aula from "./pages/Aprender/Aula";
import Niveis from "./pages/Aprender/Niveis";
import Objetivos from "./pages/Aprender/Objetivos";
import Progresso from "./pages/Aprender/Progresso";

// Explorar
import Professores from "./pages/Explorar/Professores";
import ProfessorPerfil from "./pages/Explorar/ProfessorPerfil";
import Blog from "./pages/Explorar/Blog";
import BlogArtigo from "./pages/Explorar/BlogArtigo";
import Comunidade from "./pages/Explorar/Comunidade";
import EmAlta from "./pages/Explorar/EmAlta";
import NovosConteudos from "./pages/Explorar/NovosConteudos";

// Ferramentas
import FerramentasList from "./pages/Ferramentas/FerramentasList";
import Afinador from "./pages/Ferramentas/Afinador";
import Metronomo from "./pages/Ferramentas/Metronomo";
import CamposHarmonicos from "./pages/Ferramentas/CamposHarmonicos";
import CriadorAcordes from "./pages/Ferramentas/CriadorAcordes";

// Minha Jornada
import MinhaJornada from "./pages/MinhaJornada";

// Institucional
import Sobre from "./pages/Institucional/Sobre";
import FAQ from "./pages/Institucional/FAQ";
import Contato from "./pages/Institucional/Contato";
import Privacidade from "./pages/Institucional/Privacidade";
import Termos from "./pages/Institucional/Termos";

import "./App.css";

// A key recria a tela a cada aula, para o chat da Sol e as anotações não vazarem entre aulas
const AulaRoute = () => {
  const { lessonId } = useParams();
  return <Aula key={lessonId} />;
};

function App() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(() => window.innerWidth <= 1024);

  const toggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  return (
    <AppProvider>
      <Router>
        <ScrollToTop />
        <div className="app-container">
          <Sidebar isCollapsed={sidebarCollapsed} toggleCollapse={toggleSidebar} />
          
          {/* Mobile sidebar backdrop overlay */}
          {!sidebarCollapsed && (
            <div 
              className="sidebar-backdrop" 
              onClick={() => setSidebarCollapsed(true)} 
            />
          )}
          
          <div className={`main-wrapper ${sidebarCollapsed ? "sidebar-collapsed" : ""}`}>
            <Header toggleSidebar={toggleSidebar} />
            
            <main className="content-pane">
              <Routes>
                {/* Home */}
                <Route path="/" element={<Home />} />
                
                {/* Aprender */}
                <Route path="/aprender" element={<AprenderOverview />} />
                <Route path="/aprender/trilhas" element={<Trilhas />} />
                <Route path="/aprender/instrumentos" element={<Instrumentos />} />
                <Route path="/aprender/instrumentos/:instrumento" element={<InstrumentoDetalhe />} />
                <Route path="/curso/:courseId" element={<Curso />} />
                <Route path="/aula/:lessonId" element={<AulaRoute />} />
                <Route path="/aprender/niveis" element={<Niveis />} />
                <Route path="/aprender/objetivos" element={<Objetivos />} />
                <Route path="/aprender/progresso" element={<Progresso />} />
                
                {/* Explorar */}
                <Route path="/explorar/professores" element={<Professores />} />
                <Route path="/professor/:teacherId" element={<ProfessorPerfil />} />
                <Route path="/explorar/blog" element={<Blog />} />
                <Route path="/explorar/blog/:postId" element={<BlogArtigo />} />
                <Route path="/explorar/comunidade" element={<Comunidade />} />
                <Route path="/explorar/em-alta" element={<EmAlta />} />
                <Route path="/explorar/novos" element={<NovosConteudos />} />
                
                {/* Ferramentas */}
                <Route path="/ferramentas" element={<FerramentasList />} />
                <Route path="/ferramentas/afinador" element={<Afinador />} />
                <Route path="/ferramentas/metronomo" element={<Metronomo />} />
                <Route path="/ferramentas/campos-harmonicos" element={<CamposHarmonicos />} />
                <Route path="/ferramentas/acordes" element={<CriadorAcordes />} />
                
                {/* Minha Jornada */}
                <Route path="/minha-jornada" element={<MinhaJornada />} />
                
                {/* Institucional */}
                <Route path="/institucional/sobre" element={<Sobre />} />
                <Route path="/institucional/faq" element={<FAQ />} />
                <Route path="/institucional/contato" element={<Contato />} />
                <Route path="/institucional/privacidade" element={<Privacidade />} />
                <Route path="/institucional/termos" element={<Termos />} />
                
                {/* Fallback */}
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </main>
          </div>

          <AudioToolbar />
          <Toast />
        </div>
      </Router>
    </AppProvider>
  );
}

export default App;

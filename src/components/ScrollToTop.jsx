import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Cada tela nova abre no topo, em vez de herdar a rolagem da anterior
export const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};
export default ScrollToTop;

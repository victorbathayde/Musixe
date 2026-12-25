import { useCallback, useEffect, useState } from "react";

// A página ocupa a janela por CSS e, onde o navegador permite, também a tela inteira.
// No iPhone só a primeira parte existe.
export const useFullscreen = () => {
  const [isFullscreen, setIsFullscreen] = useState(false);

  const toggle = useCallback(() => {
    if (!isFullscreen) document.documentElement.requestFullscreen?.().catch(() => {});
    setIsFullscreen(!isFullscreen);
  }, [isFullscreen]);

  useEffect(() => {
    if (!isFullscreen) return;
    const exit = () => setIsFullscreen(false);
    // Esc ou o botão voltar do Android encerram a tela cheia pelo navegador
    const handleChange = () => !document.fullscreenElement && exit();
    const handleKey = (event) => {
      if (event.key === "Escape" && !document.querySelector("dialog[open]")) exit();
    };
    document.body.classList.add("has-fullscreen-tool");
    document.addEventListener("fullscreenchange", handleChange);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.body.classList.remove("has-fullscreen-tool");
      document.removeEventListener("fullscreenchange", handleChange);
      document.removeEventListener("keydown", handleKey);
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    };
  }, [isFullscreen]);

  return [isFullscreen, toggle];
};

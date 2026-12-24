// Retorna false quando o navegador bloqueia a cópia (por exemplo, fora de HTTPS)
export const copyText = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
};

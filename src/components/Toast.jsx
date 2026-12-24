import { useContext, useEffect } from "react";
import { AppContext } from "../context/AppContext";

export const Toast = () => {
  const { toast, dismissToast } = useContext(AppContext);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(dismissToast, 4000);
    return () => clearTimeout(timer);
  }, [toast, dismissToast]);

  return (
    <div className="toast-region" role="status" aria-live="polite">
      {toast && <div className="toast">{toast.message}</div>}
    </div>
  );
};
export default Toast;

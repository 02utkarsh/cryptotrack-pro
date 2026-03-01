// src/context/ToastContext.js
// ─────────────────────────────────────────────────────────────────────────────

import React, { createContext, useContext, useState, useCallback } from "react";
import { COLORS } from "../utils/constants";

const ToastContext = createContext(null);

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const showToast = useCallback((message, type = "success", duration = 3000) => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), duration);
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {/* Toast Container */}
      <div style={{ position: "fixed", top: 20, right: 20, zIndex: 9999, display: "flex", flexDirection: "column", gap: 10 }}>
        {toasts.map((toast) => (
          <div
            key={toast.id}
            style={{
              background: toast.type === "error" ? "#1a0808" : toast.type === "warning" ? "#1a1408" : "#0a1a0a",
              border: `1px solid ${toast.type === "error" ? COLORS.red : toast.type === "warning" ? COLORS.gold : COLORS.accent}`,
              borderRadius: 10,
              padding: "12px 18px",
              fontSize: 13,
              color: toast.type === "error" ? COLORS.red : toast.type === "warning" ? COLORS.gold : COLORS.accent,
              boxShadow: "0 8px 30px rgba(0,0,0,0.6)",
              animation: "slideIn 0.3s ease",
              maxWidth: 320,
              lineHeight: 1.5,
            }}
          >
            {toast.message}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within ToastProvider");
  return ctx;
};

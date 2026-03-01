// src/App.js
// ─────────────────────────────────────────────────────────────────────────────

import React, { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { CryptoProvider } from "./context/CryptoContext";
import { ToastProvider } from "./context/ToastContext";

import Sidebar from "./components/Sidebar";
import Header  from "./components/Header";

import LoginPage      from "./pages/LoginPage";
import MarketPage     from "./pages/MarketPage";
import CoinDetailPage from "./pages/CoinDetailPage";
import WatchlistPage  from "./pages/WatchlistPage";
import ComparePage    from "./pages/ComparePage";
import AlertsPage     from "./pages/AlertsPage";

import { COLORS } from "./utils/constants";

// ── Global Styles Injected Once ───────────────────────────────────────────────
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=DM+Mono:ital,wght@0,300;0,400;0,500;1,300&family=Space+Grotesk:wght@400;500;600;700;800;900&display=swap');

    *, *::before, *::after {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    html, body, #root {
      height: 100%;
      background: ${COLORS.bg};
      color: ${COLORS.text};
      font-family: 'DM Mono', 'Courier New', monospace;
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
    }

    /* Scrollbar */
    ::-webkit-scrollbar        { width: 6px; height: 6px; }
    ::-webkit-scrollbar-track  { background: ${COLORS.bg}; }
    ::-webkit-scrollbar-thumb  { background: ${COLORS.border}; border-radius: 3px; }
    ::-webkit-scrollbar-thumb:hover { background: ${COLORS.accentDim}; }
    * { scrollbar-width: thin; scrollbar-color: ${COLORS.border} ${COLORS.bg}; }

    /* Animations */
    @keyframes fadeUp  { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
    @keyframes slideIn { from { opacity: 0; transform: translateX(16px); } to { opacity: 1; transform: translateX(0); } }
    @keyframes pulse   { 0%, 100% { opacity: 1; } 50% { opacity: 0.4; } }

    /* Interactive coin rows */
    .coin-row:hover { background: rgba(163, 230, 53, 0.03) !important; }

    /* Nav item hover (for NavLink) */
    a[href]:hover { opacity: 0.85; }

    /* Input & select reset */
    input, select, button, textarea { font-family: inherit; }
    input[type="number"]::-webkit-inner-spin-button,
    input[type="number"]::-webkit-outer-spin-button { -webkit-appearance: none; }
    select option { background: ${COLORS.surface}; }
  `}</style>
);

// ── Protected Route Wrapper ───────────────────────────────────────────────────
const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) {
    return (
      <div style={{
        height: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: COLORS.bg,
        color: COLORS.textMuted,
        fontSize: 14,
        animation: "pulse 1.5s infinite",
      }}>
        Loading...
      </div>
    );
  }
  return user ? children : <Navigate to="/login" replace />;
};

// ── Dashboard Shell (Sidebar + Header + Content) ─────────────────────────────
const DashboardLayout = ({ children }) => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div style={{ display: "flex", height: "100vh", overflow: "hidden" }}>
      <Sidebar collapsed={collapsed} onToggle={() => setCollapsed((c) => !c)} />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden", minWidth: 0 }}>
        <Header onToggleSidebar={() => setCollapsed((c) => !c)} />
        <main
          style={{
            flex: 1,
            overflow: "auto",
            padding: "28px 32px",
            background: COLORS.bg,
          }}
        >
          {children}
        </main>
      </div>
    </div>
  );
};

// ── App Root ──────────────────────────────────────────────────────────────────
const AppRoutes = () => {
  const { user } = useAuth();

  return (
    <Routes>
      {/* Public */}
      <Route
        path="/login"
        element={user ? <Navigate to="/market" replace /> : <LoginPage />}
      />

      {/* Protected Routes */}
      <Route
        path="/market"
        element={
          <ProtectedRoute>
            <DashboardLayout><MarketPage /></DashboardLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/coin/:coinId"
        element={
          <ProtectedRoute>
            <DashboardLayout><CoinDetailPage /></DashboardLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/watchlist"
        element={
          <ProtectedRoute>
            <DashboardLayout><WatchlistPage /></DashboardLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/compare"
        element={
          <ProtectedRoute>
            <DashboardLayout><ComparePage /></DashboardLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/alerts"
        element={
          <ProtectedRoute>
            <DashboardLayout><AlertsPage /></DashboardLayout>
          </ProtectedRoute>
        }
      />

      {/* Catch-all */}
      <Route path="*" element={<Navigate to={user ? "/market" : "/login"} replace />} />
    </Routes>
  );
};

// ── Main App export ───────────────────────────────────────────────────────────
function App() {
  return (
    <>
      <GlobalStyles />
      <BrowserRouter>
        <AuthProvider>
          <ToastProvider>
            <CryptoProvider>
              <AppRoutes />
            </CryptoProvider>
          </ToastProvider>
        </AuthProvider>
      </BrowserRouter>
    </>
  );
}

export default App;

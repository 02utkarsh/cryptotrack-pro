// src/pages/LoginPage.jsx
// ─────────────────────────────────────────────────────────────────────────────

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { COLORS } from "../utils/constants";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";

const LoginPage = () => {
  const { loginWithGoogle } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleGoogleLogin = async () => {
    setLoading(true);
    const result = await loginWithGoogle();
    if (result.success) {
      showToast(`Welcome back, ${result.user.displayName?.split(" ")[0] || "Trader"}! 👋`);
      navigate("/market");
    } else {
      showToast("Login failed. Please try again.", "error");
      setLoading(false);
    }
  };

  const features = [
    { icon: "◈", title: "Live Market Data", desc: "Real-time prices from CoinGecko API" },
    { icon: "⇄", title: "Compare Assets", desc: "Side-by-side chart comparisons" },
    { icon: "🔔", title: "Price Alerts", desc: "Email notifications at target prices" },
    { icon: "★", title: "Watchlist", desc: "Track your favourite coins" },
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        background: COLORS.bg,
        display: "flex",
        fontFamily: "'DM Mono', 'Courier New', monospace",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@300;400;500&family=Space+Grotesk:wght@400;500;600;700;800;900&display=swap');
        @keyframes float { 0%,100% { transform: translateY(0px); } 50% { transform: translateY(-12px); } }
        @keyframes fadeUp { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }
        @keyframes gridPulse { 0%,100% { opacity:0.3; } 50% { opacity:0.6; } }
      `}</style>

      {/* Animated grid background */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `linear-gradient(${COLORS.border} 1px, transparent 1px), linear-gradient(90deg, ${COLORS.border} 1px, transparent 1px)`,
          backgroundSize: "64px 64px",
          animation: "gridPulse 4s ease infinite",
        }}
      />

      {/* Glow orbs */}
      <div style={{ position: "absolute", top: "15%", left: "25%", width: 500, height: 500, background: "radial-gradient(circle, rgba(163,230,53,0.05) 0%, transparent 65%)", borderRadius: "50%", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: "10%", right: "15%", width: 400, height: 400, background: "radial-gradient(circle, rgba(96,165,250,0.04) 0%, transparent 65%)", borderRadius: "50%", pointerEvents: "none" }} />

      {/* Left: Hero */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "60px 80px",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 56, animation: "fadeUp 0.6s ease" }}>
          <div
            style={{
              width: 44,
              height: 44,
              background: COLORS.accent,
              borderRadius: 10,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 22,
              fontWeight: 900,
              color: "#0a0f0a",
            }}
          >
            ₿
          </div>
          <div>
            <div style={{ color: COLORS.text, fontWeight: 800, fontSize: 20, fontFamily: "'Space Grotesk', sans-serif", letterSpacing: "-0.5px" }}>CryptoTrack</div>
            <div style={{ color: COLORS.accentDim, fontSize: 11, letterSpacing: "2px" }}>PRO DASHBOARD</div>
          </div>
        </div>

        <h1
          style={{
            fontSize: "clamp(36px, 5vw, 64px)",
            fontWeight: 900,
            color: COLORS.text,
            lineHeight: 1.1,
            letterSpacing: "-2px",
            marginBottom: 20,
            fontFamily: "'Space Grotesk', sans-serif",
            animation: "fadeUp 0.6s ease 0.1s both",
          }}
        >
          Track crypto.
          <br />
          <span style={{ color: COLORS.accent }}>Stay ahead.</span>
        </h1>

        <p
          style={{
            color: COLORS.textSoft,
            fontSize: 16,
            lineHeight: 1.7,
            maxWidth: 420,
            marginBottom: 48,
            animation: "fadeUp 0.6s ease 0.2s both",
          }}
        >
          Real-time cryptocurrency data, price alerts, portfolio tracking, and advanced comparison tools — all in one beautiful dashboard.
        </p>

        {/* Feature Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 14,
            maxWidth: 480,
            animation: "fadeUp 0.6s ease 0.3s both",
          }}
        >
          {features.map((f, i) => (
            <div
              key={i}
              style={{
                background: COLORS.card,
                border: `1px solid ${COLORS.border}`,
                borderRadius: 12,
                padding: "14px 16px",
                display: "flex",
                gap: 12,
                alignItems: "flex-start",
              }}
            >
              <span style={{ fontSize: 20, flexShrink: 0 }}>{f.icon}</span>
              <div>
                <div style={{ color: COLORS.text, fontSize: 13, fontWeight: 700, marginBottom: 3 }}>{f.title}</div>
                <div style={{ color: COLORS.textMuted, fontSize: 11, lineHeight: 1.5 }}>{f.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right: Login Card */}
      <div
        style={{
          width: 440,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "40px 48px",
          position: "relative",
          zIndex: 1,
          borderLeft: `1px solid ${COLORS.border}`,
          background: "rgba(13,23,13,0.6)",
          backdropFilter: "blur(20px)",
        }}
      >
        <div style={{ width: "100%", animation: "fadeUp 0.6s ease 0.2s both" }}>
          <h2
            style={{
              color: COLORS.text,
              fontSize: 28,
              fontWeight: 800,
              marginBottom: 8,
              letterSpacing: "-1px",
              fontFamily: "'Space Grotesk', sans-serif",
            }}
          >
            Welcome back
          </h2>
          <p style={{ color: COLORS.textMuted, fontSize: 14, marginBottom: 36, lineHeight: 1.6 }}>
            Sign in to access your dashboard, watchlist, and price alerts.
          </p>

          {/* Google Login */}
          <button
            onClick={handleGoogleLogin}
            disabled={loading}
            style={{
              width: "100%",
              padding: "14px 20px",
              background: loading ? "#e8e8e8" : "white",
              border: "none",
              borderRadius: 12,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 12,
              fontSize: 15,
              fontWeight: 700,
              cursor: loading ? "not-allowed" : "pointer",
              transition: "all 0.2s",
              fontFamily: "inherit",
              boxShadow: "0 4px 20px rgba(0,0,0,0.5)",
              color: "#1a1a1a",
            }}
            onMouseEnter={(e) => !loading && (e.currentTarget.style.transform = "scale(0.98)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            {loading ? (
              "Signing in..."
            ) : (
              <>
                <svg width="18" height="18" viewBox="0 0 18 18">
                  <path fill="#4285F4" d="M16.51 8H8.98v3h4.3c-.18 1-.74 1.48-1.6 2.04v2.01h2.6a7.8 7.8 0 0 0 2.38-5.88c0-.57-.05-.66-.15-1.18z"/>
                  <path fill="#34A853" d="M8.98 17c2.16 0 3.97-.72 5.3-1.94l-2.6-2a4.8 4.8 0 0 1-7.18-2.54H1.83v2.07A8 8 0 0 0 8.98 17z"/>
                  <path fill="#FBBC05" d="M4.5 10.52a4.8 4.8 0 0 1 0-3.04V5.41H1.83a8 8 0 0 0 0 7.18l2.67-2.07z"/>
                  <path fill="#EA4335" d="M8.98 4.18c1.17 0 2.23.4 3.06 1.2l2.3-2.3A8 8 0 0 0 1.83 5.4L4.5 7.49a4.77 4.77 0 0 1 4.48-3.3z"/>
                </svg>
                Continue with Google
              </>
            )}
          </button>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              margin: "28px 0",
            }}
          >
            <div style={{ flex: 1, height: 1, background: COLORS.border }} />
            <span style={{ color: COLORS.textMuted, fontSize: 12 }}>Powered by</span>
            <div style={{ flex: 1, height: 1, background: COLORS.border }} />
          </div>

          <div style={{ display: "flex", justifyContent: "center", gap: 24 }}>
            {["Firebase", "CoinGecko", "EmailJS"].map((tech) => (
              <div key={tech} style={{ color: COLORS.textMuted, fontSize: 12, textAlign: "center" }}>
                {tech}
              </div>
            ))}
          </div>

          <div
            style={{
              marginTop: 36,
              padding: "14px 16px",
              background: COLORS.accentSoft,
              border: `1px solid ${COLORS.border}`,
              borderRadius: 10,
              fontSize: 12,
              color: COLORS.textMuted,
              lineHeight: 1.6,
            }}
          >
            🔒 Your data is secured via Firebase Authentication. We never store your private keys or passwords.
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;

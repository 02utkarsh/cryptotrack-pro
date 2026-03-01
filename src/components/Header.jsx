// src/components/Header.jsx
// ─────────────────────────────────────────────────────────────────────────────

import React from "react";
import { COLORS } from "../utils/constants";
import { formatPrice } from "../utils/formatters";
import { useCrypto } from "../context/CryptoContext";
import { useAuth } from "../context/AuthContext";

const Header = ({ onToggleSidebar }) => {
  const { globalData, search, setSearch, refreshCoins } = useCrypto();
  const { user } = useAuth();

  const initials = user?.displayName
    ? user.displayName.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase()
    : user?.email?.[0]?.toUpperCase() || "U";

  return (
    <header
      style={{
        padding: "14px 24px",
        borderBottom: `1px solid ${COLORS.border}`,
        display: "flex",
        alignItems: "center",
        gap: 16,
        background: COLORS.surface,
        position: "sticky",
        top: 0,
        zIndex: 100,
      }}
    >
      {/* Hamburger */}
      <button
        onClick={onToggleSidebar}
        style={{
          background: "transparent",
          border: "none",
          color: COLORS.textMuted,
          cursor: "pointer",
          fontSize: 20,
          padding: "4px 6px",
          borderRadius: 6,
          lineHeight: 1,
        }}
      >
        ☰
      </button>

      {/* Search Bar */}
      <div
        style={{
          flex: 1,
          maxWidth: 480,
          display: "flex",
          alignItems: "center",
          gap: 10,
          background: COLORS.card,
          border: `1px solid ${COLORS.border}`,
          borderRadius: 10,
          padding: "8px 14px",
          transition: "border-color 0.15s",
        }}
        onFocus={(e) => e.currentTarget.style.borderColor = COLORS.accentDim}
        onBlur={(e) => e.currentTarget.style.borderColor = COLORS.border}
      >
        <span style={{ color: COLORS.textMuted, fontSize: 14 }}>🔍</span>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search assets, pairs, or categories..."
          style={{
            background: "none",
            border: "none",
            outline: "none",
            flex: 1,
            color: COLORS.text,
            fontSize: 13,
            fontFamily: "inherit",
          }}
        />
        {search && (
          <button
            onClick={() => setSearch("")}
            style={{ background: "none", border: "none", color: COLORS.textMuted, cursor: "pointer", fontSize: 16 }}
          >
            ×
          </button>
        )}
      </div>

      {/* Right Side */}
      <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 16 }}>
        {/* Global Stats Ticker */}
        {globalData && (
          <div style={{ display: "flex", gap: 20, fontSize: 12 }}>
            <span style={{ color: COLORS.textMuted }}>
              MCap:{" "}
              <span style={{ color: COLORS.text, fontWeight: 600 }}>
                {formatPrice(globalData.total_market_cap?.usd)}
              </span>
            </span>
            <span style={{ color: COLORS.textMuted }}>
              BTC Dom:{" "}
              <span style={{ color: COLORS.accent, fontWeight: 600 }}>
                {globalData.market_cap_percentage?.btc?.toFixed(1)}%
              </span>
            </span>
          </div>
        )}

        {/* Refresh */}
        <button
          onClick={refreshCoins}
          style={{
            background: COLORS.accentSoft,
            border: `1px solid ${COLORS.border}`,
            color: COLORS.textSoft,
            borderRadius: 8,
            padding: "6px 12px",
            fontSize: 12,
            cursor: "pointer",
            fontFamily: "inherit",
            transition: "all 0.15s",
          }}
          onMouseEnter={(e) => { e.currentTarget.style.borderColor = COLORS.accentDim; e.currentTarget.style.color = COLORS.accent; }}
          onMouseLeave={(e) => { e.currentTarget.style.borderColor = COLORS.border; e.currentTarget.style.color = COLORS.textSoft; }}
        >
          ↻ Refresh
        </button>

        {/* User Avatar */}
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ textAlign: "right", display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 12, color: COLORS.text, fontWeight: 600 }}>
              {user?.displayName || user?.email?.split("@")[0]}
            </span>
            <span style={{ fontSize: 10, color: COLORS.accentDim }}>Pro</span>
          </div>
          {user?.photoURL ? (
            <img
              src={user.photoURL}
              alt={user.displayName}
              style={{ width: 34, height: 34, borderRadius: "50%", border: `2px solid ${COLORS.accentDim}` }}
            />
          ) : (
            <div
              style={{
                width: 34,
                height: 34,
                borderRadius: "50%",
                background: COLORS.accent,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 13,
                fontWeight: 700,
                color: "#0a0f0a",
                border: `2px solid ${COLORS.accentDim}`,
              }}
            >
              {initials}
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;

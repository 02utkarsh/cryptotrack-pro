// src/components/Sidebar.jsx
// ─────────────────────────────────────────────────────────────────────────────

import React from "react";
import { NavLink } from "react-router-dom";
import { COLORS, NAV_ITEMS } from "../utils/constants";
import { useAuth } from "../context/AuthContext";

const Sidebar = ({ collapsed, onToggle }) => {
  const { user, logout } = useAuth();

  const initials = user?.displayName
    ? user.displayName.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase()
    : user?.email?.[0]?.toUpperCase() || "U";

  return (
    <aside
      style={{
        width: collapsed ? 64 : 220,
        minHeight: "100vh",
        background: COLORS.surface,
        borderRight: `1px solid ${COLORS.border}`,
        display: "flex",
        flexDirection: "column",
        transition: "width 0.25s ease",
        flexShrink: 0,
        overflow: "hidden",
        position: "sticky",
        top: 0,
        height: "100vh",
      }}
    >
      {/* ── Logo ── */}
      <div
        style={{
          padding: "20px 16px",
          display: "flex",
          alignItems: "center",
          gap: 10,
          borderBottom: `1px solid ${COLORS.border}`,
          cursor: "pointer",
        }}
        onClick={onToggle}
      >
        <div
          style={{
            width: 36,
            height: 36,
            background: COLORS.accent,
            borderRadius: 8,
            flexShrink: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 16,
            fontWeight: 900,
            color: "#0a0f0a",
          }}
        >
          ₿
        </div>
        {!collapsed && (
          <div style={{ overflow: "hidden" }}>
            <div
              style={{
                color: COLORS.text,
                fontWeight: 800,
                fontSize: 15,
                whiteSpace: "nowrap",
                fontFamily: "'Space Grotesk', sans-serif",
                letterSpacing: "-0.3px",
              }}
            >
              CryptoTrack
            </div>
            <div style={{ color: COLORS.accentDim, fontSize: 10, letterSpacing: "1px" }}>
              PRO DASHBOARD
            </div>
          </div>
        )}
      </div>

      {/* ── Navigation ── */}
      <nav style={{ flex: 1, padding: "16px 8px" }}>
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.id}
            to={`/${item.id}`}
            style={({ isActive }) => ({
              display: "flex",
              alignItems: "center",
              gap: 12,
              padding: "10px 12px",
              borderRadius: 8,
              marginBottom: 4,
              textDecoration: "none",
              fontSize: 13,
              fontWeight: isActive ? 600 : 400,
              color: isActive ? COLORS.accent : COLORS.textSoft,
              background: isActive ? COLORS.accentSoft : "transparent",
              borderLeft: isActive ? `3px solid ${COLORS.accent}` : "3px solid transparent",
              transition: "all 0.15s ease",
              whiteSpace: "nowrap",
              overflow: "hidden",
            })}
          >
            <span style={{ fontSize: 16, flexShrink: 0 }}>{item.icon}</span>
            {!collapsed && <span>{item.label}</span>}
          </NavLink>
        ))}
      </nav>

      {/* ── Account Status ── */}
      {!collapsed && (
        <div
          style={{
            margin: "0 8px 8px",
            padding: "12px",
            borderRadius: 10,
            background: "rgba(163,230,53,0.04)",
            border: `1px solid ${COLORS.border}`,
          }}
        >
          <div style={{ color: COLORS.textMuted, fontSize: 10, letterSpacing: "1px", marginBottom: 4 }}>
            ACCOUNT STATUS
          </div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span style={{ color: COLORS.text, fontSize: 13, fontWeight: 700 }}>Pro Plan</span>
            <span
              style={{
                background: COLORS.accentGlow,
                color: COLORS.accent,
                fontSize: 10,
                padding: "2px 8px",
                borderRadius: 4,
                fontWeight: 700,
              }}
            >
              ACTIVE
            </span>
          </div>
        </div>
      )}

      {/* ── User ── */}
      <div
        style={{
          padding: "12px 8px",
          borderTop: `1px solid ${COLORS.border}`,
        }}
      >
        <div
          style={{
            padding: "10px 12px",
            borderRadius: 10,
            background: "rgba(163,230,53,0.04)",
            border: `1px solid ${COLORS.border}`,
            display: "flex",
            alignItems: "center",
            gap: 10,
          }}
        >
          {user?.photoURL ? (
            <img
              src={user.photoURL}
              alt={user.displayName}
              style={{ width: 32, height: 32, borderRadius: "50%", flexShrink: 0 }}
            />
          ) : (
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: "50%",
                background: COLORS.accent,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 12,
                fontWeight: 700,
                color: "#0a0f0a",
                flexShrink: 0,
              }}
            >
              {initials}
            </div>
          )}
          {!collapsed && (
            <div style={{ overflow: "hidden", flex: 1 }}>
              <div
                style={{
                  fontSize: 12,
                  color: COLORS.text,
                  fontWeight: 600,
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                {user?.displayName || user?.email?.split("@")[0]}
              </div>
              <div style={{ fontSize: 10, color: COLORS.accentDim }}>Premium Plan</div>
            </div>
          )}
        </div>
        {!collapsed && (
          <button
            onClick={logout}
            style={{
              width: "100%",
              marginTop: 8,
              padding: "8px 12px",
              borderRadius: 8,
              background: "transparent",
              border: `1px solid ${COLORS.border}`,
              color: COLORS.textMuted,
              fontSize: 12,
              cursor: "pointer",
              fontFamily: "inherit",
              transition: "all 0.15s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = COLORS.red;
              e.currentTarget.style.color = COLORS.red;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = COLORS.border;
              e.currentTarget.style.color = COLORS.textMuted;
            }}
          >
            Sign Out
          </button>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;

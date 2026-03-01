// src/components/StatCard.jsx
// ─────────────────────────────────────────────────────────────────────────────

import React from "react";
import { COLORS } from "../utils/constants";
import { formatPct } from "../utils/formatters";

const StatCard = ({ label, value, change, suffix, highlight = false }) => {
  return (
    <div
      style={{
        background: highlight ? "rgba(163,230,53,0.06)" : COLORS.card,
        border: `1px solid ${highlight ? COLORS.accentDim : COLORS.border}`,
        borderRadius: 14,
        padding: "18px 20px",
        transition: "all 0.2s",
      }}
    >
      <div
        style={{
          color: COLORS.textMuted,
          fontSize: 11,
          marginBottom: 8,
          textTransform: "uppercase",
          letterSpacing: "0.8px",
        }}
      >
        {label}
      </div>
      <div
        style={{
          color: highlight ? COLORS.accent : COLORS.text,
          fontSize: 22,
          fontWeight: 800,
          fontFamily: "'Space Grotesk', sans-serif",
          letterSpacing: "-0.5px",
          lineHeight: 1,
          marginBottom: change != null ? 6 : 0,
        }}
      >
        {value}
        {suffix && (
          <span style={{ fontSize: 14, fontWeight: 400, color: COLORS.textMuted, marginLeft: 4 }}>
            {suffix}
          </span>
        )}
      </div>
      {change != null && (
        <div
          style={{
            fontSize: 12,
            fontWeight: 600,
            color: change >= 0 ? COLORS.green : COLORS.red,
          }}
        >
          {formatPct(change)}
        </div>
      )}
    </div>
  );
};

export default StatCard;

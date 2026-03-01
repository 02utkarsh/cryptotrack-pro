// src/components/ChartTooltip.jsx
// ─────────────────────────────────────────────────────────────────────────────

import React from "react";
import { COLORS } from "../utils/constants";
import { formatPrice } from "../utils/formatters";

const ChartTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;

  return (
    <div
      style={{
        background: COLORS.card,
        border: `1px solid ${COLORS.border}`,
        borderRadius: 10,
        padding: "10px 14px",
        fontSize: 12,
        boxShadow: "0 8px 24px rgba(0,0,0,0.4)",
        minWidth: 120,
      }}
    >
      <div style={{ color: COLORS.textMuted, marginBottom: 6, fontSize: 11 }}>{label}</div>
      {payload.map((p, i) => (
        <div
          key={i}
          style={{
            color: p.color || COLORS.accent,
            fontWeight: 700,
            marginBottom: i < payload.length - 1 ? 4 : 0,
          }}
        >
          {p.name && (
            <span style={{ color: COLORS.textMuted, fontWeight: 400, marginRight: 6 }}>
              {p.name}:
            </span>
          )}
          {formatPrice(p.value)}
        </div>
      ))}
    </div>
  );
};

export default ChartTooltip;

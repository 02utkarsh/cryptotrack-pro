// src/components/AlertItem.jsx
// ─────────────────────────────────────────────────────────────────────────────

import React from "react";
import { COLORS } from "../utils/constants";
import { formatPrice } from "../utils/formatters";
import { useCrypto } from "../context/CryptoContext";

const AlertItem = ({ alert, onRemove }) => {
  const { coins } = useCrypto();
  const coin = coins.find((c) => c.id === alert.coinId);
  const currentPrice = coin?.current_price;

  const triggered =
    currentPrice &&
    ((alert.type === "above" && currentPrice >= parseFloat(alert.price)) ||
      (alert.type === "below" && currentPrice <= parseFloat(alert.price)));

  return (
    <div
      style={{
        background: COLORS.card,
        border: `1px solid ${triggered ? COLORS.accent : COLORS.border}`,
        borderRadius: 12,
        padding: "16px 20px",
        display: "flex",
        alignItems: "center",
        gap: 16,
        transition: "border-color 0.2s",
      }}
    >
      {/* Coin Image */}
      {alert.coinImage ? (
        <img
          src={alert.coinImage}
          alt={alert.coinName}
          style={{ width: 36, height: 36, borderRadius: "50%", flexShrink: 0 }}
        />
      ) : (
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: "50%",
            background: COLORS.surface,
            border: `1px solid ${COLORS.border}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: COLORS.textMuted,
            fontSize: 14,
            flexShrink: 0,
          }}
        >
          🔔
        </div>
      )}

      {/* Info */}
      <div style={{ flex: 1 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
          <span style={{ color: COLORS.text, fontWeight: 700, fontSize: 14 }}>{alert.coinName}</span>
          <span style={{ color: COLORS.textMuted, fontSize: 12 }}>{alert.coinSymbol}</span>
          {triggered && (
            <span
              style={{
                background: COLORS.accentGlow,
                color: COLORS.accent,
                fontSize: 10,
                padding: "2px 8px",
                borderRadius: 4,
                fontWeight: 700,
                letterSpacing: "0.5px",
              }}
            >
              ✓ TRIGGERED
            </span>
          )}
        </div>
        <div style={{ color: COLORS.textMuted, fontSize: 12 }}>
          Alert when price goes{" "}
          <span style={{ color: alert.type === "above" ? COLORS.green : COLORS.red, fontWeight: 600 }}>
            {alert.type}
          </span>{" "}
          <span style={{ color: COLORS.text }}>{formatPrice(parseFloat(alert.price))}</span>
          {currentPrice && (
            <span style={{ marginLeft: 10 }}>
              · Current:{" "}
              <span style={{ color: COLORS.text, fontWeight: 600 }}>{formatPrice(currentPrice)}</span>
            </span>
          )}
        </div>
        <div style={{ color: COLORS.textMuted, fontSize: 11, marginTop: 3 }}>
          📧 {alert.email} · Created {alert.created}
        </div>
      </div>

      {/* Remove Button */}
      <button
        onClick={() => onRemove(alert.id)}
        style={{
          background: "rgba(255,77,77,0.08)",
          border: `1px solid rgba(255,77,77,0.2)`,
          color: COLORS.red,
          borderRadius: 8,
          padding: "7px 14px",
          cursor: "pointer",
          fontSize: 12,
          fontFamily: "inherit",
          transition: "all 0.15s",
          flexShrink: 0,
        }}
        onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,77,77,0.15)")}
        onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(255,77,77,0.08)")}
      >
        Remove
      </button>
    </div>
  );
};

export default AlertItem;

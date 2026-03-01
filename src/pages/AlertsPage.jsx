// src/pages/AlertsPage.jsx
// ─────────────────────────────────────────────────────────────────────────────

import React from "react";
import { useLocation } from "react-router-dom";
import { COLORS } from "../utils/constants";
import { useCrypto } from "../context/CryptoContext";
import AlertForm from "../components/AlertForm";
import AlertItem from "../components/AlertItem";

const AlertsPage = () => {
  const { alerts, removeAlert } = useCrypto();
  const location = useLocation();
  const prefillCoinId = location.state?.coinId || "";

  const activeAlerts = alerts.filter((a) => a.active);
  const triggeredCount = alerts.filter((a) => {
    // Count triggered (component-level check) would need coins
    return false;
  }).length;

  return (
    <div style={{ animation: "fadeUp 0.3s ease" }}>
      <div style={{ marginBottom: 28 }}>
        <h2
          style={{
            fontSize: 22,
            fontWeight: 800,
            color: COLORS.text,
            fontFamily: "'Space Grotesk', sans-serif",
            letterSpacing: "-0.5px",
          }}
        >
          Price Alerts
        </h2>
        <p style={{ color: COLORS.textMuted, fontSize: 13, marginTop: 4 }}>
          Get notified by email when prices reach your targets
        </p>
      </div>

      {/* Alert Form */}
      <div style={{ marginBottom: 24 }}>
        <AlertForm prefillCoinId={prefillCoinId} />
      </div>

      {/* EmailJS Setup Notice */}
      <div
        style={{
          background: "rgba(163,230,53,0.04)",
          border: `1px solid ${COLORS.border}`,
          borderRadius: 10,
          padding: "14px 18px",
          marginBottom: 28,
          fontSize: 12,
          color: COLORS.textMuted,
          lineHeight: 1.7,
        }}
      >
        💡{" "}
        <strong style={{ color: COLORS.accent }}>Setup Email Alerts:</strong> To receive real
        emails, sign up at{" "}
        <a
          href="https://emailjs.com"
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: COLORS.accent }}
        >
          emailjs.com
        </a>
        , create a template with variables{" "}
        <code style={{ background: COLORS.surface, padding: "1px 6px", borderRadius: 4 }}>
          {"{{coin_name}}, {{condition}}, {{target_price}}, {{to_email}}"}
        </code>
        , and add your keys to{" "}
        <code style={{ background: COLORS.surface, padding: "1px 6px", borderRadius: 4 }}>
          .env
        </code>
        .
      </div>

      {/* Alerts List */}
      <div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 16,
          }}
        >
          <h3 style={{ fontSize: 15, fontWeight: 700, color: COLORS.text }}>
            Active Alerts{" "}
            {alerts.length > 0 && (
              <span
                style={{
                  background: COLORS.accentGlow,
                  color: COLORS.accent,
                  fontSize: 11,
                  padding: "2px 8px",
                  borderRadius: 4,
                  marginLeft: 8,
                  fontWeight: 700,
                }}
              >
                {alerts.length}
              </span>
            )}
          </h3>
        </div>

        {alerts.length === 0 ? (
          <div
            style={{
              textAlign: "center",
              padding: "60px 40px",
              border: `1px dashed ${COLORS.border}`,
              borderRadius: 14,
              color: COLORS.textMuted,
            }}
          >
            <div style={{ fontSize: 40, marginBottom: 16, opacity: 0.5 }}>🔔</div>
            <div style={{ fontSize: 15, color: COLORS.text, marginBottom: 8, fontWeight: 700 }}>
              No alerts set
            </div>
            <div style={{ fontSize: 13 }}>
              Create your first price alert using the form above
            </div>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {alerts.map((alert) => (
              <AlertItem key={alert.id} alert={alert} onRemove={removeAlert} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AlertsPage;

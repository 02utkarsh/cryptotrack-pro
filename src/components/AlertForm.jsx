// src/components/AlertForm.jsx
// ─────────────────────────────────────────────────────────────────────────────

import React, { useState } from "react";
import { COLORS } from "../utils/constants";
import { useCrypto } from "../context/CryptoContext";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { sendAlertEmail } from "../utils/emailService";

const InputField = ({ label, children }) => (
  <div>
    <label
      style={{
        display: "block",
        color: COLORS.textMuted,
        fontSize: 11,
        marginBottom: 6,
        textTransform: "uppercase",
        letterSpacing: "0.6px",
      }}
    >
      {label}
    </label>
    {children}
  </div>
);

const inputStyle = {
  width: "100%",
  background: COLORS.surface,
  border: `1px solid ${COLORS.border}`,
  color: COLORS.text,
  borderRadius: 8,
  padding: "10px 12px",
  fontSize: 13,
  fontFamily: "inherit",
  outline: "none",
  transition: "border-color 0.15s",
};

const AlertForm = ({ prefillCoinId = "" }) => {
  const { coins, addAlert } = useCrypto();
  const { user } = useAuth();
  const { showToast } = useToast();

  const [form, setForm] = useState({
    coinId: prefillCoinId,
    price: "",
    email: user?.email || "",
    type: "above",
  });

  const [submitting, setSubmitting] = useState(false);

  const set = (key) => (e) => setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const handleSubmit = async () => {
    if (!form.coinId || !form.price || !form.email) {
      showToast("Please fill in all fields", "error");
      return;
    }
    if (isNaN(parseFloat(form.price)) || parseFloat(form.price) <= 0) {
      showToast("Please enter a valid target price", "error");
      return;
    }

    setSubmitting(true);

    const coin = coins.find((c) => c.id === form.coinId);
    const alertData = {
      coinId: form.coinId,
      coinName: coin?.name || form.coinId,
      coinSymbol: coin?.symbol?.toUpperCase() || "",
      coinImage: coin?.image || "",
      price: form.price,
      email: form.email,
      type: form.type,
      currentPrice: coin?.current_price,
    };

    addAlert(alertData);

    // Attempt to send confirmation email
    const emailResult = await sendAlertEmail({
      toEmail: form.email,
      coinName: alertData.coinName,
      coinSymbol: alertData.coinSymbol,
      condition: form.type,
      targetPrice: form.price,
      currentPrice: coin?.current_price || 0,
      userName: user?.displayName || "Trader",
    });

    setSubmitting(false);

    if (emailResult.success) {
      showToast(`🔔 Alert set! Confirmation sent to ${form.email}`);
    } else {
      showToast(`🔔 Alert saved! (Email service not configured — see .env)`);
    }

    setForm((prev) => ({ ...prev, coinId: "", price: "", type: "above" }));
  };

  return (
    <div
      style={{
        background: COLORS.card,
        border: `1px solid ${COLORS.border}`,
        borderRadius: 14,
        padding: 24,
      }}
    >
      <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 20, color: COLORS.accent }}>
        🔔 Create New Alert
      </h3>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 14, marginBottom: 20 }}>
        <InputField label="Coin">
          <select
            value={form.coinId}
            onChange={set("coinId")}
            style={inputStyle}
            onFocus={(e) => (e.target.style.borderColor = COLORS.accentDim)}
            onBlur={(e) => (e.target.style.borderColor = COLORS.border)}
          >
            <option value="">Select coin...</option>
            {coins.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name} ({c.symbol?.toUpperCase()})
              </option>
            ))}
          </select>
        </InputField>

        <InputField label="Condition">
          <select
            value={form.type}
            onChange={set("type")}
            style={inputStyle}
            onFocus={(e) => (e.target.style.borderColor = COLORS.accentDim)}
            onBlur={(e) => (e.target.style.borderColor = COLORS.border)}
          >
            <option value="above">Price Goes Above</option>
            <option value="below">Price Goes Below</option>
          </select>
        </InputField>

        <InputField label="Target Price (USD)">
          <input
            type="number"
            placeholder="0.00"
            value={form.price}
            onChange={set("price")}
            style={inputStyle}
            onFocus={(e) => (e.target.style.borderColor = COLORS.accentDim)}
            onBlur={(e) => (e.target.style.borderColor = COLORS.border)}
          />
        </InputField>

        <InputField label="Email Address">
          <input
            type="email"
            placeholder="you@email.com"
            value={form.email}
            onChange={set("email")}
            style={inputStyle}
            onFocus={(e) => (e.target.style.borderColor = COLORS.accentDim)}
            onBlur={(e) => (e.target.style.borderColor = COLORS.border)}
          />
        </InputField>
      </div>

      <button
        onClick={handleSubmit}
        disabled={submitting}
        style={{
          background: submitting ? COLORS.accentDim : COLORS.accent,
          border: "none",
          color: "#0a0f0a",
          borderRadius: 8,
          padding: "11px 24px",
          fontSize: 13,
          fontWeight: 800,
          cursor: submitting ? "not-allowed" : "pointer",
          fontFamily: "inherit",
          boxShadow: `0 4px 20px rgba(163,230,53,0.25)`,
          transition: "all 0.15s",
        }}
        onMouseEnter={(e) => !submitting && (e.currentTarget.style.transform = "translateY(-1px)")}
        onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
      >
        {submitting ? "Setting Alert..." : "🔔 Create Alert"}
      </button>
    </div>
  );
};

export default AlertForm;

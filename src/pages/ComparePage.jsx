// src/pages/ComparePage.jsx
// ─────────────────────────────────────────────────────────────────────────────

import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend,
} from "recharts";
import { COLORS } from "../utils/constants";
import { formatPrice, formatPct } from "../utils/formatters";
import { useCrypto } from "../context/CryptoContext";
import useCompareCoins from "../hooks/useCompareCoins";
import ChartTooltip from "../components/ChartTooltip";

const ComparePage = () => {
  const location = useLocation();
  const { coins } = useCrypto();

  const [coin1Id, setCoin1Id] = useState(location.state?.coin1 || "bitcoin");
  const [coin2Id, setCoin2Id] = useState(location.state?.coin2 || "ethereum");
  const [days, setDays] = useState(30);

  const { merged } = useCompareCoins(coin1Id, coin2Id, days);

  const coin1 = coins.find((c) => c.id === coin1Id);
  const coin2 = coins.find((c) => c.id === coin2Id);

  const selectStyle = {
    width: "100%",
    background: COLORS.surface,
    border: `1px solid ${COLORS.border}`,
    color: COLORS.text,
    borderRadius: 8,
    padding: "10px 12px",
    fontSize: 13,
    fontFamily: "inherit",
    outline: "none",
    cursor: "pointer",
    transition: "border-color 0.15s",
  };

  const statRows = [
    ["Price",       formatPrice(coin1?.current_price),         formatPrice(coin2?.current_price)],
    ["24H Change",  formatPct(coin1?.price_change_percentage_24h), formatPct(coin2?.price_change_percentage_24h)],
    ["Market Cap",  formatPrice(coin1?.market_cap),            formatPrice(coin2?.market_cap)],
    ["24H Volume",  formatPrice(coin1?.total_volume),          formatPrice(coin2?.total_volume)],
    ["MCap Rank",   `#${coin1?.market_cap_rank || "—"}`,       `#${coin2?.market_cap_rank || "—"}`],
  ];

  const COIN1_COLOR = COLORS.accent;
  const COIN2_COLOR = COLORS.blue;

  return (
    <div style={{ animation: "fadeUp 0.3s ease" }}>
      <div style={{ marginBottom: 28 }}>
        <h2 style={{ fontSize: 22, fontWeight: 800, color: COLORS.text, fontFamily: "'Space Grotesk', sans-serif", letterSpacing: "-0.5px" }}>
          Compare Assets
        </h2>
        <p style={{ color: COLORS.textMuted, fontSize: 13, marginTop: 4 }}>
          Side-by-side price performance comparison
        </p>
      </div>

      {/* Selectors */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr auto 1fr", gap: 16, alignItems: "center", marginBottom: 24 }}>
        {/* Coin 1 */}
        <div style={{ background: COLORS.card, border: `1px solid ${COLORS.accentDim}`, borderRadius: 14, padding: 20 }}>
          <div style={{ color: COLORS.accent, fontSize: 11, letterSpacing: "0.5px", marginBottom: 10, fontWeight: 700 }}>ASSET 1</div>
          <select
            value={coin1Id}
            onChange={(e) => setCoin1Id(e.target.value)}
            style={selectStyle}
            onFocus={(e) => (e.target.style.borderColor = COLORS.accentDim)}
            onBlur={(e) => (e.target.style.borderColor = COLORS.border)}
          >
            {coins.map((c) => (
              <option key={c.id} value={c.id}>{c.name} ({c.symbol?.toUpperCase()})</option>
            ))}
          </select>
          {coin1 && (
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 14 }}>
              <img src={coin1.image} style={{ width: 30, height: 30, borderRadius: "50%" }} alt="" />
              <div>
                <div style={{ color: COIN1_COLOR, fontWeight: 800, fontSize: 18, fontFamily: "'Space Grotesk', sans-serif" }}>
                  {formatPrice(coin1.current_price)}
                </div>
                <div style={{ color: coin1.price_change_percentage_24h >= 0 ? COLORS.green : COLORS.red, fontSize: 12, marginTop: 2 }}>
                  {formatPct(coin1.price_change_percentage_24h)} (24h)
                </div>
              </div>
            </div>
          )}
        </div>

        {/* VS Badge */}
        <div style={{
          width: 44, height: 44, borderRadius: "50%",
          background: COLORS.surface, border: `1px solid ${COLORS.border}`,
          display: "flex", alignItems: "center", justifyContent: "center",
          color: COLORS.textMuted, fontSize: 12, fontWeight: 700, flexShrink: 0,
        }}>
          VS
        </div>

        {/* Coin 2 */}
        <div style={{ background: COLORS.card, border: `1px solid #2563eb`, borderRadius: 14, padding: 20 }}>
          <div style={{ color: COIN2_COLOR, fontSize: 11, letterSpacing: "0.5px", marginBottom: 10, fontWeight: 700 }}>ASSET 2</div>
          <select
            value={coin2Id}
            onChange={(e) => setCoin2Id(e.target.value)}
            style={selectStyle}
            onFocus={(e) => (e.target.style.borderColor = "#2563eb")}
            onBlur={(e) => (e.target.style.borderColor = COLORS.border)}
          >
            {coins.map((c) => (
              <option key={c.id} value={c.id}>{c.name} ({c.symbol?.toUpperCase()})</option>
            ))}
          </select>
          {coin2 && (
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 14 }}>
              <img src={coin2.image} style={{ width: 30, height: 30, borderRadius: "50%" }} alt="" />
              <div>
                <div style={{ color: COIN2_COLOR, fontWeight: 800, fontSize: 18, fontFamily: "'Space Grotesk', sans-serif" }}>
                  {formatPrice(coin2.current_price)}
                </div>
                <div style={{ color: coin2.price_change_percentage_24h >= 0 ? COLORS.green : COLORS.red, fontSize: 12, marginTop: 2 }}>
                  {formatPct(coin2.price_change_percentage_24h)} (24h)
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Time Range */}
      <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        {[7, 14, 30, 90].map((d) => (
          <button
            key={d}
            onClick={() => setDays(d)}
            style={{
              padding: "6px 14px", borderRadius: 8, border: "none",
              background: days === d ? COLORS.accent : COLORS.surface,
              color: days === d ? "#0a0f0a" : COLORS.textMuted,
              fontSize: 12, cursor: "pointer",
              fontWeight: days === d ? 800 : 400,
              fontFamily: "inherit",
            }}
          >
            {d}D
          </button>
        ))}
      </div>

      {/* Chart */}
      <div style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: "20px 20px 10px", marginBottom: 20 }}>
        <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 16, color: COLORS.text }}>
          {days}-Day Price Comparison
        </h3>
        {merged.length === 0 ? (
          <div style={{ height: 320, display: "flex", alignItems: "center", justifyContent: "center", color: COLORS.textMuted, animation: "pulse 1.5s infinite", fontSize: 13 }}>
            Loading comparison data...
          </div>
        ) : (
          <ResponsiveContainer width="100%" height={320}>
            <LineChart data={merged}>
              <CartesianGrid stroke={COLORS.border} strokeDasharray="3 3" vertical={false} />
              <XAxis
                dataKey="time"
                tick={{ fill: COLORS.textMuted, fontSize: 10 }}
                tickLine={false}
                axisLine={false}
                interval={Math.floor(merged.length / 7)}
              />
              <YAxis
                yAxisId="left"
                orientation="left"
                tick={{ fill: COLORS.textMuted, fontSize: 10 }}
                tickLine={false}
                axisLine={false}
                tickFormatter={(v) => v >= 1000 ? `$${(v / 1000).toFixed(0)}k` : `$${v.toFixed(2)}`}
                width={65}
                domain={["auto", "auto"]}
              />
              <YAxis
                yAxisId="right"
                orientation="right"
                tick={{ fill: COLORS.textMuted, fontSize: 10 }}
                tickLine={false}
                axisLine={false}
                tickFormatter={(v) => v >= 1000 ? `$${(v / 1000).toFixed(0)}k` : `$${v.toFixed(2)}`}
                width={65}
                domain={["auto", "auto"]}
              />
              <Tooltip content={<ChartTooltip />} />
              <Legend
                wrapperStyle={{ color: COLORS.textMuted, fontSize: 12, paddingTop: 12 }}
              />
              <Line
                yAxisId="left"
                type="monotone"
                dataKey={coin1Id}
                stroke={COIN1_COLOR}
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 5, fill: COIN1_COLOR }}
                name={coin1?.name || coin1Id}
              />
              <Line
                yAxisId="right"
                type="monotone"
                dataKey={coin2Id}
                stroke={COIN2_COLOR}
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 5, fill: COIN2_COLOR }}
                name={coin2?.name || coin2Id}
              />
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>

      {/* Stats Comparison Table */}
      {coin1 && coin2 && (
        <div style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 14, overflow: "hidden" }}>
          {/* Header */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", padding: "14px 20px", borderBottom: `1px solid ${COLORS.border}` }}>
            <span style={{ color: COLORS.textMuted, fontSize: 11, textTransform: "uppercase", letterSpacing: "0.5px" }}>Metric</span>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <img src={coin1.image} style={{ width: 20, height: 20, borderRadius: "50%" }} alt="" />
              <span style={{ color: COIN1_COLOR, fontSize: 13, fontWeight: 700 }}>{coin1.name}</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <img src={coin2.image} style={{ width: 20, height: 20, borderRadius: "50%" }} alt="" />
              <span style={{ color: COIN2_COLOR, fontSize: 13, fontWeight: 700 }}>{coin2.name}</span>
            </div>
          </div>
          {statRows.map(([label, v1, v2], i) => (
            <div key={label} style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", padding: "12px 20px", borderBottom: i < statRows.length - 1 ? `1px solid ${COLORS.border}` : "none", alignItems: "center" }}>
              <span style={{ color: COLORS.textMuted, fontSize: 13 }}>{label}</span>
              <span style={{ color: COLORS.text, fontSize: 13, fontWeight: 600 }}>{v1}</span>
              <span style={{ color: COLORS.text, fontSize: 13, fontWeight: 600 }}>{v2}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ComparePage;

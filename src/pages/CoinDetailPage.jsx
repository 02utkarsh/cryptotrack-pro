// src/pages/CoinDetailPage.jsx
// ─────────────────────────────────────────────────────────────────────────────

import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer,
} from "recharts";
import { COLORS, CHART_RANGES } from "../utils/constants";
import { formatPrice, formatPct, formatNumber } from "../utils/formatters";
import { useCrypto } from "../context/CryptoContext";
import useCoinDetail from "../hooks/useCoinDetail";
import ChartTooltip from "../components/ChartTooltip";

const CoinDetailPage = () => {
  const { coinId } = useParams();
  const navigate = useNavigate();
  const { watchlist, toggleWatchlist } = useCrypto();

  const [chartDays, setChartDays] = useState(7);
  const { detail, chartData, loading } = useCoinDetail(coinId, chartDays);

  const isWatched = watchlist.includes(coinId);
  const priceChange = detail?.market_data?.price_change_percentage_24h;

  if (loading && !detail) {
    return (
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "60vh", color: COLORS.textMuted, animation: "pulse 1.5s infinite" }}>
        Loading coin data...
      </div>
    );
  }

  if (!detail) return null;

  const md = detail.market_data;

  return (
    <div style={{ animation: "fadeUp 0.3s ease" }}>
      {/* Breadcrumb */}
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 20, fontSize: 13, color: COLORS.textMuted }}>
        <button onClick={() => navigate("/market")} style={{ background: "none", border: "none", color: COLORS.textMuted, cursor: "pointer", fontFamily: "inherit", fontSize: 13, padding: 0 }}>
          ← Market
        </button>
        <span>/</span>
        <span style={{ color: COLORS.text }}>{detail.name}</span>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 20 }}>
        {/* ── LEFT COLUMN ── */}
        <div>
          {/* Coin Header */}
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 28 }}>
            <img
              src={detail.image?.large}
              alt={detail.name}
              style={{ width: 60, height: 60, borderRadius: "50%", border: `2px solid ${COLORS.border}` }}
            />
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
                <h1 style={{ fontSize: 28, fontWeight: 900, fontFamily: "'Space Grotesk', sans-serif", color: COLORS.text, letterSpacing: "-1px" }}>
                  {detail.name}
                </h1>
                <span style={{ color: COLORS.textMuted, fontSize: 16, fontWeight: 500 }}>
                  {detail.symbol?.toUpperCase()}
                </span>
                {detail.market_cap_rank && (
                  <span style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, color: COLORS.textMuted, fontSize: 11, padding: "2px 8px", borderRadius: 6 }}>
                    #{detail.market_cap_rank}
                  </span>
                )}
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 6 }}>
                <span style={{ fontSize: 30, fontWeight: 800, color: COLORS.text, fontFamily: "'Space Grotesk', sans-serif", letterSpacing: "-1px" }}>
                  {formatPrice(md?.current_price?.usd)}
                </span>
                <span style={{
                  background: priceChange >= 0 ? "rgba(163,230,53,0.12)" : "rgba(255,77,77,0.12)",
                  color: priceChange >= 0 ? COLORS.green : COLORS.red,
                  padding: "4px 12px", borderRadius: 8, fontSize: 14, fontWeight: 700,
                }}>
                  {formatPct(priceChange)}
                </span>
              </div>
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <button
                onClick={() => { navigate("/alerts", { state: { coinId } }); }}
                style={{ background: "transparent", border: `1px solid ${COLORS.border}`, color: COLORS.text, borderRadius: 10, padding: "10px 18px", cursor: "pointer", fontSize: 13, fontFamily: "inherit", transition: "all 0.15s" }}
                onMouseEnter={(e) => e.currentTarget.style.borderColor = COLORS.accentDim}
                onMouseLeave={(e) => e.currentTarget.style.borderColor = COLORS.border}
              >
                🔔 Set Alert
              </button>
              <button
                onClick={() => toggleWatchlist(coinId)}
                style={{
                  background: isWatched ? COLORS.accentGlow : "transparent",
                  border: `1px solid ${isWatched ? COLORS.accent : COLORS.border}`,
                  color: isWatched ? COLORS.accent : COLORS.textSoft,
                  borderRadius: 10, padding: "10px 18px", cursor: "pointer", fontSize: 13, fontFamily: "inherit", transition: "all 0.15s",
                }}
              >
                {isWatched ? "★ Watchlisted" : "☆ Watchlist"}
              </button>
            </div>
          </div>

          {/* Chart */}
          <div style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: "20px", marginBottom: 20 }}>
            {/* Time Range Selector */}
            <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
              {CHART_RANGES.map(({ days, label }) => (
                <button
                  key={days}
                  onClick={() => setChartDays(days)}
                  style={{
                    padding: "6px 16px", borderRadius: 8, border: "none",
                    background: chartDays === days ? COLORS.accent : COLORS.surface,
                    color: chartDays === days ? "#0a0f0a" : COLORS.textMuted,
                    fontSize: 12, cursor: "pointer",
                    fontWeight: chartDays === days ? 800 : 400,
                    fontFamily: "inherit", transition: "all 0.15s",
                  }}
                >
                  {label}
                </button>
              ))}
            </div>

            {chartData.length === 0 ? (
              <div style={{ height: 280, display: "flex", alignItems: "center", justifyContent: "center", color: COLORS.textMuted, animation: "pulse 1.5s infinite", fontSize: 13 }}>
                Loading chart...
              </div>
            ) : (
              <ResponsiveContainer width="100%" height={280}>
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="priceGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={COLORS.accent} stopOpacity={0.2} />
                      <stop offset="95%" stopColor={COLORS.accent} stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke={COLORS.border} strokeDasharray="3 3" vertical={false} />
                  <XAxis
                    dataKey="time"
                    tick={{ fill: COLORS.textMuted, fontSize: 10 }}
                    tickLine={false}
                    axisLine={false}
                    interval="preserveStartEnd"
                  />
                  <YAxis
                    tick={{ fill: COLORS.textMuted, fontSize: 10 }}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(v) => v >= 1000 ? `$${(v / 1000).toFixed(0)}k` : `$${v.toFixed(2)}`}
                    width={65}
                    domain={["auto", "auto"]}
                  />
                  <Tooltip content={<ChartTooltip />} />
                  <Area
                    type="monotone"
                    dataKey="price"
                    stroke={COLORS.accent}
                    strokeWidth={2}
                    fill="url(#priceGrad)"
                    dot={false}
                    activeDot={{ r: 5, fill: COLORS.accent, stroke: COLORS.bg, strokeWidth: 2 }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            )}
          </div>

          {/* Stats Grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: 20 }}>
            {[
              { label: "Market Cap",     value: formatPrice(md?.market_cap?.usd) },
              { label: "FDV",            value: formatPrice(md?.fully_diluted_valuation?.usd) },
              { label: "Circ. Supply",   value: formatNumber(md?.circulating_supply) },
              { label: "24H Volume",     value: formatPrice(md?.total_volume?.usd) },
            ].map((s) => (
              <div key={s.label} style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: "16px" }}>
                <div style={{ color: COLORS.textMuted, fontSize: 10, marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.5px" }}>{s.label}</div>
                <div style={{ color: COLORS.text, fontSize: 16, fontWeight: 700, fontFamily: "'Space Grotesk', sans-serif" }}>{s.value}</div>
              </div>
            ))}
          </div>

          {/* Price Performance */}
          <div style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: 20 }}>
            <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 18, color: COLORS.text }}>Price Performance</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
              {[
                { label: "All-Time High",  value: formatPrice(md?.ath?.usd),  sub: `${formatPct(md?.ath_change_percentage?.usd)} from ATH` },
                { label: "All-Time Low",   value: formatPrice(md?.atl?.usd),  sub: `${formatPct(md?.atl_change_percentage?.usd)} from ATL` },
                { label: "7D Change",      value: formatPct(md?.price_change_percentage_7d) },
                { label: "30D Change",     value: formatPct(md?.price_change_percentage_30d) },
                { label: "1Y Change",      value: formatPct(md?.price_change_percentage_1y) },
              ].map((r, i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", borderBottom: i < 4 ? `1px solid ${COLORS.border}` : "none" }}>
                  <span style={{ color: COLORS.textMuted, fontSize: 13 }}>{r.label}</span>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ color: COLORS.text, fontSize: 13, fontWeight: 600 }}>{r.value}</div>
                    {r.sub && <div style={{ color: COLORS.textMuted, fontSize: 11, marginTop: 2 }}>{r.sub}</div>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── RIGHT COLUMN ── */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {/* About */}
          <div style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: 20 }}>
            <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 14, color: COLORS.accent }}>
              About {detail.name}
            </h3>
            <p
              style={{ color: COLORS.textMuted, fontSize: 12, lineHeight: 1.8 }}
              dangerouslySetInnerHTML={{
                __html: (detail.description?.en || "No description available.")
                  .split(". ").slice(0, 5).join(". ") + ".",
              }}
            />
          </div>

          {/* Quick Actions */}
          <div style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: 20 }}>
            <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 14, color: COLORS.text }}>Quick Actions</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <button
                onClick={() => navigate("/alerts", { state: { coinId } })}
                style={{ padding: "10px 16px", background: COLORS.accentGlow, border: `1px solid ${COLORS.accentDim}`, color: COLORS.accent, borderRadius: 8, cursor: "pointer", fontSize: 13, fontFamily: "inherit", textAlign: "left" }}
              >
                🔔 Set Price Alert
              </button>
              <button
                onClick={() => navigate("/compare", { state: { coin1: coinId } })}
                style={{ padding: "10px 16px", background: COLORS.surface, border: `1px solid ${COLORS.border}`, color: COLORS.textSoft, borderRadius: 8, cursor: "pointer", fontSize: 13, fontFamily: "inherit", textAlign: "left" }}
              >
                ⇄ Compare with another
              </button>
              <button
                onClick={() => toggleWatchlist(coinId)}
                style={{ padding: "10px 16px", background: COLORS.surface, border: `1px solid ${COLORS.border}`, color: COLORS.textSoft, borderRadius: 8, cursor: "pointer", fontSize: 13, fontFamily: "inherit", textAlign: "left" }}
              >
                {isWatched ? "★ Remove from Watchlist" : "☆ Add to Watchlist"}
              </button>
            </div>
          </div>

          {/* Links */}
          {(detail.links?.homepage?.[0] || detail.links?.blockchain_site?.[0]) && (
            <div style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: 20 }}>
              <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 14, color: COLORS.text }}>Links</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {detail.links?.homepage?.[0] && (
                  <a href={detail.links.homepage[0]} target="_blank" rel="noopener noreferrer" style={{ color: COLORS.accent, fontSize: 12, textDecoration: "none" }}>
                    🌐 Official Website ↗
                  </a>
                )}
                {detail.links?.subreddit_url && (
                  <a href={detail.links.subreddit_url} target="_blank" rel="noopener noreferrer" style={{ color: COLORS.accent, fontSize: 12, textDecoration: "none" }}>
                    💬 Reddit ↗
                  </a>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CoinDetailPage;

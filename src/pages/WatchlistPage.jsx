// src/pages/WatchlistPage.jsx
// ─────────────────────────────────────────────────────────────────────────────

import React from "react";
import { useNavigate } from "react-router-dom";
import { COLORS } from "../utils/constants";
import { formatPrice, formatPct } from "../utils/formatters";
import { useCrypto } from "../context/CryptoContext";
import Sparkline from "../components/Sparkline";

const WatchlistPage = () => {
  const { coins, watchlist, toggleWatchlist } = useCrypto();
  const navigate = useNavigate();

  const watchlistCoins = coins.filter((c) => watchlist.includes(c.id));

  return (
    <div style={{ animation: "fadeUp 0.3s ease" }}>
      <div style={{ marginBottom: 28 }}>
        <h2 style={{ fontSize: 22, fontWeight: 800, color: COLORS.text, fontFamily: "'Space Grotesk', sans-serif", letterSpacing: "-0.5px" }}>
          Your Watchlist
        </h2>
        <p style={{ color: COLORS.textMuted, fontSize: 13, marginTop: 4 }}>
          {watchlistCoins.length} {watchlistCoins.length === 1 ? "asset" : "assets"} tracked
        </p>
      </div>

      {watchlistCoins.length === 0 ? (
        <div
          style={{
            textAlign: "center",
            padding: "80px 40px",
            border: `1px dashed ${COLORS.border}`,
            borderRadius: 16,
            color: COLORS.textMuted,
          }}
        >
          <div style={{ fontSize: 48, marginBottom: 16, opacity: 0.4 }}>★</div>
          <div style={{ fontSize: 16, color: COLORS.text, marginBottom: 8, fontWeight: 700 }}>
            No assets in watchlist
          </div>
          <div style={{ fontSize: 13, marginBottom: 24 }}>
            Star coins in the market view to track them here
          </div>
          <button
            onClick={() => navigate("/market")}
            style={{
              background: COLORS.accent,
              border: "none",
              color: "#0a0f0a",
              borderRadius: 8,
              padding: "10px 24px",
              fontSize: 13,
              fontWeight: 700,
              cursor: "pointer",
              fontFamily: "inherit",
            }}
          >
            Browse Market
          </button>
        </div>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: 16,
          }}
        >
          {watchlistCoins.map((coin) => {
            const change = coin.price_change_percentage_24h;
            const positive = change >= 0;

            return (
              <div
                key={coin.id}
                style={{
                  background: COLORS.card,
                  border: `1px solid ${COLORS.border}`,
                  borderRadius: 14,
                  padding: 20,
                  cursor: "pointer",
                  transition: "all 0.15s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = COLORS.borderHover;
                  e.currentTarget.style.transform = "translateY(-2px)";
                  e.currentTarget.style.boxShadow = "0 8px 24px rgba(0,0,0,0.3)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = COLORS.border;
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "none";
                }}
                onClick={() => navigate(`/coin/${coin.id}`)}
              >
                {/* Header */}
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <img
                      src={coin.image}
                      alt={coin.name}
                      style={{ width: 38, height: 38, borderRadius: "50%" }}
                    />
                    <div>
                      <div style={{ color: COLORS.text, fontWeight: 700, fontSize: 14 }}>{coin.name}</div>
                      <div style={{ color: COLORS.textMuted, fontSize: 11 }}>{coin.symbol?.toUpperCase()}</div>
                    </div>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleWatchlist(coin.id);
                    }}
                    style={{
                      background: "rgba(163,230,53,0.08)",
                      border: `1px solid ${COLORS.accentDim}`,
                      color: COLORS.accent,
                      width: 32,
                      height: 32,
                      borderRadius: 8,
                      cursor: "pointer",
                      fontSize: 16,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                    title="Remove from watchlist"
                  >
                    ★
                  </button>
                </div>

                {/* Price & Change */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
                  <div>
                    <div
                      style={{
                        fontSize: 20,
                        fontWeight: 800,
                        color: COLORS.text,
                        fontFamily: "'Space Grotesk', sans-serif",
                        letterSpacing: "-0.5px",
                        marginBottom: 4,
                      }}
                    >
                      {formatPrice(coin.current_price)}
                    </div>
                    <div
                      style={{
                        fontSize: 12,
                        fontWeight: 600,
                        color: positive ? COLORS.green : COLORS.red,
                      }}
                    >
                      {formatPct(change)} (24h)
                    </div>
                  </div>
                  <Sparkline data={coin.sparkline_in_7d?.price} positive={positive} />
                </div>

                {/* Market Cap */}
                <div
                  style={{
                    marginTop: 14,
                    paddingTop: 14,
                    borderTop: `1px solid ${COLORS.border}`,
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: 11,
                    color: COLORS.textMuted,
                  }}
                >
                  <span>Market Cap</span>
                  <span style={{ color: COLORS.textSoft }}>{formatPrice(coin.market_cap)}</span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default WatchlistPage;

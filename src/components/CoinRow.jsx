// src/components/CoinRow.jsx
// ─────────────────────────────────────────────────────────────────────────────

import React from "react";
import { useNavigate } from "react-router-dom";
import { COLORS } from "../utils/constants";
import { formatPrice, formatPct, formatNumber } from "../utils/formatters";
import { useCrypto } from "../context/CryptoContext";
import Sparkline from "./Sparkline";

const CoinRow = ({ coin, index }) => {
  const navigate = useNavigate();
  const { watchlist, toggleWatchlist } = useCrypto();

  const change24 = coin.price_change_percentage_24h;
  const change7d  = coin.price_change_percentage_7d_in_currency;
  const isWatched = watchlist.includes(coin.id);

  return (
    <div
      className="coin-row"
      onClick={() => navigate(`/coin/${coin.id}`)}
      style={{
        display: "grid",
        gridTemplateColumns: "48px 2.5fr 1fr 1fr 1fr 1fr 1fr 88px",
        padding: "14px 20px",
        borderBottom: `1px solid ${COLORS.border}`,
        cursor: "pointer",
        transition: "background 0.12s",
        alignItems: "center",
      }}
    >
      {/* Rank */}
      <span style={{ color: COLORS.textMuted, fontSize: 13 }}>
        {coin.market_cap_rank}
      </span>

      {/* Name */}
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <img
          src={coin.image}
          alt={coin.name}
          style={{ width: 30, height: 30, borderRadius: "50%", flexShrink: 0 }}
          onError={(e) => (e.target.style.display = "none")}
        />
        <div>
          <div style={{ color: COLORS.text, fontSize: 13, fontWeight: 700 }}>
            {coin.name}
          </div>
          <div style={{ color: COLORS.textMuted, fontSize: 11 }}>
            {coin.symbol?.toUpperCase()}
          </div>
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleWatchlist(coin.id);
          }}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            fontSize: 15,
            color: isWatched ? COLORS.accent : COLORS.textMuted,
            marginLeft: 4,
            transition: "color 0.15s, transform 0.15s",
            padding: 2,
          }}
          title={isWatched ? "Remove from watchlist" : "Add to watchlist"}
        >
          {isWatched ? "★" : "☆"}
        </button>
      </div>

      {/* Price */}
      <span
        style={{
          textAlign: "right",
          color: COLORS.text,
          fontSize: 13,
          fontWeight: 600,
          fontFamily: "'Space Grotesk', sans-serif",
        }}
      >
        {formatPrice(coin.current_price)}
      </span>

      {/* 24H % */}
      <span
        style={{
          textAlign: "right",
          fontSize: 12,
          fontWeight: 600,
          color: change24 >= 0 ? COLORS.green : COLORS.red,
        }}
      >
        {formatPct(change24)}
      </span>

      {/* 7D % */}
      <span
        style={{
          textAlign: "right",
          fontSize: 12,
          fontWeight: 600,
          color: change7d >= 0 ? COLORS.green : COLORS.red,
        }}
      >
        {formatPct(change7d)}
      </span>

      {/* Market Cap */}
      <span style={{ textAlign: "right", color: COLORS.textSoft, fontSize: 12 }}>
        {formatPrice(coin.market_cap)}
      </span>

      {/* Volume */}
      <span style={{ textAlign: "right", color: COLORS.textSoft, fontSize: 12 }}>
        {formatPrice(coin.total_volume)}
      </span>

      {/* 7D Sparkline */}
      <div style={{ display: "flex", justifyContent: "center" }}>
        <Sparkline data={coin.sparkline_in_7d?.price} positive={change7d >= 0} />
      </div>
    </div>
  );
};

export default CoinRow;

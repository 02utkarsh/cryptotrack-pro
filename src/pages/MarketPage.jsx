// src/pages/MarketPage.jsx
// ─────────────────────────────────────────────────────────────────────────────

import React from "react";
import { COLORS } from "../utils/constants";
import { formatPrice, formatPct } from "../utils/formatters";
import { useCrypto } from "../context/CryptoContext";
import StatCard from "../components/StatCard"; 
import CoinRow from "../components/CoinRow";

const MarketPage = () => {
  const { filteredCoins, globalData, loading, error, search } = useCrypto();

  return (
    <div style={{ animation: "fadeUp 0.3s ease" }}>
      {/* Global Stats Row */}
      {globalData && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14, marginBottom: 28 }}>
          <StatCard
            label="Total Market Cap"
            value={formatPrice(globalData.total_market_cap?.usd)}
            change={globalData.market_cap_change_percentage_24h_usd}
          />
          <StatCard
            label="24h Volume"
            value={formatPrice(globalData.total_volume?.usd)}
          />
          <StatCard
            label="BTC Dominance"
            value={`${globalData.market_cap_percentage?.btc?.toFixed(1)}%`}
            highlight
          />
          <StatCard
            label="Active Cryptos"
            value={globalData.active_cryptocurrencies?.toLocaleString()}
          />
        </div>
      )}

      {/* Table Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
        <div>
          <h2
            style={{
              fontSize: 22,
              fontWeight: 800,
              color: COLORS.text,
              fontFamily: "'Space Grotesk', sans-serif",
              letterSpacing: "-0.5px",
            }}
          >
            Market Watchlist
          </h2>
          <p style={{ color: COLORS.textMuted, fontSize: 12, marginTop: 3 }}>
            {search
              ? `${filteredCoins.length} results for "${search}"`
              : "Real-time performance of top 50 cryptocurrencies"}
          </p>
        </div>
      </div>

      {/* Table */}
      <div
        style={{
          background: COLORS.card,
          border: `1px solid ${COLORS.border}`,
          borderRadius: 14,
          overflow: "hidden",
        }}
      >
        {/* Table Head */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "48px 2.5fr 1fr 1fr 1fr 1fr 1fr 88px",
            padding: "12px 20px",
            borderBottom: `1px solid ${COLORS.border}`,
            fontSize: 11,
            color: COLORS.textMuted,
            textTransform: "uppercase",
            letterSpacing: "0.6px",
          }}
        >
          <span>#</span>
          <span>Asset Name</span>
          <span style={{ textAlign: "right" }}>Price</span>
          <span style={{ textAlign: "right" }}>24H %</span>
          <span style={{ textAlign: "right" }}>7D %</span>
          <span style={{ textAlign: "right" }}>Market Cap</span>
          <span style={{ textAlign: "right" }}>Volume (24H)</span>
          <span style={{ textAlign: "center" }}>7D Chart</span>
        </div>

        {/* Loading */}
        {loading && (
          <div style={{ padding: "60px 0", textAlign: "center", color: COLORS.textMuted }}>
            <div style={{ fontSize: 14, animation: "pulse 1.5s infinite" }}>
              Loading market data...
            </div>
          </div>
        )}

        {/* Error */}
        {error && !loading && (
          <div style={{ padding: "60px 0", textAlign: "center" }}>
            <div style={{ color: COLORS.red, fontSize: 14, marginBottom: 8 }}>
              Failed to load market data
            </div>
            <div style={{ color: COLORS.textMuted, fontSize: 12 }}>{error}</div>
          </div>
        )}

        {/* Empty */}
        {!loading && !error && filteredCoins.length === 0 && (
          <div style={{ padding: "60px 0", textAlign: "center", color: COLORS.textMuted }}>
            <div style={{ fontSize: 32, marginBottom: 12 }}>◎</div>
            <div style={{ fontSize: 14, color: COLORS.text, marginBottom: 6 }}>No coins found</div>
            <div style={{ fontSize: 12 }}>Try a different search term</div>
          </div>
        )}

        {/* Coin Rows */}
        {!loading &&
          !error &&
          filteredCoins.map((coin, i) => <CoinRow key={coin.id} coin={coin} index={i} />)}

        {/* Footer */}
        {!loading && filteredCoins.length > 0 && (
          <div
            style={{
              padding: "12px 20px",
              borderTop: `1px solid ${COLORS.border}`,
              fontSize: 12,
              color: COLORS.textMuted,
            }}
          >
            Showing {filteredCoins.length} of 50 assets · Data from CoinGecko · Auto-refreshes every 60s
          </div>
        )}
      </div>
    </div>
  );
};

export default MarketPage;

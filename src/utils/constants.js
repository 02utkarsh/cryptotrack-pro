// src/utils/constants.js
// ─────────────────────────────────────────────────────────────────────────────

export const COINGECKO_BASE = process.env.REACT_APP_COINGECKO_BASE_URL || "https://api.coingecko.com/api/v3";

export const COLORS = {
  bg: "#0a0f0a",
  surface: "#0d170d",
  card: "#111c11",
  cardHover: "#142014",
  border: "#1c2e1c",
  borderHover: "#2a4a2a",
  accent: "#a3e635",
  accentDim: "#6b9a22",
  accentGlow: "rgba(163,230,53,0.12)",
  accentSoft: "rgba(163,230,53,0.06)",
  text: "#e8f5e8",
  textMuted: "#5a7a5a",
  textSoft: "#8aaa8a",
  red: "#ff4d4d",
  redGlow: "rgba(255,77,77,0.12)",
  green: "#a3e635",
  blue: "#60a5fa",
  blueGlow: "rgba(96,165,250,0.12)",
  gold: "#fbbf24",
};

export const NAV_ITEMS = [
  { id: "market",    label: "Market Overview", icon: "◈" },
  { id: "watchlist", label: "Watchlist",        icon: "★" },
  { id: "compare",   label: "Compare",          icon: "⇄" },
  { id: "alerts",    label: "Alerts",           icon: "🔔" },
];

export const CHART_RANGES = [
  { days: 1,   label: "1D" },
  { days: 7,   label: "1W" },
  { days: 30,  label: "1M" },
  { days: 90,  label: "3M" },
  { days: 365, label: "1Y" },
];

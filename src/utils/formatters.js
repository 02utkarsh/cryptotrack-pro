// src/utils/formatters.js
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Format a number as a dollar amount with smart scaling
 * e.g. 1260000000000 → "$1.26T"
 */
export const formatPrice = (n) => {
  if (n === null || n === undefined) return "—";
  if (n >= 1e12) return `$${(n / 1e12).toFixed(2)}T`;
  if (n >= 1e9)  return `$${(n / 1e9).toFixed(2)}B`;
  if (n >= 1e6)  return `$${(n / 1e6).toFixed(2)}M`;
  if (n >= 1000) return `$${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  if (n < 0.01)  return `$${n.toFixed(6)}`;
  return `$${n.toFixed(2)}`;
};

/**
 * Format a percentage change with sign
 * e.g. 2.45 → "+2.45%"
 */
export const formatPct = (n) => {
  if (n === null || n === undefined) return "—";
  const sign = n >= 0 ? "+" : "";
  return `${sign}${n.toFixed(2)}%`;
};

/**
 * Format a large number without dollar sign
 * e.g. 19670000 → "19.67M"
 */
export const formatNumber = (n) => {
  if (!n && n !== 0) return "—";
  if (n >= 1e12) return `${(n / 1e12).toFixed(2)}T`;
  if (n >= 1e9)  return `${(n / 1e9).toFixed(2)}B`;
  if (n >= 1e6)  return `${(n / 1e6).toFixed(2)}M`;
  if (n >= 1e3)  return `${(n / 1e3).toFixed(2)}K`;
  return n.toLocaleString();
};

/**
 * Truncate a string with ellipsis
 */
export const truncate = (str, len = 100) => {
  if (!str) return "";
  return str.length > len ? str.slice(0, len) + "..." : str;
};

/**
 * Get color based on positive/negative value
 */
export const getChangeColor = (value, colors) => {
  if (value === null || value === undefined) return colors.textMuted;
  return value >= 0 ? colors.green : colors.red;
};

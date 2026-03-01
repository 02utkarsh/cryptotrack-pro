// src/utils/api.js
// ─────────────────────────────────────────────────────────────────────────────
// CoinGecko API calls with retry logic and rate limit handling.
// Free tier allows ~10-30 calls/min. We add delays to avoid 429 errors.
// ─────────────────────────────────────────────────────────────────────────────

const COINGECKO_BASE = "https://api.coingecko.com/api/v3";

// Simple delay helper
const delay = (ms) => new Promise((res) => setTimeout(res, ms));

/**
 * Fetch with automatic retry on rate limit (429) or network errors
 */
const fetchWithRetry = async (url, retries = 3, delayMs = 1000) => {
  for (let i = 0; i < retries; i++) {
    try {
      const res = await fetch(url, {
        method: "GET",
        headers: { "Accept": "application/json" },
      });

      if (res.status === 429) {
        console.warn(`Rate limited. Retrying in ${delayMs * (i + 1)}ms...`);
        await delay(delayMs * (i + 1) * 2);
        continue;
      }

      if (!res.ok) throw new Error(`HTTP ${res.status}: ${res.statusText}`);
      return res;
    } catch (err) {
      if (i < retries - 1) {
        console.warn(`Fetch failed (attempt ${i + 1}). Retrying...`, err.message);
        await delay(delayMs * (i + 1));
      } else {
        throw err;
      }
    }
  }
};

/**
 * Fetch top 50 coins by market cap with sparkline data
 */
export const fetchCoins = async (page = 1, perPage = 50) => {
  try {
    const url =
      `${COINGECKO_BASE}/coins/markets` +
      `?vs_currency=usd&order=market_cap_desc` +
      `&per_page=${perPage}&page=${page}` +
      `&sparkline=true&price_change_percentage=24h,7d`;

    const res = await fetchWithRetry(url);
    const data = await res.json();
    if (!Array.isArray(data)) throw new Error("Invalid response from CoinGecko");
    return data;
  } catch (err) {
    console.error("fetchCoins error:", err.message);
    throw new Error(
      err.message.includes("fetch")
        ? "Network error — check your internet or disable any browser extensions blocking requests, then try again."
        : err.message
    );
  }
};

/**
 * Fetch global crypto market data
 */
export const fetchGlobalData = async () => {
  try {
    const res = await fetchWithRetry(`${COINGECKO_BASE}/global`);
    const data = await res.json();
    return data.data;
  } catch (err) {
    console.error("fetchGlobalData error:", err.message);
    return null;
  }
};

/**
 * Fetch full detail for a single coin
 */
export const fetchCoinDetail = async (coinId) => {
  try {
    const url =
      `${COINGECKO_BASE}/coins/${coinId}` +
      `?localization=false&tickers=false` +
      `&market_data=true&community_data=false&developer_data=false`;

    const res = await fetchWithRetry(url);
    return await res.json();
  } catch (err) {
    console.error(`fetchCoinDetail error for ${coinId}:`, err.message);
    throw new Error(`Could not load ${coinId} details. Try again shortly.`);
  }
};

/**
 * Fetch price chart data for a coin
 */
export const fetchCoinChart = async (coinId, days = 7) => {
  try {
    const url =
      `${COINGECKO_BASE}/coins/${coinId}/market_chart` +
      `?vs_currency=usd&days=${days}`;

    const res = await fetchWithRetry(url);
    const data = await res.json();

    return (data.prices || []).map(([ts, price]) => ({
      time: new Date(ts).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        ...(days <= 1 ? { hour: "2-digit", minute: "2-digit" } : {}),
      }),
      price,
    }));
  } catch (err) {
    console.error(`fetchCoinChart error for ${coinId}:`, err.message);
    return [];
  }
};

/**
 * Search coins by query string
 */
export const searchCoins = async (query) => {
  try {
    const res = await fetchWithRetry(
      `${COINGECKO_BASE}/search?query=${encodeURIComponent(query)}`
    );
    const data = await res.json();
    return data.coins || [];
  } catch (err) {
    console.error("searchCoins error:", err.message);
    return [];
  }
};
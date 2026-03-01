// src/context/CryptoContext.js

import React, { createContext, useContext, useEffect, useState, useCallback, useRef } from "react";
import { fetchCoins, fetchGlobalData } from "../utils/api";
import { sendAlertEmail } from "../utils/emailService";

const CryptoContext = createContext(null);

export const CryptoProvider = ({ children }) => {
  const [coins, setCoins]           = useState([]);
  const [globalData, setGlobalData] = useState(null);
  const [loading, setLoading]       = useState(false);
  const [error, setError]           = useState(null);
  const [page, setPage]             = useState(1);
  const [search, setSearch]         = useState("");

  // Use a ref so the alert checker always sees latest alerts & coins
  const coinsRef  = useRef([]);
  const alertsRef = useRef([]);

  // Track which alerts have already fired - use ref so no stale closures
  const firedAlerts = useRef(new Set());

  const [watchlist, setWatchlist] = useState(() => {
    try { return JSON.parse(localStorage.getItem("ct_watchlist")) || ["bitcoin", "ethereum", "solana"]; }
    catch { return ["bitcoin", "ethereum", "solana"]; }
  });

  const [alerts, setAlerts] = useState(() => {
    try { return JSON.parse(localStorage.getItem("ct_alerts")) || []; }
    catch { return []; }
  });

  // Keep refs in sync with state
  useEffect(() => { coinsRef.current = coins; }, [coins]);
  useEffect(() => { alertsRef.current = alerts; }, [alerts]);

  useEffect(() => {
    localStorage.setItem("ct_watchlist", JSON.stringify(watchlist));
  }, [watchlist]);

  useEffect(() => {
    localStorage.setItem("ct_alerts", JSON.stringify(alerts));
  }, [alerts]);

  // ── Core alert checker function ───────────────────────────────────────────
  const checkAlerts = useCallback(async (currentCoins, currentAlerts) => {
    if (!currentCoins.length || !currentAlerts.length) return;

    for (const alert of currentAlerts) {
      // Skip already fired alerts
      if (firedAlerts.current.has(alert.id)) {
        console.log(`⏭️ Alert ${alert.id} already fired, skipping`);
        continue;
      }

      const coin = currentCoins.find((c) => c.id === alert.coinId);
      if (!coin) {
        console.warn(`⚠️ Coin not found for alert: ${alert.coinId}`);
        continue;
      }

      const currentPrice = coin.current_price;
      const targetPrice  = parseFloat(alert.price);
      const isAbove      = alert.type === "above" && currentPrice >= targetPrice;
      const isBelow      = alert.type === "below" && currentPrice <= targetPrice;

      console.log(`🔍 Checking alert: ${alert.coinName} ${alert.type} $${targetPrice} | Current: $${currentPrice} | Triggered: ${isAbove || isBelow}`);

      if (isAbove || isBelow) {
        // Mark fired BEFORE sending to prevent duplicates
        firedAlerts.current.add(alert.id);

        console.log(`🚨 ALERT TRIGGERED: ${alert.coinName} is ${alert.type} $${targetPrice}!`);
        console.log(`📧 Sending email to ${alert.email}...`);

        const result = await sendAlertEmail({
          toEmail:      alert.email,
          coinName:     alert.coinName,
          coinSymbol:   alert.coinSymbol || coin.symbol?.toUpperCase(),
          condition:    alert.type,
          targetPrice:  alert.price,
          currentPrice: currentPrice,
          userName:     alert.email.split("@")[0],
        });

        if (result.success) {
          console.log(`✅ Email sent successfully to ${alert.email}!`);
        } else {
          console.error(`❌ Email failed: ${result.message}`);
          // Unmark so it can retry
          firedAlerts.current.delete(alert.id);
        }
      }
    }
  }, []);

  // ── Check alerts whenever coins update ───────────────────────────────────
  useEffect(() => {
    if (coins.length && alerts.length) {
      checkAlerts(coins, alerts);
    }
  }, [coins, alerts, checkAlerts]);

  const loadCoins = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchCoins(page);
      const validData = Array.isArray(data) ? data : [];
      setCoins(validData);
      // Immediately check alerts with fresh data
      if (alertsRef.current.length) {
        checkAlerts(validData, alertsRef.current);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [page, checkAlerts]);

  const loadGlobalData = useCallback(async () => {
    try {
      const data = await fetchGlobalData();
      setGlobalData(data);
    } catch (err) {
      console.error("Failed to load global data:", err);
    }
  }, []);

  // Initial load
  useEffect(() => {
    loadCoins();
    loadGlobalData();
  }, [loadCoins, loadGlobalData]);

  // Auto-refresh every 5 minutes
  useEffect(() => {
    const interval = setInterval(() => {
      loadCoins();
      loadGlobalData();
    }, 300000);
    return () => clearInterval(interval);
  }, [loadCoins, loadGlobalData]);

  const toggleWatchlist = (coinId) => {
    setWatchlist((prev) =>
      prev.includes(coinId) ? prev.filter((id) => id !== coinId) : [...prev, coinId]
    );
  };

  const addAlert = (newAlert) => {
    const alertWithMeta = {
      ...newAlert,
      id: Date.now(),
      active: true,
      created: new Date().toLocaleString(),
    };
    setAlerts((prev) => {
      const updated = [...prev, alertWithMeta];
      // Immediately check the new alert against current coin prices
      if (coinsRef.current.length) {
        setTimeout(() => checkAlerts(coinsRef.current, updated), 500);
      }
      return updated;
    });
  };

  const removeAlert = (id) => {
    firedAlerts.current.delete(id);
    setAlerts((prev) => prev.filter((a) => a.id !== id));
  };

  const filteredCoins = coins.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.symbol.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <CryptoContext.Provider
      value={{
        coins,
        filteredCoins,
        globalData,
        loading,
        error,
        page, setPage,
        search, setSearch,
        watchlist,
        alerts,
        toggleWatchlist,
        addAlert,
        removeAlert,
        refreshCoins: loadCoins,
      }}
    >
      {children}
    </CryptoContext.Provider>
  );
};

export const useCrypto = () => {
  const ctx = useContext(CryptoContext);
  if (!ctx) throw new Error("useCrypto must be used within CryptoProvider");
  return ctx;
};
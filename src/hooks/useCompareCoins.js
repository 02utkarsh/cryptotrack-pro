// src/hooks/useCompareCoins.js
// ─────────────────────────────────────────────────────────────────────────────

import { useState, useEffect } from "react";
import { fetchCoinChart } from "../utils/api";

const useCompareCoins = (coinId1, coinId2, days = 30) => {
  const [chart1, setChart1]   = useState([]);
  const [chart2, setChart2]   = useState([]);
  const [loading, setLoading] = useState(false);
  const [merged, setMerged]   = useState([]);

  useEffect(() => {
    if (!coinId1) { setChart1([]); return; }
    fetchCoinChart(coinId1, days).then(setChart1).catch(console.error);
  }, [coinId1, days]);

  useEffect(() => {
    if (!coinId2) { setChart2([]); return; }
    fetchCoinChart(coinId2, days).then(setChart2).catch(console.error);
  }, [coinId2, days]);

  // Merge the two chart arrays by index
  useEffect(() => {
    if (!chart1.length || !chart2.length) { setMerged([]); return; }
    const len = Math.min(chart1.length, chart2.length);
    const merged = Array.from({ length: len }, (_, i) => ({
      time: chart1[i].time,
      [coinId1]: chart1[i].price,
      [coinId2]: chart2[i].price,
    }));
    setMerged(merged);
  }, [chart1, chart2, coinId1, coinId2]);

  return { chart1, chart2, merged, loading };
};

export default useCompareCoins;

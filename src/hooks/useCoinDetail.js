// src/hooks/useCoinDetail.js
// ─────────────────────────────────────────────────────────────────────────────

import { useState, useEffect } from "react";
import { fetchCoinDetail, fetchCoinChart } from "../utils/api";

const useCoinDetail = (coinId, chartDays = 7) => {
  const [detail, setDetail]     = useState(null);
  const [chartData, setChartData] = useState([]);
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState(null);

  // Fetch coin detail
  useEffect(() => {
    if (!coinId) { setDetail(null); return; }
    setLoading(true);
    setError(null);
    fetchCoinDetail(coinId)
      .then(setDetail)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [coinId]);

  // Fetch chart separately so we can re-fetch when days change
  useEffect(() => {
    if (!coinId) { setChartData([]); return; }
    setChartData([]);
    fetchCoinChart(coinId, chartDays)
      .then(setChartData)
      .catch((err) => console.error("Chart fetch error:", err));
  }, [coinId, chartDays]);

  return { detail, chartData, loading, error };
};

export default useCoinDetail;

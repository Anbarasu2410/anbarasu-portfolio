import { useState, useEffect } from "react";
import axios from "axios";

// Uses VITE_API_URL in production (Render), falls back to local proxy in dev
const API_BASE = import.meta.env.VITE_API_URL || "";

const usePortfolio = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios
      .get(`${API_BASE}/api/profile`)
      .then((res) => setData(res.data.data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return { data, loading, error };
};

export default usePortfolio;

// Custom hook for MGNREGA data management
import { useState, useEffect, useCallback } from 'react';
import { mgnregaService, MGNREGAData, HistoricalData, DistrictComparison } from '@/services/mgnregaApi';

interface UseMGNREGADataReturn {
  data: MGNREGAData | null;
  historicalData: HistoricalData[];
  comparisonData: DistrictComparison[];
  loading: boolean;
  error: string | null;
  lastUpdated: string | null;
  refresh: () => Promise<void>;
  clearCache: () => void;
}

export const useMGNREGAData = (
  district: string,
  state: string,
  month?: string,
  year?: string
): UseMGNREGADataReturn => {
  const [data, setData] = useState<MGNREGAData | null>(null);
  const [historicalData, setHistoricalData] = useState<HistoricalData[]>([]);
  const [comparisonData, setComparisonData] = useState<DistrictComparison[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    if (!district || !state) return;

    setLoading(true);
    setError(null);

    try {
      // Fetch current data first (most important)
      const currentData = await mgnregaService.getDistrictData(district, state, month, year);
      
      if (currentData) {
        setData(currentData);
        setLastUpdated(currentData.lastUpdated);
        setLoading(false); // Stop loading as soon as main data is ready
      } else {
        setError('Unable to fetch data. Please try again later.');
        setLoading(false);
        return;
      }

      // Fetch additional data in background (non-blocking)
      Promise.all([
        mgnregaService.getHistoricalData(district, state, 12),
        mgnregaService.getDistrictComparison(district, state)
      ]).then(([historical, comparison]) => {
        setHistoricalData(historical);
        setComparisonData(comparison);
      }).catch(err => {
        console.error('Background data fetch failed:', err);
        // Don't show error for background data, just log it
      });

    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred');
      setLoading(false);
    }
  }, [district, state, month, year]);

  const refresh = useCallback(async () => {
    // Clear cache and fetch fresh data
    mgnregaService.clearCache();
    await fetchData();
  }, [fetchData]);

  const clearCache = useCallback(() => {
    mgnregaService.clearCache();
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return {
    data,
    historicalData,
    comparisonData,
    loading,
    error,
    lastUpdated,
    refresh,
    clearCache
  };
};

export default useMGNREGAData;

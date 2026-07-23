import { useState, useEffect, useCallback } from "react";
import { LeetCodeStatsResponse } from "@/types/leetcode";

interface UseLeetCodeStatsResult {
  data: LeetCodeStatsResponse | null;
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

export function useLeetCodeStats(username: string): UseLeetCodeStatsResult {
  const [data, setData] = useState<LeetCodeStatsResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchStats = useCallback(async () => {
    if (!username) {
      setError("Username is required");
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`/api/leetcode?username=${encodeURIComponent(username)}`);
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to fetch LeetCode stats");
      }

      const result = await response.json();
      setData(result);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An unexpected error occurred");
      }
    } finally {
      setLoading(false);
    }
  }, [username]);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  return { data, loading, error, refetch: fetchStats };
}

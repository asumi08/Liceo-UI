"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { ApiError } from "@/lib/api/client";

interface AdminQueryResult<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
  reload: () => Promise<void>;
}

export function useAdminQuery<T>(
  fetcher: () => Promise<T>,
  queryKey: string,
): AdminQueryResult<T> {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [tick, setTick] = useState(0);
  const fetcherRef = useRef(fetcher);

  useLayoutEffect(() => {
    fetcherRef.current = fetcher;
  });

  useEffect(() => {
    let cancelled = false;

    async function run() {
      setLoading(true);
      setError(null);
      try {
        const result = await fetcherRef.current();
        if (!cancelled) setData(result);
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof ApiError ? err.detail : "Failed to load data");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    void run();

    return () => {
      cancelled = true;
    };
  }, [queryKey, tick]);

  const reload = useCallback(async () => {
    setTick((value) => value + 1);
  }, []);

  return { data, loading, error, reload };
}

export function AdminQueryStatus({
  loading,
  error,
  onRetry,
}: {
  loading: boolean;
  error: string | null;
  onRetry: () => void;
}) {
  if (loading) {
    return (
      <div className="rounded-2xl border border-bone-100/10 bg-ink-800 px-5 py-10 text-center text-sm text-bone-100/45">
        Loading...
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-crimson-600/30 bg-ink-800 px-5 py-10 text-center">
        <p className="text-sm text-crimson-400">{error}</p>
        <button
          type="button"
          onClick={onRetry}
          className="mt-4 rounded-lg border border-bone-100/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-gold-400"
        >
          Retry
        </button>
      </div>
    );
  }

  return null;
}

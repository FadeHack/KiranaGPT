/**
 * Custom Hook for API Calls with Loading States
 */

import { useState, useCallback } from 'react';
import type { ApiError } from '@/lib/api';

export interface UseApiState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

export interface UseApiReturn<T, Args extends any[]> {
  data: T | null;
  loading: boolean;
  error: string | null;
  execute: (...args: Args) => Promise<T | null>;
  reset: () => void;
}

/**
 * Generic hook for API calls with loading and error states
 */
export function useApi<T, Args extends any[] = []>(
  apiFunction: (...args: Args) => Promise<T>
): UseApiReturn<T, Args> {
  const [state, setState] = useState<UseApiState<T>>({
    data: null,
    loading: false,
    error: null,
  });

  const execute = useCallback(
    async (...args: Args): Promise<T | null> => {
      setState({ data: null, loading: true, error: null });

      try {
        const result = await apiFunction(...args);
        setState({ data: result, loading: false, error: null });
        return result;
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Unknown error occurred';
        setState({ data: null, loading: false, error: errorMessage });
        console.error('API Error:', err);
        return null;
      }
    },
    [apiFunction]
  );

  const reset = useCallback(() => {
    setState({ data: null, loading: false, error: null });
  }, []);

  return {
    data: state.data,
    loading: state.loading,
    error: state.error,
    execute,
    reset,
  };
}

/**
 * Hook for multiple API calls with combined loading state
 */
export function useMultipleApi() {
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const executeAll = useCallback(
    async <T extends Record<string, () => Promise<any>>>(
      apiCalls: T
    ): Promise<{ [K in keyof T]: Awaited<ReturnType<T[K]>> | null }> => {
      setLoading(true);
      setErrors({});

      const results: any = {};
      const newErrors: Record<string, string> = {};

      await Promise.all(
        Object.entries(apiCalls).map(async ([key, apiFunction]) => {
          try {
            results[key] = await apiFunction();
          } catch (err) {
            newErrors[key] = err instanceof Error ? err.message : 'Unknown error';
            results[key] = null;
            console.error(`API Error [${key}]:`, err);
          }
        })
      );

      setErrors(newErrors);
      setLoading(false);

      return results;
    },
    []
  );

  return {
    loading,
    errors,
    executeAll,
  };
}

/**
 * Custom Hook for Store Data Management
 */

import { useEffect } from 'react';
import { useApi, useMultipleApi } from './useApi';
import {
  getStoreProfile,
  getInventory,
  getUdhaar,
  getPnL,
  getForecast,
} from '@/lib/api';
import { useStore } from '@/store';
import type { AppStore } from '@/types/store';

/**
 * Hook to load all store data on mount
 */
export function useStoreData(storeId: string) {
  const { executeAll, loading, errors } = useMultipleApi();
  const setStoreProfile = useStore((state: AppStore) => state.setStoreProfile);
  const setInventory = useStore((state: AppStore) => state.setInventory);
  const setUdhaar = useStore((state: AppStore) => state.setUdhaar);
  const setPnL = useStore((state: AppStore) => state.setPnL);
  const setForecast = useStore((state: AppStore) => state.setForecast);

  useEffect(() => {
    const loadStoreData = async () => {
      const results = await executeAll({
        profile: () => getStoreProfile(storeId),
        inventory: () => getInventory(storeId),
        udhaar: () => getUdhaar(storeId),
        pnl: () => getPnL(storeId),
        forecast: () => getForecast(storeId, 7),
      });

      if (results.profile) {
        setStoreProfile(results.profile);
      }
      if (results.inventory) {
        // Use inventory from inventory endpoint - has stock status and levels
        setInventory(results.inventory.products);
      }
      if (results.udhaar) setUdhaar(results.udhaar);
      if (results.pnl) setPnL(results.pnl);
      if (results.forecast) setForecast(results.forecast);
    };

    loadStoreData();
  }, [storeId, executeAll, setStoreProfile, setInventory, setUdhaar, setPnL, setForecast]);

  return {
    loading,
    errors,
  };
}

/**
 * Hook for sending messages
 */
export function useSendMessage() {
  return useApi(async (message: any) => {
    const { sendMessage } = await import('@/lib/api');
    return sendMessage(message);
  });
}

/**
 * Hook for refreshing inventory
 * Note: Currently not used as inventory is loaded from store profile
 */
// export function useRefreshInventory(storeId: string) {
//   const setInventory = useStore((state: AppStore) => state.setInventory);
//   const api = useApi(() => getInventory(storeId));

//   const refresh = async () => {
//     const result = await api.execute();
//     // Would need to convert InventoryState to InventoryItem[] here
//     return result;
//   };

//   return {
//     ...api,
//     refresh,
//   };
// }

/**
 * Hook for refreshing P&L
 */
export function useRefreshPnL(storeId: string) {
  const setPnL = useStore((state: AppStore) => state.setPnL);
  const api = useApi(() => getPnL(storeId));

  const refresh = async () => {
    const result = await api.execute();
    if (result) setPnL(result);
    return result;
  };

  return {
    ...api,
    refresh,
  };
}

/**
 * Hook for refreshing Udhaar
 */
export function useRefreshUdhaar(storeId: string) {
  const setUdhaar = useStore((state: AppStore) => state.setUdhaar);
  const api = useApi(() => getUdhaar(storeId));

  const refresh = async () => {
    const result = await api.execute();
    if (result) setUdhaar(result);
    return result;
  };

  return {
    ...api,
    refresh,
  };
}

/**
 * Hook for refreshing Forecast
 */
export function useRefreshForecast(storeId: string, days: number = 7) {
  const setForecast = useStore((state: AppStore) => state.setForecast);
  const api = useApi(() => getForecast(storeId, days));

  const refresh = async () => {
    const result = await api.execute();
    if (result) setForecast(result);
    return result;
  };

  return {
    ...api,
    refresh,
  };
}

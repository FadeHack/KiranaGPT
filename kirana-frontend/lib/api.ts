/**
 * API Service Layer
 * Supports both mock and real API with seamless switching
 */

import type {
  MessageInput,
  MessageResponse,
  StoreProfile,
  InventoryState,
  UdhaarState,
  PnLState,
  ForecastState,
} from '@/types';
import { API_CONFIG, getApiUrl } from './apiConfig';
import {
  MOCK_STORE_PROFILE,
  MOCK_INVENTORY,
  MOCK_UDHAAR,
  MOCK_PNL,
  MOCK_FORECAST,
  MOCK_MESSAGE_RESPONSE,
  simulateNetworkDelay,
} from './mockData';

/**
 * API Error Class
 */
export class ApiError extends Error {
  constructor(
    message: string,
    public statusCode?: number,
    public data?: any
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

/**
 * Generic fetch wrapper with timeout and retry logic
 */
async function fetchWithRetry<T>(
  url: string,
  options: RequestInit = {},
  retryCount = 0
): Promise<T> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), API_CONFIG.REQUEST_TIMEOUT);

  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new ApiError(
        errorData.message || `HTTP ${response.status}: ${response.statusText}`,
        response.status,
        errorData
      );
    }

    return await response.json();
  } catch (error) {
    clearTimeout(timeoutId);

    // Retry logic
    if (retryCount < API_CONFIG.RETRY_ATTEMPTS) {
      await new Promise((resolve) =>
        setTimeout(resolve, API_CONFIG.RETRY_DELAY * (retryCount + 1))
      );
      return fetchWithRetry<T>(url, options, retryCount + 1);
    }

    if (error instanceof ApiError) {
      throw error;
    }

    if (error instanceof Error) {
      if (error.name === 'AbortError') {
        throw new ApiError('Request timeout');
      }
      throw new ApiError(error.message);
    }

    throw new ApiError('Unknown error occurred');
  }
}

/**
 * API Service Class
 */
class ApiService {
  /**
   * POST /api/message - Send user message
   */
  async sendMessage(message: MessageInput): Promise<MessageResponse> {
    if (API_CONFIG.USE_MOCK_API) {
      await simulateNetworkDelay();
      console.log('[MOCK API] sendMessage:', message);
      return MOCK_MESSAGE_RESPONSE;
    }

    return fetchWithRetry<MessageResponse>(
      getApiUrl(API_CONFIG.ENDPOINTS.MESSAGE),
      {
        method: 'POST',
        body: JSON.stringify(message),
      }
    );
  }

  /**
   * GET /api/store/{store_id}/profile - Get store profile
   */
  async getStoreProfile(storeId: string): Promise<StoreProfile> {
    if (API_CONFIG.USE_MOCK_API) {
      await simulateNetworkDelay();
      console.log('[MOCK API] getStoreProfile:', storeId);
      return MOCK_STORE_PROFILE;
    }

    return fetchWithRetry<StoreProfile>(
      getApiUrl(API_CONFIG.ENDPOINTS.STORE_PROFILE(storeId))
    );
  }

  /**
   * GET /api/store/{store_id}/inventory - Get inventory state
   */
  async getInventory(storeId: string): Promise<InventoryState> {
    if (API_CONFIG.USE_MOCK_API) {
      await simulateNetworkDelay();
      console.log('[MOCK API] getInventory:', storeId);
      return MOCK_INVENTORY;
    }

    return fetchWithRetry<InventoryState>(
      getApiUrl(API_CONFIG.ENDPOINTS.INVENTORY(storeId))
    );
  }

  /**
   * GET /api/store/{store_id}/udhaar - Get credit ledger
   */
  async getUdhaar(storeId: string): Promise<UdhaarState> {
    if (API_CONFIG.USE_MOCK_API) {
      await simulateNetworkDelay();
      console.log('[MOCK API] getUdhaar:', storeId);
      return MOCK_UDHAAR;
    }

    return fetchWithRetry<UdhaarState>(
      getApiUrl(API_CONFIG.ENDPOINTS.UDHAAR(storeId))
    );
  }

  /**
   * GET /api/store/{store_id}/pnl - Get P&L summary
   */
  async getPnL(storeId: string): Promise<PnLState> {
    if (API_CONFIG.USE_MOCK_API) {
      await simulateNetworkDelay();
      console.log('[MOCK API] getPnL:', storeId);
      return MOCK_PNL;
    }

    return fetchWithRetry<PnLState>(
      getApiUrl(API_CONFIG.ENDPOINTS.PNL(storeId))
    );
  }

  /**
   * GET /api/store/{store_id}/forecast/{days} - Get demand forecast
   */
  async getForecast(storeId: string, days: number = 7): Promise<ForecastState> {
    if (API_CONFIG.USE_MOCK_API) {
      await simulateNetworkDelay();
      console.log('[MOCK API] getForecast:', storeId, days);
      return MOCK_FORECAST;
    }

    return fetchWithRetry<ForecastState>(
      getApiUrl(API_CONFIG.ENDPOINTS.FORECAST(storeId, days))
    );
  }
}

/**
 * Export singleton instance
 */
export const api = new ApiService();

/**
 * Export convenience methods
 */
export const {
  sendMessage,
  getStoreProfile,
  getInventory,
  getUdhaar,
  getPnL,
  getForecast,
} = api;

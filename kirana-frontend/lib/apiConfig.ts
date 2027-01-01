/**
 * API Configuration
 * Centralized configuration for API endpoints and mock mode switching
 */

export const API_CONFIG = {
  // Toggle this to switch between mock and real API
  USE_MOCK_API: process.env.NEXT_PUBLIC_USE_MOCK_API === 'true',

  // Base URLs
  BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000',
  WS_BASE_URL: process.env.NEXT_PUBLIC_WS_BASE_URL || 'ws://localhost:8000',

  // API Endpoints
  ENDPOINTS: {
    MESSAGE: '/api/message',
    STORE_PROFILE: (storeId: string) => `/api/store/${storeId}/profile`,
    INVENTORY: (storeId: string) => `/api/store/${storeId}/inventory`,
    UDHAAR: (storeId: string) => `/api/store/${storeId}/udhaar`,
    PNL: (storeId: string) => `/api/store/${storeId}/pnl`,
    FORECAST: (storeId: string, days: number) => `/api/store/${storeId}/forecast?days=${days}`,
  },

  // WebSocket
  WS_ENDPOINT: (storeId: string) => `/ws/${storeId}`,

  // Timeouts
  REQUEST_TIMEOUT: 10000, // 10 seconds
  RETRY_ATTEMPTS: 2,
  RETRY_DELAY: 1000, // 1 second
};

/**
 * Get full API URL
 */
export const getApiUrl = (endpoint: string): string => {
  return `${API_CONFIG.BASE_URL}${endpoint}`;
};

/**
 * Get WebSocket URL
 */
export const getWsUrl = (storeId: string): string => {
  return `${API_CONFIG.WS_BASE_URL}${API_CONFIG.WS_ENDPOINT(storeId)}`;
};

// KiranaGPT Frontend - API Utility Functions
// REST API helper functions for communicating with backend

import { API_CONFIG, API_ENDPOINTS } from './constants';
import {
  SendMessageRequest,
  SendMessageResponse,
  GetStoreProfileResponse,
  GetInventoryResponse,
  GetUdhaarResponse,
  GetPnLResponse,
  GetForecastResponse,
  APIErrorResponse,
} from '@/types/api';

/**
 * Custom API Error class
 */
export class APIError extends Error {
  constructor(
    message: string,
    public statusCode: number,
    public details?: Record<string, any>
  ) {
    super(message);
    this.name = 'APIError';
  }
}

/**
 * Generic fetch wrapper with error handling and timeout
 */
async function fetchWithTimeout<T>(
  url: string,
  options: RequestInit = {},
  timeout: number = API_CONFIG.TIMEOUT
): Promise<T> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeout);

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
      let errorData: APIErrorResponse;
      try {
        errorData = await response.json();
      } catch {
        errorData = {
          error: 'API Error',
          message: `HTTP ${response.status}: ${response.statusText}`,
          status_code: response.status,
        };
      }

      throw new APIError(
        errorData.message || 'API request failed',
        response.status,
        errorData.details
      );
    }

    return await response.json();
  } catch (error) {
    clearTimeout(timeoutId);

    if (error instanceof APIError) {
      throw error;
    }

    if ((error as Error).name === 'AbortError') {
      throw new APIError('Request timeout', 408);
    }

    throw new APIError(
      error instanceof Error ? error.message : 'Network error',
      0
    );
  }
}

/**
 * Retry logic for failed requests
 */
async function fetchWithRetry<T>(
  url: string,
  options: RequestInit = {},
  retries: number = API_CONFIG.RETRY_ATTEMPTS
): Promise<T> {
  let lastError: APIError;

  for (let i = 0; i <= retries; i++) {
    try {
      return await fetchWithTimeout<T>(url, options);
    } catch (error) {
      lastError = error as APIError;

      // Don't retry on client errors (4xx) except 408 (timeout)
      if (lastError.statusCode >= 400 && lastError.statusCode < 500 && lastError.statusCode !== 408) {
        throw lastError;
      }

      // Wait before retrying (exponential backoff)
      if (i < retries) {
        const delay = API_CONFIG.RETRY_DELAY * Math.pow(2, i);
        await new Promise((resolve) => setTimeout(resolve, delay));
      }
    }
  }

  throw lastError!;
}

/**
 * Build full API URL
 */
function buildUrl(endpoint: string): string {
  return `${API_CONFIG.BASE_URL}${endpoint}`;
}

/**
 * POST /api/message - Send message to backend
 */
export async function sendMessage(
  request: SendMessageRequest
): Promise<SendMessageResponse> {
  const url = buildUrl(API_ENDPOINTS.SEND_MESSAGE);

  return fetchWithRetry<SendMessageResponse>(url, {
    method: 'POST',
    body: JSON.stringify(request),
  });
}

/**
 * GET /api/store/{store_id}/profile - Get store profile
 */
export async function getStoreProfile(
  storeId: string
): Promise<GetStoreProfileResponse> {
  const url = buildUrl(API_ENDPOINTS.GET_STORE_PROFILE(storeId));

  return fetchWithRetry<GetStoreProfileResponse>(url, {
    method: 'GET',
  });
}

/**
 * GET /api/store/{store_id}/inventory - Get inventory state
 */
export async function getInventory(
  storeId: string
): Promise<GetInventoryResponse> {
  const url = buildUrl(API_ENDPOINTS.GET_INVENTORY(storeId));

  return fetchWithRetry<GetInventoryResponse>(url, {
    method: 'GET',
  });
}

/**
 * GET /api/store/{store_id}/udhaar - Get credit ledger
 */
export async function getUdhaar(storeId: string): Promise<GetUdhaarResponse> {
  const url = buildUrl(API_ENDPOINTS.GET_UDHAAR(storeId));

  return fetchWithRetry<GetUdhaarResponse>(url, {
    method: 'GET',
  });
}

/**
 * GET /api/store/{store_id}/pnl - Get P&L summary
 */
export async function getPnL(storeId: string): Promise<GetPnLResponse> {
  const url = buildUrl(API_ENDPOINTS.GET_PNL(storeId));

  return fetchWithRetry<GetPnLResponse>(url, {
    method: 'GET',
  });
}

/**
 * GET /api/store/{store_id}/forecast/{days} - Get demand forecast
 */
export async function getForecast(
  storeId: string,
  days: number = 7
): Promise<GetForecastResponse> {
  const url = buildUrl(API_ENDPOINTS.GET_FORECAST(storeId, days));

  return fetchWithRetry<GetForecastResponse>(url, {
    method: 'GET',
  });
}

/**
 * Convert file to base64 string
 */
export async function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        // Remove data URL prefix (e.g., "data:image/png;base64,")
        const base64 = reader.result.split(',')[1];
        resolve(base64);
      } else {
        reject(new Error('Failed to read file as base64'));
      }
    };
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

/**
 * Convert audio blob to base64
 */
export async function audioToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        const base64 = reader.result.split(',')[1];
        resolve(base64);
      } else {
        reject(new Error('Failed to read audio as base64'));
      }
    };
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
}

/**
 * Validate image file
 */
export function validateImageFile(file: File): { valid: boolean; error?: string } {
  const MAX_SIZE = 10 * 1024 * 1024; // 10MB
  const ALLOWED_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];

  if (!ALLOWED_TYPES.includes(file.type)) {
    return {
      valid: false,
      error: 'Invalid file type. Please upload a JPEG, PNG, or WebP image.',
    };
  }

  if (file.size > MAX_SIZE) {
    return {
      valid: false,
      error: 'File size exceeds 10MB. Please upload a smaller image.',
    };
  }

  return { valid: true };
}

/**
 * Validate audio file
 */
export function validateAudioFile(blob: Blob): { valid: boolean; error?: string } {
  const MAX_SIZE = 5 * 1024 * 1024; // 5MB
  const ALLOWED_TYPES = ['audio/ogg', 'audio/wav', 'audio/webm', 'audio/mp4', 'audio/mpeg'];

  if (!ALLOWED_TYPES.includes(blob.type)) {
    return {
      valid: false,
      error: 'Invalid audio format.',
    };
  }

  if (blob.size > MAX_SIZE) {
    return {
      valid: false,
      error: 'Audio size exceeds 5MB.',
    };
  }

  return { valid: true };
}

/**
 * Check if running in demo mode
 */
export function isDemoMode(): boolean {
  return API_CONFIG.BASE_URL.includes('demo') ||
         process.env.NEXT_PUBLIC_DEMO_MODE === 'true';
}

/**
 * Get WebSocket URL for store
 */
export function getWebSocketUrl(storeId: string): string {
  const wsEndpoint = API_ENDPOINTS.WEBSOCKET(storeId);
  return `${API_CONFIG.WS_BASE_URL}${wsEndpoint}`;
}

/**
 * Health check endpoint
 */
export async function healthCheck(): Promise<{ status: string; timestamp: string }> {
  const url = buildUrl('/health');

  try {
    return await fetchWithTimeout(url, { method: 'GET' }, 5000);
  } catch (error) {
    throw new APIError('Backend is not available', 503);
  }
}

/**
 * Generate UPI deeplink
 */
export function generateUpiDeeplink(
  upiId: string,
  name: string,
  amount: number,
  note?: string
): string {
  const params = new URLSearchParams({
    pa: upiId, // Payee address
    pn: name, // Payee name
    am: amount.toFixed(2), // Amount
    cu: 'INR', // Currency
    ...(note && { tn: note }), // Transaction note
  });

  return `upi://pay?${params.toString()}`;
}

/**
 * Parse error message for user display
 */
export function parseErrorMessage(error: unknown): string {
  if (error instanceof APIError) {
    return error.message;
  }

  if (error instanceof Error) {
    return error.message;
  }

  return 'An unexpected error occurred';
}

/**
 * Log API call for debugging
 */
export function logApiCall(
  method: string,
  endpoint: string,
  status: 'success' | 'error',
  duration?: number
): void {
  if (process.env.NODE_ENV === 'development') {
    console.log(
      `[API] ${method} ${endpoint} - ${status}${duration ? ` (${duration}ms)` : ''}`
    );
  }
}

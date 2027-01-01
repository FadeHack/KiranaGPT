// KiranaGPT Frontend - Constants
// Based on Frontend SRS - Section 5.2 (Color Scheme) and environment variables

/**
 * API Configuration
 */
export const API_CONFIG = {
  BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000',
  WS_BASE_URL: process.env.NEXT_PUBLIC_WS_BASE_URL || 'ws://localhost:8000',
  TIMEOUT: 30000, // 30 seconds
  RETRY_ATTEMPTS: 3,
  RETRY_DELAY: 1000, // 1 second
} as const;

/**
 * Store Configuration
 */
export const STORE_CONFIG = {
  DEFAULT_STORE_ID: process.env.NEXT_PUBLIC_DEFAULT_STORE_ID || 'sharma_general_store',
  DEFAULT_LANGUAGE: process.env.NEXT_PUBLIC_DEFAULT_LANGUAGE || 'hinglish',
  DEMO_MODE: process.env.NEXT_PUBLIC_DEMO_MODE === 'true',
} as const;

/**
 * Color Scheme (WhatsApp Theme)
 * Based on SRS Section 5.2
 */
export const COLORS = {
  // Primary WhatsApp Colors
  PRIMARY: '#00a884', // WhatsApp Green
  PRIMARY_DARK: '#008069',
  PRIMARY_LIGHT: '#25D366',

  // Background Colors
  BACKGROUND_WHITE: '#ffffff',
  BACKGROUND_GRAY: '#f0f2f5',
  BACKGROUND_CHAT: '#efeae2', // WhatsApp chat background

  // Text Colors
  TEXT_PRIMARY: '#000000',
  TEXT_SECONDARY: '#667781',
  TEXT_WHITE: '#ffffff',

  // Status Colors
  CRITICAL: '#ff0000', // Red
  WARNING: '#ffcc00', // Yellow
  SUCCESS: '#00cc66', // Green
  HEALTHY: '#00cc66',

  // Border Colors
  BORDER_LIGHT: '#e5e5e5',
  BORDER_GRAY: '#d1d7db',

  // Message Bubble Colors
  MESSAGE_SENT: '#00a884', // Green (sent by user)
  MESSAGE_RECEIVED: '#ffffff', // White (received)
  MESSAGE_BORDER: '#e5e5e5',
} as const;

/**
 * Typography
 * Based on SRS Section 5.3
 */
export const TYPOGRAPHY = {
  FONT_FAMILY: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',

  SIZES: {
    HEADER: '16px',
    MESSAGE: '14px',
    TIMESTAMP: '12px',
    LABEL: '13px',
    VALUE: '18px',
  },

  WEIGHTS: {
    NORMAL: 400,
    MEDIUM: 500,
    SEMIBOLD: 600,
  },
} as const;

/**
 * Layout Dimensions
 * Based on SRS Section 5.1
 */
export const LAYOUT = {
  HEADER_HEIGHT: '60px',
  INPUT_BAR_HEIGHT: '50px',
  MESSAGE_BUBBLE_MAX_WIDTH: '70%',
  MESSAGE_BUBBLE_BORDER_RADIUS: '7.5px',
  MESSAGE_PADDING: '8px 10px',
  MESSAGE_MARGIN: '4px 0',

  // Panel Widths (Three-panel layout)
  LEFT_PANEL_WIDTH: '40%',
  CENTER_PANEL_WIDTH: '30%',
  RIGHT_PANEL_WIDTH: '30%',
} as const;

/**
 * Reasoning Step Icons
 * Based on SRS Section 4.2 (FR-REASONING-002)
 */
export const REASONING_STEP_ICONS = {
  SHELF_ANALYSIS: '🔍',
  PARCHI_READING: '📝',
  VOICE_PROCESSING: '🎤',
  DEMAND_FORECAST: '📊',
  PRICE_COMPARISON: '💰',
  ORDER_GENERATION: '🛒',
  ALERT_GENERATION: '⚠️',
  COMPLETION: '✓',
} as const;

/**
 * Reasoning Step Colors
 */
export const REASONING_STEP_COLORS = {
  SHELF_ANALYSIS: '#3b82f6', // Blue
  PARCHI_READING: '#8b5cf6', // Purple
  VOICE_PROCESSING: '#ec4899', // Pink
  DEMAND_FORECAST: '#f59e0b', // Amber
  PRICE_COMPARISON: '#10b981', // Green
  ORDER_GENERATION: '#06b6d4', // Cyan
  ALERT_GENERATION: '#ef4444', // Red
  COMPLETION: '#00cc66', // Success Green
} as const;

/**
 * Transaction Event Icons
 */
export const TRANSACTION_ICONS = {
  photo: '📷',
  voice: '🎤',
  inflow: '⬆️',
  outflow: '⬇️',
} as const;

/**
 * Inventory Status Configuration
 */
export const INVENTORY_STATUS = {
  CRITICAL: {
    label: 'Critical',
    color: COLORS.CRITICAL,
    icon: '🔴',
    threshold: 2, // Days of stock
  },
  WARNING: {
    label: 'Warning',
    color: COLORS.WARNING,
    icon: '🟡',
    threshold: 5, // Days of stock
  },
  HEALTHY: {
    label: 'Healthy',
    color: COLORS.HEALTHY,
    icon: '🟢',
    threshold: Infinity,
  },
} as const;

/**
 * WebSocket Configuration
 */
export const WEBSOCKET_CONFIG = {
  RECONNECT_INTERVAL: 1000, // Start with 1 second
  MAX_RECONNECT_INTERVAL: 30000, // Max 30 seconds
  RECONNECT_DECAY: 1.5, // Exponential backoff multiplier
  MAX_RECONNECT_ATTEMPTS: 10,
  PING_INTERVAL: 30000, // 30 seconds
} as const;

/**
 * Animation Timings
 */
export const ANIMATIONS = {
  MESSAGE_BUBBLE_DELAY: 300, // ms
  REASONING_STEP_STAGGER: 500, // ms
  FADE_IN_DURATION: 200, // ms
  SLIDE_IN_DURATION: 300, // ms
} as const;

/**
 * Local Storage Keys
 */
export const STORAGE_KEYS = {
  STORE_ID: 'kirana_store_id',
  LANGUAGE: 'kirana_language',
  DEMO_MODE: 'kirana_demo_mode',
  OFFLINE_MESSAGES: 'kirana_offline_messages',
  UI_PREFERENCES: 'kirana_ui_preferences',
} as const;

/**
 * API Endpoints
 */
export const API_ENDPOINTS = {
  SEND_MESSAGE: '/api/message',
  GET_STORE_PROFILE: (storeId: string) => `/api/store/${storeId}/profile`,
  GET_INVENTORY: (storeId: string) => `/api/store/${storeId}/inventory`,
  GET_UDHAAR: (storeId: string) => `/api/store/${storeId}/udhaar`,
  GET_PNL: (storeId: string) => `/api/store/${storeId}/pnl`,
  GET_FORECAST: (storeId: string, days: number) => `/api/store/${storeId}/forecast/${days}`,
  WEBSOCKET: (storeId: string) => `/ws/${storeId}`,
} as const;

/**
 * Language Display Names
 */
export const LANGUAGES = {
  hinglish: 'Hinglish',
  hindi: 'हिंदी',
  kannada: 'ಕನ್ನಡ',
  tamil: 'தமிழ்',
} as const;

/**
 * Error Messages (Hinglish)
 * Based on SRS Section 11.2
 */
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network connection mein dikkat hai. Kripya check karein.',
  API_TIMEOUT: 'Thoda time lag raha hai. Kripya wait karein...',
  PROCESSING_ERROR: 'Processing mein error aa raha hai. Dobara try karein?',
  INVALID_INPUT: 'Ye input valid nahi hai. Kripya sahi format mein bhejein.',
  SERVER_ERROR: 'Server par technical issue hai. Team ko inform kar diya gaya hai.',
  WEBSOCKET_ERROR: 'Connection toot gaya hai. Reconnect kar rahe hain...',
} as const;

/**
 * Demo Configuration
 */
export const DEMO_CONFIG = {
  STORE_NAME: 'Sharma General Store',
  OWNER_NAME: 'Rajesh Sharma',
  CITY: 'Indore',
  STATE: 'Madhya Pradesh',
  DEMO_DURATION_MS: 180000, // 3 minutes
} as const;

/**
 * Chart Configuration (for Recharts)
 */
export const CHART_CONFIG = {
  COLORS: {
    PRIMARY: COLORS.PRIMARY,
    SECONDARY: COLORS.TEXT_SECONDARY,
    GRID: COLORS.BORDER_LIGHT,
    DEMAND: '#3b82f6',
    STOCK: '#10b981',
    REORDER: '#ef4444',
  },
  MARGINS: {
    top: 5,
    right: 30,
    left: 20,
    bottom: 5,
  },
} as const;

/**
 * Performance Thresholds
 * Based on SRS Section 8.1
 */
export const PERFORMANCE = {
  PAGE_LOAD_TARGET: 2000, // 2 seconds
  WEBSOCKET_CONNECT_TARGET: 500, // 500ms
  MESSAGE_SEND_TARGET: 300, // 300ms
  REASONING_STEP_DELAY: 500, // 500ms
  DASHBOARD_UPDATE_TARGET: 300, // 300ms
  IMAGE_LOAD_TARGET: 1000, // 1 second
} as const;

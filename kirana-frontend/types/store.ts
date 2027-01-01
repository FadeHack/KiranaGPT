// KiranaGPT Frontend - Zustand Store Type Definitions
// Global state management using Zustand

import {
  Message,
  ReasoningStep,
  StoreProfile,
  InventoryItem,
  UdhaarState,
  PnLSummary,
  ForecastState,
  ProcurementOrder,
  Transaction,
  Language,
  UIState,
  WebSocketState,
  MessageInput,
} from './index';

/**
 * Store State Slice
 */
export interface StoreState {
  id: string;
  name: string;
  profile: StoreProfile | null;
  isLoading: boolean;
  error: string | null;
}

/**
 * Chat State Slice
 */
export interface ChatState {
  messages: Message[];
  isLoading: boolean;
  error: string | null;
}

/**
 * Dashboard State Slice
 */
export interface DashboardState {
  inventory: InventoryItem[];
  udhaar: UdhaarState;
  pnl: PnLSummary | null;
  forecast: ForecastState | null;
  order: ProcurementOrder | null;
  transactions: Transaction[];
}

/**
 * Reasoning State Slice
 */
export interface ReasoningState {
  steps: ReasoningStep[];
  currentStep: number;
  isComplete: boolean;
}

/**
 * Combined App State (All Slices)
 */
export interface AppState {
  // Store slice
  store: StoreState;

  // Chat slice
  chat: ChatState;

  // WebSocket slice
  websocket: WebSocketState;

  // Dashboard slice
  dashboard: DashboardState;

  // Reasoning slice
  reasoning: ReasoningState;

  // UI slice
  ui: UIState;
}

/**
 * Store Actions
 */
export interface StoreActions {
  // Store actions
  setStoreProfile: (profile: StoreProfile) => void;
  setStoreLoading: (isLoading: boolean) => void;
  setStoreError: (error: string | null) => void;

  // Chat actions
  addMessage: (message: Message) => void;
  setChatLoading: (isLoading: boolean) => void;
  setChatError: (error: string | null) => void;
  clearMessages: () => void;

  // WebSocket actions
  setWebSocketConnected: (isConnected: boolean) => void;
  setWebSocketConnecting: (isConnecting: boolean) => void;
  setWebSocketError: (error: string | null) => void;
  setWebSocketReconnectAttempts: (attempts: number) => void;
  incrementReconnectAttempts: () => void;
  resetReconnectAttempts: () => void;

  // WebSocket event handlers (for integration with useWebSocket hook)
  updateInventoryFromWS: (data: any) => void;
  updateUdhaarFromWS: (data: any) => void;
  updatePnLFromWS: (data: any) => void;

  // Dashboard actions
  setInventory: (inventory: InventoryItem[]) => void;
  updateInventoryItem: (productId: string, updates: Partial<InventoryItem>) => void;
  setUdhaar: (udhaar: UdhaarState) => void;
  setPnL: (pnl: PnLSummary) => void;
  setForecast: (forecast: ForecastState) => void;
  setProcurementOrder: (order: ProcurementOrder | null) => void;
  addTransaction: (transaction: Transaction) => void;

  // Reasoning actions
  addReasoningStep: (step: ReasoningStep) => void;
  setCurrentStep: (stepNumber: number) => void;
  setReasoningComplete: (isComplete: boolean) => void;
  clearReasoningSteps: () => void;
  toggleStepExpansion: (stepNumber: number) => void;

  // UI actions
  setActivePanel: (panel: 'chat' | 'reasoning' | 'dashboard') => void;
  setDemoMode: (isDemoMode: boolean) => void;
  setLanguage: (language: Language) => void;

  // Combined actions
  resetAllState: () => void;
  loadStoreData: (storeId: string) => Promise<void>;
  sendMessage: (message: MessageInput) => Promise<void>;
}

/**
 * Complete Zustand Store Type
 * Combines state and actions
 */
export type AppStore = AppState & StoreActions;

/**
 * Initial State Values
 */
export const initialStoreState: StoreState = {
  id: process.env.NEXT_PUBLIC_DEFAULT_STORE_ID || 'sharma_general_store',
  name: '',
  profile: null,
  isLoading: false,
  error: null,
};

export const initialChatState: ChatState = {
  messages: [],
  isLoading: false,
  error: null,
};

export const initialWebSocketState: WebSocketState = {
  isConnected: false,
  isConnecting: false,
  error: null,
  reconnectAttempts: 0,
};

export const initialDashboardState: DashboardState = {
  inventory: [],
  udhaar: {
    total_outstanding: 0,
    customers: [],
  },
  pnl: null,
  forecast: null,
  order: null,
  transactions: [],
};

export const initialReasoningState: ReasoningState = {
  steps: [],
  currentStep: 0,
  isComplete: false,
};

export const initialUIState: UIState = {
  activePanel: 'chat',
  isDemoMode: process.env.NEXT_PUBLIC_DEMO_MODE === 'true',
  language: (process.env.NEXT_PUBLIC_DEFAULT_LANGUAGE as Language) || 'hinglish',
};

export const initialAppState: AppState = {
  store: initialStoreState,
  chat: initialChatState,
  websocket: initialWebSocketState,
  dashboard: initialDashboardState,
  reasoning: initialReasoningState,
  ui: initialUIState,
};

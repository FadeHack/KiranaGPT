// KiranaGPT Frontend - Core Type Definitions
// Based on Frontend SRS - Appendix A

/**
 * Message Types
 */
export type MessageType = 'text' | 'image' | 'voice' | 'order_card';
export type MessageSender = 'user' | 'ai' | 'assistant';

export interface Message {
  id: string;
  sender: MessageSender;
  type: MessageType;
  content: string;
  mediaUrl?: string;
  timestamp: string;
  metadata?: Record<string, any>;
}

export interface MessageInput {
  store_id: string;
  message_type: 'text' | 'image' | 'voice';
  content: string; // text string, base64 image, or base64 audio
  language: Language;
}

export interface MessageResponse {
  message_id: string;
  status: 'processing' | 'completed' | 'error';
  websocket_channel: string;
}

/**
 * Reasoning Chain Types
 */
export type ReasoningStepType =
  | 'SHELF_ANALYSIS'
  | 'PARCHI_READING'
  | 'VOICE_PROCESSING'
  | 'DEMAND_FORECAST'
  | 'PRICE_COMPARISON'
  | 'ORDER_GENERATION'
  | 'ALERT_GENERATION'
  | 'COMPLETION';

export interface ReasoningStep {
  stepNumber: number;
  type: ReasoningStepType;
  icon: string;
  title: string;
  description: string;
  details: Record<string, any>;
  timestamp: string;
  isExpanded?: boolean;
}

/**
 * Inventory Types
 */
export type InventoryStatus = 'critical' | 'warning' | 'healthy';

export interface InventoryItem {
  sku_id: string;
  name: string;
  name_local: string;
  category: string;
  current_stock: number;
  today_sold: number;
  today_received: number;
  avg_daily_sales: number;
  days_of_stock: number;
  status: InventoryStatus;
  mrp: number;
  purchase_price: number;
}

export interface InventoryData {
  current_stock: number;
  today_sold: number;
  today_received: number;
  avg_daily_velocity: number;
  days_of_stock: number;
  status: InventoryStatus;
}

export interface InventoryState {
  store_id: string;
  total_products: number;
  low_stock_count: number;
  critical_stock_count: number;
  inventory: {
    [productId: string]: InventoryData;
  };
  products: InventoryItem[]; // Array format for compatibility
  alerts: any[];
  last_updated: string;
}

export interface InventorySummary {
  total_products: number;
  critical_stock: number;
  warning_stock: number;
  healthy_stock: number;
}

/**
 * Store Profile Types
 */
export type Language = 'hinglish' | 'hindi' | 'kannada' | 'tamil';

export interface StoreProfile {
  store_id: string;
  name: string;
  owner_name: string;
  language: Language;
  city: string;
  state: string;
  products: InventoryItem[];
  inventory_summary: InventorySummary;
}

/**
 * Udhaar (Credit) Types
 */
export interface UdhaarCustomer {
  name: string;
  amount: number;
  last_transaction: string;
  transactions_count: number;
}

export interface UdhaarState {
  total_outstanding: number;
  customers: UdhaarCustomer[];
}

/**
 * P&L (Profit & Loss) Types
 */
export interface PnLSummary {
  date: string;
  total_revenue: number;
  total_cogs: number;
  gross_profit: number;
  margin_pct: number;
  cash_collected: number;
  upi_collected: number;
  credit_given: number;
  total_transactions: number;
  items_sold: number;
}

export type PnLState = PnLSummary;

/**
 * Demand Forecast Types
 */
export interface ForecastDay {
  date: string;
  demand: number;
  stock: number;
  festival?: string;
}

export interface ForecastData {
  product_id: string;
  daily_demand: ForecastDay[];
  reorder_point: number;
  recommended_order: number;
}

export interface ForecastState {
  forecast_days: number;
  products: ForecastData[];
}

/**
 * Procurement Order Types
 */
export interface OrderItem {
  product_id: string;
  name: string;
  name_local: string;
  quantity: number;
  unit: string;
  best_distributor: string;
  unit_price: number;
  total_price: number;
  urgency: 'critical' | 'high' | 'medium' | 'low';
  reason: string;
}

export interface DistributorSplit {
  name: string;
  amount: number;
}

export interface ProcurementOrder {
  order_id: string;
  items: OrderItem[];
  total_cost: number;
  savings_vs_default: number;
  distributor_split: DistributorSplit[];
  upi_deeplink: string;
  valid_until: string;
}

/**
 * Transaction Feed Types
 */
export type TransactionEventType = 'photo' | 'voice' | 'inflow' | 'outflow';

export interface Transaction {
  timestamp: string;
  event_type: TransactionEventType;
  description: string;
  affected_products?: string[];
  icon?: string;
}

/**
 * Alert Types
 */
export interface Alert {
  type: 'low_stock' | 'critical_stock' | 'udhaar_overdue' | 'price_change' | 'festival_demand';
  message: string;
  urgency: 'high' | 'medium' | 'low';
  product_id?: string;
  customer_name?: string;
}

/**
 * WebSocket Connection Types
 */
export type WebSocketStatus = 'connected' | 'connecting' | 'disconnected' | 'error';

export interface WebSocketState {
  isConnected: boolean;
  isConnecting: boolean;
  error: string | null;
  reconnectAttempts: number;
}

/**
 * UI State Types
 */
export type ActivePanel = 'chat' | 'reasoning' | 'dashboard';

export interface UIState {
  activePanel: ActivePanel;
  isDemoMode: boolean;
  language: Language;
}

/**
 * Error Types
 */
export type ErrorType =
  | 'gemini_api_error'
  | 'processing_error'
  | 'validation_error'
  | 'network_error'
  | 'websocket_error'
  | 'api_timeout';

export interface AppError {
  error_type: ErrorType;
  message: string;
  fallback_action?: 'show_cached_response' | 'retry' | 'show_manual_input';
  user_message: string;
}

/**
 * WebSocket Event Type Definitions
 * Based on Frontend SRS Section 7 - WebSocket Events
 */

import type {
  ReasoningStep,
  InventoryStatus,
  Alert,
  ProcurementOrder,
  ErrorType,
} from './index';

/**
 * WebSocket Event Names
 */
export type WebSocketEventName =
  | 'user_message'
  | 'reasoning_step'
  | 'inventory_update'
  | 'chat_message'
  | 'procurement_order'
  | 'udhaar_update'
  | 'pnl_update'
  | 'error'
  | 'connection_established'
  | 'connection_closed';

/**
 * Base WebSocket Event Structure
 */
export interface BaseWebSocketEvent<T = any> {
  event: WebSocketEventName;
  data: T;
}

/**
 * User Message Event (Frontend → Backend)
 */
export interface UserMessageData {
  message_id: string;
  message_type: 'text' | 'image' | 'voice';
  content: string; // text, base64 image, or base64 audio
  timestamp: string;
}

export type UserMessageEvent = BaseWebSocketEvent<UserMessageData>;

/**
 * Reasoning Step Event (Backend → Frontend)
 */
export interface ReasoningStepData extends ReasoningStep {
  // Inherits all fields from ReasoningStep
}

export type ReasoningStepEvent = BaseWebSocketEvent<ReasoningStepData>;

/**
 * Inventory Update Event (Backend → Frontend)
 */
export interface InventoryUpdateData {
  product_id: string;
  product_name: string;
  old_stock: number;
  new_stock: number;
  change: number;
  change_type: 'sold' | 'received';
  days_of_stock: number;
  status: InventoryStatus;
  alerts?: Alert[];
  timestamp: string;
}

export type InventoryUpdateEvent = BaseWebSocketEvent<InventoryUpdateData>;

/**
 * Chat Message Event (Backend → Frontend)
 */
export interface ChatMessageData {
  message_id: string;
  sender: 'ai';
  message_type: 'text' | 'image' | 'order_card';
  content: string;
  formatted_content?: string; // HTML formatted content
  timestamp: string;
  metadata?: {
    contains_order?: boolean;
    order_summary?: {
      items_count: number;
      total_cost: number;
      savings: number;
    };
  };
}

export type ChatMessageEvent = BaseWebSocketEvent<ChatMessageData>;

/**
 * Procurement Order Event (Backend → Frontend)
 */
export interface ProcurementOrderData extends ProcurementOrder {
  // Inherits all fields from ProcurementOrder
}

export type ProcurementOrderEvent = BaseWebSocketEvent<ProcurementOrderData>;

/**
 * Udhaar Update Event (Backend → Frontend)
 */
export interface UdhaarUpdateData {
  customer: string;
  previous_amount: number;
  new_amount: number;
  change: number;
  transaction: {
    product: string;
    amount: number;
    date: string;
  };
  total_outstanding: number;
}

export type UdhaarUpdateEvent = BaseWebSocketEvent<UdhaarUpdateData>;

/**
 * P&L Update Event (Backend → Frontend)
 */
export interface PnLUpdateData {
  total_revenue: number;
  total_cogs: number;
  gross_profit: number;
  margin_pct: number;
  cash_collected: number;
  upi_collected: number;
  credit_given: number;
  items_sold: number;
  transactions_count: number;
}

export type PnLUpdateEvent = BaseWebSocketEvent<PnLUpdateData>;

/**
 * Error Event (Backend → Frontend)
 */
export interface ErrorEventData {
  error_type: ErrorType;
  message: string;
  fallback_action?: 'show_cached_response' | 'retry' | 'show_manual_input';
  user_message: string;
}

export type ErrorEvent = BaseWebSocketEvent<ErrorEventData>;

/**
 * Connection Events
 */
export interface ConnectionEstablishedData {
  store_id: string;
  timestamp: string;
  message: string;
}

export interface ConnectionClosedData {
  reason: string;
  timestamp: string;
}

export type ConnectionEstablishedEvent = BaseWebSocketEvent<ConnectionEstablishedData>;
export type ConnectionClosedEvent = BaseWebSocketEvent<ConnectionClosedData>;

/**
 * Union Type of all WebSocket Events
 */
export type WebSocketEvent =
  | UserMessageEvent
  | ReasoningStepEvent
  | InventoryUpdateEvent
  | ChatMessageEvent
  | ProcurementOrderEvent
  | UdhaarUpdateEvent
  | PnLUpdateEvent
  | ErrorEvent
  | ConnectionEstablishedEvent
  | ConnectionClosedEvent;

/**
 * WebSocket Event Handler Type
 */
export type WebSocketEventHandler<T = any> = (data: T) => void;

/**
 * WebSocket Event Handlers Map
 */
export interface WebSocketEventHandlers {
  onReasoningStep?: WebSocketEventHandler<ReasoningStepData>;
  onInventoryUpdate?: WebSocketEventHandler<InventoryUpdateData>;
  onChatMessage?: WebSocketEventHandler<ChatMessageData>;
  onProcurementOrder?: WebSocketEventHandler<ProcurementOrderData>;
  onUdhaarUpdate?: WebSocketEventHandler<UdhaarUpdateData>;
  onPnLUpdate?: WebSocketEventHandler<PnLUpdateData>;
  onError?: WebSocketEventHandler<ErrorEventData>;
  onConnectionEstablished?: WebSocketEventHandler<ConnectionEstablishedData>;
  onConnectionClosed?: WebSocketEventHandler<ConnectionClosedData>;
}

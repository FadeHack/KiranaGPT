// KiranaGPT Frontend - API Type Definitions
// Based on Frontend SRS - Section 6 & 7

import {
  Language,
  StoreProfile,
  InventoryState,
  UdhaarState,
  PnLSummary,
  ForecastState,
  ProcurementOrder,
  ReasoningStep,
  Alert,
} from './index';

/**
 * REST API Request Types
 */

// POST /api/message
export interface SendMessageRequest {
  store_id: string;
  message_type: 'text' | 'image' | 'voice';
  content: string; // text string, base64 image, or base64 audio
  language: Language;
}

export interface SendMessageResponse {
  message_id: string;
  status: 'processing' | 'completed' | 'error';
  websocket_channel: string;
}

/**
 * REST API Response Types
 */

// GET /api/store/{store_id}/profile
export interface GetStoreProfileResponse extends StoreProfile {}

// GET /api/store/{store_id}/inventory
export interface GetInventoryResponse {
  inventory: InventoryState;
  last_updated: string;
}

// GET /api/store/{store_id}/udhaar
export interface GetUdhaarResponse extends UdhaarState {}

// GET /api/store/{store_id}/pnl
export interface GetPnLResponse extends PnLSummary {}

// GET /api/store/{store_id}/forecast/{days}
export interface GetForecastResponse extends ForecastState {}

/**
 * WebSocket Event Types
 */

export type WebSocketEventType =
  | 'user_message'
  | 'reasoning_step'
  | 'inventory_update'
  | 'chat_message'
  | 'procurement_order'
  | 'udhaar_update'
  | 'pnl_update'
  | 'error';

/**
 * WebSocket Event Payloads - Frontend → Backend
 */

export interface UserMessageEvent {
  event: 'user_message';
  data: {
    message_id: string;
    message_type: 'text' | 'image' | 'voice';
    content: string;
    timestamp: string;
  };
}

/**
 * WebSocket Event Payloads - Backend → Frontend
 */

export interface ReasoningStepEvent {
  event: 'reasoning_step';
  data: ReasoningStep & {
    products_detected?: number;
    critical_low?: number;
    products?: Array<{
      name: string;
      count: number;
      status: string;
    }>;
  };
}

export interface InventoryUpdateEvent {
  event: 'inventory_update';
  data: {
    product_id: string;
    product_name: string;
    old_stock: number;
    new_stock: number;
    change: number;
    change_type: 'sold' | 'received';
    days_of_stock: number;
    status: 'healthy' | 'warning' | 'critical';
    alerts: Alert[];
    timestamp: string;
  };
}

export interface ChatMessageEvent {
  event: 'chat_message';
  data: {
    message_id: string;
    sender: 'ai';
    message_type: 'text' | 'image' | 'order_card';
    content: string;
    formatted_content?: string;
    timestamp: string;
    metadata?: {
      contains_order?: boolean;
      order_summary?: {
        items_count: number;
        total_cost: number;
        savings: number;
      };
    };
  };
}

export interface ProcurementOrderEvent {
  event: 'procurement_order';
  data: ProcurementOrder;
}

export interface UdhaarUpdateEvent {
  event: 'udhaar_update';
  data: {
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
  };
}

export interface PnLUpdateEvent {
  event: 'pnl_update';
  data: PnLSummary;
}

export interface ErrorEvent {
  event: 'error';
  data: {
    error_type: 'gemini_api_error' | 'processing_error' | 'validation_error';
    message: string;
    fallback_action: 'show_cached_response' | 'retry' | 'show_manual_input';
    user_message: string;
  };
}

/**
 * Union type for all WebSocket events
 */
export type WebSocketEvent =
  | UserMessageEvent
  | ReasoningStepEvent
  | InventoryUpdateEvent
  | ChatMessageEvent
  | ProcurementOrderEvent
  | UdhaarUpdateEvent
  | PnLUpdateEvent
  | ErrorEvent;

/**
 * Generic WebSocket message wrapper
 */
export interface WebSocketMessage<T = any> {
  event: WebSocketEventType;
  data: T;
}

/**
 * API Error Response
 */
export interface APIErrorResponse {
  error: string;
  message: string;
  status_code: number;
  details?: Record<string, any>;
}

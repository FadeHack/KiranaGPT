/**
 * Real WebSocket Service
 * Handles WebSocket connection to the FastAPI backend
 * Includes auto-reconnect with exponential backoff
 */

import type {
  WebSocketEvent,
  WebSocketEventHandlers,
  UserMessageData,
  ReasoningStepData,
  InventoryUpdateData,
  ChatMessageData,
  ProcurementOrderData,
  UdhaarUpdateData,
  PnLUpdateData,
  ErrorEventData,
  ConnectionEstablishedData,
  ConnectionClosedData,
} from '@/types/websocket';
import { getWsUrl } from './apiConfig';

/**
 * WebSocket Client Configuration
 */
interface WebSocketConfig {
  reconnectAttempts?: number;
  reconnectDelay?: number;
  maxReconnectDelay?: number;
  reconnectBackoffMultiplier?: number;
}

const DEFAULT_CONFIG: Required<WebSocketConfig> = {
  reconnectAttempts: 5,
  reconnectDelay: 1000, // 1 second
  maxReconnectDelay: 30000, // 30 seconds
  reconnectBackoffMultiplier: 2,
};

/**
 * Real WebSocket Client
 * Manages WebSocket connection with auto-reconnect functionality
 */
export class RealWebSocketClient {
  private storeId: string;
  private handlers: WebSocketEventHandlers;
  private ws: WebSocket | null = null;
  private config: Required<WebSocketConfig>;
  private reconnectAttempts: number = 0;
  private reconnectTimer: NodeJS.Timeout | null = null;
  private isIntentionalClose: boolean = false;
  private messageQueue: any[] = [];

  constructor(
    storeId: string,
    handlers: WebSocketEventHandlers = {},
    config: WebSocketConfig = {}
  ) {
    this.storeId = storeId;
    this.handlers = handlers;
    this.config = { ...DEFAULT_CONFIG, ...config };
  }

  /**
   * Connect to WebSocket server
   */
  connect(): Promise<void> {
    return new Promise((resolve, reject) => {
      try {
        const wsUrl = getWsUrl(this.storeId);
        console.log('[WebSocket] Connecting to:', wsUrl);

        this.ws = new WebSocket(wsUrl);

        // Connection opened
        this.ws.onopen = () => {
          console.log('[WebSocket] Connected successfully');
          this.reconnectAttempts = 0;
          this.isIntentionalClose = false;

          // Send connection established event
          this.handlers.onConnectionEstablished?.({
            store_id: this.storeId,
            timestamp: new Date().toISOString(),
            message: `Connected to KiranaGPT for ${this.storeId}`,
          });

          // Flush message queue
          this.flushMessageQueue();

          resolve();
        };

        // Message received
        this.ws.onmessage = (event) => {
          try {
            const data: WebSocketEvent = JSON.parse(event.data);
            this.handleEvent(data);
          } catch (error) {
            console.error('[WebSocket] Failed to parse message:', error);
          }
        };

        // Connection closed
        this.ws.onclose = (event) => {
          console.log('[WebSocket] Connection closed:', event.code, event.reason);

          this.handlers.onConnectionClosed?.({
            reason: event.reason || 'Connection closed',
            timestamp: new Date().toISOString(),
          });

          // Attempt to reconnect if not intentional
          if (!this.isIntentionalClose) {
            this.attemptReconnect();
          }
        };

        // Connection error
        this.ws.onerror = (error) => {
          console.error('[WebSocket] Connection error:', error);

          this.handlers.onError?.({
            error_type: 'websocket_error',
            message: 'WebSocket connection error',
            fallback_action: 'retry',
            user_message: 'Connection mein dikkat hai. Dobara connect kar rahe hain...',
          });

          reject(error);
        };
      } catch (error) {
        console.error('[WebSocket] Failed to create connection:', error);
        reject(error);
      }
    });
  }

  /**
   * Disconnect from WebSocket server
   */
  disconnect(): void {
    this.isIntentionalClose = true;

    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }

    if (this.ws) {
      this.ws.close(1000, 'Client disconnected');
      this.ws = null;
    }

    console.log('[WebSocket] Disconnected');
  }

  /**
   * Send a message to the server
   */
  sendMessage(messageType: 'text' | 'image' | 'voice', content: string): void {
    const message: UserMessageData = {
      message_id: `msg_${Date.now()}`,
      message_type: messageType,
      content,
      timestamp: new Date().toISOString(),
    };

    const event = {
      event: 'user_message',
      data: message,
    };

    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify(event));
      console.log('[WebSocket] Message sent:', event);
    } else {
      console.warn('[WebSocket] Not connected. Queueing message...');
      this.messageQueue.push(event);
    }
  }

  /**
   * Handle incoming WebSocket events
   */
  private handleEvent(event: WebSocketEvent): void {
    console.log('[WebSocket] Event received:', event.event);

    switch (event.event) {
      case 'reasoning_step':
        this.handlers.onReasoningStep?.(event.data as ReasoningStepData);
        break;

      case 'inventory_update':
        this.handlers.onInventoryUpdate?.(event.data as InventoryUpdateData);
        break;

      case 'chat_message':
        this.handlers.onChatMessage?.(event.data as ChatMessageData);
        break;

      case 'procurement_order':
        this.handlers.onProcurementOrder?.(event.data as ProcurementOrderData);
        break;

      case 'udhaar_update':
        this.handlers.onUdhaarUpdate?.(event.data as UdhaarUpdateData);
        break;

      case 'pnl_update':
        this.handlers.onPnLUpdate?.(event.data as PnLUpdateData);
        break;

      case 'error':
        this.handlers.onError?.(event.data as ErrorEventData);
        break;

      case 'connection_established':
        this.handlers.onConnectionEstablished?.(event.data as ConnectionEstablishedData);
        break;

      case 'connection_closed':
        this.handlers.onConnectionClosed?.(event.data as ConnectionClosedData);
        break;

      default:
        console.warn('[WebSocket] Unknown event type:', event.event);
    }
  }

  /**
   * Attempt to reconnect with exponential backoff
   */
  private attemptReconnect(): void {
    if (this.reconnectAttempts >= this.config.reconnectAttempts) {
      console.error(
        '[WebSocket] Max reconnect attempts reached. Giving up.'
      );

      this.handlers.onError?.({
        error_type: 'websocket_error',
        message: 'Failed to reconnect after multiple attempts',
        fallback_action: 'show_manual_input',
        user_message:
          'Connection restore nahi ho pa raha. Kripya page refresh karein.',
      });

      return;
    }

    // Calculate delay with exponential backoff
    const delay = Math.min(
      this.config.reconnectDelay *
        Math.pow(this.config.reconnectBackoffMultiplier, this.reconnectAttempts),
      this.config.maxReconnectDelay
    );

    console.log(
      `[WebSocket] Reconnecting in ${delay}ms (attempt ${this.reconnectAttempts + 1}/${this.config.reconnectAttempts})`
    );

    this.reconnectTimer = setTimeout(() => {
      this.reconnectAttempts++;
      this.connect().catch((error) => {
        console.error('[WebSocket] Reconnect failed:', error);
      });
    }, delay);
  }

  /**
   * Flush queued messages
   */
  private flushMessageQueue(): void {
    if (this.messageQueue.length === 0) return;

    console.log(`[WebSocket] Flushing ${this.messageQueue.length} queued messages`);

    while (this.messageQueue.length > 0) {
      const message = this.messageQueue.shift();
      if (this.ws && this.ws.readyState === WebSocket.OPEN) {
        this.ws.send(JSON.stringify(message));
      }
    }
  }

  /**
   * Get connection status
   */
  getStatus(): boolean {
    return this.ws !== null && this.ws.readyState === WebSocket.OPEN;
  }

  /**
   * Get reconnect attempts count
   */
  getReconnectAttempts(): number {
    return this.reconnectAttempts;
  }

  /**
   * Update event handlers
   */
  setHandlers(handlers: WebSocketEventHandlers): void {
    this.handlers = { ...this.handlers, ...handlers };
  }
}

/**
 * Create a real WebSocket client
 */
export const createRealWebSocket = (
  storeId: string,
  handlers: WebSocketEventHandlers = {},
  config: WebSocketConfig = {}
): RealWebSocketClient => {
  return new RealWebSocketClient(storeId, handlers, config);
};

/**
 * Mock WebSocket Service
 * Simulates WebSocket behavior for development and testing
 * Provides realistic event streaming without requiring backend
 */

import type {
  WebSocketEvent,
  WebSocketEventHandlers,
  ReasoningStepData,
  InventoryUpdateData,
  ChatMessageData,
  ProcurementOrderData,
  ConnectionEstablishedData,
} from '@/types/websocket';

import {
  MOCK_REASONING_STEPS,
  MOCK_INVENTORY_UPDATES,
  MOCK_CHAT_MESSAGES,
  MOCK_PROCUREMENT_ORDER,
  MOCK_UDHAAR_UPDATE,
  MOCK_PNL_UPDATE,
} from './mockData';

/**
 * Mock WebSocket Client
 * Mimics the WebSocket API but operates locally with simulated events
 */
export class MockWebSocketClient {
  private storeId: string;
  private handlers: WebSocketEventHandlers;
  private isConnected: boolean = false;
  private eventTimers: NodeJS.Timeout[] = [];
  private reconnectTimer: NodeJS.Timeout | null = null;

  constructor(storeId: string, handlers: WebSocketEventHandlers = {}) {
    this.storeId = storeId;
    this.handlers = handlers;
  }

  /**
   * Connect to mock WebSocket
   */
  connect(): Promise<void> {
    return new Promise((resolve) => {
      // Simulate connection delay
      setTimeout(() => {
        this.isConnected = true;

        // Send connection established event
        const connectionEvent: ConnectionEstablishedData = {
          store_id: this.storeId,
          timestamp: new Date().toISOString(),
          message: `Connected to KiranaGPT for ${this.storeId}`,
        };

        this.handlers.onConnectionEstablished?.(connectionEvent);
        console.log('[MockWebSocket] Connected:', this.storeId);

        resolve();
      }, 500);
    });
  }

  /**
   * Disconnect from mock WebSocket
   */
  disconnect(): void {
    this.isConnected = false;

    // Clear all pending timers
    this.eventTimers.forEach((timer) => clearTimeout(timer));
    this.eventTimers = [];

    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }

    // Send connection closed event
    this.handlers.onConnectionClosed?.({
      reason: 'Client disconnected',
      timestamp: new Date().toISOString(),
    });

    console.log('[MockWebSocket] Disconnected');
  }

  /**
   * Send a message (user → backend simulation)
   */
  sendMessage(messageType: 'text' | 'image' | 'voice', content: string): void {
    if (!this.isConnected) {
      console.error('[MockWebSocket] Cannot send message: Not connected');
      return;
    }

    console.log('[MockWebSocket] Message sent:', { messageType, content });

    // Simulate processing by triggering a demo flow
    this.simulateDemoFlow(messageType, content);
  }

  /**
   * Simulate a complete demo flow
   * This simulates what would happen when a user sends a shelf photo
   */
  private simulateDemoFlow(
    messageType: 'text' | 'image' | 'voice',
    content: string
  ): void {
    // Clear any existing timers
    this.eventTimers.forEach((timer) => clearTimeout(timer));
    this.eventTimers = [];

    // Determine the flow based on message type
    if (messageType === 'image') {
      // For demo purposes, all image uploads trigger the shelf photo flow
      // In real backend, AI would analyze the image content
      console.log('[MockWebSocket] Image detected, triggering shelf photo demo flow');
      this.simulateShelfPhotoFlow();
    } else if (messageType === 'voice') {
      this.simulateVoiceFlow();
    } else if (messageType === 'text') {
      this.simulateTextFlow(content);
    }
  }

  /**
   * Simulate shelf photo → procurement order flow
   */
  private simulateShelfPhotoFlow(): void {
    // Step 1: Shelf Analysis (immediate)
    const timer1 = setTimeout(() => {
      this.handlers.onReasoningStep?.(MOCK_REASONING_STEPS[0]);
    }, 1000);

    // Step 2: AI Response
    const timer2 = setTimeout(() => {
      this.handlers.onChatMessage?.(MOCK_CHAT_MESSAGES[0]);
    }, 2000);

    // Step 3: Demand Forecast
    const timer3 = setTimeout(() => {
      this.handlers.onReasoningStep?.(MOCK_REASONING_STEPS[1]);
    }, 3000);

    // Step 4: Price Comparison
    const timer4 = setTimeout(() => {
      this.handlers.onReasoningStep?.(MOCK_REASONING_STEPS[2]);
    }, 5000);

    // Step 5: Order Generation
    const timer5 = setTimeout(() => {
      this.handlers.onReasoningStep?.(MOCK_REASONING_STEPS[3]);
    }, 7000);

    // Step 6: Completion
    const timer6 = setTimeout(() => {
      this.handlers.onReasoningStep?.(MOCK_REASONING_STEPS[4]);
    }, 8000);

    // Step 7: Send order
    const timer7 = setTimeout(() => {
      this.handlers.onProcurementOrder?.(MOCK_PROCUREMENT_ORDER);
    }, 9000);

    // Step 8: Final AI message
    const timer8 = setTimeout(() => {
      this.handlers.onChatMessage?.(MOCK_CHAT_MESSAGES[1]);
    }, 10000);

    this.eventTimers = [timer1, timer2, timer3, timer4, timer5, timer6, timer7, timer8];
  }

  /**
   * Simulate kacchi parchi photo → inventory update flow
   */
  private simulateParchiFlow(): void {
    // Step 1: Parchi Reading
    const parchiStep: ReasoningStepData = {
      stepNumber: 1,
      type: 'PARCHI_READING',
      icon: '📝',
      title: 'Parchi Reading',
      description: 'Extracting transactions from kacchi parchi...',
      details: {
        transactions_found: 5,
        total_amount: 160,
        items: ['Maggi - 8 packets', 'Atta - 2kg', 'Surf Excel - 1 packet'],
      },
      timestamp: new Date().toISOString(),
    };

    const timer1 = setTimeout(() => {
      this.handlers.onReasoningStep?.(parchiStep);
    }, 1000);

    // Step 2: Inventory updates
    const timer2 = setTimeout(() => {
      this.handlers.onInventoryUpdate?.(MOCK_INVENTORY_UPDATES[0]);
    }, 2500);

    // Step 3: P&L update
    const timer3 = setTimeout(() => {
      this.handlers.onPnLUpdate?.(MOCK_PNL_UPDATE);
    }, 3500);

    // Step 4: Udhaar update (if credit sale)
    const timer4 = setTimeout(() => {
      this.handlers.onUdhaarUpdate?.(MOCK_UDHAAR_UPDATE);
    }, 4500);

    // Step 5: Confirmation message
    const confirmationMsg: ChatMessageData = {
      message_id: `msg_ai_${Date.now()}`,
      sender: 'ai',
      message_type: 'text',
      content:
        'Parchi updated ho gayi! 5 transactions add ho gaye. Sharma ji ka udhaar ab ₹2,340 hai.',
      timestamp: new Date().toISOString(),
    };

    const timer5 = setTimeout(() => {
      this.handlers.onChatMessage?.(confirmationMsg);
    }, 5500);

    this.eventTimers = [timer1, timer2, timer3, timer4, timer5];
  }

  /**
   * Simulate voice message → inventory update flow
   */
  private simulateVoiceFlow(): void {
    // Step 1: Voice Processing
    const voiceStep: ReasoningStepData = {
      stepNumber: 1,
      type: 'VOICE_PROCESSING',
      icon: '🎤',
      title: 'Voice Processing',
      description: 'Converting voice to text and extracting inventory updates...',
      details: {
        transcription: 'Aaj 40 packet sabudana aaya hai',
        language: 'hinglish',
        confidence: 0.95,
      },
      timestamp: new Date().toISOString(),
    };

    const timer1 = setTimeout(() => {
      this.handlers.onReasoningStep?.(voiceStep);
    }, 1000);

    // Step 2: Inventory update
    const timer2 = setTimeout(() => {
      this.handlers.onInventoryUpdate?.(MOCK_INVENTORY_UPDATES[1]);
    }, 2500);

    // Step 3: Confirmation
    const confirmationMsg: ChatMessageData = {
      message_id: `msg_ai_${Date.now()}`,
      sender: 'ai',
      message_type: 'text',
      content: 'Perfect! Sabudana stock updated - 40 packets received. Ab total 48 hai.',
      timestamp: new Date().toISOString(),
    };

    const timer3 = setTimeout(() => {
      this.handlers.onChatMessage?.(confirmationMsg);
    }, 3500);

    this.eventTimers = [timer1, timer2, timer3];
  }

  /**
   * Simulate text message flow
   */
  private simulateTextFlow(content: string): void {
    // Simple echo response
    const responseMsg: ChatMessageData = {
      message_id: `msg_ai_${Date.now()}`,
      sender: 'ai',
      message_type: 'text',
      content: `Samjha Rajesh bhai! Aap kehna chahte ho: "${content}". Kya madad chahiye?`,
      timestamp: new Date().toISOString(),
    };

    const timer = setTimeout(() => {
      this.handlers.onChatMessage?.(responseMsg);
    }, 1500);

    this.eventTimers = [timer];
  }

  /**
   * Trigger a specific event manually (for testing)
   */
  triggerEvent(eventName: string, data?: any): void {
    switch (eventName) {
      case 'reasoning_step':
        this.handlers.onReasoningStep?.(data || MOCK_REASONING_STEPS[0]);
        break;
      case 'inventory_update':
        this.handlers.onInventoryUpdate?.(data || MOCK_INVENTORY_UPDATES[0]);
        break;
      case 'chat_message':
        this.handlers.onChatMessage?.(data || MOCK_CHAT_MESSAGES[0]);
        break;
      case 'procurement_order':
        this.handlers.onProcurementOrder?.(data || MOCK_PROCUREMENT_ORDER);
        break;
      case 'udhaar_update':
        this.handlers.onUdhaarUpdate?.(data || MOCK_UDHAAR_UPDATE);
        break;
      case 'pnl_update':
        this.handlers.onPnLUpdate?.(data || MOCK_PNL_UPDATE);
        break;
      default:
        console.warn('[MockWebSocket] Unknown event:', eventName);
    }
  }

  /**
   * Get connection status
   */
  getStatus(): boolean {
    return this.isConnected;
  }

  /**
   * Update event handlers
   */
  setHandlers(handlers: WebSocketEventHandlers): void {
    this.handlers = { ...this.handlers, ...handlers };
  }
}

/**
 * Create a mock WebSocket client
 */
export const createMockWebSocket = (
  storeId: string,
  handlers: WebSocketEventHandlers = {}
): MockWebSocketClient => {
  return new MockWebSocketClient(storeId, handlers);
};

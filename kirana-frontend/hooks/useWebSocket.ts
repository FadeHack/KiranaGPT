/**
 * useWebSocket Hook
 * Provides WebSocket functionality with automatic mock/real switching
 * Integrates with Zustand store for state management
 */

'use client';

import { useEffect, useRef, useCallback } from 'react';
import { API_CONFIG } from '@/lib/apiConfig';
import { createMockWebSocket, MockWebSocketClient } from '@/lib/mockWebSocket';
import { createRealWebSocket, RealWebSocketClient } from '@/lib/websocket';
import { useStore } from '@/store';
import type { WebSocketEventHandlers } from '@/types/websocket';

/**
 * useWebSocket Hook
 * Manages WebSocket connection lifecycle and event handling
 */
export const useWebSocket = (storeId: string) => {
  const wsClientRef = useRef<MockWebSocketClient | RealWebSocketClient | null>(null);
  const handlersRef = useRef<WebSocketEventHandlers>({});

  /**
   * Event Handlers
   * Use ref to keep handlers up-to-date without breaking WebSocket client reference
   */
  handlersRef.current = {
    onConnectionEstablished: (data) => {
      console.log('[useWebSocket] Connection established:', data);
      console.log('[useWebSocket] Setting isConnected to true...');
      useStore.getState().setWebSocketConnected(true);
      const state = useStore.getState().websocket;
      console.log('[useWebSocket] WebSocket state updated - isConnected:', state.isConnected, 'isConnecting:', state.isConnecting);
    },

    onConnectionClosed: (data) => {
      console.log('[useWebSocket] Connection closed:', data);
      useStore.getState().setWebSocketConnected(false);
    },

    onReasoningStep: (data) => {
      console.log('[useWebSocket] Reasoning step:', data);
      useStore.getState().addReasoningStep(data);
    },

    onInventoryUpdate: (data) => {
      console.log('[useWebSocket] Inventory update:', data);
      useStore.getState().updateInventoryFromWS(data);
    },

    onChatMessage: (data) => {
      console.log('[useWebSocket] Chat message:', data);
      // Convert to Message format and add to store
      useStore.getState().addMessage({
        id: data.message_id,
        sender: data.sender,
        type: data.message_type,
        content: data.content,
        timestamp: data.timestamp,
        metadata: data.metadata,
      });
    },

    onProcurementOrder: (data) => {
      console.log('[useWebSocket] Procurement order:', data);
      useStore.getState().setProcurementOrder(data);
    },

    onUdhaarUpdate: (data) => {
      console.log('[useWebSocket] Udhaar update:', data);
      useStore.getState().updateUdhaarFromWS(data);
    },

    onPnLUpdate: (data) => {
      console.log('[useWebSocket] P&L update:', data);
      useStore.getState().updatePnLFromWS(data);
    },

    onError: (data) => {
      console.error('[useWebSocket] Error:', data);
      useStore.getState().setWebSocketError(data.user_message);
    },
  };

  /**
   * Connect to WebSocket
   */
  const connect = useCallback(async () => {
    if (wsClientRef.current?.getStatus()) {
      console.log('[useWebSocket] Already connected');
      return;
    }

    useStore.getState().setWebSocketConnecting(true);
    useStore.getState().setWebSocketError(null);

    try {
      // Create appropriate client based on config
      if (API_CONFIG.USE_MOCK_API) {
        console.log('[useWebSocket] Using MOCK WebSocket');
        wsClientRef.current = createMockWebSocket(storeId, handlersRef.current);
      } else {
        console.log('[useWebSocket] Using REAL WebSocket');
        wsClientRef.current = createRealWebSocket(storeId, handlersRef.current);
      }

      await wsClientRef.current.connect();
    } catch (error) {
      console.error('[useWebSocket] Connection failed:', error);
      useStore.getState().setWebSocketConnecting(false);
      useStore.getState().setWebSocketError('Failed to connect to server');
    }
  }, [storeId]);

  /**
   * Disconnect from WebSocket
   */
  const disconnect = useCallback(() => {
    if (wsClientRef.current) {
      wsClientRef.current.disconnect();
      wsClientRef.current = null;
    }
    useStore.getState().setWebSocketConnected(false);
    useStore.getState().setWebSocketConnecting(false);
  }, []);

  /**
   * Send a message via HTTP POST to /api/message
   * The backend will process it and stream updates via WebSocket
   */
  const sendMessage = useCallback(
    async (messageType: 'text' | 'image' | 'voice', content: string) => {
      if (!wsClientRef.current || !wsClientRef.current.getStatus()) {
        console.error('[useWebSocket] Cannot send message: Not connected');
        useStore.getState().setWebSocketError('Not connected to server');
        return;
      }

      // Add user message to store immediately with proper formatting
      const message: any = {
        id: `msg_user_${Date.now()}`,
        sender: 'user',
        type: messageType,
        timestamp: new Date().toISOString(),
      };

      // Handle different message types
      if (messageType === 'text') {
        message.content = content;
      } else if (messageType === 'image') {
        message.content = '📷 Photo';
        message.mediaUrl = content; // base64 image
      } else if (messageType === 'voice') {
        message.content = '🎤 Voice message';
        message.mediaUrl = content; // base64 audio
        message.metadata = { duration: '0:15' };
      }

      useStore.getState().addMessage(message);

      // In mock mode there is no backend, so the mock socket plays the reply
      if (API_CONFIG.USE_MOCK_API) {
        wsClientRef.current.sendMessage(messageType, content);
        return;
      }

      // Send via HTTP POST to /api/message (not through WebSocket!)
      // The backend will process and stream updates via WebSocket
      try {
        const { api } = await import('@/lib/api');
        const response = await api.sendMessage({
          store_id: storeId,
          message_type: messageType,
          content: content,
          language: useStore.getState().ui.language,
        });
        console.log('[useWebSocket] Message sent via API:', response);
      } catch (error) {
        console.error('[useWebSocket] Failed to send message:', error);
        useStore.getState().setWebSocketError('Failed to send message');
      }
    },
    [storeId]
  );

  /**
   * Trigger a specific event manually (for testing/demo)
   */
  const triggerEvent = useCallback((eventName: string, data?: any) => {
    if (wsClientRef.current && 'triggerEvent' in wsClientRef.current) {
      (wsClientRef.current as MockWebSocketClient).triggerEvent(eventName, data);
    } else {
      console.warn('[useWebSocket] triggerEvent only available in mock mode');
    }
  }, []);

  /**
   * Get WebSocket status
   */
  const isConnected = useCallback(() => {
    return wsClientRef.current?.getStatus() ?? false;
  }, []);

  /**
   * Auto-connect on mount
   */
  useEffect(() => {
    connect();

    // Cleanup on unmount
    return () => {
      disconnect();
    };
  }, [connect, disconnect]);

  return {
    connect,
    disconnect,
    sendMessage,
    triggerEvent,
    isConnected,
  };
};

/**
 * useWebSocketStatus Hook
 * Provides WebSocket connection status from Zustand store
 */
export const useWebSocketStatus = () => {
  const isConnected = useStore((state) => state.websocket.isConnected);
  const isConnecting = useStore((state) => state.websocket.isConnecting);
  const error = useStore((state) => state.websocket.error);
  const reconnectAttempts = useStore((state) => state.websocket.reconnectAttempts);

  return {
    isConnected,
    isConnecting,
    error,
    reconnectAttempts,
  };
};

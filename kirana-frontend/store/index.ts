/**
 * Zustand Store Implementation
 * Global state management for KiranaGPT Frontend
 */

import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import type {
  AppStore,
  StoreState,
  ChatState,
  DashboardState,
  ReasoningState,
  initialStoreState,
  initialChatState,
  initialWebSocketState,
  initialDashboardState,
  initialReasoningState,
  initialUIState,
} from '@/types/store';
import type {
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
  InventoryState,
} from '@/types';

export const useStore = create<AppStore>()(
  devtools(
    persist(
      (set, get) => ({
        // Initial State
        store: {
          id: process.env.NEXT_PUBLIC_DEFAULT_STORE_ID || 'sharma_general_store',
          name: '',
          profile: null,
          isLoading: false,
          error: null,
        },
        chat: {
          messages: [],
          isLoading: false,
          error: null,
        },
        websocket: {
          isConnected: false,
          isConnecting: false,
          error: null,
          reconnectAttempts: 0,
        },
        dashboard: {
          inventory: [],
          udhaar: {
            total_outstanding: 0,
            customers: [],
          },
          pnl: null,
          forecast: null,
          order: null,
          transactions: [],
        },
        reasoning: {
          steps: [],
          currentStep: 0,
          isComplete: false,
        },
        ui: {
          activePanel: 'chat',
          isDemoMode: process.env.NEXT_PUBLIC_DEMO_MODE === 'true',
          language: (process.env.NEXT_PUBLIC_DEFAULT_LANGUAGE as Language) || 'hinglish',
        },

        // Store Actions
        setStoreProfile: (profile: StoreProfile) =>
          set((state) => ({
            store: {
              ...state.store,
              profile,
              name: profile.name,
              isLoading: false,
              error: null,
            },
          })),

        setStoreLoading: (isLoading: boolean) =>
          set((state) => ({
            store: { ...state.store, isLoading },
          })),

        setStoreError: (error: string | null) =>
          set((state) => ({
            store: { ...state.store, error, isLoading: false },
          })),

        // Chat Actions
        addMessage: (message: Message) =>
          set((state) => ({
            chat: {
              ...state.chat,
              messages: [...state.chat.messages, message],
            },
          })),

        setChatLoading: (isLoading: boolean) =>
          set((state) => ({
            chat: { ...state.chat, isLoading },
          })),

        setChatError: (error: string | null) =>
          set((state) => ({
            chat: { ...state.chat, error },
          })),

        clearMessages: () =>
          set((state) => ({
            chat: { ...state.chat, messages: [] },
          })),

        // WebSocket Actions
        setWebSocketConnected: (isConnected: boolean) => {
          console.log('[Store] setWebSocketConnected called with:', isConnected);
          set((state) => {
            console.log('[Store] Old websocket state:', JSON.stringify(state.websocket));
            const newState = {
              ...state,
              websocket: {
                ...state.websocket,
                isConnected,
                isConnecting: false,
                error: null,
              },
            };
            console.log('[Store] New websocket state:', JSON.stringify(newState.websocket));
            return newState;
          });
          const finalState = get().websocket;
          console.log('[Store] After set - websocket state:', JSON.stringify(finalState));
        },

        setWebSocketConnecting: (isConnecting: boolean) =>
          set((state) => ({
            ...state,
            websocket: { ...state.websocket, isConnecting },
          })),

        setWebSocketError: (error: string | null) =>
          set((state) => ({
            ...state,
            websocket: {
              ...state.websocket,
              error,
              isConnected: false,
              isConnecting: false,
            },
          })),

        setWebSocketReconnectAttempts: (attempts: number) =>
          set((state) => ({
            ...state,
            websocket: { ...state.websocket, reconnectAttempts: attempts },
          })),

        incrementReconnectAttempts: () =>
          set((state) => ({
            websocket: {
              ...state.websocket,
              reconnectAttempts: state.websocket.reconnectAttempts + 1,
            },
          })),

        resetReconnectAttempts: () =>
          set((state) => ({
            websocket: { ...state.websocket, reconnectAttempts: 0 },
          })),

        // WebSocket Event Handlers
        updateInventoryFromWS: (data: any) => {
          // Update inventory item based on WebSocket event
          const { product_id, new_stock, days_of_stock, status, change_type } = data;

          // Update inventory
          get().updateInventoryItem(product_id, {
            current_stock: new_stock,
            days_of_stock,
            status,
            [change_type === 'sold' ? 'today_sold' : 'today_received']: Math.abs(data.change),
          });

          // Add transaction
          get().addTransaction({
            timestamp: data.timestamp,
            event_type: change_type === 'sold' ? 'outflow' : 'inflow',
            description: `${data.product_name}: ${Math.abs(data.change)} ${change_type === 'sold' ? 'sold' : 'received'}`,
            affected_products: [product_id],
            icon: change_type === 'sold' ? '⬇️' : '⬆️',
          });
        },

        updateUdhaarFromWS: (data: any) => {
          // Update udhaar customer
          const { customer, new_amount, total_outstanding } = data;

          set((state) => ({
            dashboard: {
              ...state.dashboard,
              udhaar: {
                total_outstanding,
                customers: state.dashboard.udhaar.customers.map((c) =>
                  c.name === customer
                    ? {
                        ...c,
                        amount: new_amount,
                        last_transaction: data.transaction.date,
                      }
                    : c
                ),
              },
            },
          }));
        },

        updatePnLFromWS: (data: any) => {
          // Update P&L summary
          get().setPnL(data);
        },

        // Dashboard Actions
        setInventory: (inventoryState: InventoryState | InventoryItem[]) => {
          // Handle both InventoryState (from API) and InventoryItem[] (from store profile)
          if (Array.isArray(inventoryState)) {
            set((state) => ({
              dashboard: { ...state.dashboard, inventory: inventoryState },
            }));
          } else {
            // Convert InventoryState to InventoryItem[] for display
            // This will be populated when we receive actual data
            set((state) => ({
              dashboard: { ...state.dashboard, inventory: state.dashboard.inventory },
            }));
          }
        },

        updateInventoryItem: (productId: string, updates: Partial<InventoryItem>) =>
          set((state) => ({
            dashboard: {
              ...state.dashboard,
              inventory: state.dashboard.inventory.map((item) =>
                item.sku_id === productId ? { ...item, ...updates } : item
              ),
            },
          })),

        setUdhaar: (udhaar: UdhaarState) =>
          set((state) => ({
            dashboard: { ...state.dashboard, udhaar },
          })),

        setPnL: (pnl: PnLSummary) =>
          set((state) => ({
            dashboard: { ...state.dashboard, pnl },
          })),

        setForecast: (forecast: ForecastState) =>
          set((state) => ({
            dashboard: { ...state.dashboard, forecast },
          })),

        setProcurementOrder: (order: ProcurementOrder | null) =>
          set((state) => ({
            dashboard: { ...state.dashboard, order },
          })),

        addTransaction: (transaction: Transaction) =>
          set((state) => ({
            dashboard: {
              ...state.dashboard,
              transactions: [transaction, ...state.dashboard.transactions],
            },
          })),

        // Reasoning Actions
        addReasoningStep: (step: ReasoningStep) =>
          set((state) => ({
            reasoning: {
              ...state.reasoning,
              steps: [...state.reasoning.steps, step],
              currentStep: step.stepNumber,
            },
          })),

        setCurrentStep: (stepNumber: number) =>
          set((state) => ({
            reasoning: { ...state.reasoning, currentStep: stepNumber },
          })),

        setReasoningComplete: (isComplete: boolean) =>
          set((state) => ({
            reasoning: { ...state.reasoning, isComplete },
          })),

        clearReasoningSteps: () =>
          set((state) => ({
            reasoning: { ...state.reasoning, steps: [], currentStep: 0, isComplete: false },
          })),

        toggleStepExpansion: (stepNumber: number) =>
          set((state) => ({
            reasoning: {
              ...state.reasoning,
              steps: state.reasoning.steps.map((step) =>
                step.stepNumber === stepNumber
                  ? { ...step, isExpanded: !step.isExpanded }
                  : step
              ),
            },
          })),

        // UI Actions
        setActivePanel: (panel: 'chat' | 'reasoning' | 'dashboard') =>
          set((state) => ({
            ui: { ...state.ui, activePanel: panel },
          })),

        setDemoMode: (isDemoMode: boolean) =>
          set((state) => ({
            ui: { ...state.ui, isDemoMode },
          })),

        setLanguage: (language: Language) =>
          set((state) => ({
            ui: { ...state.ui, language },
          })),

        // Combined Actions
        resetAllState: () =>
          set({
            store: {
              id: process.env.NEXT_PUBLIC_DEFAULT_STORE_ID || 'sharma_general_store',
              name: '',
              profile: null,
              isLoading: false,
              error: null,
            },
            chat: {
              messages: [],
              isLoading: false,
              error: null,
            },
            websocket: {
              isConnected: false,
              isConnecting: false,
              error: null,
              reconnectAttempts: 0,
            },
            dashboard: {
              inventory: [],
              udhaar: {
                total_outstanding: 0,
                customers: [],
              },
              pnl: null,
              forecast: null,
              order: null,
              transactions: [],
            },
            reasoning: {
              steps: [],
              currentStep: 0,
              isComplete: false,
            },
          }),

        loadStoreData: async (storeId: string) => {
          const { getStoreProfile } = await import('@/lib/api');
          try {
            get().setStoreLoading(true);
            const profile = await getStoreProfile(storeId);
            get().setStoreProfile(profile);
            get().setInventory(profile.products);
          } catch (error) {
            get().setStoreError(error instanceof Error ? error.message : 'Failed to load store data');
          }
        },

        sendMessage: async (messageInput) => {
          const { sendMessage } = await import('@/lib/api');
          try {
            get().setChatLoading(true);
            const response = await sendMessage(messageInput);
            // Add user message to chat
            get().addMessage({
              id: response.message_id,
              sender: 'user',
              type: messageInput.message_type as any,
              content: messageInput.content,
              timestamp: new Date().toISOString(),
            });
            get().setChatLoading(false);
          } catch (error) {
            get().setChatError(error instanceof Error ? error.message : 'Failed to send message');
            get().setChatLoading(false);
          }
        },
      }),
      {
        name: 'kirana-gpt-storage',
        partialize: (state) => ({
          ui: state.ui, // Only persist UI state
        }),
      }
    ),
    { name: 'KiranaGPT Store' }
  )
);

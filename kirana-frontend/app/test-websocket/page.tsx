'use client';

/**
 * WebSocket Test Page
 * Demonstrates mock WebSocket integration with real-time events
 */

import { useEffect } from 'react';
import { useWebSocket, useWebSocketStatus } from '@/hooks/useWebSocket';
import { useStore } from '@/store';

export default function TestWebSocketPage() {
  const storeId = 'sharma_general_store';

  // WebSocket hook
  const { sendMessage, triggerEvent, isConnected } = useWebSocket(storeId);
  const { isConnecting, error, reconnectAttempts } = useWebSocketStatus();

  // Store state
  const messages = useStore((state) => state.chat.messages);
  const reasoningSteps = useStore((state) => state.reasoning.steps);
  const inventory = useStore((state) => state.dashboard.inventory);
  const procurementOrder = useStore((state) => state.dashboard.order);
  const udhaar = useStore((state) => state.dashboard.udhaar);
  const pnl = useStore((state) => state.dashboard.pnl);
  const transactions = useStore((state) => state.dashboard.transactions);

  // Load store data on mount
  const loadStoreData = useStore((state) => state.loadStoreData);

  useEffect(() => {
    loadStoreData(storeId);
  }, [loadStoreData, storeId]);

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            WebSocket Integration Test
          </h1>
          <p className="text-gray-600">
            Testing mock WebSocket functionality with real-time event streaming
          </p>
        </div>

        {/* Connection Status */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Connection Status</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div
                className={`w-4 h-4 rounded-full mx-auto mb-2 ${
                  isConnected() ? 'bg-green-500' : 'bg-red-500'
                }`}
              />
              <p className="text-sm font-medium">
                {isConnected() ? 'Connected' : 'Disconnected'}
              </p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-gray-900">
                {isConnecting ? 'Yes' : 'No'}
              </p>
              <p className="text-sm text-gray-600">Connecting</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-gray-900">{reconnectAttempts}</p>
              <p className="text-sm text-gray-600">Reconnect Attempts</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-gray-900">
                {error ? 'Error' : 'OK'}
              </p>
              <p className="text-sm text-gray-600">Status</p>
            </div>
          </div>
          {error && (
            <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-md">
              <p className="text-red-800 text-sm">{error}</p>
            </div>
          )}
        </div>

        {/* Test Controls */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Test Controls</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button
              onClick={() => sendMessage('image', 'shelf_photo.jpg')}
              className="px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
            >
              📷 Send Shelf Photo
            </button>
            <button
              onClick={() => sendMessage('image', 'parchi_photo.jpg')}
              className="px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium"
            >
              📝 Send Parchi Photo
            </button>
            <button
              onClick={() => sendMessage('voice', 'voice_message.ogg')}
              className="px-4 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 font-medium"
            >
              🎤 Send Voice Message
            </button>
          </div>

          <div className="mt-4 pt-4 border-t border-gray-200">
            <h3 className="text-sm font-semibold text-gray-700 mb-3">
              Trigger Individual Events
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              <button
                onClick={() => triggerEvent('reasoning_step')}
                className="px-3 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 text-sm"
              >
                Reasoning Step
              </button>
              <button
                onClick={() => triggerEvent('inventory_update')}
                className="px-3 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 text-sm"
              >
                Inventory Update
              </button>
              <button
                onClick={() => triggerEvent('procurement_order')}
                className="px-3 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 text-sm"
              >
                Procurement Order
              </button>
              <button
                onClick={() => triggerEvent('pnl_update')}
                className="px-3 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 text-sm"
              >
                P&L Update
              </button>
            </div>
          </div>
        </div>

        {/* Real-time Data Display */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Chat Messages */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4">
              Chat Messages ({messages.length})
            </h2>
            <div className="space-y-3 max-h-64 overflow-y-auto">
              {messages.length === 0 ? (
                <p className="text-gray-500 text-sm">No messages yet</p>
              ) : (
                messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`p-3 rounded-lg ${
                      msg.sender === 'user'
                        ? 'bg-green-100 ml-8'
                        : 'bg-gray-100 mr-8'
                    }`}
                  >
                    <div className="flex justify-between items-start mb-1">
                      <span className="text-xs font-semibold text-gray-600">
                        {msg.sender === 'user' ? 'User' : 'AI'}
                      </span>
                      <span className="text-xs text-gray-500">{msg.type}</span>
                    </div>
                    <p className="text-sm text-gray-800">{msg.content}</p>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Reasoning Steps */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4">
              Reasoning Steps ({reasoningSteps.length})
            </h2>
            <div className="space-y-3 max-h-64 overflow-y-auto">
              {reasoningSteps.length === 0 ? (
                <p className="text-gray-500 text-sm">No reasoning steps yet</p>
              ) : (
                reasoningSteps.map((step) => (
                  <div key={step.stepNumber} className="border-l-4 border-blue-500 pl-3">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xl">{step.icon}</span>
                      <span className="text-sm font-semibold text-gray-800">
                        {step.title}
                      </span>
                    </div>
                    <p className="text-xs text-gray-600">{step.description}</p>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Inventory */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4">
              Inventory ({inventory.length} items)
            </h2>
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {inventory.length === 0 ? (
                <p className="text-gray-500 text-sm">No inventory data</p>
              ) : (
                inventory.slice(0, 5).map((item) => (
                  <div
                    key={item.sku_id}
                    className="flex justify-between items-center p-2 bg-gray-50 rounded"
                  >
                    <div>
                      <p className="text-sm font-medium">{item.name}</p>
                      <p className="text-xs text-gray-600">{item.name_local}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold">{item.current_stock}</p>
                      <span
                        className={`text-xs px-2 py-0.5 rounded ${
                          item.status === 'critical'
                            ? 'bg-red-100 text-red-800'
                            : item.status === 'warning'
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-green-100 text-green-800'
                        }`}
                      >
                        {item.status}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Procurement Order */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4">Procurement Order</h2>
            {!procurementOrder ? (
              <p className="text-gray-500 text-sm">No order generated yet</p>
            ) : (
              <div>
                <div className="mb-3">
                  <p className="text-sm text-gray-600">Order ID</p>
                  <p className="text-lg font-bold">{procurementOrder.order_id}</p>
                </div>
                <div className="mb-3">
                  <p className="text-sm text-gray-600">Items</p>
                  <p className="text-2xl font-bold">{procurementOrder.items.length}</p>
                </div>
                <div className="mb-3">
                  <p className="text-sm text-gray-600">Total Cost</p>
                  <p className="text-2xl font-bold text-green-600">
                    ₹{procurementOrder.total_cost.toLocaleString()}
                  </p>
                </div>
                <div className="mb-3">
                  <p className="text-sm text-gray-600">Savings</p>
                  <p className="text-xl font-bold text-blue-600">
                    ₹{procurementOrder.savings_vs_default}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* P&L Summary */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4">Today's P&L</h2>
            {!pnl ? (
              <p className="text-gray-500 text-sm">No P&L data</p>
            ) : (
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Revenue</p>
                  <p className="text-xl font-bold">₹{pnl.total_revenue}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Profit</p>
                  <p className="text-xl font-bold text-green-600">
                    ₹{pnl.gross_profit}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Margin</p>
                  <p className="text-xl font-bold">{pnl.margin_pct}%</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Transactions</p>
                  <p className="text-xl font-bold">{pnl.total_transactions}</p>
                </div>
              </div>
            )}
          </div>

          {/* Transactions */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4">
              Transactions ({transactions.length})
            </h2>
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {transactions.length === 0 ? (
                <p className="text-gray-500 text-sm">No transactions yet</p>
              ) : (
                transactions.slice(0, 10).map((txn, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-2 bg-gray-50 rounded">
                    <span className="text-xl">{txn.icon}</span>
                    <div className="flex-1">
                      <p className="text-sm font-medium">{txn.description}</p>
                      <p className="text-xs text-gray-600">
                        {new Date(txn.timestamp).toLocaleTimeString()}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Instructions */}
        <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-blue-900 mb-2">
            🎯 Testing Instructions
          </h3>
          <ul className="list-disc list-inside space-y-1 text-sm text-blue-800">
            <li>Click "Send Shelf Photo" to simulate the complete demo flow</li>
            <li>Watch reasoning steps appear sequentially with animation</li>
            <li>See inventory updates in real-time</li>
            <li>Procurement order will be generated at the end</li>
            <li>All data updates are reflected in the Zustand store</li>
            <li>
              Currently using MOCK mode - switch to real backend by setting
              NEXT_PUBLIC_USE_MOCK_API=false
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

'use client';

/**
 * API Test Page
 * This page demonstrates the mock API integration
 * and allows testing all endpoints
 */

import { useState } from 'react';
import { useStoreData, useSendMessage } from '@/hooks/useStoreData';
import { useStore } from '@/store';
import { API_CONFIG } from '@/lib/apiConfig';
import type { AppStore } from '@/types/store';
import type { UdhaarCustomer, InventoryItem } from '@/types';

export default function TestApiPage() {
  const [storeId] = useState('sharma_general_store');
  const { loading: loadingStoreData, errors } = useStoreData(storeId);
  const { execute: sendMessage, loading: sendingMessage } = useSendMessage();

  // Get data from store
  const storeProfile = useStore((state: AppStore) => state.store.profile);
  const inventory = useStore((state: AppStore) => state.dashboard.inventory);
  const udhaar = useStore((state: AppStore) => state.dashboard.udhaar);
  const pnl = useStore((state: AppStore) => state.dashboard.pnl);

  const handleSendTestMessage = async () => {
    await sendMessage({
      store_id: storeId,
      message_type: 'text',
      content: 'Test message',
      language: 'hinglish',
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            API Integration Test Page
          </h1>
          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              <span className="font-semibold">Mode:</span>
              <span
                className={`px-3 py-1 rounded-full font-medium ${
                  API_CONFIG.USE_MOCK_API
                    ? 'bg-blue-100 text-blue-800'
                    : 'bg-green-100 text-green-800'
                }`}
              >
                {API_CONFIG.USE_MOCK_API ? '🧪 Mock API' : '🌐 Real API'}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-semibold">Status:</span>
              <span
                className={`px-3 py-1 rounded-full font-medium ${
                  loadingStoreData
                    ? 'bg-yellow-100 text-yellow-800'
                    : 'bg-green-100 text-green-800'
                }`}
              >
                {loadingStoreData ? '⏳ Loading...' : '✅ Ready'}
              </span>
            </div>
          </div>

          {/* Instructions */}
          <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-md">
            <p className="text-sm text-blue-800">
              <strong>💡 How to switch modes:</strong> Change{' '}
              <code className="bg-blue-100 px-2 py-1 rounded">
                NEXT_PUBLIC_USE_MOCK_API
              </code>{' '}
              in <code className="bg-blue-100 px-2 py-1 rounded">.env.local</code>{' '}
              to <code className="bg-blue-100 px-2 py-1 rounded">false</code> when
              backend is ready, then restart dev server.
            </p>
          </div>

          {/* Errors */}
          {Object.keys(errors).length > 0 && (
            <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-md">
              <p className="font-semibold text-red-800 mb-2">Errors:</p>
              {Object.entries(errors).map(([key, error]) => (
                <p key={key} className="text-sm text-red-700">
                  <strong>{key}:</strong> {error}
                </p>
              ))}
            </div>
          )}
        </div>

        {/* Test Actions */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Test Actions</h2>
          <button
            onClick={handleSendTestMessage}
            disabled={sendingMessage}
            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {sendingMessage ? 'Sending...' : 'Send Test Message'}
          </button>
        </div>

        {/* Data Display Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Store Profile */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              Store Profile
            </h2>
            {storeProfile ? (
              <div className="space-y-2 text-sm">
                <p>
                  <strong>Name:</strong> {storeProfile.name}
                </p>
                <p>
                  <strong>Owner:</strong> {storeProfile.owner_name}
                </p>
                <p>
                  <strong>Location:</strong> {storeProfile.city},{' '}
                  {storeProfile.state}
                </p>
                <p>
                  <strong>Products:</strong> {storeProfile.products.length}
                </p>
                <div className="mt-4">
                  <p className="font-semibold mb-2">Inventory Summary:</p>
                  <div className="grid grid-cols-3 gap-2">
                    <div className="bg-red-50 p-2 rounded">
                      <p className="text-xs text-gray-600">Critical</p>
                      <p className="text-lg font-bold text-red-700">
                        {storeProfile.inventory_summary.critical_stock}
                      </p>
                    </div>
                    <div className="bg-yellow-50 p-2 rounded">
                      <p className="text-xs text-gray-600">Warning</p>
                      <p className="text-lg font-bold text-yellow-700">
                        {storeProfile.inventory_summary.warning_stock}
                      </p>
                    </div>
                    <div className="bg-green-50 p-2 rounded">
                      <p className="text-xs text-gray-600">Healthy</p>
                      <p className="text-lg font-bold text-green-700">
                        {storeProfile.inventory_summary.healthy_stock}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-gray-500">Loading...</p>
            )}
          </div>

          {/* P&L Summary */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              Today's P&L
            </h2>
            {pnl ? (
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Total Revenue:</span>
                  <span className="font-bold">₹{pnl.total_revenue}</span>
                </div>
                <div className="flex justify-between">
                  <span>COGS:</span>
                  <span className="font-bold">₹{pnl.total_cogs}</span>
                </div>
                <div className="flex justify-between border-t pt-2">
                  <span className="font-semibold">Gross Profit:</span>
                  <span className="font-bold text-green-600">
                    ₹{pnl.gross_profit}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Margin:</span>
                  <span className="font-bold">{pnl.margin_pct}%</span>
                </div>
                <div className="mt-4 pt-4 border-t">
                  <p className="font-semibold mb-2">Payment Breakdown:</p>
                  <div className="space-y-1">
                    <div className="flex justify-between">
                      <span>Cash:</span>
                      <span>₹{pnl.cash_collected}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>UPI:</span>
                      <span>₹{pnl.upi_collected}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Credit:</span>
                      <span>₹{pnl.credit_given}</span>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-gray-500">Loading...</p>
            )}
          </div>

          {/* Inventory */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Inventory</h2>
            {inventory && inventory.length > 0 ? (
              <div className="space-y-2">
                {inventory.slice(0, 5).map((item: InventoryItem) => (
                  <div
                    key={item.sku_id}
                    className="flex justify-between items-center text-sm border-b pb-2"
                  >
                    <div>
                      <p className="font-medium">{item.name}</p>
                      <p className="text-xs text-gray-500">
                        Sold: {item.today_sold} | Received: {item.today_received}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold">{item.current_stock} units</p>
                      <span
                        className={`text-xs px-2 py-1 rounded ${
                          item.status === 'critical'
                            ? 'bg-red-100 text-red-700'
                            : item.status === 'warning'
                            ? 'bg-yellow-100 text-yellow-700'
                            : 'bg-green-100 text-green-700'
                        }`}
                      >
                        {item.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500">Loading...</p>
            )}
          </div>

          {/* Udhaar */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              Udhaar (Credit)
            </h2>
            {udhaar ? (
              <div>
                <div className="mb-4 p-3 bg-orange-50 rounded-lg">
                  <p className="text-sm text-gray-600">Total Outstanding</p>
                  <p className="text-2xl font-bold text-orange-700">
                    ₹{udhaar.total_outstanding}
                  </p>
                </div>
                <div className="space-y-2">
                  {udhaar.customers.slice(0, 5).map((customer: UdhaarCustomer) => (
                    <div
                      key={customer.name}
                      className="flex justify-between items-center text-sm border-b pb-2"
                    >
                      <div>
                        <p className="font-medium">{customer.name}</p>
                        <p className="text-xs text-gray-500">
                          {customer.transactions_count} transactions
                        </p>
                      </div>
                      <p className="font-bold text-orange-600">₹{customer.amount}</p>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <p className="text-gray-500">Loading...</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

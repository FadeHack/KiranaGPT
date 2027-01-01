'use client';

import React, { useState } from 'react';
import { ProcurementOrder } from '@/types';
import { formatCurrency } from '@/utils/formatters';

interface ProcurementOrderCardProps {
  order: ProcurementOrder | null;
  onPayClick?: () => void;
  onModifyClick?: () => void;
}

export default function ProcurementOrderCard({
  order,
  onPayClick,
  onModifyClick,
}: ProcurementOrderCardProps) {
  const [isExpanded, setIsExpanded] = useState(true);

  if (!order) {
    return (
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="text-center text-gray-500">
          <div className="text-4xl mb-2">🛒</div>
          <div className="text-sm">No procurement order generated yet</div>
          <div className="text-xs mt-1 text-gray-400">
            Send a shelf photo or voice message to generate an order
          </div>
        </div>
      </div>
    );
  }

  const {
    order_id,
    items,
    total_cost,
    savings_vs_default,
    distributor_split,
    upi_deeplink,
    valid_until,
  } = order;

  const handleUPIPay = () => {
    if (upi_deeplink) {
      // In a real app, this would open the UPI app
      window.open(upi_deeplink, '_blank');
    }
    onPayClick?.();
  };

  const getUrgencyBadge = (urgency: string) => {
    const badges = {
      critical: 'bg-red-100 text-red-800 border-red-300',
      high: 'bg-orange-100 text-orange-800 border-orange-300',
      medium: 'bg-yellow-100 text-yellow-800 border-yellow-300',
      low: 'bg-green-100 text-green-800 border-green-300',
    };
    return badges[urgency as keyof typeof badges] || badges.medium;
  };

  const timeRemaining = () => {
    if (!valid_until) return null;
    const now = new Date();
    const expiry = new Date(valid_until);
    const diff = expiry.getTime() - now.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

    if (diff < 0) return 'Expired';
    if (hours > 0) return `${hours}h ${minutes}m remaining`;
    return `${minutes}m remaining`;
  };

  return (
    <div className="bg-white rounded-lg shadow-sm overflow-hidden">
      {/* Header */}
      <div className="px-4 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold flex items-center gap-2">
              🛒 Procurement Order
            </h2>
            <div className="text-xs opacity-90 mt-1">Order ID: {order_id}</div>
          </div>
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-white hover:bg-white/20 rounded-full p-1 transition-colors"
          >
            {isExpanded ? '▼' : '▶'}
          </button>
        </div>
        {valid_until && (
          <div className="text-xs opacity-90 mt-2 flex items-center gap-2">
            <span>⏱️</span>
            <span>{timeRemaining()}</span>
          </div>
        )}
      </div>

      {/* Summary Stats */}
      <div className="px-4 py-3 bg-gray-50 grid grid-cols-3 gap-3">
        <div className="text-center">
          <div className="text-xs text-gray-500 mb-1">Items</div>
          <div className="text-xl font-bold text-gray-800">{items.length}</div>
        </div>
        <div className="text-center">
          <div className="text-xs text-gray-500 mb-1">Total Cost</div>
          <div className="text-xl font-bold text-green-700">
            {formatCurrency(total_cost)}
          </div>
        </div>
        <div className="text-center">
          <div className="text-xs text-gray-500 mb-1">Savings</div>
          <div className="text-xl font-bold text-blue-600">
            {formatCurrency(savings_vs_default)}
          </div>
        </div>
      </div>

      {/* Items List */}
      {isExpanded && (
        <div className="p-4 max-h-96 overflow-auto">
          <div className="space-y-3">
            {items.map((item, index) => (
              <div
                key={`${item.product_id}-${index}`}
                className="border border-gray-200 rounded-lg p-3 hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <div className="font-semibold text-gray-800">{item.name}</div>
                    <div className="text-xs text-gray-500">{item.name_local}</div>
                  </div>
                  <span className={`px-2 py-1 text-xs font-medium rounded-full border ${getUrgencyBadge(item.urgency)}`}>
                    {item.urgency.toUpperCase()}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <div className="text-xs text-gray-500">Quantity</div>
                    <div className="font-semibold text-gray-800">
                      {item.quantity} {item.unit}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500">Distributor</div>
                    <div className="font-semibold text-gray-800">
                      {item.best_distributor}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500">Unit Price</div>
                    <div className="font-semibold text-gray-800">
                      {formatCurrency(item.unit_price)}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500">Total</div>
                    <div className="font-semibold text-green-700">
                      {formatCurrency(item.total_price)}
                    </div>
                  </div>
                </div>

                {item.reason && (
                  <div className="mt-2 text-xs bg-yellow-50 border border-yellow-200 rounded p-2 text-gray-700">
                    <span className="font-medium">Reason:</span> {item.reason}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Distributor Split */}
      {distributor_split && distributor_split.length > 0 && (
        <div className="px-4 py-3 bg-gray-50 border-t border-gray-200">
          <div className="text-sm font-semibold text-gray-700 mb-2">
            Distributor-wise Split
          </div>
          <div className="space-y-2">
            {distributor_split.map((dist, index) => (
              <div
                key={`${dist.name}-${index}`}
                className="flex items-center justify-between text-sm"
              >
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-gray-700">{dist.name}</span>
                </div>
                <span className="font-semibold text-gray-800">
                  {formatCurrency(dist.amount)}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Savings Highlight */}
      {savings_vs_default > 0 && (
        <div className="px-4 py-3 bg-blue-50 border-t border-blue-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm text-blue-800">
              <span className="text-xl">💰</span>
              <span>You save by choosing best distributors</span>
            </div>
            <div className="text-lg font-bold text-blue-700">
              {formatCurrency(savings_vs_default)}
            </div>
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="p-4 bg-gray-50 border-t border-gray-200 flex gap-3">
        {onModifyClick && (
          <button
            onClick={onModifyClick}
            className="flex-1 px-4 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors font-medium"
          >
            ✏️ Modify Order
          </button>
        )}
        <button
          onClick={handleUPIPay}
          className="flex-1 px-4 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg hover:from-green-700 hover:to-emerald-700 transition-all font-semibold shadow-md hover:shadow-lg flex items-center justify-center gap-2"
        >
          <span className="text-xl">📱</span>
          <span>Pay via UPI</span>
        </button>
      </div>

      {/* UPI Info */}
      {upi_deeplink && (
        <div className="px-4 py-2 bg-green-50 border-t border-green-200 text-xs text-center text-green-800">
          Clicking &quot;Pay via UPI&quot; will open your UPI app for seamless payment
        </div>
      )}
    </div>
  );
}

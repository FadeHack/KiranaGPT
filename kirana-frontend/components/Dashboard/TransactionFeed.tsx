'use client';

import React, { useState, useEffect, useRef } from 'react';
import { formatTime } from '@/utils/formatters';

export type TransactionType = 'photo' | 'voice' | 'inflow' | 'outflow' | 'order' | 'alert';

export interface Transaction {
  id: string;
  timestamp: string;
  type: TransactionType;
  description: string;
  products?: string[];
  amount?: number;
  metadata?: any;
}

interface TransactionFeedProps {
  transactions: Transaction[];
  limit?: number;
}

export default function TransactionFeed({
  transactions,
  limit = 50,
}: TransactionFeedProps) {
  const [filter, setFilter] = useState<TransactionType | 'all'>('all');
  const [autoScroll, setAutoScroll] = useState(true);
  const feedRef = useRef<HTMLDivElement>(null);
  const prevTransactionsLength = useRef(transactions.length);

  // Auto-scroll to latest when new transactions arrive
  useEffect(() => {
    if (
      autoScroll &&
      feedRef.current &&
      transactions.length > prevTransactionsLength.current
    ) {
      feedRef.current.scrollTop = 0;
    }
    prevTransactionsLength.current = transactions.length;
  }, [transactions, autoScroll]);

  const getEventIcon = (type: TransactionType): string => {
    const icons: Record<TransactionType, string> = {
      photo: '📷',
      voice: '🎤',
      inflow: '⬆️',
      outflow: '⬇️',
      order: '🛒',
      alert: '⚠️',
    };
    return icons[type] || '📝';
  };

  const getEventColor = (type: TransactionType): string => {
    const colors: Record<TransactionType, string> = {
      photo: 'bg-blue-100 text-blue-800 border-blue-300',
      voice: 'bg-purple-100 text-purple-800 border-purple-300',
      inflow: 'bg-green-100 text-green-800 border-green-300',
      outflow: 'bg-red-100 text-red-800 border-red-300',
      order: 'bg-orange-100 text-orange-800 border-orange-300',
      alert: 'bg-yellow-100 text-yellow-800 border-yellow-300',
    };
    return colors[type] || 'bg-gray-100 text-gray-800 border-gray-300';
  };

  const getEventLabel = (type: TransactionType): string => {
    const labels: Record<TransactionType, string> = {
      photo: 'Photo Upload',
      voice: 'Voice Message',
      inflow: 'Stock In',
      outflow: 'Sale',
      order: 'Order Generated',
      alert: 'Alert',
    };
    return labels[type] || 'Event';
  };

  const filteredTransactions = filter === 'all'
    ? transactions
    : transactions.filter(t => t.type === filter);

  const displayedTransactions = filteredTransactions.slice(0, limit);

  const filterOptions: Array<{ value: TransactionType | 'all'; label: string }> = [
    { value: 'all', label: 'All Events' },
    { value: 'photo', label: '📷 Photos' },
    { value: 'voice', label: '🎤 Voice' },
    { value: 'inflow', label: '⬆️ Stock In' },
    { value: 'outflow', label: '⬇️ Sales' },
    { value: 'order', label: '🛒 Orders' },
    { value: 'alert', label: '⚠️ Alerts' },
  ];

  return (
    <div className="h-full flex flex-col bg-white rounded-lg shadow-sm">
      {/* Header */}
      <div className="px-4 py-3 border-b border-gray-200">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-semibold text-gray-800">📋 Transaction Feed</h2>
          <div className="flex items-center gap-2">
            <label className="flex items-center gap-2 text-xs text-gray-600 cursor-pointer">
              <input
                type="checkbox"
                checked={autoScroll}
                onChange={(e) => setAutoScroll(e.target.checked)}
                className="rounded border-gray-300"
              />
              Auto-scroll
            </label>
          </div>
        </div>

        {/* Filter Buttons */}
        <div className="flex gap-2 flex-wrap">
          {filterOptions.map(option => (
            <button
              key={option.value}
              onClick={() => setFilter(option.value)}
              className={`px-3 py-1.5 text-xs rounded-full transition-colors ${
                filter === option.value
                  ? 'bg-green-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {/* Feed */}
      <div ref={feedRef} className="flex-1 overflow-auto p-4">
        {displayedTransactions.length === 0 ? (
          <div className="h-full flex items-center justify-center text-gray-500">
            <div className="text-center">
              <div className="text-4xl mb-2">📭</div>
              <div className="text-sm">No transactions yet</div>
              <div className="text-xs mt-1 text-gray-400">
                {filter !== 'all' ? `No ${getEventLabel(filter as TransactionType).toLowerCase()} events` : 'Activity will appear here'}
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            {displayedTransactions.map((transaction, index) => (
              <div
                key={transaction.id}
                className="flex gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors animate-fadeIn"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                {/* Icon */}
                <div className={`flex-shrink-0 w-10 h-10 rounded-full border-2 flex items-center justify-center text-lg ${getEventColor(transaction.type)}`}>
                  {getEventIcon(transaction.type)}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-0.5 text-xs font-medium rounded-full border ${getEventColor(transaction.type)}`}>
                        {getEventLabel(transaction.type)}
                      </span>
                      {transaction.amount !== undefined && (
                        <span className={`text-xs font-semibold ${
                          transaction.type === 'inflow' ? 'text-green-600' :
                          transaction.type === 'outflow' ? 'text-red-600' :
                          'text-gray-600'
                        }`}>
                          {transaction.type === 'inflow' ? '+' : transaction.type === 'outflow' ? '-' : ''}
                          ₹{transaction.amount.toFixed(2)}
                        </span>
                      )}
                    </div>
                    <span className="text-xs text-gray-500 whitespace-nowrap">
                      {formatTime(transaction.timestamp)}
                    </span>
                  </div>

                  <p className="text-sm text-gray-800 mb-1">
                    {transaction.description}
                  </p>

                  {transaction.products && transaction.products.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-2">
                      {transaction.products.map((product, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 text-xs bg-gray-100 text-gray-700 rounded border border-gray-200"
                        >
                          {product}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="px-4 py-3 border-t border-gray-200 bg-gray-50">
        <div className="flex items-center justify-between text-sm text-gray-600">
          <span>
            Showing {displayedTransactions.length} of {filteredTransactions.length} events
          </span>
          {filteredTransactions.length > limit && (
            <span className="text-xs text-gray-500">
              (Limited to {limit} events)
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

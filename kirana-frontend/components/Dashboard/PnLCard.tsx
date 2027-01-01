'use client';

import React from 'react';
import { formatCurrency } from '@/utils/formatters';

export interface PnLSummary {
  date: string;
  total_revenue: number;
  total_cogs: number;
  gross_profit: number;
  margin_pct: number;
  cash_collected: number;
  upi_collected: number;
  credit_given: number;
  total_transactions: number;
  items_sold: number;
}

interface PnLCardProps {
  data: PnLSummary;
}

export default function PnLCard({ data }: PnLCardProps) {
  const {
    date,
    total_revenue,
    total_cogs,
    gross_profit,
    margin_pct,
    cash_collected,
    upi_collected,
    credit_given,
    total_transactions,
    items_sold,
  } = data;

  const totalCollected = cash_collected + upi_collected;
  const cashPercentage = totalCollected > 0 ? (cash_collected / totalCollected) * 100 : 0;
  const upiPercentage = totalCollected > 0 ? (upi_collected / totalCollected) * 100 : 0;

  const formatDateDisplay = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-IN', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-sm overflow-hidden">
      {/* Header */}
      <div className="px-4 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
        <h2 className="text-lg font-semibold flex items-center gap-2">
          📊 Today&apos;s P&L
        </h2>
        <div className="text-xs opacity-90 mt-1">
          {formatDateDisplay(date)}
        </div>
      </div>

      {/* Main Metrics */}
      <div className="p-4 space-y-4">
        {/* Revenue & Profit */}
        <div className="grid grid-cols-2 gap-4">
          {/* Total Revenue */}
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200 rounded-lg p-3">
            <div className="text-xs text-gray-600 mb-1">Total Revenue</div>
            <div className="text-2xl font-bold text-green-700">
              {formatCurrency(total_revenue)}
            </div>
          </div>

          {/* Gross Profit */}
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-3">
            <div className="text-xs text-gray-600 mb-1">Gross Profit</div>
            <div className="text-2xl font-bold text-blue-700">
              {formatCurrency(gross_profit)}
            </div>
            <div className="text-xs text-gray-600 mt-1">
              Margin: <span className="font-semibold text-blue-700">{margin_pct.toFixed(1)}%</span>
            </div>
          </div>
        </div>

        {/* COGS */}
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-3">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-600">Cost of Goods Sold (COGS)</div>
            <div className="text-lg font-semibold text-gray-800">
              {formatCurrency(total_cogs)}
            </div>
          </div>
        </div>

        {/* Payment Breakdown */}
        <div className="border-t border-gray-200 pt-4">
          <div className="text-sm font-semibold text-gray-700 mb-3">Payment Breakdown</div>

          {/* Progress Bar */}
          <div className="flex h-8 rounded-lg overflow-hidden border border-gray-200 mb-3">
            {/* Cash */}
            <div
              className="bg-gradient-to-r from-green-500 to-green-600 flex items-center justify-center text-white text-xs font-medium transition-all"
              style={{ width: `${cashPercentage}%` }}
            >
              {cashPercentage > 15 && `${cashPercentage.toFixed(0)}%`}
            </div>
            {/* UPI */}
            <div
              className="bg-gradient-to-r from-purple-500 to-purple-600 flex items-center justify-center text-white text-xs font-medium transition-all"
              style={{ width: `${upiPercentage}%` }}
            >
              {upiPercentage > 15 && `${upiPercentage.toFixed(0)}%`}
            </div>
          </div>

          {/* Payment Details */}
          <div className="grid grid-cols-3 gap-3">
            {/* Cash */}
            <div className="bg-green-50 border border-green-200 rounded-lg p-3">
              <div className="text-xs text-gray-600 mb-1 flex items-center gap-1">
                <span className="text-green-600">💵</span>
                Cash
              </div>
              <div className="text-lg font-bold text-green-700">
                {formatCurrency(cash_collected)}
              </div>
              <div className="text-xs text-gray-500 mt-1">
                {cashPercentage.toFixed(0)}% of total
              </div>
            </div>

            {/* UPI */}
            <div className="bg-purple-50 border border-purple-200 rounded-lg p-3">
              <div className="text-xs text-gray-600 mb-1 flex items-center gap-1">
                <span className="text-purple-600">📱</span>
                UPI
              </div>
              <div className="text-lg font-bold text-purple-700">
                {formatCurrency(upi_collected)}
              </div>
              <div className="text-xs text-gray-500 mt-1">
                {upiPercentage.toFixed(0)}% of total
              </div>
            </div>

            {/* Credit */}
            <div className="bg-orange-50 border border-orange-200 rounded-lg p-3">
              <div className="text-xs text-gray-600 mb-1 flex items-center gap-1">
                <span className="text-orange-600">📝</span>
                Credit
              </div>
              <div className="text-lg font-bold text-orange-700">
                {formatCurrency(credit_given)}
              </div>
              <div className="text-xs text-gray-500 mt-1">
                Udhaar given
              </div>
            </div>
          </div>
        </div>

        {/* Transaction Stats */}
        <div className="border-t border-gray-200 pt-4">
          <div className="grid grid-cols-2 gap-4">
            {/* Total Transactions */}
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-2xl">
                🧾
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-800">{total_transactions}</div>
                <div className="text-xs text-gray-500">Transactions</div>
              </div>
            </div>

            {/* Items Sold */}
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-2xl">
                📦
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-800">{items_sold}</div>
                <div className="text-xs text-gray-500">Items Sold</div>
              </div>
            </div>
          </div>
        </div>

        {/* Collection Rate */}
        <div className="bg-gradient-to-r from-indigo-50 to-blue-50 border border-indigo-200 rounded-lg p-3">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-700">Collection Rate</div>
            <div className="text-xl font-bold text-indigo-700">
              {((totalCollected / total_revenue) * 100).toFixed(1)}%
            </div>
          </div>
          <div className="text-xs text-gray-500 mt-1">
            {formatCurrency(totalCollected)} collected out of {formatCurrency(total_revenue)}
          </div>
        </div>
      </div>
    </div>
  );
}

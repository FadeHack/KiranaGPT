'use client';

import React, { useState, useMemo } from 'react';
import { formatCurrency, formatDate } from '@/utils/formatters';

export interface UdhaarCustomer {
  name: string;
  amount: number;
  last_transaction: string;
  transactions_count: number;
}

interface UdhaarTrackerProps {
  customers: UdhaarCustomer[];
  totalOutstanding: number;
}

type SortField = 'name' | 'amount' | 'last_transaction';
type SortOrder = 'asc' | 'desc';

export default function UdhaarTracker({ customers, totalOutstanding }: UdhaarTrackerProps) {
  const [sortField, setSortField] = useState<SortField>('amount');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');
  const [selectedCustomer, setSelectedCustomer] = useState<string | null>(null);

  // Sort customers
  const sortedCustomers = useMemo(() => {
    return [...customers].sort((a, b) => {
      let aValue: any = a[sortField];
      let bValue: any = b[sortField];

      if (sortField === 'last_transaction') {
        aValue = new Date(aValue).getTime();
        bValue = new Date(bValue).getTime();
      }

      if (typeof aValue === 'string') {
        return sortOrder === 'asc'
          ? aValue.localeCompare(bValue)
          : bValue.localeCompare(aValue);
      }

      return sortOrder === 'asc' ? aValue - bValue : bValue - aValue;
    });
  }, [customers, sortField, sortOrder]);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder(field === 'amount' ? 'desc' : 'asc');
    }
  };

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) {
      return <span className="text-gray-400 ml-1">↕</span>;
    }
    return <span className="text-gray-700 ml-1">{sortOrder === 'asc' ? '↑' : '↓'}</span>;
  };

  const getCustomerRiskLevel = (amount: number) => {
    if (amount > 5000) return 'high';
    if (amount > 2000) return 'medium';
    return 'low';
  };

  const getRiskBadge = (amount: number) => {
    const risk = getCustomerRiskLevel(amount);
    const badges = {
      high: 'bg-red-100 text-red-800 border-red-300',
      medium: 'bg-yellow-100 text-yellow-800 border-yellow-300',
      low: 'bg-green-100 text-green-800 border-green-300',
    };

    return (
      <span className={`px-2 py-1 text-xs font-medium rounded-full border ${badges[risk]}`}>
        {risk === 'high' ? 'High Risk' : risk === 'medium' ? 'Medium' : 'Low Risk'}
      </span>
    );
  };

  return (
    <div className="h-full flex flex-col bg-white rounded-lg shadow-sm">
      {/* Header */}
      <div className="px-4 py-3 border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-800 mb-3">💳 Udhaar Tracker</h2>

        {/* Total Outstanding Card */}
        <div className="bg-gradient-to-r from-orange-50 to-red-50 border border-orange-200 rounded-lg p-4">
          <div className="text-sm text-gray-600 mb-1">Total Outstanding</div>
          <div className="text-3xl font-bold text-red-600">
            {formatCurrency(totalOutstanding)}
          </div>
          <div className="text-xs text-gray-500 mt-1">
            {customers.length} customer{customers.length !== 1 ? 's' : ''} with pending dues
          </div>
        </div>
      </div>

      {/* Customer List */}
      <div className="flex-1 overflow-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 sticky top-0">
            <tr>
              <th className="px-4 py-3 text-left font-medium text-gray-700">
                <button
                  onClick={() => handleSort('name')}
                  className="flex items-center hover:text-gray-900"
                >
                  Customer
                  <SortIcon field="name" />
                </button>
              </th>
              <th className="px-4 py-3 text-right font-medium text-gray-700">
                <button
                  onClick={() => handleSort('amount')}
                  className="flex items-center justify-end hover:text-gray-900"
                >
                  Amount Due
                  <SortIcon field="amount" />
                </button>
              </th>
              <th className="px-4 py-3 text-left font-medium text-gray-700">
                Risk Level
              </th>
              <th className="px-4 py-3 text-right font-medium text-gray-700">
                <button
                  onClick={() => handleSort('last_transaction')}
                  className="flex items-center justify-end hover:text-gray-900"
                >
                  Last Transaction
                  <SortIcon field="last_transaction" />
                </button>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {sortedCustomers.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-4 py-8 text-center text-gray-500">
                  <div className="text-4xl mb-2">✅</div>
                  <div>No pending udhaar!</div>
                  <div className="text-xs mt-1">All customers have cleared their dues</div>
                </td>
              </tr>
            ) : (
              sortedCustomers.map((customer, index) => (
                <tr
                  key={`${customer.name}-${index}`}
                  onClick={() => setSelectedCustomer(
                    selectedCustomer === customer.name ? null : customer.name
                  )}
                  className="hover:bg-gray-50 transition-colors cursor-pointer"
                >
                  <td className="px-4 py-3">
                    <div className="font-medium text-gray-900">{customer.name}</div>
                    <div className="text-xs text-gray-500">
                      {customer.transactions_count} transaction{customer.transactions_count !== 1 ? 's' : ''}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="font-semibold text-red-600">
                      {formatCurrency(customer.amount)}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    {getRiskBadge(customer.amount)}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="text-gray-700">
                      {formatDate(customer.last_transaction)}
                    </div>
                    <div className="text-xs text-gray-500">
                      {getDaysAgo(customer.last_transaction)}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="px-4 py-3 border-t border-gray-200 bg-gray-50">
        <div className="flex items-center justify-between text-sm">
          <div className="text-gray-600">
            Average per customer: <span className="font-semibold text-gray-800">
              {formatCurrency(customers.length > 0 ? totalOutstanding / customers.length : 0)}
            </span>
          </div>
          <button
            className="px-3 py-1.5 text-sm bg-orange-600 text-white rounded-md hover:bg-orange-700 transition-colors"
          >
            Send Reminders
          </button>
        </div>
      </div>
    </div>
  );
}

// Helper function to calculate days ago
function getDaysAgo(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffTime = Math.abs(now.getTime() - date.getTime());
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 7) return `${diffDays} days ago`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
  return `${Math.floor(diffDays / 30)} months ago`;
}

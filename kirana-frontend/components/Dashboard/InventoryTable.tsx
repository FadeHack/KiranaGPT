'use client';

import React, { useState, useMemo } from 'react';
import { InventoryItem } from '@/types';
import { formatCurrency } from '@/utils/formatters';

interface InventoryTableProps {
  inventory: InventoryItem[];
  onProductClick?: (product: InventoryItem) => void;
}

type SortField = 'name' | 'current_stock' | 'today_sold' | 'days_of_stock' | 'status';
type SortOrder = 'asc' | 'desc';

export default function InventoryTable({ inventory, onProductClick }: InventoryTableProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortField, setSortField] = useState<SortField>('status');
  const [sortOrder, setSortOrder] = useState<SortOrder>('asc');

  // Filter and sort inventory
  const filteredAndSortedInventory = useMemo(() => {
    let filtered = inventory.filter(item =>
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.name_local?.toLowerCase() || '').includes(searchTerm.toLowerCase())
    );

    // Sort
    filtered.sort((a, b) => {
      let aValue: any = a[sortField];
      let bValue: any = b[sortField];

      // Handle status sorting specially (critical -> warning -> healthy)
      if (sortField === 'status') {
        const statusOrder = { critical: 0, warning: 1, healthy: 2 };
        aValue = statusOrder[a.status];
        bValue = statusOrder[b.status];
      }

      if (typeof aValue === 'string') {
        return sortOrder === 'asc'
          ? aValue.localeCompare(bValue)
          : bValue.localeCompare(aValue);
      }

      return sortOrder === 'asc' ? aValue - bValue : bValue - aValue;
    });

    return filtered;
  }, [inventory, searchTerm, sortField, sortOrder]);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
  };

  const getStatusIndicator = (status: InventoryItem['status']) => {
    switch (status) {
      case 'critical':
        return <span className="text-red-500 text-lg">🔴</span>;
      case 'warning':
        return <span className="text-yellow-500 text-lg">🟡</span>;
      case 'healthy':
        return <span className="text-green-500 text-lg">🟢</span>;
      default:
        return null;
    }
  };

  const getStatusBadge = (status: InventoryItem['status']) => {
    const badges = {
      critical: 'bg-red-100 text-red-800 border-red-300',
      warning: 'bg-yellow-100 text-yellow-800 border-yellow-300',
      healthy: 'bg-green-100 text-green-800 border-green-300',
    };

    if (!status) {
      return (
        <span className="px-2 py-1 text-xs font-medium rounded-full border bg-gray-100 text-gray-800 border-gray-300">
          UNKNOWN
        </span>
      );
    }

    return (
      <span className={`px-2 py-1 text-xs font-medium rounded-full border ${badges[status]}`}>
        {status.toUpperCase()}
      </span>
    );
  };

  const exportToCSV = () => {
    const headers = ['Product Name', 'Current Stock', 'Sold Today', 'Received Today', 'Days of Stock', 'Status', 'MRP'];
    const rows = filteredAndSortedInventory.map(item => [
      item.name,
      item.current_stock,
      item.today_sold,
      item.today_received,
      item.days_of_stock.toFixed(1),
      item.status,
      item.mrp,
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `inventory_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) {
      return <span className="text-gray-400 ml-1">↕</span>;
    }
    return <span className="text-gray-700 ml-1">{sortOrder === 'asc' ? '↑' : '↓'}</span>;
  };

  // Calculate summary stats
  const stats = useMemo(() => {
    const critical = inventory.filter(i => i.status === 'critical').length;
    const warning = inventory.filter(i => i.status === 'warning').length;
    const healthy = inventory.filter(i => i.status === 'healthy').length;
    const totalSoldToday = inventory.reduce((sum, i) => sum + (i.today_sold || 0), 0);
    const totalReceivedToday = inventory.reduce((sum, i) => sum + (i.today_received || 0), 0);

    return { critical, warning, healthy, totalSoldToday, totalReceivedToday };
  }, [inventory]);

  return (
    <div className="h-full flex flex-col bg-white rounded-lg shadow-sm">
      {/* Header */}
      <div className="px-4 py-3 border-b border-gray-200">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-semibold text-gray-800">📦 Inventory Tracker</h2>
          <button
            onClick={exportToCSV}
            className="px-3 py-1.5 text-sm bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
          >
            Export CSV
          </button>
        </div>

        {/* Summary Stats */}
        <div className="flex gap-4 mb-3">
          <div className="flex items-center gap-2 text-sm">
            <span className="text-red-500">🔴</span>
            <span className="font-medium">{stats.critical}</span>
            <span className="text-gray-500">Critical</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <span className="text-yellow-500">🟡</span>
            <span className="font-medium">{stats.warning}</span>
            <span className="text-gray-500">Warning</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <span className="text-green-500">🟢</span>
            <span className="font-medium">{stats.healthy}</span>
            <span className="text-gray-500">Healthy</span>
          </div>
        </div>

        {/* Search */}
        <div className="relative">
          <svg className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="Search products by name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-3 py-2 text-sm text-slate-900 placeholder:text-slate-500 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 bg-white"
          />
        </div>
      </div>

      {/* Table */}
      <div className="flex-1 overflow-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 sticky top-0">
            <tr>
              <th className="px-4 py-3 text-left font-medium text-gray-700">
                <button
                  onClick={() => handleSort('status')}
                  className="flex items-center hover:text-gray-900"
                >
                  Status
                  <SortIcon field="status" />
                </button>
              </th>
              <th className="px-4 py-3 text-left font-medium text-gray-700">
                <button
                  onClick={() => handleSort('name')}
                  className="flex items-center hover:text-gray-900"
                >
                  Product
                  <SortIcon field="name" />
                </button>
              </th>
              <th className="px-4 py-3 text-right font-medium text-gray-700">
                <button
                  onClick={() => handleSort('current_stock')}
                  className="flex items-center justify-end hover:text-gray-900"
                >
                  Stock
                  <SortIcon field="current_stock" />
                </button>
              </th>
              <th className="px-4 py-3 text-right font-medium text-gray-700">
                <button
                  onClick={() => handleSort('today_sold')}
                  className="flex items-center justify-end hover:text-gray-900"
                >
                  Sold Today
                  <SortIcon field="today_sold" />
                </button>
              </th>
              <th className="px-4 py-3 text-right font-medium text-gray-700">
                Received Today
              </th>
              <th className="px-4 py-3 text-right font-medium text-gray-700">
                <button
                  onClick={() => handleSort('days_of_stock')}
                  className="flex items-center justify-end hover:text-gray-900"
                >
                  Days Left
                  <SortIcon field="days_of_stock" />
                </button>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {filteredAndSortedInventory.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-gray-500">
                  No products found
                </td>
              </tr>
            ) : (
              filteredAndSortedInventory.map((item) => (
                <tr
                  key={item.sku_id}
                  onClick={() => onProductClick?.(item)}
                  className={`hover:bg-gray-50 transition-colors ${
                    onProductClick ? 'cursor-pointer' : ''
                  }`}
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      {getStatusIndicator(item.status)}
                      {getStatusBadge(item.status)}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="font-medium text-gray-900">{item.name}</div>
                    <div className="text-xs text-gray-500">{item.name_local}</div>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <span className="font-semibold text-gray-900">{item.current_stock}</span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <span className="text-red-600">-{item.today_sold}</span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <span className="text-green-600">+{item.today_received}</span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <span
                      className={`font-medium ${
                        item.days_of_stock < 2
                          ? 'text-red-600'
                          : item.days_of_stock < 5
                          ? 'text-yellow-600'
                          : 'text-green-600'
                      }`}
                    >
                      {item.days_of_stock ? item.days_of_stock.toFixed(1) : '0.0'}d
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="px-4 py-3 border-t border-gray-200 bg-gray-50">
        <div className="flex items-center justify-between text-sm text-gray-600">
          <span>
            Showing {filteredAndSortedInventory.length} of {inventory.length} products
          </span>
          <div className="flex gap-4">
            <span>Sold Today: <span className="font-semibold text-red-600">{stats.totalSoldToday}</span></span>
            <span>Received Today: <span className="font-semibold text-green-600">{stats.totalReceivedToday}</span></span>
          </div>
        </div>
      </div>
    </div>
  );
}

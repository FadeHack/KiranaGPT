'use client';

import React, { useState } from 'react';
import InventoryTable from '@/components/Dashboard/InventoryTable';
import UdhaarTracker from '@/components/Dashboard/UdhaarTracker';
import PnLCard from '@/components/Dashboard/PnLCard';
import DemandForecastChart from '@/components/Dashboard/DemandForecastChart';
import ProcurementOrderCard from '@/components/Dashboard/ProcurementOrderCard';
import TransactionFeed from '@/components/Dashboard/TransactionFeed';
import { InventoryItem, ProcurementOrder } from '@/types';
import type { UdhaarCustomer } from '@/components/Dashboard/UdhaarTracker';
import type { PnLSummary } from '@/components/Dashboard/PnLCard';
import type { ForecastData } from '@/components/Dashboard/DemandForecastChart';
import type { Transaction } from '@/components/Dashboard/TransactionFeed';

export default function TestDashboardPage() {
  const [activeTab, setActiveTab] = useState<'all' | 'inventory' | 'udhaar' | 'pnl' | 'forecast' | 'order' | 'feed'>('all');

  // Mock Inventory Data
  const mockInventory: InventoryItem[] = [
    {
      sku_id: 'maggi_70g',
      name: 'Maggi 2-Minute Noodles 70g',
      name_local: 'मैगी नूडल्स',
      category: 'instant_food',
      current_stock: 3,
      today_sold: 8,
      today_received: 0,
      avg_daily_sales: 8.2,
      days_of_stock: 0.375,
      status: 'critical',
      mrp: 14,
      purchase_price: 11.5,
    },
    {
      sku_id: 'sabudana_500g',
      name: 'Sabudana (Tapioca Pearls) 500g',
      name_local: 'साबूदाना',
      category: 'grains',
      current_stock: 12,
      today_sold: 3,
      today_received: 0,
      avg_daily_sales: 2.5,
      days_of_stock: 4.8,
      status: 'warning',
      mrp: 60,
      purchase_price: 48,
    },
    {
      sku_id: 'tata_salt_1kg',
      name: 'Tata Salt 1kg',
      name_local: 'टाटा नमक',
      category: 'staples',
      current_stock: 45,
      today_sold: 2,
      today_received: 48,
      avg_daily_sales: 3.2,
      days_of_stock: 14.0,
      status: 'healthy',
      mrp: 22,
      purchase_price: 18,
    },
    {
      sku_id: 'parle_g_100g',
      name: 'Parle-G Biscuits 100g',
      name_local: 'पारले-जी बिस्किट',
      category: 'biscuits',
      current_stock: 28,
      today_sold: 12,
      today_received: 24,
      avg_daily_sales: 8.5,
      days_of_stock: 3.3,
      status: 'warning',
      mrp: 10,
      purchase_price: 8,
    },
    {
      sku_id: 'fortune_oil_1l',
      name: 'Fortune Sunflower Oil 1L',
      name_local: 'फॉर्च्यून तेल',
      category: 'oil',
      current_stock: 2,
      today_sold: 4,
      today_received: 0,
      avg_daily_sales: 3.8,
      days_of_stock: 0.5,
      status: 'critical',
      mrp: 150,
      purchase_price: 135,
    },
  ];

  // Mock Udhaar Data
  const mockUdhaarCustomers: UdhaarCustomer[] = [
    {
      name: 'Sharma ji',
      amount: 2340,
      last_transaction: '2026-02-14',
      transactions_count: 5,
    },
    {
      name: 'Verma aunty',
      amount: 1850,
      last_transaction: '2026-02-13',
      transactions_count: 3,
    },
    {
      name: 'Patel bhai',
      amount: 890,
      last_transaction: '2026-02-12',
      transactions_count: 2,
    },
    {
      name: 'Gupta family',
      amount: 3660,
      last_transaction: '2026-02-11',
      transactions_count: 8,
    },
  ];

  const totalOutstanding = mockUdhaarCustomers.reduce((sum, c) => sum + c.amount, 0);

  // Mock P&L Data
  const mockPnLData: PnLSummary = {
    date: '2026-02-14',
    total_revenue: 4820,
    total_cogs: 3200,
    gross_profit: 1620,
    margin_pct: 33.6,
    cash_collected: 3680,
    upi_collected: 980,
    credit_given: 160,
    total_transactions: 23,
    items_sold: 47,
  };

  // Mock Forecast Data
  const mockForecastData: ForecastData[] = [
    {
      product_id: 'maggi_70g',
      product_name: 'Maggi 2-Minute Noodles 70g',
      daily_demand: [
        { date: '2026-02-15', demand: 8, stock: 45 },
        { date: '2026-02-16', demand: 24, stock: 21, festival: 'Navratri' },
        { date: '2026-02-17', demand: 24, stock: -3, festival: 'Navratri' },
        { date: '2026-02-18', demand: 22, stock: -25, festival: 'Navratri' },
        { date: '2026-02-19', demand: 10, stock: -35 },
        { date: '2026-02-20', demand: 8, stock: -43 },
        { date: '2026-02-21', demand: 8, stock: -51 },
      ],
      reorder_point: 16,
      recommended_order: 60,
    },
  ];

  // Mock Procurement Order
  const mockProcurementOrder: ProcurementOrder = {
    order_id: 'ord_20260214_001',
    items: [
      {
        product_id: 'maggi_70g',
        name: 'Maggi 2-Minute Noodles 70g',
        name_local: 'मैगी नूडल्स',
        quantity: 25,
        unit: 'packets',
        best_distributor: 'Patel Wholesale',
        unit_price: 11.5,
        total_price: 287.5,
        urgency: 'critical',
        reason: 'Only 3 packets left, Navratri demand 3x',
      },
      {
        product_id: 'sabudana_500g',
        name: 'Sabudana (Tapioca Pearls) 500g',
        name_local: 'साबूदाना',
        quantity: 15,
        unit: 'packets',
        best_distributor: 'Metro Cash & Carry',
        unit_price: 48,
        total_price: 720,
        urgency: 'high',
        reason: 'Navratri essential, high demand expected',
      },
      {
        product_id: 'fortune_oil_1l',
        name: 'Fortune Sunflower Oil 1L',
        name_local: 'फॉर्च्यून तेल',
        quantity: 20,
        unit: 'bottles',
        best_distributor: 'Patel Wholesale',
        unit_price: 135,
        total_price: 2700,
        urgency: 'critical',
        reason: 'Only 2 bottles left, daily sales 3-4',
      },
    ],
    total_cost: 3707.5,
    savings_vs_default: 340,
    distributor_split: [
      { name: 'Patel Wholesale', amount: 2987.5 },
      { name: 'Metro Cash & Carry', amount: 720 },
    ],
    upi_deeplink: 'upi://pay?pa=patel@upi&pn=Patel Wholesale&am=2987.50',
    valid_until: '2026-02-14T23:59:59Z',
  };

  // Mock Transactions
  const mockTransactions: Transaction[] = [
    {
      id: 'txn_001',
      timestamp: '2026-02-14T14:30:00Z',
      type: 'photo',
      description: 'Shelf photo analyzed - 15 products detected',
      products: ['Maggi', 'Sabudana', 'Fortune Oil'],
    },
    {
      id: 'txn_002',
      timestamp: '2026-02-14T14:25:00Z',
      type: 'outflow',
      description: 'Sale to Sharma ji (Credit)',
      amount: 160,
      products: ['Maggi', 'Atta', 'Surf Excel'],
    },
    {
      id: 'txn_003',
      timestamp: '2026-02-14T14:20:00Z',
      type: 'inflow',
      description: 'Stock received from Patel Wholesale',
      amount: 2100,
      products: ['Tata Salt', 'Parle-G'],
    },
    {
      id: 'txn_004',
      timestamp: '2026-02-14T14:15:00Z',
      type: 'voice',
      description: 'Voice message processed - Inventory updated',
      products: ['Maggi', 'Oil'],
    },
    {
      id: 'txn_005',
      timestamp: '2026-02-14T14:10:00Z',
      type: 'order',
      description: 'Procurement order generated - ₹3,707.50',
      amount: 3707.5,
      products: ['Maggi', 'Sabudana', 'Fortune Oil'],
    },
    {
      id: 'txn_006',
      timestamp: '2026-02-14T14:05:00Z',
      type: 'alert',
      description: 'Critical low stock alert - Maggi only 3 packets left',
      products: ['Maggi'],
    },
    {
      id: 'txn_007',
      timestamp: '2026-02-14T13:50:00Z',
      type: 'outflow',
      description: 'Sale to Verma aunty (UPI)',
      amount: 450,
      products: ['Rice', 'Dal', 'Oil'],
    },
    {
      id: 'txn_008',
      timestamp: '2026-02-14T13:40:00Z',
      type: 'outflow',
      description: 'Sale to walk-in customer (Cash)',
      amount: 320,
      products: ['Parle-G', 'Bourbon', 'Lays'],
    },
  ];

  const tabs = [
    { id: 'all', label: 'All Components', icon: '🎨' },
    { id: 'inventory', label: 'Inventory', icon: '📦' },
    { id: 'udhaar', label: 'Udhaar', icon: '💳' },
    { id: 'pnl', label: 'P&L', icon: '📊' },
    { id: 'forecast', label: 'Forecast', icon: '📈' },
    { id: 'order', label: 'Order', icon: '🛒' },
    { id: 'feed', label: 'Feed', icon: '📋' },
  ] as const;

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">
            📊 Dashboard Components Test
          </h1>
          <p className="text-sm text-gray-600">
            Testing all 6 dashboard components with mock data
          </p>
        </div>

        {/* Tabs */}
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex gap-2 overflow-x-auto pb-2">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 text-sm font-medium rounded-t-lg whitespace-nowrap transition-colors ${
                  activeTab === tab.id
                    ? 'bg-white text-green-700 border-t-2 border-green-600'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                <span className="mr-2">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* All Components View */}
        {activeTab === 'all' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="h-[600px]">
              <InventoryTable
                inventory={mockInventory}
                onProductClick={(product) => console.log('Product clicked:', product)}
              />
            </div>
            <div className="h-[600px]">
              <UdhaarTracker
                customers={mockUdhaarCustomers}
                totalOutstanding={totalOutstanding}
              />
            </div>
            <div>
              <PnLCard data={mockPnLData} />
            </div>
            <div>
              <DemandForecastChart
                forecastData={mockForecastData}
                currentStock={45}
                reorderPoint={16}
              />
            </div>
            <div className="lg:col-span-2">
              <ProcurementOrderCard
                order={mockProcurementOrder}
                onPayClick={() => console.log('Pay clicked')}
                onModifyClick={() => console.log('Modify clicked')}
              />
            </div>
            <div className="lg:col-span-2 h-[600px]">
              <TransactionFeed transactions={mockTransactions} />
            </div>
          </div>
        )}

        {/* Individual Component Views */}
        {activeTab === 'inventory' && (
          <div className="h-[700px]">
            <InventoryTable
              inventory={mockInventory}
              onProductClick={(product) => console.log('Product clicked:', product)}
            />
          </div>
        )}

        {activeTab === 'udhaar' && (
          <div className="h-[700px]">
            <UdhaarTracker
              customers={mockUdhaarCustomers}
              totalOutstanding={totalOutstanding}
            />
          </div>
        )}

        {activeTab === 'pnl' && (
          <div className="max-w-2xl mx-auto">
            <PnLCard data={mockPnLData} />
          </div>
        )}

        {activeTab === 'forecast' && (
          <div className="max-w-4xl mx-auto">
            <DemandForecastChart
              forecastData={mockForecastData}
              currentStock={45}
              reorderPoint={16}
            />
          </div>
        )}

        {activeTab === 'order' && (
          <div className="max-w-3xl mx-auto">
            <ProcurementOrderCard
              order={mockProcurementOrder}
              onPayClick={() => {
                console.log('Pay clicked');
                alert('UPI payment initiated!');
              }}
              onModifyClick={() => {
                console.log('Modify clicked');
                alert('Order modification modal would open here');
              }}
            />
          </div>
        )}

        {activeTab === 'feed' && (
          <div className="h-[700px]">
            <TransactionFeed transactions={mockTransactions} />
          </div>
        )}
      </div>

      {/* Component Info */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">
            ✨ Component Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
            <div>
              <h3 className="font-semibold text-green-700 mb-2">📦 Inventory Table</h3>
              <ul className="list-disc list-inside text-gray-600 space-y-1">
                <li>Sortable columns</li>
                <li>Search/filter products</li>
                <li>Status indicators (🔴🟡🟢)</li>
                <li>Export to CSV</li>
                <li>Summary stats</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-orange-700 mb-2">💳 Udhaar Tracker</h3>
              <ul className="list-disc list-inside text-gray-600 space-y-1">
                <li>Customer list with amounts</li>
                <li>Risk level badges</li>
                <li>Sort by amount/date</li>
                <li>Total outstanding</li>
                <li>Send reminders button</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-blue-700 mb-2">📊 P&L Card</h3>
              <ul className="list-disc list-inside text-gray-600 space-y-1">
                <li>Revenue & profit display</li>
                <li>Payment breakdown</li>
                <li>Progress bar visualization</li>
                <li>Transaction stats</li>
                <li>Collection rate</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-indigo-700 mb-2">📈 Forecast Chart</h3>
              <ul className="list-disc list-inside text-gray-600 space-y-1">
                <li>7-day demand projection</li>
                <li>Stock level tracking</li>
                <li>Festival spike markers</li>
                <li>Reorder point line</li>
                <li>Interactive tooltips</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-green-700 mb-2">🛒 Order Card</h3>
              <ul className="list-disc list-inside text-gray-600 space-y-1">
                <li>Itemized order list</li>
                <li>Urgency badges</li>
                <li>Distributor split</li>
                <li>Savings highlight</li>
                <li>UPI payment button</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-purple-700 mb-2">📋 Transaction Feed</h3>
              <ul className="list-disc list-inside text-gray-600 space-y-1">
                <li>Chronological events</li>
                <li>Filter by event type</li>
                <li>Auto-scroll to latest</li>
                <li>Event type icons</li>
                <li>Animated entries</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

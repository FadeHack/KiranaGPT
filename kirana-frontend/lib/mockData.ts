/**
 * Mock Data for Development and Testing
 * Provides realistic data when backend is not available
 */

import type {
  StoreProfile,
  InventoryState,
  UdhaarState,
  PnLState,
  ForecastState,
} from '@/types';

/**
 * Mock Store Profile
 */
export const MOCK_STORE_PROFILE: StoreProfile = {
  store_id: 'sharma_general_store',
  name: 'Sharma General Store',
  owner_name: 'Rajesh Sharma',
  language: 'hinglish',
  city: 'Indore',
  state: 'Madhya Pradesh',
  products: [
    {
      sku_id: 'maggi_70g',
      name: 'Maggi 2-Minute Noodles 70g',
      name_local: 'मैगी नूडल्स',
      category: 'instant_food',
      mrp: 14,
      purchase_price: 11.5,
      current_stock: 3,
      avg_daily_sales: 8,
      today_sold: 0,
      today_received: 0,
      days_of_stock: 0.375,
      status: 'critical',
    },
    {
      sku_id: 'sabudana_500g',
      name: 'Sabudana (Tapioca Pearls) 500g',
      name_local: 'साबूदाना',
      category: 'grains',
      mrp: 55,
      purchase_price: 42,
      current_stock: 12,
      avg_daily_sales: 4,
      today_sold: 0,
      today_received: 0,
      days_of_stock: 3,
      status: 'warning',
    },
    {
      sku_id: 'atta_5kg',
      name: 'Aashirvaad Atta 5kg',
      name_local: 'आशीर्वाद आटा',
      category: 'flour',
      mrp: 240,
      purchase_price: 210,
      current_stock: 45,
      avg_daily_sales: 6,
      today_sold: 2,
      today_received: 0,
      days_of_stock: 7.5,
      status: 'healthy',
    },
    {
      sku_id: 'parle_g',
      name: 'Parle-G Biscuits 100g',
      name_local: 'पारले जी बिस्किट',
      category: 'biscuits',
      mrp: 10,
      purchase_price: 8,
      current_stock: 28,
      avg_daily_sales: 12,
      today_sold: 4,
      today_received: 0,
      days_of_stock: 2.3,
      status: 'warning',
    },
    {
      sku_id: 'surf_excel_500g',
      name: 'Surf Excel Detergent 500g',
      name_local: 'सर्फ एक्सेल',
      category: 'detergent',
      mrp: 95,
      purchase_price: 78,
      current_stock: 18,
      avg_daily_sales: 3,
      today_sold: 1,
      today_received: 0,
      days_of_stock: 6,
      status: 'healthy',
    },
  ],
  inventory_summary: {
    total_products: 200,
    critical_stock: 5,
    warning_stock: 12,
    healthy_stock: 183,
  },
};

/**
 * Mock Inventory State
 */
export const MOCK_INVENTORY: InventoryState = {
  store_id: MOCK_STORE_PROFILE.store_id,
  total_products: MOCK_STORE_PROFILE.products.length,
  low_stock_count: MOCK_STORE_PROFILE.products.filter((p) => p.status === 'warning').length,
  critical_stock_count: MOCK_STORE_PROFILE.products.filter((p) => p.status === 'critical').length,
  products: MOCK_STORE_PROFILE.products,
  alerts: [],
  inventory: {
    maggi_70g: {
      current_stock: 3,
      today_sold: 0,
      today_received: 0,
      avg_daily_velocity: 8.2,
      days_of_stock: 0.375,
      status: 'critical',
    },
    sabudana_500g: {
      current_stock: 12,
      today_sold: 0,
      today_received: 0,
      avg_daily_velocity: 4.1,
      days_of_stock: 3,
      status: 'warning',
    },
    atta_5kg: {
      current_stock: 45,
      today_sold: 2,
      today_received: 0,
      avg_daily_velocity: 6,
      days_of_stock: 7.5,
      status: 'healthy',
    },
    parle_g: {
      current_stock: 28,
      today_sold: 4,
      today_received: 0,
      avg_daily_velocity: 12,
      days_of_stock: 2.3,
      status: 'warning',
    },
    surf_excel_500g: {
      current_stock: 18,
      today_sold: 1,
      today_received: 0,
      avg_daily_velocity: 3,
      days_of_stock: 6,
      status: 'healthy',
    },
  },
  last_updated: new Date().toISOString(),
};

/**
 * Mock Udhaar (Credit) State
 */
export const MOCK_UDHAAR: UdhaarState = {
  total_outstanding: 8740,
  customers: [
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
      name: 'Patel uncle',
      amount: 1420,
      last_transaction: '2026-02-12',
      transactions_count: 4,
    },
    {
      name: 'Gupta family',
      amount: 980,
      last_transaction: '2026-02-14',
      transactions_count: 2,
    },
    {
      name: 'Khan sahab',
      amount: 750,
      last_transaction: '2026-02-11',
      transactions_count: 3,
    },
    {
      name: 'Reddy garu',
      amount: 680,
      last_transaction: '2026-02-13',
      transactions_count: 2,
    },
    {
      name: 'Mishra ji',
      amount: 520,
      last_transaction: '2026-02-10',
      transactions_count: 1,
    },
    {
      name: 'Iyer sir',
      amount: 200,
      last_transaction: '2026-02-14',
      transactions_count: 1,
    },
  ],
};

/**
 * Mock P&L State
 */
export const MOCK_PNL: PnLState = {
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

/**
 * Mock Forecast State
 */
export const MOCK_FORECAST: ForecastState = {
  forecast_days: 7,
  products: [
    {
      product_id: 'maggi_70g',
      daily_demand: [
        { date: '2026-02-15', demand: 8, stock: 3 },
        { date: '2026-02-16', demand: 24, stock: -5, festival: 'Navratri' },
        { date: '2026-02-17', demand: 24, stock: -29, festival: 'Navratri' },
        { date: '2026-02-18', demand: 24, stock: -53, festival: 'Navratri' },
        { date: '2026-02-19', demand: 10, stock: -63 },
        { date: '2026-02-20', demand: 8, stock: -71 },
        { date: '2026-02-21', demand: 8, stock: -79 },
      ],
      reorder_point: 16,
      recommended_order: 72,
    },
    {
      product_id: 'sabudana_500g',
      daily_demand: [
        { date: '2026-02-15', demand: 4, stock: 12 },
        { date: '2026-02-16', demand: 18, stock: 8, festival: 'Navratri' },
        { date: '2026-02-17', demand: 18, stock: -10, festival: 'Navratri' },
        { date: '2026-02-18', demand: 18, stock: -28, festival: 'Navratri' },
        { date: '2026-02-19', demand: 5, stock: -33 },
        { date: '2026-02-20', demand: 4, stock: -37 },
        { date: '2026-02-21', demand: 4, stock: -41 },
      ],
      reorder_point: 12,
      recommended_order: 48,
    },
  ],
};

/**
 * Mock Message Response
 */
export const MOCK_MESSAGE_RESPONSE = {
  message_id: `msg_${Date.now()}`,
  status: 'processing' as const,
  websocket_channel: 'ws://localhost:8000/ws/sharma_general_store',
};

/**
 * Simulate network delay
 */
export const simulateNetworkDelay = (min = 300, max = 1000): Promise<void> => {
  const delay = Math.random() * (max - min) + min;
  return new Promise((resolve) => setTimeout(resolve, delay));
};

/**
 * Mock WebSocket Events
 * Sample events for different scenarios
 */

import type {
  ReasoningStepData,
  InventoryUpdateData,
  ChatMessageData,
  ProcurementOrderData,
  UdhaarUpdateData,
  PnLUpdateData,
} from '@/types/websocket';

/**
 * Mock Reasoning Steps
 */
export const MOCK_REASONING_STEPS: ReasoningStepData[] = [
  {
    stepNumber: 1,
    type: 'SHELF_ANALYSIS',
    icon: '🔍',
    title: 'Shelf Analysis',
    description: 'Analyzing shelf photo to identify products and stock levels...',
    details: {
      products_detected: 5,
      critical_low: 2,
      products: [
        { name: 'Maggi 70g', count: 3, status: 'CRITICAL' },
        { name: 'Sabudana 500g', count: 12, status: 'WARNING' },
        { name: 'Parle-G', count: 28, status: 'OK' },
        { name: 'Atta 5kg', count: 45, status: 'OK' },
        { name: 'Surf Excel', count: 18, status: 'OK' },
      ],
    },
    timestamp: new Date().toISOString(),
  },
  {
    stepNumber: 2,
    type: 'DEMAND_FORECAST',
    icon: '📊',
    title: 'Demand Forecasting',
    description: 'Calculating demand for next 7 days with Navratri festival adjustment...',
    details: {
      festival_detected: 'Navratri',
      festival_dates: ['2026-02-16', '2026-02-17', '2026-02-18'],
      demand_multiplier: 3,
      products_analyzed: 5,
    },
    timestamp: new Date(Date.now() + 2000).toISOString(),
  },
  {
    stepNumber: 3,
    type: 'PRICE_COMPARISON',
    icon: '💰',
    title: 'Price Comparison',
    description: 'Comparing prices across 3 distributors to find best deals...',
    details: {
      distributors_checked: 3,
      best_deals_found: 12,
      total_savings: 340,
    },
    timestamp: new Date(Date.now() + 4000).toISOString(),
  },
  {
    stepNumber: 4,
    type: 'ORDER_GENERATION',
    icon: '🛒',
    title: 'Order Generation',
    description: 'Creating optimized procurement order with distributor split...',
    details: {
      items_count: 12,
      total_cost: 3847,
      savings: 340,
      distributors_used: 2,
    },
    timestamp: new Date(Date.now() + 6000).toISOString(),
  },
  {
    stepNumber: 5,
    type: 'COMPLETION',
    icon: '✓',
    title: 'Order Ready',
    description: 'Procurement order generated successfully. Ready for approval.',
    details: {
      status: 'success',
      order_id: 'ord_20260214_001',
    },
    timestamp: new Date(Date.now() + 8000).toISOString(),
  },
];

/**
 * Mock Inventory Update Events
 */
export const MOCK_INVENTORY_UPDATES: InventoryUpdateData[] = [
  {
    product_id: 'maggi_70g',
    product_name: 'Maggi 2-Minute Noodles 70g',
    old_stock: 45,
    new_stock: 37,
    change: -8,
    change_type: 'sold',
    days_of_stock: 4.6,
    status: 'warning',
    alerts: [
      {
        type: 'low_stock',
        message: 'Maggi stock approaching critical level - only 4.6 days remaining',
        urgency: 'medium',
      },
    ],
    timestamp: new Date().toISOString(),
  },
  {
    product_id: 'sabudana_500g',
    product_name: 'Sabudana (Tapioca Pearls) 500g',
    old_stock: 8,
    new_stock: 48,
    change: 40,
    change_type: 'received',
    days_of_stock: 12,
    status: 'healthy',
    timestamp: new Date().toISOString(),
  },
];

/**
 * Mock Chat Messages
 */
export const MOCK_CHAT_MESSAGES: ChatMessageData[] = [
  {
    message_id: 'msg_ai_001',
    sender: 'ai',
    message_type: 'text',
    content:
      'Namaste Rajesh bhai! Maine aapka shelf photo dekh liya. Maggi aur Sabudana bahut kam ho gaye hain. Navratri aa raha hai, demand 3x badh jayega!',
    timestamp: new Date().toISOString(),
  },
  {
    message_id: 'msg_ai_002',
    sender: 'ai',
    message_type: 'text',
    content:
      'Maine 3 distributors se prices check kiye. Best deals mil gayi - ₹340 ki savings hogi! Order ready hai, dekh lijiye.',
    timestamp: new Date(Date.now() + 2000).toISOString(),
    metadata: {
      contains_order: true,
      order_summary: {
        items_count: 12,
        total_cost: 3847,
        savings: 340,
      },
    },
  },
];

/**
 * Mock Procurement Order
 */
export const MOCK_PROCUREMENT_ORDER: ProcurementOrderData = {
  order_id: 'ord_20260214_001',
  items: [
    {
      product_id: 'maggi_70g',
      name: 'Maggi 2-Minute Noodles 70g',
      name_local: 'मैगी नूडल्स',
      quantity: 72,
      unit: 'packets',
      best_distributor: 'Patel Wholesale',
      unit_price: 11.5,
      total_price: 828,
      urgency: 'critical',
      reason: 'Only 3 packets left, Navratri demand 3x normal',
    },
    {
      product_id: 'sabudana_500g',
      name: 'Sabudana (Tapioca Pearls) 500g',
      name_local: 'साबूदाना',
      quantity: 48,
      unit: 'packets',
      best_distributor: 'Metro Cash & Carry',
      unit_price: 42,
      total_price: 2016,
      urgency: 'high',
      reason: 'Low stock + Navratri fasting essential',
    },
    {
      product_id: 'parle_g',
      name: 'Parle-G Biscuits 100g',
      name_local: 'पारले जी बिस्किट',
      quantity: 24,
      unit: 'packets',
      best_distributor: 'Patel Wholesale',
      unit_price: 8,
      total_price: 192,
      urgency: 'medium',
      reason: 'Only 2.3 days stock remaining',
    },
    {
      product_id: 'atta_5kg',
      name: 'Aashirvaad Atta 5kg',
      name_local: 'आशीर्वाद आटा',
      quantity: 12,
      unit: 'bags',
      best_distributor: 'Metro Cash & Carry',
      unit_price: 210,
      total_price: 2520,
      urgency: 'low',
      reason: 'Regular restocking',
    },
  ],
  total_cost: 5556,
  savings_vs_default: 340,
  distributor_split: [
    { name: 'Patel Wholesale', amount: 1020 },
    { name: 'Metro Cash & Carry', amount: 4536 },
  ],
  upi_deeplink: 'upi://pay?pa=patel@upi&pn=Patel%20Wholesale&am=1020&cu=INR',
  valid_until: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(), // 24 hours from now
};

/**
 * Mock Udhaar Update
 */
export const MOCK_UDHAAR_UPDATE: UdhaarUpdateData = {
  customer: 'Sharma ji',
  previous_amount: 2180,
  new_amount: 2340,
  change: 160,
  transaction: {
    product: 'Maggi, Atta, Surf Excel',
    amount: 160,
    date: '2026-02-14',
  },
  total_outstanding: 8740,
};

/**
 * Mock P&L Update
 */
export const MOCK_PNL_UPDATE: PnLUpdateData = {
  total_revenue: 4820,
  total_cogs: 3200,
  gross_profit: 1620,
  margin_pct: 33.6,
  cash_collected: 3680,
  upi_collected: 980,
  credit_given: 160,
  items_sold: 47,
  transactions_count: 23,
};

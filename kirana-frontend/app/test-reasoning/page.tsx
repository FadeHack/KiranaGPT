'use client';

import React, { useState } from 'react';
import ReasoningChain from '@/components/ReasoningChain';
import type { ReasoningStep } from '@/types';

/**
 * Test page for ReasoningChain component
 * Demonstrates the AI reasoning chain panel with sample steps
 */
export default function TestReasoningPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [steps, setSteps] = useState<ReasoningStep[]>([]);

  // Sample reasoning steps for different scenarios
  const sampleSteps: ReasoningStep[] = [
    {
      stepNumber: 1,
      type: 'SHELF_ANALYSIS',
      icon: '🔍',
      title: 'Shelf Analysis',
      description: 'Detected 15 products on shelf with 4 items critically low',
      details: {
        products_detected: 15,
        critical_low: 4,
        products: [
          { name: 'Maggi 70g', count: 3, status: 'CRITICAL' },
          { name: 'Sabudana 500g', count: 12, status: 'OK' },
          { name: 'Atta 5kg', count: 2, status: 'CRITICAL' },
          { name: 'Sugar 1kg', count: 8, status: 'OK' },
        ],
      },
      timestamp: new Date().toISOString(),
    },
    {
      stepNumber: 2,
      type: 'DEMAND_FORECAST',
      icon: '📊',
      title: 'Demand Forecasting',
      description:
        'Analyzed 30-day sales pattern. Navratri festival spike detected (Feb 22-Mar 1)',
      details: {
        forecast_period: '7 days',
        festival_detected: 'Navratri (Feb 22-Mar 1)',
        expected_spike: '3x normal demand',
        critical_products: ['Maggi', 'Sabudana', 'Oil', 'Atta'],
      },
      timestamp: new Date(Date.now() + 1000).toISOString(),
    },
    {
      stepNumber: 3,
      type: 'PRICE_COMPARISON',
      icon: '💰',
      title: 'Price Comparison',
      description:
        'Compared prices across 3 distributors. Best deals identified.',
      details: {
        distributors_checked: 3,
        total_savings: 340,
        best_distributor: 'Patel Wholesale',
        price_comparisons: [
          {
            product: 'Maggi 70g',
            patel: 11.5,
            metro: 12.0,
            reliance: 12.5,
            savings: 1.0,
          },
          {
            product: 'Sabudana 500g',
            patel: 45,
            metro: 48,
            reliance: 50,
            savings: 3.0,
          },
        ],
      },
      timestamp: new Date(Date.now() + 2000).toISOString(),
    },
    {
      stepNumber: 4,
      type: 'ORDER_GENERATION',
      icon: '🛒',
      title: 'Procurement Order Generated',
      description:
        'Created optimized order for 12 products worth ₹3,847 with ₹340 savings',
      details: {
        total_items: 12,
        total_cost: 3847,
        savings: 340,
        distributor_split: {
          'Patel Wholesale': 2100,
          'Metro Cash & Carry': 1747,
        },
        urgency: 'HIGH - Festival demand in 7 days',
      },
      timestamp: new Date(Date.now() + 3000).toISOString(),
    },
    {
      stepNumber: 5,
      type: 'COMPLETION',
      icon: '✓',
      title: 'Task Completed Successfully',
      description:
        'Order ready for approval. UPI payment link generated.',
      details: {
        action_required: 'Review and approve order',
        payment_method: 'UPI',
        order_valid_until: '2026-02-14 23:59:59',
      },
      timestamp: new Date(Date.now() + 4000).toISOString(),
    },
  ];

  const parchiSteps: ReasoningStep[] = [
    {
      stepNumber: 1,
      type: 'PARCHI_READING',
      icon: '📝',
      title: 'Kacchi Parchi Reading',
      description: 'Extracted 5 transactions from handwritten sales slip',
      details: {
        transactions_found: 5,
        total_revenue: 247,
        payment_method: 'Cash',
        items_sold: [
          { product: 'Maggi 70g', quantity: 2, price: 28 },
          { product: 'Atta 5kg', quantity: 1, price: 180 },
          { product: 'Sugar 1kg', quantity: 1, price: 39 },
        ],
      },
      timestamp: new Date().toISOString(),
    },
    {
      stepNumber: 2,
      type: 'ALERT_GENERATION',
      icon: '⚠️',
      title: 'Low Stock Alert',
      description: 'Maggi stock critically low after this sale (1 packet left)',
      details: {
        product: 'Maggi 70g',
        stock_before: 3,
        stock_after: 1,
        days_remaining: 0.125,
        action_required: 'URGENT - Order immediately',
      },
      timestamp: new Date(Date.now() + 1000).toISOString(),
    },
    {
      stepNumber: 3,
      type: 'COMPLETION',
      icon: '✓',
      title: 'Inventory Updated',
      description: 'Stock levels and P&L updated successfully',
      details: {
        inventory_updated: true,
        pnl_updated: true,
        alerts_sent: 1,
      },
      timestamp: new Date(Date.now() + 2000).toISOString(),
    },
  ];

  const voiceSteps: ReasoningStep[] = [
    {
      stepNumber: 1,
      type: 'VOICE_PROCESSING',
      icon: '🎤',
      title: 'Voice Message Processing',
      description:
        'Transcribed: "Bhaiya, Maggi ke 48 packets aaye hain aur Sabudana ke 25 packets"',
      details: {
        language: 'Hinglish',
        confidence: 0.95,
        transcription:
          'Bhaiya, Maggi ke 48 packets aaye hain aur Sabudana ke 25 packets',
        extracted_data: {
          maggi_70g: { quantity: 48, action: 'received' },
          sabudana_500g: { quantity: 25, action: 'received' },
        },
      },
      timestamp: new Date().toISOString(),
    },
    {
      stepNumber: 2,
      type: 'COMPLETION',
      icon: '✓',
      title: 'Inventory Updated',
      description: 'Added 48 Maggi and 25 Sabudana packets to inventory',
      details: {
        products_updated: 2,
        total_items_added: 73,
      },
      timestamp: new Date(Date.now() + 1000).toISOString(),
    },
  ];

  const loadStepsSequentially = (stepsToLoad: ReasoningStep[]) => {
    setSteps([]);
    setIsLoading(true);

    stepsToLoad.forEach((step, index) => {
      setTimeout(() => {
        setSteps((prev) => [...prev, step]);
        if (index === stepsToLoad.length - 1) {
          setIsLoading(false);
        }
      }, index * 800); // 800ms between each step
    });
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h1 className="text-2xl font-bold mb-2">
            ReasoningChain Component Test
          </h1>
          <p className="text-gray-600 mb-4">
            Test the AI Reasoning Chain Panel with different scenarios
          </p>

          {/* Control buttons */}
          <div className="flex gap-4 flex-wrap">
            <button
              onClick={() => loadStepsSequentially(sampleSteps)}
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
            >
              🔍 Shelf Photo → Order Flow
            </button>
            <button
              onClick={() => loadStepsSequentially(parchiSteps)}
              className="px-4 py-2 bg-orange-600 text-white rounded hover:bg-orange-700 transition-colors"
            >
              📝 Kacchi Parchi Reading
            </button>
            <button
              onClick={() => loadStepsSequentially(voiceSteps)}
              className="px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700 transition-colors"
            >
              🎤 Voice Message Processing
            </button>
            <button
              onClick={() => {
                setSteps([]);
                setIsLoading(false);
              }}
              className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700 transition-colors"
            >
              🗑️ Clear All
            </button>
          </div>

          {/* Stats */}
          <div className="mt-4 p-4 bg-gray-50 rounded">
            <div className="grid grid-cols-3 gap-4 text-sm">
              <div>
                <strong>Steps Loaded:</strong> {steps.length}
              </div>
              <div>
                <strong>Status:</strong>{' '}
                {isLoading ? '⏳ Loading...' : '✅ Ready'}
              </div>
              <div>
                <strong>Animation:</strong> 500ms stagger
              </div>
            </div>
          </div>
        </div>

        {/* ReasoningChain component display */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div
            className="border-2 border-gray-200"
            style={{ height: '600px' }}
          >
            <ReasoningChain steps={steps} isLoading={isLoading} />
          </div>
        </div>

        {/* Component info */}
        <div className="mt-6 bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-lg font-bold mb-3">Component Features</h2>
          <ul className="space-y-2 text-sm text-gray-700">
            <li>✅ Vertical timeline layout with color-coded steps</li>
            <li>✅ Sequential step appearance with 500ms stagger animation</li>
            <li>✅ Auto-scroll to latest step</li>
            <li>✅ Collapsible details section (click to expand)</li>
            <li>✅ Step type icons (🔍, 📝, 🎤, 📊, 💰, 🛒, ⚠️, ✓)</li>
            <li>✅ Timestamps formatted in human-readable format</li>
            <li>✅ Loading states and empty states</li>
            <li>✅ Responsive design</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

'use client';

import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ReferenceLine,
  Area,
  ComposedChart,
} from 'recharts';

export interface ForecastDataPoint {
  date: string;
  demand: number;
  stock: number;
  festival?: string;
}

export interface ForecastData {
  product_id: string;
  product_name?: string;
  daily_demand: ForecastDataPoint[];
  reorder_point: number;
  recommended_order: number;
}

interface DemandForecastChartProps {
  forecastData: ForecastData[];
  currentStock: number;
  reorderPoint: number;
}

export default function DemandForecastChart({
  forecastData,
  currentStock,
  reorderPoint,
}: DemandForecastChartProps) {
  // Use the first product's forecast data for display
  const primaryForecast = forecastData[0];
  const chartData = primaryForecast?.daily_demand || [];

  // Format date for display
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' });
  };

  // Custom tooltip
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-white p-3 border border-gray-300 rounded-lg shadow-lg">
          <p className="font-semibold text-gray-800 mb-2">
            {new Date(data.date).toLocaleDateString('en-IN', {
              weekday: 'long',
              month: 'short',
              day: 'numeric',
            })}
          </p>
          {data.festival && (
            <p className="text-sm text-purple-600 font-medium mb-2">
              🎉 {data.festival}
            </p>
          )}
          <div className="space-y-1 text-sm">
            <p className="text-blue-600">
              <span className="font-medium">Demand:</span> {data.demand} units
            </p>
            <p className={data.stock < 0 ? 'text-red-600' : 'text-green-600'}>
              <span className="font-medium">Projected Stock:</span> {data.stock} units
            </p>
          </div>
        </div>
      );
    }
    return null;
  };

  // Custom dot for festival markers
  const CustomDot = (props: any) => {
    const { cx, cy, payload } = props;
    if (payload.festival) {
      return (
        <g>
          <circle cx={cx} cy={cy} r={6} fill="#9333ea" stroke="#fff" strokeWidth={2} />
          <text x={cx} y={cy - 15} textAnchor="middle" fontSize={20}>
            🎉
          </text>
        </g>
      );
    }
    return null;
  };

  return (
    <div className="bg-white rounded-lg shadow-sm overflow-hidden">
      {/* Header */}
      <div className="px-4 py-3 border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
          📈 Demand Forecast
        </h2>
        {primaryForecast?.product_name && (
          <div className="text-sm text-gray-600 mt-1">
            {primaryForecast.product_name}
          </div>
        )}
      </div>

      {/* Stats Cards */}
      <div className="px-4 py-3 bg-gray-50 grid grid-cols-3 gap-3">
        <div className="bg-white border border-gray-200 rounded-lg p-3">
          <div className="text-xs text-gray-500 mb-1">Current Stock</div>
          <div className="text-xl font-bold text-blue-600">{currentStock}</div>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-3">
          <div className="text-xs text-gray-500 mb-1">Reorder Point</div>
          <div className="text-xl font-bold text-orange-600">{reorderPoint}</div>
        </div>
        <div className="bg-white border border-green-200 rounded-lg p-3 bg-green-50">
          <div className="text-xs text-gray-500 mb-1">Recommended Order</div>
          <div className="text-xl font-bold text-green-700">
            {primaryForecast?.recommended_order || 0}
          </div>
        </div>
      </div>

      {/* Chart */}
      <div className="p-4">
        {chartData.length === 0 ? (
          <div className="h-64 flex items-center justify-center text-gray-500">
            <div className="text-center">
              <div className="text-4xl mb-2">📊</div>
              <div>No forecast data available</div>
            </div>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height={300}>
            <ComposedChart
              data={chartData}
              margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
            >
              <defs>
                <linearGradient id="demandGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="stockGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis
                dataKey="date"
                tickFormatter={formatDate}
                stroke="#6b7280"
                fontSize={12}
              />
              <YAxis stroke="#6b7280" fontSize={12} />
              <Tooltip content={<CustomTooltip />} />
              <Legend
                wrapperStyle={{ fontSize: '12px' }}
                iconType="line"
              />

              {/* Reorder Point Reference Line */}
              <ReferenceLine
                y={reorderPoint}
                stroke="#f97316"
                strokeDasharray="5 5"
                label={{
                  value: 'Reorder Point',
                  position: 'right',
                  fill: '#f97316',
                  fontSize: 11,
                }}
              />

              {/* Current Stock Reference Line */}
              <ReferenceLine
                y={currentStock}
                stroke="#3b82f6"
                strokeDasharray="3 3"
                label={{
                  value: 'Current Stock',
                  position: 'left',
                  fill: '#3b82f6',
                  fontSize: 11,
                }}
              />

              {/* Stock Out Line (y=0) */}
              <ReferenceLine
                y={0}
                stroke="#dc2626"
                strokeWidth={2}
                label={{
                  value: 'Stock Out',
                  position: 'right',
                  fill: '#dc2626',
                  fontSize: 11,
                }}
              />

              {/* Area for Demand */}
              <Area
                type="monotone"
                dataKey="demand"
                fill="url(#demandGradient)"
                stroke="none"
              />

              {/* Area for Stock */}
              <Area
                type="monotone"
                dataKey="stock"
                fill="url(#stockGradient)"
                stroke="none"
              />

              {/* Demand Line */}
              <Line
                type="monotone"
                dataKey="demand"
                stroke="#3b82f6"
                strokeWidth={2}
                dot={<CustomDot />}
                activeDot={{ r: 6 }}
                name="Forecasted Demand"
              />

              {/* Projected Stock Line */}
              <Line
                type="monotone"
                dataKey="stock"
                stroke="#10b981"
                strokeWidth={2}
                dot={{ r: 4 }}
                activeDot={{ r: 6 }}
                name="Projected Stock"
              />
            </ComposedChart>
          </ResponsiveContainer>
        )}
      </div>

      {/* Legend & Insights */}
      <div className="px-4 py-3 bg-gray-50 border-t border-gray-200">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <div className="font-medium text-gray-700 mb-2">Legend:</div>
            <div className="space-y-1 text-xs text-gray-600">
              <div className="flex items-center gap-2">
                <div className="w-4 h-1 bg-blue-500"></div>
                <span>Forecasted Demand</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-1 bg-green-500"></div>
                <span>Projected Stock</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-1 bg-orange-500 border-dashed border-t-2"></div>
                <span>Reorder Point</span>
              </div>
            </div>
          </div>
          <div>
            <div className="font-medium text-gray-700 mb-2">Insights:</div>
            <div className="space-y-1 text-xs text-gray-600">
              {chartData.some(d => d.festival) && (
                <div className="flex items-center gap-2">
                  <span>🎉</span>
                  <span>Festival spike detected</span>
                </div>
              )}
              {chartData.some(d => d.stock < 0) && (
                <div className="flex items-center gap-2 text-red-600">
                  <span>⚠️</span>
                  <span>Stock-out risk ahead</span>
                </div>
              )}
              {chartData.some(d => d.stock < reorderPoint) && (
                <div className="flex items-center gap-2 text-orange-600">
                  <span>🔔</span>
                  <span>Reorder threshold breached</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

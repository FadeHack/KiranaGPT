'use client';

import React, { useState } from 'react';
import type { ReasoningStep, ReasoningStepType } from '@/types';
import { formatTime } from '@/utils/formatters';

interface StepItemProps {
  step: ReasoningStep;
  index: number;
  isLatest: boolean;
}

/**
 * Get color for step type
 */
const getStepColor = (type: ReasoningStepType): string => {
  const colorMap: Record<ReasoningStepType, string> = {
    SHELF_ANALYSIS: 'text-blue-600 bg-blue-50 border-blue-300',
    PARCHI_READING: 'text-orange-600 bg-orange-50 border-orange-300',
    VOICE_PROCESSING: 'text-purple-600 bg-purple-50 border-purple-300',
    DEMAND_FORECAST: 'text-indigo-600 bg-indigo-50 border-indigo-300',
    PRICE_COMPARISON: 'text-yellow-600 bg-yellow-50 border-yellow-300',
    ORDER_GENERATION: 'text-green-600 bg-green-50 border-green-300',
    ALERT_GENERATION: 'text-red-600 bg-red-50 border-red-300',
    COMPLETION: 'text-teal-600 bg-teal-50 border-teal-300',
  };
  return colorMap[type] || 'text-gray-600 bg-gray-50 border-gray-300';
};

/**
 * Get icon for step type (fallback if icon not provided)
 */
const getStepIcon = (type: ReasoningStepType): string => {
  const iconMap: Record<ReasoningStepType, string> = {
    SHELF_ANALYSIS: '🔍',
    PARCHI_READING: '📝',
    VOICE_PROCESSING: '🎤',
    DEMAND_FORECAST: '📊',
    PRICE_COMPARISON: '💰',
    ORDER_GENERATION: '🛒',
    ALERT_GENERATION: '⚠️',
    COMPLETION: '✓',
  };
  return iconMap[type] || '•';
};

/**
 * StepItem Component
 * Displays a single reasoning step with collapsible details
 */
export default function StepItem({ step, index, isLatest }: StepItemProps) {
  const [isExpanded, setIsExpanded] = useState(step.isExpanded || false);

  const colorClasses = getStepColor(step.type);
  const icon = step.icon || getStepIcon(step.type);
  const hasDetails = step.details && Object.keys(step.details).length > 0;

  return (
    <div
      className={`relative pl-10 pb-8 ${
        isLatest ? 'animate-fade-in' : ''
      }`}
      style={{
        animationDelay: `${index * 500}ms`,
      }}
    >
      {/* Timeline connector line */}
      <div className="absolute left-[11px] top-8 bottom-0 w-0.5 bg-gray-200" />

      {/* Step card */}
      <div
        className={`relative border-2 rounded-lg p-4 ${colorClasses} transition-all duration-300 ${
          isExpanded ? 'shadow-lg' : 'shadow-sm'
        }`}
      >
        {/* Step icon */}
        <div className="absolute -left-10 top-3 w-6 h-6 flex items-center justify-center bg-white border-2 border-current rounded-full text-sm">
          {icon}
        </div>

        {/* Step header */}
        <div
          className="flex items-start justify-between cursor-pointer"
          onClick={() => hasDetails && setIsExpanded(!isExpanded)}
        >
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-wide opacity-70">
                Step {step.stepNumber}
              </span>
              {isLatest && (
                <span className="px-2 py-0.5 text-xs bg-white bg-opacity-50 rounded-full">
                  Latest
                </span>
              )}
            </div>
            <h3 className="text-base font-bold mt-1">{step.title}</h3>
            <p className="text-sm mt-1 opacity-90">{step.description}</p>
          </div>

          {/* Expand/collapse icon */}
          {hasDetails && (
            <button
              className="ml-4 text-lg font-bold transition-transform duration-200"
              style={{
                transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)',
              }}
            >
              ▼
            </button>
          )}
        </div>

        {/* Timestamp */}
        <div className="text-xs opacity-60 mt-2">
          {formatTime(step.timestamp)}
        </div>

        {/* Collapsible details */}
        {hasDetails && isExpanded && (
          <div className="mt-4 pt-4 border-t border-current border-opacity-20">
            <div className="bg-white bg-opacity-50 rounded p-3">
              <h4 className="text-xs font-semibold uppercase tracking-wide mb-2">
                Details
              </h4>
              {renderDetails(step.details)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * Render step details based on data structure
 */
function renderDetails(details: Record<string, any>): React.ReactNode {
  return (
    <div className="text-sm space-y-2">
      {Object.entries(details).map(([key, value]) => {
        // Handle arrays (like products)
        if (Array.isArray(value)) {
          return (
            <div key={key}>
              <strong className="capitalize">
                {key.replace(/_/g, ' ')}:
              </strong>
              <ul className="ml-4 mt-1 space-y-1">
                {value.map((item, idx) => (
                  <li key={idx} className="text-xs">
                    {typeof item === 'object'
                      ? JSON.stringify(item, null, 2)
                      : String(item)}
                  </li>
                ))}
              </ul>
            </div>
          );
        }

        // Handle objects
        if (typeof value === 'object' && value !== null) {
          return (
            <div key={key}>
              <strong className="capitalize">
                {key.replace(/_/g, ' ')}:
              </strong>
              <pre className="ml-4 mt-1 text-xs bg-black bg-opacity-10 p-2 rounded overflow-x-auto">
                {JSON.stringify(value, null, 2)}
              </pre>
            </div>
          );
        }

        // Handle primitives
        return (
          <div key={key}>
            <strong className="capitalize">
              {key.replace(/_/g, ' ')}:
            </strong>{' '}
            {String(value)}
          </div>
        );
      })}
    </div>
  );
}

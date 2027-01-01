'use client';

import React, { useEffect, useRef } from 'react';
import StepItem from './StepItem';
import type { ReasoningStep } from '@/types';

interface ReasoningChainProps {
  steps: ReasoningStep[];
  isLoading?: boolean;
}

/**
 * ReasoningChain Component
 * Displays AI reasoning steps in a vertical timeline layout
 * with animations and auto-scroll functionality
 *
 * Based on Frontend SRS Section 4.2 - AI Reasoning Chain Panel
 */
export default function ReasoningChain({
  steps,
  isLoading = false,
}: ReasoningChainProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const latestStepRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to latest step when new steps are added
  useEffect(() => {
    if (steps.length > 0 && containerRef.current) {
      // Smooth scroll to bottom
      containerRef.current.scrollTo({
        top: containerRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [steps.length]);

  // Empty state
  if (steps.length === 0 && !isLoading) {
    return (
      <div className="h-full flex items-center justify-center text-gray-500">
        <div className="text-center">
          <div className="text-4xl mb-2">🤖</div>
          <p className="text-sm">AI reasoning steps will appear here</p>
          <p className="text-xs mt-1 opacity-70">
            Send a message to see the magic!
          </p>
        </div>
      </div>
    );
  }

  // Loading state
  if (isLoading && steps.length === 0) {
    return (
      <div className="h-full flex items-center justify-center text-gray-500">
        <div className="text-center">
          <div className="animate-spin text-4xl mb-2">🔄</div>
          <p className="text-sm">Initializing AI reasoning...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-gray-50">
      {/* Header */}
      <div className="px-6 py-4 bg-white border-b border-gray-200">
        <h2 className="text-lg font-bold text-gray-800">AI Reasoning Chain</h2>
        <p className="text-xs text-gray-500 mt-1">
          Real-time step-by-step AI processing
        </p>
      </div>

      {/* Steps container */}
      <div
        ref={containerRef}
        className="flex-1 overflow-y-auto px-6 py-6"
        style={{
          scrollBehavior: 'smooth',
        }}
      >
        {/* Timeline start indicator */}
        <div className="relative pl-10 pb-4">
          <div className="absolute left-0 top-0 w-6 h-6 flex items-center justify-center bg-gradient-to-br from-blue-500 to-purple-500 rounded-full text-white text-xs font-bold">
            ▶
          </div>
          <div className="text-sm font-semibold text-gray-700">
            Processing started
          </div>
          <div className="absolute left-[11px] top-6 bottom-0 w-0.5 bg-gray-200" />
        </div>

        {/* Reasoning steps */}
        {steps.map((step, index) => (
          <StepItem
            key={`${step.stepNumber}-${step.timestamp}`}
            step={step}
            index={index}
            isLatest={index === steps.length - 1}
          />
        ))}

        {/* Loading indicator for next step */}
        {isLoading && (
          <div className="relative pl-10 pb-4">
            <div className="absolute left-0 top-0 w-6 h-6 flex items-center justify-center bg-blue-500 rounded-full animate-pulse">
              <div className="w-2 h-2 bg-white rounded-full" />
            </div>
            <div className="text-sm text-gray-500 italic">
              Processing next step...
            </div>
          </div>
        )}

        {/* Timeline end indicator (if complete) */}
        {!isLoading && steps.length > 0 && (
          <div className="relative pl-10 pb-4">
            <div className="absolute left-0 top-0 w-6 h-6 flex items-center justify-center bg-gradient-to-br from-green-500 to-teal-500 rounded-full text-white text-xs font-bold">
              ✓
            </div>
            <div className="text-sm font-semibold text-green-700">
              Processing complete
            </div>
          </div>
        )}

        {/* Scroll anchor for latest step */}
        <div ref={latestStepRef} />
      </div>

      {/* Footer stats */}
      <div className="px-6 py-3 bg-white border-t border-gray-200">
        <div className="flex items-center justify-between text-xs text-gray-600">
          <span>
            {steps.length} step{steps.length !== 1 ? 's' : ''} completed
          </span>
          {isLoading && (
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
              Processing...
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

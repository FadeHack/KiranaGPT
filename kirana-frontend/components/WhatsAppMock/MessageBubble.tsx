'use client';

import { Message } from '@/types';
import { formatTime } from '@/utils/formatters';
import { renderMarkdown } from '@/utils/markdown';
import { useState } from 'react';

interface MessageBubbleProps {
  message: Message;
  onImageClick?: (imageUrl: string) => void;
  onVoicePlay?: (messageId: string) => void;
}

export default function MessageBubble({
  message,
  onImageClick,
  onVoicePlay
}: MessageBubbleProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const isSent = message.sender === 'user';

  const handleVoiceClick = () => {
    setIsPlaying(!isPlaying);
    onVoicePlay?.(message.id);
  };

  const handleImageClick = () => {
    if (message.mediaUrl) {
      onImageClick?.(message.mediaUrl);
    }
  };

  return (
    <div className={`flex ${isSent ? 'justify-end' : 'justify-start'} mb-2`}>
      <div
        className={`
          ${isSent ? 'message-bubble-sent' : 'message-bubble-received'}
          relative
        `}
      >
        {/* Text Message */}
        {message.type === 'text' && (
          <div className="text-[14px] leading-[19px]">
            {/* Use markdown rendering for AI messages, plain text for user messages */}
            {isSent ? message.content : renderMarkdown(message.content)}
          </div>
        )}

        {/* Image Message */}
        {message.type === 'image' && (
          <div className="space-y-2">
            {message.mediaUrl && (
              <img
                src={message.mediaUrl}
                alt="Shared image"
                className="message-image max-w-[280px] rounded-md cursor-pointer"
                onClick={handleImageClick}
              />
            )}
            {/* Show caption only if it's not the placeholder text */}
            {message.content && !message.content.startsWith('📷') && (
              <div className="text-[14px] leading-[19px] whitespace-pre-wrap">
                {message.content}
              </div>
            )}
          </div>
        )}

        {/* Voice Message */}
        {message.type === 'voice' && (
          <div className="voice-waveform min-w-[200px]">
            <button
              onClick={handleVoiceClick}
              className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-black/10 transition-colors flex-shrink-0"
            >
              {isPlaying ? (
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
                </svg>
              ) : (
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              )}
            </button>

            {/* Waveform Visualization */}
            <div className="flex items-center gap-[2px] flex-1">
              {[3, 8, 12, 6, 15, 9, 4, 11, 7, 13, 5, 10, 8, 14, 6, 9, 4, 12, 7, 11].map((height, i) => (
                <div
                  key={i}
                  className="voice-waveform-bar"
                  style={{
                    height: `${height}px`,
                    opacity: isPlaying ? 0.7 : 0.4,
                  }}
                />
              ))}
            </div>

            {/* Duration */}
            <span className="text-[11px] opacity-60 flex-shrink-0">
              {message.metadata?.duration || '0:15'}
            </span>
          </div>
        )}

        {/* Order Card Message */}
        {message.type === 'order_card' && message.metadata?.order && (
          <div className="space-y-2 min-w-[250px]">
            <div className="text-[14px] font-semibold border-b border-black/10 pb-2">
              📦 Procurement Order
            </div>
            <div className="text-[13px] space-y-1">
              <div className="flex justify-between">
                <span className="opacity-70">Items:</span>
                <span className="font-medium">{message.metadata.order.items_count}</span>
              </div>
              <div className="flex justify-between">
                <span className="opacity-70">Total:</span>
                <span className="font-semibold">₹{message.metadata.order.total_cost}</span>
              </div>
              <div className="flex justify-between text-green-600">
                <span className="opacity-70">Savings:</span>
                <span className="font-semibold">₹{message.metadata.order.savings}</span>
              </div>
            </div>
            {message.content && (
              <div className="text-[14px] leading-[19px] pt-2 border-t border-black/10">
                {message.content}
              </div>
            )}
          </div>
        )}

        {/* Timestamp and Status */}
        <div className="message-timestamp flex items-center justify-end gap-1 mt-1">
          <span>{formatTime(message.timestamp)}</span>

          {isSent && (
            <span className="message-status">
              {/* Double check mark for read/delivered */}
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M.41 13.41L6 19l1.41-1.42L1.83 12m20.41-6.42L11.66 16.17 7.5 12l-1.43 1.41L11.66 19l12-12M18 7l-1.41-1.42-6.35 6.35 1.42 1.41L18 7z"/>
              </svg>
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

'use client';

/**
 * WhatsApp-style typing indicator
 * Shows animated dots when AI is thinking
 */
export default function TypingIndicator() {
  return (
    <div className="flex justify-start mb-2">
      <div className="message-bubble-received relative">
        <div className="flex items-center gap-1 py-1">
          <div className="typing-dot" style={{ animationDelay: '0ms' }} />
          <div className="typing-dot" style={{ animationDelay: '160ms' }} />
          <div className="typing-dot" style={{ animationDelay: '320ms' }} />
        </div>
      </div>
    </div>
  );
}

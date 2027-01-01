'use client';

import { useEffect, useRef, useState } from 'react';
import { useStore } from '@/store';
import { MessageInput } from '@/types';
import MessageBubble from './MessageBubble';
import MediaPreview from './MediaPreview';
import InputBar from './InputBar';
import TypingIndicator from './TypingIndicator';

interface WhatsAppMockProps {
  storeName?: string;
  onSendMessage?: (message: MessageInput) => void;
}

export default function WhatsAppMock({
  storeName = 'Sharma General Store',
  onSendMessage
}: WhatsAppMockProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isAITyping, setIsAITyping] = useState(false);
  const previousMessagesRef = useRef<any[]>([]);

  // Get messages and websocket status from store
  const messages = useStore((state) => state.chat.messages);
  const isConnected = useStore((state) => state.websocket.isConnected);
  const storeId = useStore((state) => state.store.id);
  const language = useStore((state) => state.ui.language);

  // Detect when a new AI message is added
  useEffect(() => {
    const lastMessage = messages[messages.length - 1];
    const previousMessages = previousMessagesRef.current;

    // Check if this is a NEW AI message (not in previous messages array)
    // Backend sends sender as 'assistant', also check for 'ai' for compatibility
    const isNewAIMessage =
      lastMessage &&
      (lastMessage.sender === 'ai' || lastMessage.sender === 'assistant') &&
      messages.length > previousMessages.length &&
      previousMessages[previousMessages.length - 1]?.id !== lastMessage.id;

    // Update ref
    previousMessagesRef.current = messages;

    // Hide typing indicator when new AI message arrives
    if (isNewAIMessage) {
      setTimeout(() => setIsAITyping(false), 300);
    }
  }, [messages]);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleImageClick = (imageUrl: string) => {
    setPreviewImage(imageUrl);
  };

  const handleVoicePlay = (messageId: string) => {
    console.log('Playing voice message:', messageId);
    // Voice playback logic will be implemented later
  };

  const handleSendText = (text: string) => {
    setIsLoading(true);
    setIsAITyping(true); // Show typing indicator immediately

    const newMessage: MessageInput = {
      store_id: storeId,
      message_type: 'text',
      content: text,
      language: language,
    };

    // Send to backend via callback (useWebSocket will add to store)
    onSendMessage?.(newMessage);

    // Reset loading state after a short delay
    setTimeout(() => setIsLoading(false), 500);
  };

  const handleSendImage = (file: File) => {
    setIsLoading(true);
    setIsAITyping(true); // Show typing indicator immediately

    // Convert file to base64
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64 = reader.result as string;

      const newMessage: MessageInput = {
        store_id: storeId,
        message_type: 'image',
        content: base64,
        language: language,
      };

      // Send to backend via callback (useWebSocket will add to store)
      onSendMessage?.(newMessage);

      // Reset loading state
      setTimeout(() => setIsLoading(false), 500);
    };
    reader.readAsDataURL(file);
  };

  const handleSendVoice = (audioBlob: Blob) => {
    setIsLoading(true);
    setIsAITyping(true); // Show typing indicator immediately

    // Convert blob to base64
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64 = reader.result as string;

      const newMessage: MessageInput = {
        store_id: storeId,
        message_type: 'voice',
        content: base64,
        language: language,
      };

      // Send to backend via callback (useWebSocket will add to store)
      onSendMessage?.(newMessage);

      // Reset loading state
      setTimeout(() => setIsLoading(false), 500);
    };
    reader.readAsDataURL(audioBlob);
  };

  return (
    <div className="flex flex-col h-full bg-[#e5ddd5]">
      {/* WhatsApp Header */}
      <div className="bg-[#00a884] text-white h-[60px] flex items-center px-4 shadow-md">
        <div className="flex items-center flex-1">
          {/* Store Avatar */}
          <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center mr-3">
            <span className="text-lg font-semibold">
              {storeName.charAt(0)}
            </span>
          </div>

          {/* Store Name and Status */}
          <div className="flex-1">
            <h2 className="font-semibold text-[16px]">{storeName}</h2>
            <p className="text-xs text-white/90 flex items-center gap-1">
              <span
                className={`inline-block w-2 h-2 rounded-full ${
                  isConnected ? 'bg-green-300' : 'bg-red-300'
                }`}
              />
              {isConnected ? 'online' : 'offline'}
            </p>
          </div>

          {/* Info Icon */}
          <button className="w-10 h-10 flex items-center justify-center hover:bg-white/10 rounded-full transition-colors">
            <svg
              className="w-6 h-6"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 8a1 1 0 1 0 0-2 1 1 0 0 0 0 2zm0 2a1 1 0 0 0-1 1v4a1 1 0 1 0 2 0v-4a1 1 0 0 0-1-1z"/>
              <path fillRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zM4 12a8 8 0 1 1 16 0 8 8 0 0 1-16 0z" clipRule="evenodd"/>
            </svg>
          </button>
        </div>
      </div>

      {/* Messages Container */}
      <div className="flex-1 overflow-y-auto px-4 py-4 whatsapp-chat-bg">
        <div className="flex flex-col">
          {messages.length === 0 ? (
            <div className="flex items-center justify-center h-full text-gray-500">
              <p className="text-sm">Start a conversation...</p>
            </div>
          ) : (
            messages.map((message) => (
              <MessageBubble
                key={message.id}
                message={message}
                onImageClick={handleImageClick}
                onVoicePlay={handleVoicePlay}
              />
            ))
          )}

          {/* Show typing indicator when AI is processing */}
          {isAITyping && <TypingIndicator />}

          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Media Preview Modal */}
      {previewImage && (
        <MediaPreview
          imageUrl={previewImage}
          onClose={() => setPreviewImage(null)}
        />
      )}

      {/* Input Bar */}
      <InputBar
        onSendText={handleSendText}
        onSendImage={handleSendImage}
        onSendVoice={handleSendVoice}
        isLoading={isLoading}
      />
    </div>
  );
}

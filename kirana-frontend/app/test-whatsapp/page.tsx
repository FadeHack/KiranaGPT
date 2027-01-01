'use client';

import WhatsAppMock from '@/components/WhatsAppMock';
import { useStore } from '@/store';
import { useEffect } from 'react';

export default function TestWhatsAppPage() {
  const addMessage = useStore((state) => state.addMessage);

  // Add some sample messages on mount
  useEffect(() => {
    addMessage({
      id: '1',
      sender: 'user',
      type: 'text',
      content: 'Namaste! Shelf photo bhej raha hoon',
      timestamp: new Date().toISOString(),
    });

    setTimeout(() => {
      addMessage({
        id: '2',
        sender: 'ai',
        type: 'text',
        content: 'Rajesh bhai, photo mil gayi! Main abhi check kar raha hoon...',
        timestamp: new Date().toISOString(),
      });
    }, 1000);

    setTimeout(() => {
      addMessage({
        id: '3',
        sender: 'user',
        type: 'text',
        content: 'Maggi ka stock kitna hai?',
        timestamp: new Date().toISOString(),
      });
    }, 2000);

    setTimeout(() => {
      addMessage({
        id: '4',
        sender: 'ai',
        type: 'text',
        content: 'Maggi ka stock bahut kam hai - sirf 3 packets bache hain. Navratri aa rahi hai, demand 3x badhne wali hai. Main ek procurement order bana raha hoon...',
        timestamp: new Date().toISOString(),
      });
    }, 3000);
  }, [addMessage]);

  return (
    <div className="h-screen w-screen bg-gray-100">
      <div className="container mx-auto h-full p-4">
        <h1 className="text-2xl font-bold mb-4">WhatsApp Mock - Test Page</h1>

        <div className="grid grid-cols-1 gap-4 h-[calc(100%-60px)]">
          {/* WhatsApp Mock Panel */}
          <div className="bg-white rounded-lg shadow-lg overflow-hidden h-full">
            <WhatsAppMock storeName="Sharma General Store" />
          </div>
        </div>
      </div>
    </div>
  );
}

'use client';

import { useState } from 'react';
import WhatsAppMock from '@/components/WhatsAppMock';
import ReasoningChain from '@/components/ReasoningChain';
import InventoryTable from '@/components/Dashboard/InventoryTable';
import UdhaarTracker from '@/components/Dashboard/UdhaarTracker';
import PnLCard from '@/components/Dashboard/PnLCard';
import DemandForecastChart from '@/components/Dashboard/DemandForecastChart';
import ProcurementOrderCard from '@/components/Dashboard/ProcurementOrderCard';
import TransactionFeed from '@/components/Dashboard/TransactionFeed';
import { useStoreData } from '@/hooks/useStoreData';
import { useWebSocket, useWebSocketStatus } from '@/hooks/useWebSocket';
import { useStore } from '@/store';
import { MessageInput, InventoryItem } from '@/types';
import {
  ResizablePanelGroup,
  ResizablePanel,
  ResizableHandle
} from '@/components/ui/resizable';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'inventory' | 'udhaar' | 'pnl' | 'forecast' | 'order' | 'feed'>('inventory');

  // Get state from Zustand store
  const reasoningSteps = useStore((state) => state.reasoning.steps);
  const inventory = useStore((state) => state.dashboard.inventory);
  const udhaar = useStore((state) => state.dashboard.udhaar);
  const pnl = useStore((state) => state.dashboard.pnl);
  const forecast = useStore((state) => state.dashboard.forecast);
  const procurementOrder = useStore((state) => state.dashboard.order);
  const storeTransactions = useStore((state) => state.dashboard.transactions);
  const storeId = useStore((state) => state.store.id);

  // Map store transactions to component format
  const transactions = storeTransactions.map((t, index) => ({
    id: `txn_${t.timestamp}_${index}`,
    timestamp: t.timestamp,
    type: t.event_type as 'photo' | 'voice' | 'inflow' | 'outflow',
    description: t.description,
    products: t.affected_products,
  }));
  const language = useStore((state) => state.ui.language);
  const isDemoMode = useStore((state) => state.ui.isDemoMode);
  const setLanguage = useStore((state) => state.setLanguage);
  const setDemoMode = useStore((state) => state.setDemoMode);

  // Load store data on mount
  const { loading: storeLoading, errors } = useStoreData('sharma_general_store');
  const storeError = errors[storeId] || null;

  // WebSocket connection
  const { sendMessage } = useWebSocket('sharma_general_store');
  const { isConnected } = useWebSocketStatus();

  // Debug: Log connection status
  console.log('[Page] isConnected value:', isConnected);

  // Handle message send
  const handleSendMessage = (messageInput: MessageInput) => {
    // Send via WebSocket (which also adds to store)
    sendMessage(messageInput.message_type, messageInput.content);
  };

  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-slate-50 to-slate-100 overflow-hidden">
      {/* Modern Header */}
      <header className="border-b bg-white/80 backdrop-blur-xl supports-[backdrop-filter]:bg-white/60">
        <div className="flex items-center justify-between px-6 py-3">
          {/* Left: Branding */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-lg shadow-emerald-500/20">
                <span className="text-white font-bold text-lg">K</span>
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                  KiranaGPT
                </h1>
                <p className="text-xs text-slate-500 font-medium">Sharma General Store</p>
              </div>
            </div>
            <Separator orientation="vertical" className="h-8" />
            <Badge
              variant={isConnected ? "default" : "destructive"}
              className={isConnected ? "bg-emerald-500 hover:bg-emerald-600" : ""}
            >
              <div className={`w-1.5 h-1.5 rounded-full mr-1.5 ${isConnected ? 'bg-white animate-pulse' : 'bg-white'}`} />
              {isConnected ? 'Live' : 'Offline'}
            </Badge>
          </div>

          {/* Right: Controls */}
          <div className="flex items-center gap-4">
            {/* Demo Mode */}
            <div className="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-slate-50 border border-slate-200">
              <span className="text-sm font-medium text-slate-700">Demo Mode</span>
              <Switch
                checked={isDemoMode}
                onCheckedChange={setDemoMode}
              />
            </div>

            {/* Language Selector */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
                  </svg>
                  {language === 'hinglish' ? 'Hinglish' :
                   language === 'hindi' ? 'हिन्दी' :
                   language === 'kannada' ? 'ಕನ್ನಡ' : 'தமிழ்'}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setLanguage('hinglish')}>
                  Hinglish
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setLanguage('hindi')}>
                  हिन्दी (Hindi)
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setLanguage('kannada')}>
                  ಕನ್ನಡ (Kannada)
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setLanguage('tamil')}>
                  தமிழ் (Tamil)
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>

      {/* Resizable Three-Panel Layout */}
      <ResizablePanelGroup orientation="horizontal" className="flex-1 overflow-hidden">
        {/* Left Panel - WhatsApp Mock */}
        <ResizablePanel defaultSize={40} minSize={25}>
          <div className="h-full w-full bg-white flex flex-col overflow-hidden">
            <WhatsAppMock
              storeName="Sharma General Store"
              onSendMessage={handleSendMessage}
            />
          </div>
        </ResizablePanel>

        <ResizableHandle withHandle />

        {/* Center Panel - AI Reasoning Chain */}
        <ResizablePanel defaultSize={30} minSize={20}>
          <div className="h-full w-full bg-white border-r border-slate-200 flex flex-col overflow-hidden shadow-sm">
            <div className="bg-gradient-to-r from-purple-50 to-indigo-50 px-4 py-3 border-b border-purple-100 flex-shrink-0">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-purple-500 animate-pulse" />
                <h2 className="text-base font-semibold text-slate-800">AI Reasoning Chain</h2>
              </div>
              <p className="text-xs text-slate-600 mt-1">Real-time processing steps</p>
            </div>
            <div className="flex-1 overflow-auto bg-gradient-to-br from-purple-50/30 to-indigo-50/30">
              <ReasoningChain steps={reasoningSteps} isLoading={false} />
            </div>
          </div>
        </ResizablePanel>

        <ResizableHandle withHandle />

        {/* Right Panel - Store Intelligence Dashboard */}
        <ResizablePanel defaultSize={30} minSize={20}>
          <div className="h-full w-full bg-white flex flex-col overflow-hidden">
            <div className="bg-gradient-to-r from-emerald-50 to-teal-50 px-4 py-3 border-b border-emerald-100 flex-shrink-0">
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
                <h2 className="text-base font-semibold text-slate-800">Store Intelligence</h2>
              </div>
              <p className="text-xs text-slate-600 mt-1">Live business metrics</p>
            </div>

            {/* Modern Tabs */}
            <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as typeof activeTab)} className="flex-1 flex flex-col overflow-hidden">
              <TabsList className="w-full justify-start rounded-none border-b bg-white p-0 h-auto flex-shrink-0">
                <TabsTrigger value="inventory" className="relative rounded-none border-b-2 border-transparent text-slate-600 font-medium data-[state=active]:!text-emerald-700 data-[state=active]:font-semibold data-[state=active]:border-emerald-600 data-[state=active]:bg-emerald-50 hover:text-slate-900 hover:bg-slate-50">
                  Inventory
                  {inventory.filter((i: InventoryItem) => i.status === 'critical').length > 0 && (
                    <Badge variant="destructive" className="ml-2 h-5 px-1.5 text-xs">
                      {inventory.filter((i: InventoryItem) => i.status === 'critical').length}
                    </Badge>
                  )}
                </TabsTrigger>
                <TabsTrigger value="udhaar" className="rounded-none border-b-2 border-transparent text-slate-600 font-medium data-[state=active]:!text-emerald-700 data-[state=active]:font-semibold data-[state=active]:border-emerald-600 data-[state=active]:bg-emerald-50 hover:text-slate-900 hover:bg-slate-50">
                  Udhaar
                </TabsTrigger>
                <TabsTrigger value="pnl" className="rounded-none border-b-2 border-transparent text-slate-600 font-medium data-[state=active]:!text-emerald-700 data-[state=active]:font-semibold data-[state=active]:border-emerald-600 data-[state=active]:bg-emerald-50 hover:text-slate-900 hover:bg-slate-50">
                  P&L
                </TabsTrigger>
                <TabsTrigger value="forecast" className="rounded-none border-b-2 border-transparent text-slate-600 font-medium data-[state=active]:!text-emerald-700 data-[state=active]:font-semibold data-[state=active]:border-emerald-600 data-[state=active]:bg-emerald-50 hover:text-slate-900 hover:bg-slate-50">
                  Forecast
                </TabsTrigger>
                <TabsTrigger value="order" className="rounded-none border-b-2 border-transparent text-slate-600 font-medium data-[state=active]:!text-emerald-700 data-[state=active]:font-semibold data-[state=active]:border-emerald-600 data-[state=active]:bg-emerald-50 hover:text-slate-900 hover:bg-slate-50">
                  Order
                  {procurementOrder && (
                    <Badge className="ml-2 h-5 px-1.5 text-xs bg-emerald-500">1</Badge>
                  )}
                </TabsTrigger>
                <TabsTrigger value="feed" className="rounded-none border-b-2 border-transparent text-slate-600 font-medium data-[state=active]:!text-emerald-700 data-[state=active]:font-semibold data-[state=active]:border-emerald-600 data-[state=active]:bg-emerald-50 hover:text-slate-900 hover:bg-slate-50">
                  Feed
                </TabsTrigger>
              </TabsList>

              <div className="flex-1 overflow-auto p-4">
                <TabsContent value="inventory" className="m-0 h-full">
                  <InventoryTable inventory={inventory} />
                </TabsContent>

                <TabsContent value="udhaar" className="m-0 h-full">
                  {udhaar && (
                    <UdhaarTracker
                      customers={udhaar.customers}
                      totalOutstanding={udhaar.total_outstanding}
                    />
                  )}
                </TabsContent>

                <TabsContent value="pnl" className="m-0 h-full">
                  {pnl && <PnLCard data={pnl} />}
                </TabsContent>

                <TabsContent value="forecast" className="m-0 h-full">
                  {forecast && forecast.products && forecast.products.length > 0 && (
                    <DemandForecastChart
                      forecastData={forecast.products}
                      currentStock={forecast.products[0]?.daily_demand[0]?.stock || 0}
                      reorderPoint={forecast.products[0]?.reorder_point || 0}
                    />
                  )}
                </TabsContent>

                <TabsContent value="order" className="m-0 h-full">
                  {procurementOrder ? (
                    <ProcurementOrderCard
                      order={procurementOrder}
                      onPayClick={() => {
                        if (procurementOrder.upi_deeplink) {
                          window.open(procurementOrder.upi_deeplink, '_blank');
                        }
                      }}
                      onModifyClick={() => {
                        console.log('Modify order clicked');
                      }}
                    />
                  ) : (
                    <div className="flex items-center justify-center h-full text-slate-500">
                      <div className="text-center">
                        <div className="text-4xl mb-2">🛒</div>
                        <p className="text-sm font-medium">No procurement order yet</p>
                        <p className="text-xs mt-1">Send a shelf photo to generate an order</p>
                      </div>
                    </div>
                  )}
                </TabsContent>

                <TabsContent value="feed" className="m-0 h-full">
                  <TransactionFeed transactions={transactions} limit={50} />
                </TabsContent>
              </div>
            </Tabs>
          </div>
        </ResizablePanel>
      </ResizablePanelGroup>

      {/* Loading Overlay */}
      {storeLoading && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 shadow-xl">
            <div className="flex items-center gap-3">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600"></div>
              <span className="text-lg">Loading store data...</span>
            </div>
          </div>
        </div>
      )}

      {/* Error Toast */}
      {storeError && (
        <div className="fixed bottom-4 right-4 bg-red-500 text-white px-6 py-3 rounded-lg shadow-lg z-50">
          <p className="font-semibold">Error loading store data</p>
          <p className="text-sm mt-1">{storeError}</p>
        </div>
      )}
    </div>
  );
}


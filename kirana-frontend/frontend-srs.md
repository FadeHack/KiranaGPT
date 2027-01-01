Frontend SRS


# KiranaGPT - Frontend SRS Document

# SOFTWARE REQUIREMENTS SPECIFICATION
## KiranaGPT - Frontend

**Document Version:** 1.0  
**Date:** February 14, 2026  
**Project:** KiranaGPT - AI Operating System for Kirana Stores  
**Track:** Consumer (India-focused real-world gap)  
**Hackathon:** Gemini 3 Bengaluru Hackathon 2026

---

## TABLE OF CONTENTS

1. [Introduction](#1-introduction)
2. [Overall Description](#2-overall-description)
3. [System Architecture](#3-system-architecture)
4. [Functional Requirements](#4-functional-requirements)
5. [User Interface Specifications](#5-user-interface-specifications)
6. [API Endpoints](#6-api-endpoints)
7. [WebSocket Events](#7-websocket-events)
8. [Non-Functional Requirements](#9-non-functional-requirements)
10. [Component Specifications](#10-component-specifications)
11. [State Management](#11-state-management)
12. [Error Handling](#12-error-handling)
13. [Browser & Device Compatibility](#13-browser--device-compatibility)
14. [Acceptance Criteria](#14-acceptance-criteria)

---

## 1. INTRODUCTION

### 1.1 Purpose
This document specifies the requirements for the frontend of KiranaGPT, a WhatsApp-native AI business copilot for India's 13 million kirana stores. The frontend provides a pixel-perfect WhatsApp mock interface, real-time AI reasoning visualization, and a comprehensive store intelligence dashboard.

### 1.2 Scope
The frontend application includes:
- WhatsApp-style chat interface with media support
- Real-time AI reasoning chain visualization
- Store intelligence dashboard with inventory tracking, P&L, and credit management
- WebSocket-based real-time updates
- Responsive three-panel layout optimized for demo presentation

### 1.3 Definitions
| Term | Definition |
|------|------------|
| Kirana | Small neighborhood grocery store in India |
| Kacchi Parchi | Handwritten sales slip used by kirana owners |
| Udhaar | Credit sale (customer owes money) |
| UPI | Unified Payments Interface - Indian digital payment system |
| P&L | Profit and Loss statement |

---

## 2. OVERALL DESCRIPTION

### 2.1 Product Perspective
The frontend is a Next.js 14 application that communicates with a FastAPI backend via REST API and WebSocket. It serves as the primary user interface for kirana store owners and the demo interface for judges.

### 2.2 User Classes
| User Class | Description |
|------------|-------------|
| Kirana Owner | Primary user - interacts via WhatsApp mock interface |
| Judge | Views the three-panel demo during hackathon presentation |
| Developer | Works on frontend implementation |

### 2.3 Operating Environment
- **Framework:** Next.js 14
- **Styling:** Tailwind CSS
- **Charts:** Recharts
- **State Management:** React Context / useState
- **WebSocket Client:** Native WebSocket API
- **Hosting:** Local development or Google Cloud Run

---

## 3. SYSTEM ARCHITECTURE

```
┌─────────────────────────────────────────────────────────────┐
│                      FRONTEND LAYERS                         │
├─────────────────────────────────────────────────────────────┤
│  PRESENTATION LAYER (React Components)                       │
│  ├─ WhatsApp Mock UI                                         │
│  ├─ AI Reasoning Chain Panel                                 │
│  └─ Store Intelligence Dashboard                             │
│                                                              │
│  STATE MANAGEMENT LAYER                                      │
│  ├─ WebSocket Connection State                               │
│  ├─ Chat Messages State                                      │
│  ├─ Store Profile State                                      │
│  ├─ Inventory State                                          │
│  ├─ Procurement Order State                                  │
│  └─ Reasoning Steps State                                    │
│                                                              │
│  API LAYER                                                   │
│  ├─ REST API Calls (POST /message)                           │
│  └─ WebSocket Events (bidirectional)                         │
└─────────────────────────────────────────────────────────────┘
```

---

## 4. FUNCTIONAL REQUIREMENTS

### 4.1 WhatsApp Mock Interface

#### FR-WHATSAPP-001: Chat Interface
The system SHALL display a WhatsApp-style chat interface with:
- Green header bar with store name and status indicator
- Message bubbles (green for sent, white for received)
- Text input field with send button
- Attachment button (camera icon) for images
- Microphone button for voice messages
- Image preview in chat bubbles
- Voice message waveform visualization

#### FR-WHATSAPP-002: Message Types Support
The system SHALL support three input types:
- **Text messages:** Standard text input
- **Image messages:** Shelf photos and kacchi parchi photos
- **Voice messages:** Audio recordings in .ogg/.wav format

#### FR-WHATSAPP-003: Media Preview
The system SHALL display:
- **Images:** Thumbnail preview with expand-on-click capability
- **Voice messages:** Animated waveform with play/pause controls
- **Loading states:** Spinner during message processing

### 4.2 AI Reasoning Chain Panel

#### FR-REASONING-001: Real-time Steps Display
The system SHALL display AI reasoning steps as they occur:
- Vertical timeline layout
- Sequential step appearance with 500ms stagger animation
- Icons for each step type (🔍, 📝, 🎤, 📊, 💰, 🛒, ⚠️, ✓)
- Step details in collapsible format
- Color-coded status indicators

#### FR-REASONING-002: Step Types
The system SHALL support the following step types:
| Icon | Type | Description |
|------|------|-------------|
| 🔍 | SHELF_ANALYSIS | Product identification and counting from shelf photo |
| 📝 | PARCHI_READING | Extracting transactions from kacchi parchi |
| 🎤 | VOICE_PROCESSING | Converting voice to structured inventory updates |
| 📊 | DEMAND_FORECAST | Calculating festival-aware demand predictions |
| 💰 | PRICE_COMPARISON | Comparing prices across distributors |
| 🛒 | ORDER_GENERATION | Creating optimized procurement order |
| ⚠️ | ALERT_GENERATION | Low stock or critical alerts |
| ✓ | COMPLETION | Task completion confirmation |

### 4.3 Store Intelligence Dashboard

#### FR-DASHBOARD-001: Inventory Tracker
The system SHALL display a live inventory table with:
- Product name
- Current stock quantity
- Items sold today
- Items received today
- Days of stock remaining
- Status indicator (🔴 critical, 🟡 warning, 🟢 ok)

#### FR-DASHBOARD-002: Udhaar (Credit) Tracker
The system SHALL display:
- Customer name
- Outstanding amount
- Last transaction date
- Total outstanding summary

#### FR-DASHBOARD-003: Today's P&L Card
The system SHALL display:
- Total revenue
- Cost of Goods Sold (COGS)
- Gross profit
- Profit margin percentage
- Payment breakdown (Cash, UPI, Credit)
- Transaction count
- Items sold count

#### FR-DASHBOARD-004: Demand Forecast Chart
The system SHALL display:
- 7-day demand projection line chart
- Festival spike highlighting
- Current stock level indicator
- Reorder point threshold line

#### FR-DASHBOARD-005: Procurement Order Card
The system SHALL display:
- Itemized order list with quantities and prices
- Total cost
- Savings vs. single distributor
- Distributor-wise split
- UPI payment button

#### FR-DASHBOARD-006: Transaction Feed
The system SHALL display a chronological feed of:
- Timestamp
- Event type (📷 photo, 🎤 voice, ⬆️ inflow, ⬇️ outflow)
- Description
- Affected products

---

## 5. USER INTERFACE SPECIFICATIONS

### 5.1 Layout Structure

```
┌─────────────────────────────────────────────────────────────────┐
│  HEADER: KiranaGPT Demo - Sharma General Store                  │
├──────────────────┬──────────────────┬──────────────────────────┤
│                  │                  │                          │
│   LEFT PANEL     │   CENTER PANEL   │    RIGHT PANEL           │
│   (40%)          │   (30%)          │    (30%)                 │
│                  │                  │                          │
│  WhatsApp Mock   │  AI Reasoning    │  Store Intelligence      │
│  ──────────────   │  Chain           │  Dashboard               │
│  • Chat bubbles  │  ──────────────   │  ──────────────          │
│  • Input field   │  • Step 1: 🔍    │  • Inventory Table       │
│  • Media buttons │  • Step 2: 📊    │  • Udhaar Tracker        │
│  • Media preview │  • Step 3: 💰    │  • P&L Card              │
│                  │  • Step 4: 🛒    │  • Forecast Chart        │
│                  │                  │  • Order Card            │
│                  │                  │  • Transaction Feed      │
│                  │                  │                          │
└──────────────────┴──────────────────┴──────────────────────────┘
```

### 5.2 Color Scheme

| Element | Color | Hex Code | Usage |
|---------|-------|----------|-------|
| Primary (WhatsApp Green) | Green | #00a884 | Sent messages, headers, buttons |
| Background | White | #ffffff | Message bubbles (received) |
| Text | Black | #000000 | Primary text |
| Secondary Text | Gray | #667781 | Timestamps, metadata |
| Critical Alert | Red | #ff0000 | Low stock, urgent alerts |
| Warning | Yellow | #ffcc00 | Medium priority alerts |
| Success | Green | #00cc66 | Healthy stock, success messages |
| Border | Light Gray | #e5e5e5 | Dividers, borders |

### 5.3 Typography

| Element | Font Family | Size | Weight |
|---------|-------------|------|--------|
| Headers | System default | 16px | 600 |
| Message text | System default | 14px | 400 |
| Timestamps | System default | 12px | 400 |
| Dashboard labels | System default | 13px | 500 |
| Dashboard values | System default | 18px | 600 |

### 5.4 Component Specifications

#### WhatsApp Header Bar
```jsx
// Specifications
Height: 60px
Background: #00a884
Text color: white
Elements:
  - Store name (left)
  - Status indicator (online/offline)
  - Info icon (right)
```

#### Message Bubble (Sent)
```jsx
// Specifications
Background: #00a884
Text color: white
Border radius: 7.5px (top-left, top-right, bottom-right)
Max width: 70% of container
Alignment: right
Padding: 8px 10px
Margin: 4px 0
```

#### Message Bubble (Received)
```jsx
// Specifications
Background: white
Text color: black
Border: 1px solid #e5e5e5
Border radius: 7.5px (top-left, top-right, bottom-left)
Max width: 70% of container
Alignment: left
Padding: 8px 10px
Margin: 4px 0
```

#### Input Bar
```jsx
// Specifications
Height: 50px
Background: #f0f2f5
Elements (left to right):
  - Attachment button (camera icon)
  - Microphone button
  - Text input field (flexible width)
  - Send button (paper plane icon)
```

---

## 6. API ENDPOINTS

### 6.1 REST API Endpoints (Frontend → Backend)

#### POST /api/message
**Purpose:** Send user message (text/image/voice) to backend for processing

**Request Body:**
```json
{
  "store_id": "sharma_general_store",
  "message_type": "text|image|voice",
  "content": "string|base64_image|base64_audio",
  "language": "hinglish|hindi|kannada|tamil"
}
```

**Response:**
```json
{
  "message_id": "msg_12345",
  "status": "processing|completed|error",
  "websocket_channel": "ws://localhost:8000/ws/sharma_general_store"
}
```

**Usage:** Called when user sends any message in WhatsApp mock

---

#### GET /api/store/{store_id}/profile
**Purpose:** Load store profile and current state

**Response:**
```json
{
  "store_id": "sharma_general_store",
  "name": "Sharma General Store",
  "owner_name": "Rajesh Sharma",
  "language": "hinglish",
  "city": "Indore",
  "state": "Madhya Pradesh",
  "products": [
    {
      "sku_id": "maggi_70g",
      "name": "Maggi 2-Minute Noodles 70g",
      "name_hi": "मैगी नूडल्स",
      "category": "instant_food",
      "mrp": 14,
      "current_stock": 3,
      "avg_daily_sales": 8,
      "days_of_stock": 0.375,
      "status": "CRITICAL"
    }
  ],
  "inventory_summary": {
    "total_products": 200,
    "critical_stock": 5,
    "warning_stock": 12,
    "healthy_stock": 183
  }
}
```

**Usage:** Called on page load to initialize store state

---

#### GET /api/store/{store_id}/inventory
**Purpose:** Get current inventory state

**Response:**
```json
{
  "inventory": {
    "maggi_70g": {
      "current_stock": 45,
      "today_sold": 8,
      "today_received": 48,
      "avg_daily_velocity": 8.2,
      "days_of_stock": 5.5,
      "status": "healthy"
    }
  },
  "last_updated": "2026-02-14T14:30:00"
}
```

**Usage:** Called periodically or on demand to refresh inventory

---

#### GET /api/store/{store_id}/udhaar
**Purpose:** Get credit ledger

**Response:**
```json
{
  "total_outstanding": 8740,
  "customers": [
    {
      "name": "Sharma ji",
      "amount": 2340,
      "last_transaction": "2026-02-14",
      "transactions_count": 5
    }
  ]
}
```

**Usage:** Called to display udhaar tracker

---

#### GET /api/store/{store_id}/pnl
**Purpose:** Get today's P&L summary

**Response:**
```json
{
  "date": "2026-02-14",
  "total_revenue": 4820,
  "total_cogs": 3200,
  "gross_profit": 1620,
  "margin_pct": 33.6,
  "cash_collected": 3680,
  "upi_collected": 980,
  "credit_given": 160,
  "total_transactions": 23,
  "items_sold": 47
}
```

**Usage:** Called to display P&L card

---

#### GET /api/store/{store_id}/forecast/{days}
**Purpose:** Get demand forecast for specified days

**Response:**
```json
{
  "forecast_days": 7,
  "products": [
    {
      "product_id": "maggi_70g",
      "daily_demand": [
        {"date": "2026-02-15", "demand": 8, "stock": 45},
        {"date": "2026-02-16", "demand": 24, "stock": 21, "festival": "Navratri"},
        {"date": "2026-02-17", "demand": 24, "stock": -3, "festival": "Navratri"}
      ],
      "reorder_point": 16,
      "recommended_order": 25
    }
  ]
}
```

**Usage:** Called to display demand forecast chart

---

### 6.2 WebSocket Connection

#### Connection URL
```
ws://localhost:8000/ws/{store_id}
```

**Example:**
```
ws://localhost:8000/ws/sharma_general_store
```

**Connection Flow:**
1. Frontend establishes WebSocket connection on component mount
2. Backend sends initial state confirmation
3. Bidirectional communication for real-time updates
4. Frontend handles disconnect/reconnect automatically

---

## 7. WEBSOCKET EVENTS

### 7.1 Frontend → Backend Events

#### event: "user_message"
**Purpose:** Send user message via WebSocket (alternative to REST)

**Payload:**
```json
{
  "event": "user_message",
  "data": {
    "message_id": "msg_12345",
    "message_type": "text|image|voice",
    "content": "string|base64",
    "timestamp": "2026-02-14T14:30:00Z"
  }
}
```

---

### 7.2 Backend → Frontend Events

#### event: "reasoning_step"
**Purpose:** Stream AI reasoning steps in real-time

**Payload:**
```json
{
  "event": "reasoning_step",
  "data": {
    "step_number": 1,
    "step_type": "SHELF_ANALYSIS|PARCHI_READING|VOICE_PROCESSING|DEMAND_FORECAST|PRICE_COMPARISON|ORDER_GENERATION",
    "icon": "🔍",
    "title": "Shelf Analysis",
    "description": "Detected 15 products on shelf...",
    "details": {
      "products_detected": 15,
      "critical_low": 4,
      "products": [
        {"name": "Maggi 70g", "count": 3, "status": "CRITICAL"},
        {"name": "Sabudana 500g", "count": 12, "status": "OK"}
      ]
    },
    "timestamp": "2026-02-14T14:30:02Z"
  }
}
```

---

#### event: "inventory_update"
**Purpose:** Update inventory state in real-time

**Payload:**
```json
{
  "event": "inventory_update",
  "data": {
    "product_id": "maggi_70g",
    "product_name": "Maggi 2-Minute Noodles 70g",
    "old_stock": 45,
    "new_stock": 37,
    "change": -8,
    "change_type": "sold|received",
    "days_of_stock": 4.6,
    "status": "healthy|warning|critical",
    "alerts": [
      {
        "type": "low_stock",
        "message": "Maggi stock critically low - only 4 days remaining",
        "urgency": "high"
      }
    ],
    "timestamp": "2026-02-14T14:35:00Z"
  }
}
```

---

#### event: "chat_message"
**Purpose:** Add message to chat interface

**Payload:**
```json
{
  "event": "chat_message",
  "data": {
    "message_id": "msg_ai_67890",
    "sender": "ai",
    "message_type": "text|image|order_card",
    "content": "Rajesh bhai, Navratri ke liye...",
    "formatted_content": "<div class='ai-response'>...</div>",
    "timestamp": "2026-02-14T14:30:05Z",
    "metadata": {
      "contains_order": true,
      "order_summary": {
        "items_count": 12,
        "total_cost": 3847,
        "savings": 340
      }
    }
  }
}
```

---

#### event: "procurement_order"
**Purpose:** Display procurement order card

**Payload:**
```json
{
  "event": "procurement_order",
  "data": {
    "order_id": "ord_20260214_001",
    "items": [
      {
        "product_id": "maggi_70g",
        "name": "Maggi 2-Minute Noodles 70g",
        "name_local": "मैगी नूडल्स",
        "quantity": 25,
        "unit": "packets",
        "best_distributor": "Patel Wholesale",
        "unit_price": 11.50,
        "total_price": 287.50,
        "urgency": "critical",
        "reason": "Only 3 packets left, Navratri demand 3x"
      }
    ],
    "total_cost": 3847,
    "savings_vs_default": 340,
    "distributor_split": [
      {"name": "Patel Wholesale", "amount": 2100},
      {"name": "Metro Cash & Carry", "amount": 1747}
    ],
    "upi_deeplink": "upi://pay?pa=patel@upi&pn=Patel Wholesale&am=2100",
    "valid_until": "2026-02-14T23:59:59Z"
  }
}
```

---

#### event: "udhaar_update"
**Purpose:** Update credit ledger

**Payload:**
```json
{
  "event": "udhaar_update",
  "data": {
    "customer": "Sharma ji",
    "previous_amount": 2180,
    "new_amount": 2340,
    "change": 160,
    "transaction": {
      "product": "Maggi, Atta, Surf Excel",
      "amount": 160,
      "date": "2026-02-14"
    },
    "total_outstanding": 8740
  }
}
```

---

#### event: "pnl_update"
**Purpose:** Update P&L summary

**Payload:**
```json
{
  "event": "pnl_update",
  "data": {
    "total_revenue": 4820,
    "total_cogs": 3200,
    "gross_profit": 1620,
    "margin_pct": 33.6,
    "cash_collected": 3680,
    "upi_collected": 980,
    "credit_given": 160,
    "items_sold": 47,
    "transactions_count": 23
  }
}
```

---

#### event: "error"
**Purpose:** Handle errors

**Payload:**
```json
{
  "event": "error",
  "data": {
    "error_type": "gemini_api_error|processing_error|validation_error",
    "message": "Error description in user's language",
    "fallback_action": "show_cached_response|retry|show_manual_input",
    "user_message": "Rajesh bhai, thoda technical issue aa raha hai. Kripya dobara try karein."
  }
}
```

---

## 8. NON-FUNCTIONAL REQUIREMENTS

### 8.1 Performance
| Requirement | Target |
|-------------|--------|
| Initial page load | < 2 seconds |
| WebSocket connection | < 500ms |
| Message send latency | < 300ms |
| Reasoning step display | < 500ms per step |
| Dashboard update | < 300ms |
| Image preview load | < 1 second |

### 8.2 Reliability
| Requirement | Target |
|-------------|--------|
| WebSocket auto-reconnect | Yes (exponential backoff) |
| Offline message queue | Yes (localStorage) |
| Error fallback mechanisms | Yes |
| Demo mode (cached responses) | Yes |

### 8.3 Usability
| Requirement | Target |
|-------------|--------|
| WhatsApp UI familiarity | 100% match to WhatsApp design |
| Language support | Hindi, Hinglish, Kannada, Tamil |
| Touch-friendly controls | Yes (mobile-optimized) |
| Keyboard navigation | Yes |
| Screen reader support | Basic |

### 8.4 Security
| Requirement | Specification |
|-------------|---------------|
| API authentication | Not required for hackathon demo |
| Data encryption | HTTPS for REST, WSS for WebSocket |
| Input sanitization | XSS protection for chat messages |

---

## 9. COMPONENT SPECIFICATIONS

### 9.1 WhatsAppMock Component

**File:** `components/WhatsAppMock.tsx`

**Props:**
```typescript
interface WhatsAppMockProps {
  storeName: string;
  messages: Message[];
  onSendMessage: (message: MessageInput) => void;
  onMediaUpload: (file: File) => void;
}
```

**State:**
```typescript
interface WhatsAppMockState {
  inputValue: string;
  isRecording: boolean;
  recordingTime: number;
  isUploading: boolean;
}
```

**Methods:**
```typescript
- handleTextSubmit(): void
- handleImageUpload(file: File): void
- startVoiceRecording(): void
- stopVoiceRecording(): void
- playVoiceMessage(messageId: string): void
```

---

### 9.2 ReasoningChain Component

**File:** `components/ReasoningChain.tsx`

**Props:**
```typescript
interface ReasoningChainProps {
  steps: ReasoningStep[];
  isLoading: boolean;
}
```

**State:**
```typescript
interface ReasoningChainState {
  visibleSteps: number;
  expandedSteps: Set<number>;
}
```

**Methods:**
```typescript
- animateNextStep(): void
- toggleStepExpansion(stepIndex: number): void
- getStepIcon(stepType: string): string
- getStepColor(stepType: string): string
```

---

### 9.3 Dashboard Components

#### InventoryTable Component
**File:** `components/Dashboard/InventoryTable.tsx`

**Props:**
```typescript
interface InventoryTableProps {
  inventory: InventoryItem[];
  onProductClick?: (product: InventoryItem) => void;
}
```

**Features:**
- Sortable columns (stock, sold today, status)
- Color-coded status badges
- Search/filter by product name
- Export to CSV button

---

#### UdhaarTracker Component
**File:** `components/Dashboard/UdhaarTracker.tsx`

**Props:**
```typescript
interface UdhaarTrackerProps {
  customers: UdhaarCustomer[];
  totalOutstanding: number;
}
```

**Features:**
- Customer list with amounts
- Sort by amount or date
- Click to view transaction history
- Total outstanding prominently displayed

---

#### PnLCard Component
**File:** `components/Dashboard/PnLCard.tsx`

**Props:**
```typescript
interface PnLCardProps {
  data: PnLSummary;
}
```

**Features:**
- Large value displays
- Profit margin percentage
- Payment breakdown pie chart
- Today's date header

---

#### DemandForecastChart Component
**File:** `components/Dashboard/DemandForecastChart.tsx`

**Props:**
```typescript
interface DemandForecastChartProps {
  forecastData: ForecastData[];
  currentStock: number;
  reorderPoint: number;
}
```

**Features:**
- 7-day line chart (Recharts)
- Festival markers
- Stock level line
- Reorder threshold line
- Hover tooltips with details

---

#### ProcurementOrderCard Component
**File:** `components/Dashboard/ProcurementOrderCard.tsx`

**Props:**
```typescript
interface ProcurementOrderCardProps {
  order: ProcurementOrder;
  onPayClick: () => void;
  onModifyClick: () => void;
}
```

**Features:**
- Itemized list with quantities/prices
- Total cost display
- Savings highlight
- Distributor-wise split
- UPI payment button (green, prominent)
- Modify/Save buttons

---

#### TransactionFeed Component
**File:** `components/Dashboard/TransactionFeed.tsx`

**Props:**
```typescript
interface TransactionFeedProps {
  transactions: Transaction[];
  limit?: number;
}
```

**Features:**
- Chronological feed (newest first)
- Event type icons
- Auto-scroll to latest
- Infinite scroll/load more
- Filter by event type

---

## 10. STATE MANAGEMENT

### 10.1 Global State Structure

```typescript
interface AppState {
  // Store state
  store: {
    id: string;
    name: string;
    profile: StoreProfile | null;
    isLoading: boolean;
  };
  
  // Chat state
  chat: {
    messages: Message[];
    isLoading: boolean;
    error: string | null;
  };
  
  // WebSocket state
  websocket: {
    isConnected: boolean;
    isConnecting: boolean;
    error: string | null;
    reconnectAttempts: number;
  };
  
  // Dashboard state
  dashboard: {
    inventory: InventoryState;
    udhaar: UdhaarState;
    pnl: PnLState;
    forecast: ForecastState;
    order: ProcurementOrder | null;
  };
  
  // Reasoning state
  reasoning: {
    steps: ReasoningStep[];
    currentStep: number;
    isComplete: boolean;
  };
  
  // UI state
  ui: {
    activePanel: 'chat' | 'reasoning' | 'dashboard';
    isDemoMode: boolean;
    language: 'hinglish' | 'hindi' | 'kannada' | 'tamil';
  };
}
```

### 10.2 State Management Approach

**Primary:** React Context API with `useReducer` for complex state

**Alternative (if time permits):** Zustand or Redux Toolkit

**Persistence:** localStorage for:
- Last active store
- UI preferences
- Demo mode setting

---

## 11. ERROR HANDLING

### 11.1 Error Types

| Error Type | Handling Strategy |
|------------|-------------------|
| WebSocket disconnect | Auto-reconnect with exponential backoff (1s, 2s, 4s, 8s) |
| API timeout | Show loading spinner, retry once, then show error |
| Gemini API error | Use cached response if in demo mode, else show friendly error |
| Invalid image | Show error message, allow re-upload |
| Voice processing error | Fallback to text input suggestion |
| Network offline | Queue messages in localStorage, sync when online |

### 11.2 User-Facing Error Messages (Hinglish)

| Error | Message |
|-------|---------|
| Network error | "Network connection mein dikkat hai. Kripya check karein." |
| API timeout | "Thoda time lag raha hai. Kripya wait karein..." |
| Processing error | "Processing mein error aa raha hai. Dobara try karein?" |
| Invalid input | "Ye input valid nahi hai. Kripya sahi format mein bhejein." |
| Server error | "Server par technical issue hai. Team ko inform kar diya gaya hai." |

---

## 12. BROWSER & DEVICE COMPATIBILITY

### 12.1 Supported Browsers

| Browser | Minimum Version | Support Level |
|---------|----------------|---------------|
| Chrome | 90+ | Full |
| Firefox | 88+ | Full |
| Safari | 14+ | Full |
| Edge | 90+ | Full |
| Opera | 76+ | Full |

### 12.2 Device Support

| Device Type | Screen Size | Support Level |
|-------------|-------------|---------------|
| Desktop | 1920×1080 | Optimized (demo) |
| Laptop | 1366×768 | Optimized |
| Tablet | 768×1024 | Responsive |
| Mobile | 375×667 | Basic (not primary) |

### 12.3 Demo Environment Requirements

**For hackathon presentation:**
- Resolution: 1920×1080 (Full HD projector)
- Aspect ratio: 16:9
- Font sizes: Minimum 14px for readability from back of room
- Color contrast: WCAG AA compliant
- Animation speed: Slower for demo clarity

---

## 13. ACCEPTANCE CRITERIA

### 13.1 Functional Acceptance Criteria

**AC-WHATSAPP-001:** WhatsApp mock interface must be pixel-perfect match to WhatsApp design
- [ ] Green header bar with correct shade (#00a884)
- [ ] Message bubbles with correct border radius and alignment
- [ ] Input bar with attachment, mic, and send buttons
- [ ] Image preview in chat bubbles
- [ ] Voice waveform visualization

**AC-REASONING-001:** AI reasoning chain must display steps in real-time
- [ ] Steps appear sequentially with animation
- [ ] Icons match step types correctly
- [ ] Details are expandable/collapsible
- [ ] Timestamps are accurate

**AC-DASHBOARD-001:** Dashboard must update in real-time via WebSocket
- [ ] Inventory table updates on stock changes
- [ ] Udhaar tracker shows latest credit amounts
- [ ] P&L card reflects current day's sales
- [ ] Forecast chart displays 7-day projection
- [ ] Procurement order card shows itemized list with UPI button

### 13.2 Integration Acceptance Criteria

**AC-API-001:** All API endpoints must work as specified
- [ ] POST /api/message accepts text/image/voice
- [ ] GET /api/store/{id}/profile returns complete store data
- [ ] WebSocket connection establishes successfully
- [ ] All WebSocket events are handled correctly

**AC-ERROR-001:** Error handling must be robust
- [ ] WebSocket auto-reconnects on disconnect
- [ ] Demo mode works with cached responses
- [ ] User-friendly error messages in Hinglish
- [ ] Loading states displayed during async operations

### 13.3 Demo Acceptance Criteria

**AC-DEMO-001:** 3-minute demo must execute flawlessly
- [ ] Shelf photo → procurement order flow works
- [ ] Kacchi parchi photo → inventory update works
- [ ] Voice message → inventory update works
- [ ] All three panels update in real-time
- [ ] Total demo time ≤ 3 minutes
- [ ] No crashes or errors during demo

---

## APPENDIX A: MOCK DATA STRUCTURES

### Message Interface
```typescript
interface Message {
  id: string;
  sender: 'user' | 'ai';
  type: 'text' | 'image' | 'voice' | 'order_card';
  content: string;
  mediaUrl?: string;
  timestamp: string;
  metadata?: any;
}
```

### ReasoningStep Interface
```typescript
interface ReasoningStep {
  stepNumber: number;
  type: 'SHELF_ANALYSIS' | 'PARCHI_READING' | 'VOICE_PROCESSING' | 'DEMAND_FORECAST' | 'PRICE_COMPARISON' | 'ORDER_GENERATION';
  icon: string;
  title: string;
  description: string;
  details: any;
  timestamp: string;
  isExpanded?: boolean;
}
```

### InventoryItem Interface
```typescript
interface InventoryItem {
  sku_id: string;
  name: string;
  name_local: string;
  category: string;
  current_stock: number;
  today_sold: number;
  today_received: number;
  avg_daily_sales: number;
  days_of_stock: number;
  status: 'critical' | 'warning' | 'healthy';
  mrp: number;
  purchase_price: number;
}
```

---

## APPENDIX B: ENVIRONMENT VARIABLES

```env
# Development
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
NEXT_PUBLIC_WS_BASE_URL=ws://localhost:8000
NEXT_PUBLIC_DEMO_MODE=false

# Production
NEXT_PUBLIC_API_BASE_URL=https://kirana-gpt-backend.run.app
NEXT_PUBLIC_WS_BASE_URL=wss://kirana-gpt-backend.run.app
NEXT_PUBLIC_DEMO_MODE=true
```

---

## APPENDIX C: FILE STRUCTURE

```
kirana-gpt-frontend/
├── components/
│   ├── WhatsAppMock/
│   │   ├── index.tsx
│   │   ├── MessageBubble.tsx
│   │   ├── InputBar.tsx
│   │   └── MediaPreview.tsx
│   ├── ReasoningChain/
│   │   ├── index.tsx
│   │   └── StepItem.tsx
│   └── Dashboard/
│       ├── InventoryTable.tsx
│       ├── UdhaarTracker.tsx
│       ├── PnLCard.tsx
│       ├── DemandForecastChart.tsx
│       ├── ProcurementOrderCard.tsx
│       └── TransactionFeed.tsx
├── contexts/
│   ├── AppContext.tsx
│   └── WebSocketContext.tsx
├── hooks/
│   ├── useWebSocket.ts
│   └── useStoreData.ts
├── pages/
│   ├── index.tsx (main demo page)
│   └── _app.tsx
├── styles/
│   ├── globals.css
│   └── whatsapp.css
├── types/
│   ├── index.ts
│   └── api.ts
├── utils/
│   ├── api.ts
│   ├── formatters.ts
│   └── constants.ts
├── next.config.js
├── tailwind.config.js
└── package.json
```

---

**END OF FRONTEND SRS DOCUMENT**

This comprehensive Frontend SRS document covers:

✅ **Complete API endpoint specifications** (REST + WebSocket)  
✅ **Detailed component specifications** with props and methods  
✅ **UI/UX design specifications** (colors, typography, layout)  
✅ **WebSocket event schemas** for real-time communication  
✅ **State management structure**  
✅ **Error handling strategies**  
✅ **Acceptance criteria** for testing  
✅ **File structure and organization**  
✅ **Environment variables**  
✅ **Mock data structures** (TypeScript interfaces)  

The document ensures that frontend and backend developers can work independently with clearly defined contracts. All API endpoints and WebSocket events are specified with exact request/response formats.



# KiranaGPT

An AI assistant for India's neighbourhood kirana stores. The owner sends a shelf photo, a handwritten sales slip or a voice note in Hinglish, and KiranaGPT updates the stock, the credit ledger and the next order.

Built for the Gemini 3 Hackathon in February 2026.

![A shelf photo turned into an order: the WhatsApp-style chat on the left, the AI reasoning steps in the middle, and the order split across four distributors on the right](docs/images/overview.webp)

## What it does

- **Reads shelf photos.** Counts products and flags what is running low.
- **Reads kacchi parchi.** Turns handwritten sales slips in Hindi or Hinglish into transactions.
- **Understands voice notes.** Takes stock updates spoken in Hinglish.
- **Forecasts demand.** Adjusts for festivals, weather and the day of the week.
- **Plans orders.** Compares distributor prices and creates UPI payment links.
- **Shows its reasoning.** Streams each step to the screen over a WebSocket.

| Inventory | Udhaar (credit) | Demand forecast |
| --- | --- | --- |
| ![Inventory tracker listing products by stock status](docs/images/inventory.webp) | ![Udhaar tracker with the amount each customer owes](docs/images/udhaar.webp) | ![Forecast chart of demand against projected stock](docs/images/forecast.webp) |

The screenshots use demo mode and the sample store that ships with the repo.

## How it works

```mermaid
flowchart LR
  A[Chat interface<br>Next.js] -- text, photo, voice --> B[FastAPI backend]
  B --> C[Gemini<br>vision, OCR, speech]
  C --> D[Store logic<br>inventory, forecast, procurement]
  D -- reasoning steps and results<br>over WebSocket --> A
```

Gemini reads the input. Plain Python in `kirana-backend/core` handles stock, forecasts and price comparison.

## Tech stack

| Part | Tools |
| --- | --- |
| Frontend | Next.js 16, React 19, TypeScript, Tailwind CSS, Zustand, Recharts |
| Backend | Python, FastAPI, Pydantic, WebSockets |
| AI | Google Gemini |
| Weather | OpenWeatherMap |
| Data | JSON files, with no database to set up |

## Run it locally

You need Python 3.12, Node.js 20.9 or later, and a [Gemini API key](https://aistudio.google.com/apikey). To look around without a key, use demo mode below.

**Backend**

```bash
git clone https://github.com/FadeHack/KiranaGPT.git
cd KiranaGPT/kirana-backend
python3.12 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
uvicorn main:app --reload --port 8000
```

Set `GEMINI_API_KEY` in `.env` before starting. `WEATHER_API_KEY` must have a value too, but the placeholder is enough to start the server.

**Frontend**, in a second terminal:

```bash
cd KiranaGPT/kirana-frontend
npm install
cp .env.example .env.local
npm run dev
```

Open [localhost:3000](http://localhost:3000). API documentation is at [localhost:8000/docs](http://localhost:8000/docs).

### Without an API key

- **Demo mode:** set `DEMO_MODE=true` in `kirana-backend/.env` and leave the placeholder keys. Photos and voice notes get saved replies, and orders are still calculated from the sample store.
- **Frontend only:** set `NEXT_PUBLIC_USE_MOCK_API=true` in `kirana-frontend/.env.local`. No backend is needed.

## Project status

This is a hackathon prototype.

- The chat is a WhatsApp-style screen. It is not connected to WhatsApp.
- The backend's integration and demo mode tests pass. Many older unit tests still call earlier versions of its functions and fail.

## More documentation

- [Backend guide](kirana-backend/README.md)
- [API contract](kirana-backend/API_CONTRACT.md)
- [WebSocket examples](kirana-backend/WEBSOCKET_USAGE_EXAMPLES.md)

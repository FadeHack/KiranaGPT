"""Every message type should get a reply in demo mode, without calling Gemini"""

import asyncio
import json

import pytest

from models.message import MessageInput
from routes import message as message_route
from services.gemini_service import GeminiService

STORE = "sharma_general_store"


class RecordingManager:
    """Records what would be sent. Only knows the methods the real manager has."""

    def __init__(self, real):
        self._real = real
        self.names = []

    def __getattr__(self, name):
        getattr(self._real, name)

        async def record(*args, **kwargs):
            self.names.append(name)

        return record


class NoGemini:
    def generate_content(self, *args, **kwargs):
        raise AssertionError("Demo mode must not call Gemini")


class NoWeather:
    async def get_current_weather(self, city):
        return {"temperature": 30, "condition": "Clear"}


@pytest.fixture
def send(monkeypatch):
    service = GeminiService()
    service.demo_mode = True
    service.model = NoGemini()
    manager = RecordingManager(message_route.get_websocket_manager())
    monkeypatch.setattr(message_route, "get_gemini_service", lambda: service)
    monkeypatch.setattr(message_route, "get_weather_service", lambda: NoWeather())
    monkeypatch.setattr(message_route, "get_websocket_manager", lambda: manager)

    def _send(message_type, metadata=None):
        message = MessageInput(
            store_id=STORE, message_type=message_type, content="aGVsbG8=", metadata=metadata
        )
        asyncio.run(message_route.process_message_background(message, "msg_test", STORE))
        return manager.names

    return _send


@pytest.mark.parametrize("message_type, metadata", [
    ("text", None),
    ("image", None),
    ("image", {"image_type": "parchi"}),
    ("voice", None),
])
def test_demo_mode_replies(send, message_type, metadata):
    names = send(message_type, metadata)
    assert "send_chat_message" in names
    assert "send_error" not in names


def test_demo_parchi_updates_stock(send):
    assert "send_inventory_update" in send("image", {"image_type": "parchi"})


def test_shelf_photo_order_matches_what_the_frontend_reads(monkeypatch):
    """Runs the real WebSocket manager, so the event shape is checked too"""
    from services.websocket_service import WebSocketManager

    service = GeminiService()
    service.demo_mode = True
    service.model = NoGemini()
    manager = WebSocketManager()
    events = []

    async def capture(store_id, event, websocket=None):
        events.append(json.loads(event.model_dump_json()))

    monkeypatch.setattr(manager, "send_event", capture)
    monkeypatch.setattr(message_route, "get_gemini_service", lambda: service)
    monkeypatch.setattr(message_route, "get_weather_service", lambda: NoWeather())
    monkeypatch.setattr(message_route, "get_websocket_manager", lambda: manager)
    message = MessageInput(store_id=STORE, message_type="image", content="aGVsbG8=")
    asyncio.run(message_route.process_message_background(message, "msg_test", STORE))

    steps = [e["data"]["stepNumber"] for e in events if e["event"] == "reasoning_step"]
    assert steps == list(range(1, len(steps) + 1))

    order = next(e["data"] for e in events if e["event"] == "procurement_order")
    assert order["total_cost"] > 0
    assert isinstance(order["savings_vs_default"], (int, float))
    assert sum(s["amount"] for s in order["distributor_split"]) == pytest.approx(order["total_cost"], abs=1)
    assert order["upi_deeplink"].startswith("upi://pay?")
    maggi = next(i for i in order["items"] if i["product_id"] == "maggi_70g")
    assert "3 left" in maggi["reason"]

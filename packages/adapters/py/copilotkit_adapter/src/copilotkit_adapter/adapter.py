# from uap import UAPEvent
# class CopilotKitAdapter:
#     def __init__(self, copilot):
#         self.copilot = copilot
#         self._callback = None

#     def on_event(self, cb):
#         self._callback = cb

#     async def send(self, event):
#         resp = UAPEvent(
#             type="ui",
#             name="response",
#             payload={"content": "CopilotKitAdapter placeholder"}
#         )
#         if self._callback:
#             await self._callback(resp)

import asyncio
import json
from typing import Optional, Callable, Awaitable
from websockets.client import connect
from uap.models import UAPEvent


class CopilotKitAdapter:
    """
    WebSocket bridge to CopilotKit/AG-UI frontends.
    Supports:
    - Streaming chat messages to UI
    - Receiving UI commands as UAP events
    """

    def __init__(self, ws_url: str = "ws://localhost:5173/ws", agent_name: str = "python-agent"):
        self.ws_url = ws_url
        self.agent_name = agent_name

        self._callback: Optional[Callable[[UAPEvent], Awaitable[None]]] = None
        self._ws = None
        self._recv_task = None

    def on_event(self, cb: Callable[[UAPEvent], Awaitable[None]]):
        """Callback invoked when UI sends UAP events."""
        self._callback = cb

    async def connect(self):
        self._ws = await connect(self.ws_url)
        self._recv_task = asyncio.create_task(self._recv_loop())

    async def _recv_loop(self):
        try:
            async for msg in self._ws:
                try:
                    obj = json.loads(msg)
                    # Map untyped dict to UAPEvent
                    ev = UAPEvent(**obj)
                    if self._callback:
                        await self._callback(ev)
                except Exception as e:
                    print(f"[CopilotKitAdapter recv error] {e}")
        except Exception as e:
            print(f"[CopilotKitAdapter socket closed] {e}")

    async def send(self, event: UAPEvent):
        """Send UAPEvent to WebSocket with json serialization"""
        if self._ws is None:
            await self.connect()

        try:
            await self._ws.send(json.dumps(event.model_dump()))
        except Exception as e:
            print(f"[CopilotKitAdapter send error] {e}")

# packages/sdk-py/uap/client.py

import asyncio
import json
from typing import Callable, Awaitable, Optional
import websockets
from .models import UAPEvent
import inspect

class UAPClient:
    def __init__(self, url: str = "ws://localhost:3001"):
        self.url = url
        self.websocket = None
        self.listeners: list[Callable[[UAPEvent], Awaitable[None]]] = []
        self._connected = False

    @property
    def connected(self) -> bool:
        return self._connected

    async def connect(self):
        try:
            self.websocket = await websockets.connect(self.url)
            self._connected = True
            asyncio.create_task(self._listen_loop())
        except Exception as e:
            print(f"[UAPClient] Failed to connect: {e}")
            self._connected = False

    async def _listen_loop(self):
        """
        Listens for incoming events from server.
        """
        try:
            async for message in self.websocket:
                print("Message: ",message)
                data = json.loads(message)
                print("Data:\n",data)
                try:
                    print("Start Event +++++++++++++++++++")
                    event = UAPEvent(**data)
                    print("End Event -------------------")
                except Exception as e:
                    print("[UAPClient] Invalid UAP event:", e)
                    continue
                print(self.listeners,"=============================")
                for listener in self.listeners:
                    try:
                        result = listener(event)
                        if inspect.isawaitable(result):
                            await result
                    except Exception as e:
                        print("[UAPClient] listener error:", e)
                #     result = listener(event)
                #     if inspect.isawaitable(result):
                #         await result
                #     print("_____________________________________")
                #     print(listener,"!!!!!!!!!!!!!!!!!!!!!")
                #     await listener(event)
                #     print("_____________________________________")
                # print("---------------------------------------")
        except Exception as e:
            print("[UAPClient] Listener error:", e)
        finally:
            self._connected = False

    def on_event(self, callback: Callable[[UAPEvent], Awaitable[None]]):
        """
        Register listener for incoming events.
        """
        self.listeners.append(callback)

    async def send_event(self, event: UAPEvent):
        """
        Send validated UAP event.
        """
        if not self.websocket:
            raise RuntimeError("WebSocket not connected")

        await self.websocket.send(event.model_dump_json())

    async def close(self):
        if self.websocket:
            await self.websocket.close()
            self.websocket = None
        self._connected = False

# # packages/adapters/py/google_adk_adapter/adapter.py

# from uap import UAPEvent
# from typing import Callable, Awaitable, Optional

# # Google ADK Python package (Agent Developer Kit)
# # pip install google-genai
# from google import genai


# class GoogleADKAdapter:
#     """
#     Placeholder adapter for Google Agent Developer Kit (ADK).
#     Converts UAP events <-> Google ADK agent responses.
#     """

#     def __init__(self, adk_agent: genai.MultimodalClient):
#         self.agent = adk_agent
#         self._callback: Optional[Callable[[UAPEvent], Awaitable[None]]] = None

#     def on_event(self, callback: Callable[[UAPEvent], Awaitable[None]]):
#         """
#         Register the callback that receives UAPEvents from ADK.
#         """
#         self._callback = callback

#     async def send(self, event: UAPEvent):
#         """
#         Convert UAPEvent to ADK input and return a placeholder response now.
#         Full ADK integration will be implemented later.
#         """
#         # Placeholder response (replace with real ADK logic later)
#         reply = UAPEvent(
#             type="agent",
#             name="response",
#             payload={"content": "GoogleADKAdapter placeholder"},
#             routing={"from": "google-adk", "to": event.routing.from_ if event.routing else None},
#         )

#         if self._callback:
#             await self._callback(reply)
# from typing import Optional, Callable, Awaitable, Any
# from uap.models import UAPEvent
# import asyncio

# # google genai may change API — handle gracefully
# try:
#     from google import genai
# except Exception:
#     genai = None


# class GoogleADKAdapter:
#     def __init__(self, client: Optional[Any] = None, api_key: Optional[str] = None, model: str = "gemini-2.5-flash"):
#         """
#         Provide either an existing genai.Client (client) or an api_key.
#         """
#         if genai is None:
#             raise RuntimeError("google-genai is not installed.")
#         if client:
#             self.client = client
#         else:
#             if api_key is None:
#                 raise ValueError("Provide api_key or pre-built client")
#             self.client = genai.Client(api_key=api_key)
#         self.model = model
#         self._cb: Optional[Callable[[UAPEvent], Awaitable[None]]] = None

#     def on_event(self, cb: Callable[[UAPEvent], Awaitable[None]]):
#         self._cb = cb

#     async def send(self, event: UAPEvent):
#         """
#         Convert event.payload -> Google ADK request -> wrap response in UAPEvent and call callback.
#         """
#         prompt = None
#         if event.payload:
#             prompt = event.payload.get("prompt") or event.payload.get("text") or str(event.payload)
#         if prompt is None:
#             prompt = ""

#         # run request in thread if client is sync blocking
#         loop = asyncio.get_event_loop()
#         try:
#             if hasattr(self.client, "models") and hasattr(self.client.models, "generate_text"):
#                 # modern style
#                 resp = await loop.run_in_executor(None, lambda: self.client.models.generate_text(model=self.model, prompt=prompt))
#                 # The return type differs; safe extract
#                 text = getattr(resp, "text", None) or (resp.generations[0].text if getattr(resp, "generations", None) else str(resp))
#             elif hasattr(self.client, "generate"):  # other API name
#                 resp = await loop.run_in_executor(None, lambda: self.client.generate(model=self.model, prompt=prompt))
#                 text = getattr(resp, "text", str(resp))
#             else:
#                 raise RuntimeError("Unknown genai client API")
#         except Exception as e:
#             text = f"[GoogleADKAdapter error] {e}"

#         # Build UAPEvent response
#         from uap.models import UAPEvent as _UAPEvent  # local import to avoid cycles
#         reply = _UAPEvent(
#             type="agent",
#             name="google_adk_response",
#             payload={"content": text},
#             routing={"from": "google-adk", "to": (event.routing.from_ if event.routing else None)}
#         )

#         if self._cb:
#             await self._cb(reply)
from typing import Optional, Callable, Awaitable, Any
from uap.models import UAPEvent
import asyncio
from google import genai


class GoogleADKAdapter:
    def __init__(self, api_key: str, model: str = "gemini-1.5-flash"):
        if not hasattr(genai, "Client"):
            raise RuntimeError("google-genai client missing Client() API")

        self.client = genai.Client(api_key=api_key)
        self.model = model
        self._cb: Optional[Callable[[UAPEvent], Awaitable[None]]] = None

    def on_event(self, cb: Callable[[UAPEvent], Awaitable[None]]):
        self._cb = cb

    async def send(self, event: UAPEvent):
        prompt = ""
        if event.payload:
            prompt = event.payload.get("prompt") or event.payload.get("text") or str(event.payload)

        loop = asyncio.get_event_loop()

        try:
            # Case 1: Newer API: client.models.generate_content
            if hasattr(self.client, "models") and hasattr(self.client.models, "generate_content"):
                response = await loop.run_in_executor(
                    None, 
                    lambda: self.client.models.generate_content(model=self.model, contents=prompt)
                )
                text = getattr(response, "text", None)

                if text is None and hasattr(response, "candidates"):
                    # New multimodal candidate structure
                    text = response.candidates[0].content.parts[0].text

            # Case 2: Older API: client.generate
            elif hasattr(self.client, "generate"):
                response = await loop.run_in_executor(
                    None, 
                    lambda: self.client.generate(model=self.model, prompt=prompt)
                )
                text = getattr(response, "text", str(response))

            else:
                raise RuntimeError("Unsupported genai client API version")

        except Exception as e:
            text = f"[GoogleADKAdapter error] {type(e).__name__}: {str(e)}"

        reply = UAPEvent(
            type="agent",
            name="google_adk_response",
            payload={"content": text},
            routing={"from": "google-adk", "to": (event.routing.from_ if event.routing else None)},
        )

        if self._cb:
            result = self._cb(reply)
            if asyncio.iscoroutine(result):
                await result

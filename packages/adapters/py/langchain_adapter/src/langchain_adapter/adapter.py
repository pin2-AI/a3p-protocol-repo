# packages/adapters/py/langchain_adapter/adapter.py
# from uap import UAPEvent

# class LangChainAdapter:
#     def __init__(self, lc_agent):
#         self.agent = lc_agent
#         self._callback = None

#     def on_event(self, callback):
#         self._callback = callback

#     async def send(self, event: UAPEvent):
#         # Placeholder: always returns dummy response
#         resp = UAPEvent(
#             type="agent",
#             name="response",
#             payload={"content": "LangChainAdapter placeholder"}
#         )
#         if self._callback:
#             await self._callback(resp)


import asyncio
from typing import Optional, Callable, Awaitable, Any
from uap.models import UAPEvent
from langchain_classic.chains import LLMChain
from langchain_core.runnables import Runnable


class LangChainAdapter:
    """
    Universal LangChain agent interface:
    - Supports LLMChain
    - Supports LCEL Runnables (invoke())
    - Handles blocking execution via executor threads
    """

    def __init__(self, chain: Any):
        if LLMChain is None and Runnable is None:
            raise RuntimeError("LangChain not installed. Run: pip install langchain")

        self.chain = chain
        self._cb: Optional[Callable[[UAPEvent], Awaitable[None]]] = None

    def on_event(self, cb: Callable[[UAPEvent], Awaitable[None]]):
        """Register callback to forward LC responses as UAP events."""
        self._cb = cb

    async def send(self, event: UAPEvent):
        """Executes LangChain workflow and maps results to UAP event."""
        prompt = ""
        if event.payload:
            prompt = event.payload.get("prompt") or event.payload.get("text") or str(event.payload)

        loop = asyncio.get_event_loop()

        try:
            # If chain supports `run`, prefer that
            if hasattr(self.chain, "run"):
                result = await loop.run_in_executor(None, lambda: self.chain.run(prompt))

            # LCEL Runnable support
            elif hasattr(self.chain, "invoke"):
                result = await loop.run_in_executor(None, lambda: self.chain.invoke(prompt))

                # LCEL may return objects → best-effort stringify
                if hasattr(result, "content"):
                    result = result.content  # Messages
                else:
                    result = str(result)

            else:
                raise RuntimeError("Unsupported LangChain chain type")

        except Exception as e:
            result = f"[LangChainAdapter error] {e}"

        reply = UAPEvent(
            type="agent",
            name="langchain_response",
            payload={"content": result},
            routing={"from": "langchain", "to": (event.routing.from_ if event.routing else None)},
        )

        if self._cb:
            result = self._cb(reply)
            if asyncio.iscoroutine(result):
                await result

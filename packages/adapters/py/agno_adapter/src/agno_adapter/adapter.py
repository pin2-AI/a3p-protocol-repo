# from uap import UAPEvent
# class AgnoAdapter:
#     def __init__(self, agno_agent):
#         self.agent = agno_agent
#         self._callback = None

#     def on_event(self, cb):
#         self._callback = cb

#     async def send(self, event):
#         resp = UAPEvent(
#             type="agent",
#             name="response",
#             payload={"content": "AgnoAdapter placeholder"}
#         )
#         if self._callback:
#             await self._callback(resp)

import asyncio
from typing import Optional, Callable, Awaitable, Any
from uap.models import UAPEvent
from agno.agent import Agent
from agno.os import AgentOS
# try:
#     from agno.agent import Agent
#     from agno.os import AgentOS
# except ImportError:
#     raise RuntimeError("Agno not installed. Please: pip install agno")


class AgnoAdapter:
    """
    UAP Adapter for Agno:
    - Supports single Agent
    - Supports AgentOS (multi-agent) via optional config
    - Performs blocking model execution in thread executor to keep UAP async
    """

    def __init__(
        self,
        agent: Optional[Agent] = None,
        agent_os: Optional[AgentOS] = None,
        agent_name: Optional[str] = None,
    ):
        if agent is None and agent_os is None:
            raise ValueError("Provide either `agent` or `agent_os` instance.")

        self.agent = agent
        self.agent_os = agent_os
        self.agent_name = agent_name or (agent.name if agent else "agno-agent")

        self._cb: Optional[Callable[[UAPEvent], Awaitable[None]]] = None

    def on_event(self, cb: Callable[[UAPEvent], Awaitable[None]]):
        """Registers the callback invoked when Agno returns a response."""
        self._cb = cb

    async def send(self, event: UAPEvent):
        """Executes Agno chain and returns wrapped UAPEvent response."""
        text_in = ""
        if event.payload:
            text_in = event.payload.get("prompt") or event.payload.get("text") or str(event.payload)

        loop = asyncio.get_event_loop()
        try:
            if self.agent:
                # Agent.step() is blocking — put into executor
                result = await loop.run_in_executor(None, lambda: self.agent.run(text_in))
            elif self.agent_os:
                # AgentOS handle — find agent and execute
                result = await loop.run_in_executor(
                    None,
                    lambda: self.agent_os.run(self.agent_name, text_in)
                )
            else:
                raise RuntimeError("No agent or agent_os configured")

            # Extract text — Agno objects may return structured responses
            content = result.content

        except Exception as e:
            content = f"[AgnoAdapter error] {e}"

        reply = UAPEvent(
            type="agent",
            name="agno_response",
            payload={"content": content},
            routing={"from": "agno", "to": event.routing.from_ if event.routing else None},
        )

        if self._cb:
            result = self._cb(reply)
            if asyncio.iscoroutine(result):
                await result

# from uap import UAPEvent
# class AutogenAdapter:
#     def __init__(self, agent):
#         self.agent = agent
#         self._callback = None

#     def on_event(self, cb):
#         self._callback = cb

#     async def send(self, event):
#         resp = UAPEvent(
#             type="agent",
#             name="response",
#             payload={"content": "AutogenAdapter placeholder"}
#         )
#         if self._callback:
#             await self._callback(resp)

# import asyncio
# from typing import Optional, Callable, Awaitable, Any
# from uap.models import UAPEvent

# try:
#     # Autogen 0.x style
#     from autogen import AssistantAgent, UserProxyAgent
# except ImportError:
#     raise RuntimeError("Autogen not installed. Run: pip install autogen")


# class AutogenAdapter:
#     """
#     Supports sending user prompts to Autogen AssistantAgent
#     and receiving responses back as UAP events.
#     """

#     def __init__(
#         self,
#         assistant: AssistantAgent,
#         user_proxy: Optional[UserProxyAgent] = None,
#         agent_name: str = "autogen-agent"
#     ):
#         self.assistant = assistant
#         self.user_proxy = user_proxy or UserProxyAgent(name="proxy")
#         self.agent_name = agent_name

#         self._cb: Optional[Callable[[UAPEvent], Awaitable[None]]] = None

#     def on_event(self, cb: Callable[[UAPEvent], Awaitable[None]]):
#         """Register callback to send responses back into UAP."""
#         self._cb = cb

#     async def send(self, event: UAPEvent):
#         """Sends prompt to Autogen agent, wraps result into UAP event."""
#         prompt = ""
#         if event.payload:
#             prompt = (
#                 event.payload.get("prompt")
#                 or event.payload.get("text")
#                 or str(event.payload)
#             )

#         loop = asyncio.get_event_loop()
#         try:
#             # run blocking generate_reply in executor
#             result = await loop.run_in_executor(
#                 None,
#                 lambda: self.assistant.generate_reply(messages=[{"content": prompt}])
#             )

#             # Extract text result
#             if isinstance(result, dict) and "content" in result:
#                 content = result["content"]
#             else:
#                 content = str(result)

#         except Exception as e:
#             content = f"[AutogenAdapter error] {e}"

#         reply = UAPEvent(
#             type="agent",
#             name="autogen_response",
#             payload={"content": content},
#             routing={"from": "autogen", "to": event.routing.from_ if event.routing else None},
#         )

#         if self._cb:
#             result = self._cb(reply)
#             if asyncio.iscoroutine(result):
#                 await result

import asyncio
from typing import Optional, Callable, Awaitable, Any
from uap.models import UAPEvent

try:
    from autogen import AssistantAgent, UserProxyAgent
except ImportError:
    raise RuntimeError("Autogen not installed. Run: pip install autogen")


def detect_provider(api_key: str):
    if api_key.startswith("AIza"):
        return "google"
    if api_key.startswith("sk-ant"):
        return "anthropic"
    if api_key.startswith("sk-"):
        return "openai"
    return "unknown"


def convert_gemini_config(model: str, api_key: str):
    mapping = {
        "gemini-2.5-flash": "gpt-4.1-mini",
        "gemini-1.5-flash": "gpt-4.1-mini",
        "gemini-1.5-pro": "gpt-4.1",
        "gemini-pro": "gpt-4.1-mini",
    }
    converted_model = mapping.get(model, "gpt-4.1-mini")

    return {
        "model": converted_model,
        "api_key": api_key,
        "api_type": "openai",
        "api_base": "https://generativelanguage.googleapis.com/v1beta/openai/"
    }


class AutogenAdapter:
    def __init__(
        self,
        agent_name: str,
        llm_model: str,
        api_key: str
    ):
        provider = detect_provider(api_key)

        if provider == "google":
            config_item = convert_gemini_config(llm_model, api_key)
        else:
            config_item = {"model": llm_model, "api_key": api_key}

        self.assistant = AssistantAgent(
            name=agent_name,
            llm_config={"config_list":[config_item]}
        )

        self._callback: Optional[Callable[[UAPEvent], Awaitable[None]]] = None

    def on_event(self, cb: Callable[[UAPEvent], Awaitable[None]]):
        self._callback = cb

    async def send(self, event: UAPEvent):
        prompt = event.payload.get("prompt", "")
        loop = asyncio.get_event_loop()

        try:
            result = await loop.run_in_executor(
                None, lambda: self.assistant.generate_reply(
                    messages=[{"content": prompt}]
                )
            )

            content = result.get("content", str(result))
        except Exception as e:
            content = f"[AutogenAdapter Error] {e}"

        reply = UAPEvent(
            type="agent",
            name="autogen_response",
            payload={"content": content},
            routing={"from": "autogen", "to": event.routing.from_}
        )

        if self._callback:
            result = self._callback(reply)
            if asyncio.iscoroutine(result):
                await result

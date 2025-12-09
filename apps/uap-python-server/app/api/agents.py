# apps/uap-python-server/app/api/agents.py
from fastapi import APIRouter, HTTPException
from ..models.schemas import UAPEvent
from typing import Callable, Dict, Any

router = APIRouter(prefix="/agents", tags=["agents"])

_AGENT_REGISTRY: Dict[str, Callable[[UAPEvent], UAPEvent]] = {}


def register_agent(agent_id: str):
    def _decorator(fn):
        _AGENT_REGISTRY[agent_id] = fn
        return fn
    return _decorator


@router.post("/{agent_id}/message", response_model=UAPEvent)
async def send_message(agent_id: str, event: UAPEvent):
    """
    Deliver a UAPEvent to the given agent_id.
    Agent handler returns a UAPEvent (response).
    """
    handler = _AGENT_REGISTRY.get(agent_id)
    if not handler:
        raise HTTPException(status_code=404, detail=f"Agent '{agent_id}' not found")
    # allow agent to be async or sync
    resp = handler(event)
    if callable(getattr(resp, "__await__", None)):
        resp = await resp  # await coroutine if necessary
    return resp


# Example agent: simple assistant
@register_agent("assistant")
def assistant_agent(event: UAPEvent) -> UAPEvent:
    content = (event.payload or {}).get("content", "")
    reply_text = f"Assistant received: {content}"
    return UAPEvent(
        type="agent",
        name="response",
        payload={"content": reply_text},
        routing={"from": "assistant", "to": event.routing.from_ if event.routing else None}
    )

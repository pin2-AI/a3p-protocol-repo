# apps/uap-python-server/app/api/tools.py
from fastapi import APIRouter, HTTPException
from ..models.schemas import UAPEvent
from typing import Dict, Any

router = APIRouter(prefix="/tools", tags=["tools"])

# Simple in-memory tool registry
_TOOL_REGISTRY: Dict[str, callable] = {}


def register_tool(name: str):
    def _decorator(fn):
        _TOOL_REGISTRY[name] = fn
        return fn
    return _decorator


@router.post("/{tool_name}/call", response_model=UAPEvent)
async def call_tool(tool_name: str, event: UAPEvent):
    """
    Call a tool by name. Expects a UAPEvent with payload for the tool.
    Returns a UAPEvent of type 'tool.result'
    """
    tool = _TOOL_REGISTRY.get(tool_name)
    if not tool:
        raise HTTPException(status_code=404, detail=f"Tool '{tool_name}' not found")

    result = await tool(event.payload or {})
    response_event = UAPEvent(
        type="tool",
        name=tool_name,
        payload={"result": result},
        routing={"from": "tool/" + tool_name, "to": event.routing.from_ if event.routing else None},
    )
    return response_event


# Example tool: echo/search stub
@register_tool("echo")
async def _echo_tool(payload: Dict[str, Any]):
    # trivial example: return payload back
    return {"echo": payload}


@register_tool("search")
async def _search_tool(payload: Dict[str, Any]):
    q = payload.get("query", "")
    # stub: return fake results
    return {"items": [f"result for '{q}' (A)", f"result for '{q}' (B)"]}

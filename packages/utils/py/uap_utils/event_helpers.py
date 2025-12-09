# packages/utils/py/uap_utils/event_helpers.py

from typing import Optional, Dict, Any
from uuid import uuid4
from datetime import datetime

from uap import UAPEvent


def create_event(
    type: str,
    name: Optional[str] = None,
    payload: Optional[Dict[str, Any]] = None,
    routing: Optional[Dict[str, str]] = None
) -> UAPEvent:
    return UAPEvent(
        id=str(uuid4()),
        type=type,
        name=name,
        payload=payload or {},
        timestamp=datetime.utcnow().isoformat(),
        routing=routing,
    )


def clone_event(event: UAPEvent) -> UAPEvent:
    return UAPEvent(**event.model_dump())


def with_routing(event: UAPEvent, routing: Dict[str, Optional[str]]) -> UAPEvent:
    data = event.model_dump()
    data["routing"] = {
        "from": routing.get("from") or event.routing.from_ if event.routing else None,
        "to": routing.get("to") or event.routing.to if event.routing else None
    }
    return UAPEvent(**data)


def is_agent_event(event: UAPEvent) -> bool:
    return event.type == "agent"


def is_tool_event(event: UAPEvent) -> bool:
    return event.type == "tool"


def is_ui_event(event: UAPEvent) -> bool:
    return event.type == "ui"


def is_system_event(event: UAPEvent) -> bool:
    return event.type == "system"

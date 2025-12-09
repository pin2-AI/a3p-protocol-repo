# apps/uap-python-server/app/models/schemas.py
from __future__ import annotations
from typing import Any, Dict, Optional
from pydantic import BaseModel, Field
from datetime import datetime
from uuid import uuid4


class Routing(BaseModel):
    from_: Optional[str] = Field(None, alias="from")
    to: Optional[str]


class UAPEvent(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid4()))
    type: str  # "agent" | "tool" | "ui" | "system"
    name: Optional[str] = None
    payload: Optional[Dict[str, Any]] = {}
    timestamp: datetime = Field(default_factory=datetime.utcnow)
    routing: Optional[Routing] = None

    class Config:
        allow_population_by_field_name = True
        schema_extra = {
            "example": {
                "type": "agent",
                "name": "message",
                "payload": {"content": "Hello from Python UI"},
                "routing": {"from": "python-ui", "to": "assistant"}
            }
        }

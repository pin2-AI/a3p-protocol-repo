# packages/sdk-py/uap/models.py

from __future__ import annotations
from typing import Optional, Dict, Any
from pydantic import BaseModel, Field
from uuid import uuid4
from datetime import datetime


class Routing(BaseModel):
    from_: Optional[str] = Field(None, alias="from")
    to: Optional[str] = None

    class Config:
        allow_population_by_field_name = True


class UAPEvent(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid4()))
    type: str  # "agent" | "tool" | "ui" | "system"
    name: Optional[str] = None
    payload: Optional[Dict[str, Any]] = None
    timestamp: str = Field(default_factory=lambda: datetime.utcnow().isoformat())
    routing: Optional[Routing] = None

    class Config:
        allow_population_by_field_name = True

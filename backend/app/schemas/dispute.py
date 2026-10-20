import uuid
from datetime import datetime
from typing import Optional

from pydantic import BaseModel, ConfigDict, Field

from app.models.dispute import DisputeReason, DisputeStatus


class DisputeBase(BaseModel):
    booking_id: uuid.UUID
    reason: DisputeReason
    description: str = Field(min_length=10)


class DisputeCreate(DisputeBase):
    pass


class DisputeUpdate(BaseModel):
    status: Optional[DisputeStatus] = None
    resolution_notes: Optional[str] = None


class DisputeRead(DisputeBase):
    id: uuid.UUID
    raised_by_id: uuid.UUID
    status: DisputeStatus
    resolution_notes: Optional[str]
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)

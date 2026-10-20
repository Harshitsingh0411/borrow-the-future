import uuid
from datetime import datetime
from typing import Optional

from pydantic import BaseModel, ConfigDict, Field


class ReviewBase(BaseModel):
    booking_id: uuid.UUID
    reviewed_user_id: uuid.UUID
    rating: int = Field(ge=1, le=5, description="Rating from 1 to 5 stars")
    comment: Optional[str] = None


class ReviewCreate(ReviewBase):
    pass


class ReviewRead(ReviewBase):
    id: uuid.UUID
    reviewer_id: uuid.UUID
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)

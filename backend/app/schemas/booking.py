import uuid
from datetime import datetime
from decimal import Decimal
from typing import Optional

from pydantic import BaseModel, ConfigDict, Field, model_validator

from app.models.booking import BookingStatus


class BookingBase(BaseModel):
    item_id: uuid.UUID
    start_date: datetime
    end_date: datetime


class BookingCreate(BookingBase):
    @model_validator(mode="after")
    def validate_dates(self) -> "BookingCreate":
        if self.end_date <= self.start_date:
            raise ValueError("end_date must be strictly after start_date")
        return self


class BookingStatusUpdate(BaseModel):
    status: BookingStatus


class BookingRead(BookingBase):
    id: uuid.UUID
    borrower_id: uuid.UUID
    owner_id: uuid.UUID
    daily_rate: Decimal
    rental_fee: Decimal
    security_deposit: Decimal
    service_fee: Decimal
    total_amount: Decimal
    status: BookingStatus
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)

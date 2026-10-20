import uuid
from datetime import datetime
from decimal import Decimal
from typing import List, Optional

from pydantic import BaseModel, ConfigDict, Field

from app.models.item import ItemAvailabilityStatus, ItemCondition


class ItemImageBase(BaseModel):
    image_url: str = Field(max_length=1000)
    display_order: int = Field(default=0, ge=0)


class ItemImageCreate(ItemImageBase):
    pass


class ItemImageRead(ItemImageBase):
    id: uuid.UUID
    item_id: uuid.UUID
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)


class ItemBase(BaseModel):
    title: str = Field(min_length=3, max_length=200)
    description: str = Field(min_length=10)
    category: str = Field(min_length=2, max_length=100)
    condition: ItemCondition
    daily_price: Decimal = Field(gt=Decimal("0.00"), decimal_places=2)
    security_deposit: Decimal = Field(default=Decimal("0.00"), ge=Decimal("0.00"), decimal_places=2)
    location: str = Field(min_length=2, max_length=255)


class ItemCreate(ItemBase):
    image_urls: Optional[List[str]] = Field(default_factory=list)


class ItemUpdate(BaseModel):
    title: Optional[str] = Field(default=None, min_length=3, max_length=200)
    description: Optional[str] = Field(default=None, min_length=10)
    category: Optional[str] = Field(default=None, min_length=2, max_length=100)
    condition: Optional[ItemCondition] = None
    daily_price: Optional[Decimal] = Field(default=None, gt=Decimal("0.00"), decimal_places=2)
    security_deposit: Optional[Decimal] = Field(default=None, ge=Decimal("0.00"), decimal_places=2)
    location: Optional[str] = Field(default=None, min_length=2, max_length=255)
    availability_status: Optional[ItemAvailabilityStatus] = None


class ItemRead(ItemBase):
    id: uuid.UUID
    owner_id: uuid.UUID
    availability_status: ItemAvailabilityStatus
    created_at: datetime
    updated_at: datetime
    images: List[ItemImageRead] = Field(default_factory=list)

    model_config = ConfigDict(from_attributes=True)

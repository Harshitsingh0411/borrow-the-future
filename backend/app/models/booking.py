import enum
import uuid
from datetime import datetime
from decimal import Decimal
from typing import TYPE_CHECKING, List

from sqlalchemy import (
    CheckConstraint,
    DateTime,
    Enum,
    ForeignKey,
    Index,
    Numeric,
    func,
    text,
)
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.core.database import Base

if TYPE_CHECKING:
    from app.models.dispute import Dispute
    from app.models.item import Item
    from app.models.review import Review
    from app.models.user import User


class BookingStatus(str, enum.Enum):
    PENDING = "PENDING"        # Requested by borrower; awaiting owner approval
    CONFIRMED = "CONFIRMED"    # Approved by owner; funds/deposit authorized
    ACTIVE = "ACTIVE"          # Item handed over; rental in progress
    COMPLETED = "COMPLETED"    # Returned, inspected, and concluded
    CANCELLED = "CANCELLED"    # Cancelled prior to pickup
    DISPUTED = "DISPUTED"      # Formal dispute raised


class Booking(Base):
    """
    Booking model representing an item rental reservation.

    Overlapping Booking Strategy:
    -----------------------------
    1. Database-level (Authoritative):
       PostgreSQL EXCLUDE constraint with GiST:
           EXCLUDE USING gist (
               item_id WITH =,
               tstzrange(start_date, end_date, '[)') WITH &&
           ) WHERE (status IN ('CONFIRMED', 'ACTIVE'))
       Requires the PostgreSQL 'btree_gist' extension (`CREATE EXTENSION IF NOT EXISTS btree_gist;`).
       This is the only 100% race-condition-free guarantee at the storage layer.

    2. Application-level (Concurrency Isolation):
       Note: `SELECT ... FROM bookings ... FOR UPDATE` cannot lock rows that do not yet exist
       (phantom records). Therefore, application-level isolation must lock the PARENT ITEM row:
           `SELECT id FROM items WHERE id = :item_id FOR UPDATE;`
       Locking the existing Item row serializes all concurrent reservation attempts for that item,
       allowing safe inspection of overlapping date ranges before inserting or confirming a booking.
    """

    __tablename__ = "bookings"
    __table_args__ = (
        CheckConstraint("end_date > start_date", name="ck_bookings_end_after_start"),
        CheckConstraint("borrower_id != owner_id", name="ck_bookings_borrower_not_owner"),
        CheckConstraint("daily_rate >= 0", name="ck_bookings_daily_rate_non_negative"),
        CheckConstraint("rental_fee >= 0", name="ck_bookings_rental_fee_non_negative"),
        CheckConstraint("security_deposit >= 0", name="ck_bookings_security_deposit_non_negative"),
        CheckConstraint("service_fee >= 0", name="ck_bookings_service_fee_non_negative"),
        CheckConstraint("total_amount >= 0", name="ck_bookings_total_amount_non_negative"),
        Index("ix_bookings_item_dates", "item_id", "start_date", "end_date"),
        Index("ix_bookings_status_dates", "status", "start_date", "end_date"),
    )

    id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True),
        primary_key=True,
        default=uuid.uuid4,
        server_default=text("gen_random_uuid()"),
    )
    item_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True),
        ForeignKey("items.id", ondelete="RESTRICT"),
        index=True,
        nullable=False,
    )
    borrower_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True),
        ForeignKey("users.id", ondelete="RESTRICT"),
        index=True,
        nullable=False,
    )
    owner_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True),
        ForeignKey("users.id", ondelete="RESTRICT"),
        index=True,
        nullable=False,
    )
    start_date: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        nullable=False,
    )
    end_date: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        nullable=False,
    )

    # Pricing breakdown
    daily_rate: Mapped[Decimal] = mapped_column(
        Numeric(10, 2),
        nullable=False,
    )
    rental_fee: Mapped[Decimal] = mapped_column(
        Numeric(10, 2),
        nullable=False,
    )
    security_deposit: Mapped[Decimal] = mapped_column(
        Numeric(10, 2),
        default=Decimal("0.00"),
        nullable=False,
    )
    service_fee: Mapped[Decimal] = mapped_column(
        Numeric(10, 2),
        default=Decimal("0.00"),
        nullable=False,
    )
    total_amount: Mapped[Decimal] = mapped_column(
        Numeric(10, 2),
        nullable=False,
    )

    status: Mapped[BookingStatus] = mapped_column(
        Enum(BookingStatus, native_enum=False, length=20),
        default=BookingStatus.PENDING,
        index=True,
        nullable=False,
    )
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        server_default=func.now(),
        nullable=False,
    )
    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        server_default=func.now(),
        onupdate=func.now(),
        nullable=False,
    )

    # Relationships
    item: Mapped["Item"] = relationship(
        "Item",
        back_populates="bookings",
    )
    borrower: Mapped["User"] = relationship(
        "User",
        foreign_keys=[borrower_id],
        back_populates="borrowed_bookings",
    )
    owner: Mapped["User"] = relationship(
        "User",
        foreign_keys=[owner_id],
        back_populates="owner_bookings",
    )
    reviews: Mapped[List["Review"]] = relationship(
        "Review",
        back_populates="booking",
        cascade="all, delete-orphan",
    )
    disputes: Mapped[List["Dispute"]] = relationship(
        "Dispute",
        back_populates="booking",
        cascade="all, delete-orphan",
    )

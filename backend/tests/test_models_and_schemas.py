import uuid
from datetime import datetime, timedelta, timezone
from decimal import Decimal

import pytest
from pydantic import ValidationError

from app.models import (
    Base,
    Booking,
    BookingStatus,
    Dispute,
    Item,
    ItemAvailabilityStatus,
    ItemCondition,
    ItemImage,
    Review,
    User,
    UserRole,
    UserStatus,
)
from app.schemas.booking import BookingCreate
from app.schemas.item import ItemCreate
from app.schemas.review import ReviewCreate
from app.schemas.user import UserRead


def test_metadata_contains_all_six_tables():
    """Verify all 6 core tables are registered in SQLAlchemy Base.metadata."""
    expected_tables = {"users", "items", "item_images", "bookings", "reviews", "disputes"}
    actual_tables = set(Base.metadata.tables.keys())
    assert expected_tables.issubset(actual_tables)
    assert len(expected_tables) == 6


def test_check_constraints_present_in_metadata():
    """Verify key business rule check constraints exist on tables."""
    # Bookings constraints
    booking_table = Base.metadata.tables["bookings"]
    booking_ck_names = {ck.name for ck in booking_table.constraints if ck.name and ck.name.startswith("ck_")}
    assert "ck_bookings_end_after_start" in booking_ck_names
    assert "ck_bookings_borrower_not_owner" in booking_ck_names
    assert "ck_bookings_daily_rate_non_negative" in booking_ck_names

    # Reviews constraints
    review_table = Base.metadata.tables["reviews"]
    review_ck_names = {ck.name for ck in review_table.constraints if ck.name and ck.name.startswith("ck_")}
    assert "ck_reviews_rating_range_1_to_5" in review_ck_names
    assert "ck_reviews_no_self_review" in review_ck_names

    # Items constraints
    item_table = Base.metadata.tables["items"]
    item_ck_names = {ck.name for ck in item_table.constraints if ck.name and ck.name.startswith("ck_")}
    assert "ck_items_daily_price_non_negative" in item_ck_names
    assert "ck_items_security_deposit_non_negative" in item_ck_names


def test_password_never_exposed_in_user_read_schema():
    """Ensure UserRead schema omits password and hashed_password fields."""
    user = User(
        id=uuid.uuid4(),
        email="borrower@example.com",
        full_name="Borrower Test",
        hashed_password="argon2id$v=19$m=65536,t=3,p=4$secret_hash",
        role=UserRole.MEMBER,
        status=UserStatus.ACTIVE,
        created_at=datetime.now(timezone.utc),
        updated_at=datetime.now(timezone.utc),
    )
    user_read = UserRead.model_validate(user)
    data = user_read.model_dump()

    assert "password" not in data
    assert "hashed_password" not in data
    assert data["email"] == "borrower@example.com"
    assert data["role"] == UserRole.MEMBER


def test_booking_schema_validates_dates():
    """BookingCreate schema must reject end_date on or before start_date."""
    now = datetime.now(timezone.utc)
    item_id = uuid.uuid4()

    # Valid booking
    valid_booking = BookingCreate(
        item_id=item_id,
        start_date=now,
        end_date=now + timedelta(days=2),
    )
    assert valid_booking.end_date > valid_booking.start_date

    # Invalid: end_date before start_date
    with pytest.raises(ValidationError) as exc_info:
        BookingCreate(
            item_id=item_id,
            start_date=now,
            end_date=now - timedelta(days=1),
        )
    assert "end_date must be strictly after start_date" in str(exc_info.value)

    # Invalid: end_date equal to start_date
    with pytest.raises(ValidationError):
        BookingCreate(
            item_id=item_id,
            start_date=now,
            end_date=now,
        )


def test_review_schema_validates_rating():
    """ReviewCreate schema must enforce rating between 1 and 5."""
    booking_id = uuid.uuid4()
    reviewed_id = uuid.uuid4()

    # Valid rating 5
    valid_review = ReviewCreate(
        booking_id=booking_id,
        reviewed_user_id=reviewed_id,
        rating=5,
        comment="Great item!",
    )
    assert valid_review.rating == 5

    # Invalid rating 0
    with pytest.raises(ValidationError):
        ReviewCreate(
            booking_id=booking_id,
            reviewed_user_id=reviewed_id,
            rating=0,
        )

    # Invalid rating 6
    with pytest.raises(ValidationError):
        ReviewCreate(
            booking_id=booking_id,
            reviewed_user_id=reviewed_id,
            rating=6,
        )


def test_item_schema_validates_price():
    """ItemCreate schema must require positive daily price."""
    # Valid item
    item = ItemCreate(
        title="Cordless Drill",
        description="High powered drill with battery and bits.",
        category="Tools",
        condition=ItemCondition.GOOD,
        daily_price=Decimal("15.00"),
        location="Downtown",
    )
    assert item.daily_price == Decimal("15.00")

    # Invalid daily price <= 0
    with pytest.raises(ValidationError):
        ItemCreate(
            title="Cordless Drill",
            description="High powered drill with battery and bits.",
            category="Tools",
            condition=ItemCondition.GOOD,
            daily_price=Decimal("0.00"),
            location="Downtown",
        )

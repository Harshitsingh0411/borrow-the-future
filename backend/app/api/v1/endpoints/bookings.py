
from datetime import datetime, timezone
from decimal import Decimal
from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.api.v1.endpoints.auth import get_current_user
from app.core.database import get_db
from app.models.booking import Booking, BookingStatus
from app.models.item import Item, ItemAvailabilityStatus
from app.models.user import User
from app.schemas.booking import BookingCreate, BookingRead, BookingStatusUpdate

router = APIRouter()


@router.post(
    "/",
    response_model=BookingRead,
    status_code=status.HTTP_201_CREATED,
)
async def create_booking(
    booking_in: BookingCreate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    result = await db.execute(
        select(Item)
        .where(Item.id == booking_in.item_id)
        .with_for_update()
    )
    item = result.scalar_one_or_none()

    if item is None:
        raise HTTPException(status_code=404, detail="Item not found")

    if item.owner_id == current_user.id:
        raise HTTPException(
            status_code=400,
            detail="You cannot book your own item",
        )

    if item.availability_status != ItemAvailabilityStatus.AVAILABLE:
        raise HTTPException(
            status_code=409,
            detail="Item is not available for booking",
        )

    start_date = booking_in.start_date
    end_date = booking_in.end_date

    if start_date.tzinfo is None or end_date.tzinfo is None:
        raise HTTPException(
            status_code=422,
            detail="Dates must include a timezone, for example +00:00",
        )

    if start_date <= datetime.now(timezone.utc):
        raise HTTPException(
            status_code=422,
            detail="Booking start date must be in the future",
        )

    overlap_result = await db.execute(
        select(Booking.id).where(
            Booking.item_id == item.id,
            Booking.status.in_(
                [BookingStatus.CONFIRMED, BookingStatus.ACTIVE]
            ),
            Booking.start_date < end_date,
            Booking.end_date > start_date,
        )
    )

    if overlap_result.first():
        raise HTTPException(
            status_code=409,
            detail="Item is already booked for these dates",
        )

    days = (end_date.date() - start_date.date()).days
    if days < 1:
        days = 1

    daily_rate = item.daily_price
    rental_fee = daily_rate * days
    security_deposit = item.security_deposit
    service_fee = (rental_fee * Decimal("0.05")).quantize(
        Decimal("0.01")
    )
    total_amount = rental_fee + security_deposit + service_fee

    booking = Booking(
        item_id=item.id,
        borrower_id=current_user.id,
        owner_id=item.owner_id,
        start_date=start_date,
        end_date=end_date,
        daily_rate=daily_rate,
        rental_fee=rental_fee,
        security_deposit=security_deposit,
        service_fee=service_fee,
        total_amount=total_amount,
        status=BookingStatus.PENDING,
    )

    db.add(booking)
    await db.commit()
    await db.refresh(booking)

    return booking


@router.get("/", response_model=list[BookingRead])
async def list_my_bookings(
    booking_status: BookingStatus | None = Query(default=None, alias="status"),
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    query = select(Booking).where(
        (Booking.borrower_id == current_user.id)
        | (Booking.owner_id == current_user.id)
    )

    if booking_status is not None:
        query = query.where(Booking.status == booking_status)

    result = await db.execute(
        query.order_by(Booking.created_at.desc())
    )
    return result.scalars().all()


@router.patch("/{booking_id}/status", response_model=BookingRead)
async def update_booking_status(
    booking_id: UUID,
    status_in: BookingStatusUpdate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    result = await db.execute(
        select(Booking).where(Booking.id == booking_id).with_for_update()
    )
    booking = result.scalar_one_or_none()

    if booking is None:
        raise HTTPException(status_code=404, detail="Booking not found")

    new_status = status_in.status

    if current_user.id == booking.owner_id:
        allowed = {
            BookingStatus.PENDING: {BookingStatus.CONFIRMED, BookingStatus.CANCELLED},
        }
    elif current_user.id == booking.borrower_id:
        allowed = {
            BookingStatus.PENDING: {BookingStatus.CANCELLED},
            BookingStatus.CONFIRMED: {BookingStatus.CANCELLED},
            BookingStatus.ACTIVE: {BookingStatus.DISPUTED},
        }
    else:
        raise HTTPException(status_code=403, detail="Not authorized")

    permitted = allowed.get(booking.status, set())
    if new_status not in permitted:
        raise HTTPException(
            status_code=400,
            detail=f"Cannot change booking status from {booking.status.value} to {new_status.value}",
        )

    booking.status = new_status
    await db.commit()
    await db.refresh(booking)

    return booking

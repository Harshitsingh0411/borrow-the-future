
from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.api.v1.endpoints.auth import get_current_user
from app.core.database import get_db
from app.models.booking import Booking, BookingStatus
from app.models.review import Review
from app.models.user import User
from app.schemas.review import ReviewCreate, ReviewRead

router = APIRouter()


@router.post(
    "/",
    response_model=ReviewRead,
    status_code=status.HTTP_201_CREATED,
)
async def create_review(
    review_in: ReviewCreate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    result = await db.execute(
        select(Booking).where(Booking.id == review_in.booking_id)
    )
    booking = result.scalar_one_or_none()

    if booking is None:
        raise HTTPException(status_code=404, detail="Booking not found")

    if booking.status != BookingStatus.COMPLETED:
        raise HTTPException(
            status_code=400,
            detail="Reviews can only be submitted after a booking is completed",
        )

    if current_user.id == booking.borrower_id:
        other_user_id = booking.owner_id
    elif current_user.id == booking.owner_id:
        other_user_id = booking.borrower_id
    else:
        raise HTTPException(
            status_code=403,
            detail="You are not a participant in this booking",
        )

    if review_in.reviewed_user_id != other_user_id:
        raise HTTPException(
            status_code=400,
            detail="You can only review the other participant in this booking",
        )

    existing_result = await db.execute(
        select(Review).where(
            Review.booking_id == booking.id,
            Review.reviewer_id == current_user.id,
        )
    )
    if existing_result.scalar_one_or_none():
        raise HTTPException(
            status_code=409,
            detail="You have already reviewed this booking",
        )

    review = Review(
        booking_id=booking.id,
        reviewer_id=current_user.id,
        reviewed_user_id=other_user_id,
        rating=review_in.rating,
        comment=review_in.comment,
    )

    db.add(review)
    try:
        await db.commit()
        await db.refresh(review)
    except Exception:
        await db.rollback()
        raise

    return review


@router.get("/", response_model=list[ReviewRead])
async def list_reviews(
    booking_id: UUID | None = None,
    reviewed_user_id: UUID | None = None,
    db: AsyncSession = Depends(get_db),
):
    query = select(Review).order_by(Review.created_at.desc())

    if booking_id is not None:
        query = query.where(Review.booking_id == booking_id)

    if reviewed_user_id is not None:
        query = query.where(Review.reviewed_user_id == reviewed_user_id)

    result = await db.execute(query)
    return result.scalars().all()

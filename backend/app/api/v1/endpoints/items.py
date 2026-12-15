
from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from app.api.v1.endpoints.auth import get_current_user
from app.core.database import get_db
from app.models.item import Item, ItemAvailabilityStatus
from app.models.item_image import ItemImage
from app.models.user import User
from app.schemas.item import ItemCreate, ItemRead, ItemUpdate

router = APIRouter()


@router.get("/", response_model=list[ItemRead])
async def list_items(
    category: str | None = None,
    location: str | None = None,
    limit: int = Query(default=20, ge=1, le=100),
    offset: int = Query(default=0, ge=0),
    db: AsyncSession = Depends(get_db),
):
    query = (
        select(Item)
        .options(selectinload(Item.images))
        .where(Item.availability_status == ItemAvailabilityStatus.AVAILABLE)
        .order_by(Item.created_at.desc())
    )

    if category:
        query = query.where(Item.category.ilike(f"%{category}%"))

    if location:
        query = query.where(Item.location.ilike(f"%{location}%"))

    result = await db.execute(query.offset(offset).limit(limit))
    return result.scalars().all()


@router.get("/{item_id}", response_model=ItemRead)
async def get_item(
    item_id: UUID,
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(
        select(Item)
        .options(selectinload(Item.images))
        .where(Item.id == item_id)
    )
    item = result.scalar_one_or_none()

    if item is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Item not found",
        )

    return item


@router.post(
    "/",
    response_model=ItemRead,
    status_code=status.HTTP_201_CREATED,
)
async def create_item(
    item_in: ItemCreate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    item = Item(
        owner_id=current_user.id,
        title=item_in.title,
        description=item_in.description,
        category=item_in.category,
        condition=item_in.condition,
        daily_price=item_in.daily_price,
        security_deposit=item_in.security_deposit,
        location=item_in.location,
    )

    for image_url in item_in.image_urls or []:
        item.images.append(ItemImage(image_url=image_url))

    db.add(item)
    await db.commit()

    result = await db.execute(
        select(Item)
        .options(selectinload(Item.images))
        .where(Item.id == item.id)
    )
    return result.scalar_one()


@router.patch("/{item_id}", response_model=ItemRead)
async def update_item(
    item_id: UUID,
    item_in: ItemUpdate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    result = await db.execute(
        select(Item)
        .options(selectinload(Item.images))
        .where(Item.id == item_id)
    )
    item = result.scalar_one_or_none()

    if item is None:
        raise HTTPException(status_code=404, detail="Item not found")

    if item.owner_id != current_user.id:
        raise HTTPException(
            status_code=403,
            detail="You can only update your own items",
        )

    for field, value in item_in.model_dump(exclude_unset=True).items():
        setattr(item, field, value)

    await db.commit()

    result = await db.execute(
        select(Item)
        .options(selectinload(Item.images))
        .where(Item.id == item_id)
    )
    return result.scalar_one()


@router.delete("/{item_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_item(
    item_id: UUID,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    result = await db.execute(
        select(Item).where(Item.id == item_id)
    )
    item = result.scalar_one_or_none()

    if item is None:
        raise HTTPException(status_code=404, detail="Item not found")

    if item.owner_id != current_user.id:
        raise HTTPException(
            status_code=403,
            detail="You can only delete your own items",
        )

    await db.delete(item)
    await db.commit()

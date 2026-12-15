
from fastapi import APIRouter

from app.api.v1.endpoints import auth, bookings, health, items

api_router = APIRouter()

api_router.include_router(health.router, tags=["health"])

api_router.include_router(
    auth.router,
    prefix="/auth",
    tags=["authentication"],
)

api_router.include_router(
    items.router,
    prefix="/items",
    tags=["items"],
)

api_router.include_router(
    bookings.router,
    prefix="/bookings",
    tags=["bookings"],
)

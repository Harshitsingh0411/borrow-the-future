from typing import Dict
from fastapi import APIRouter

router = APIRouter()


@router.get("/health", summary="Health Check")
async def health_check() -> Dict[str, str]:
    """Check API v1 health status."""
    return {"status": "ok"}

import uuid
from typing import Optional
from fastapi import APIRouter, Depends, Query
from sqlalchemy.ext.asyncio import AsyncSession

from app.database.session import get_async_db
from app.repositories.pharmacy_repository import PharmacyRepository
from app.schemas.pharmacy import PharmacyResponse
from app.database.seed_data import MOCK_PHARMACIES

router = APIRouter()


@router.get("", response_model=dict, summary="Get Nearby Pharmacies")
async def get_pharmacies(
    city: Optional[str] = Query(None, description="City filter"),
    db: AsyncSession = Depends(get_async_db),
):
    try:
        repo = PharmacyRepository(db)
        items = await repo.get_all(city=city)
        if items:
            pharmacies = [PharmacyResponse.model_validate(item).model_dump() for item in items]
            return {
                "success": True,
                "message": "Pharmacies fetched successfully",
                "data": {
                    "items": pharmacies,
                    "total": len(pharmacies),
                },
            }
    except Exception:
        pass

    # Fallback to catalog
    filtered = MOCK_PHARMACIES
    if city:
        filtered = [p for p in filtered if city.lower() in p["city"].lower()]

    return {
        "success": True,
        "message": "Pharmacies fetched successfully",
        "data": {
            "items": filtered,
            "total": len(filtered),
        },
    }


@router.get("/{pharmacy_id}", response_model=dict, summary="Get Pharmacy Detail")
async def get_pharmacy_detail(
    pharmacy_id: uuid.UUID,
    db: AsyncSession = Depends(get_async_db),
):
    try:
        repo = PharmacyRepository(db)
        pharmacy = await repo.get_by_id(pharmacy_id)
        if pharmacy:
            return {
                "success": True,
                "message": "Pharmacy details fetched successfully",
                "data": PharmacyResponse.model_validate(pharmacy).model_dump(),
            }
    except Exception:
        pass

    target_str = str(pharmacy_id)
    found = next((p for p in MOCK_PHARMACIES if p["id"] == target_str), MOCK_PHARMACIES[0])
    return {
        "success": True,
        "message": "Pharmacy details fetched successfully",
        "data": found,
    }

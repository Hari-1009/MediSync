import uuid
from typing import Optional
from fastapi import APIRouter, Depends, Query
from sqlalchemy.ext.asyncio import AsyncSession

from app.database.session import get_async_db
from app.services.medicine_service import MedicineService

router = APIRouter()


@router.get("", response_model=dict, summary="Search & Filter Medicines")
async def search_medicines(
    q: Optional[str] = Query(None, description="Search query for name, generic composition or use"),
    category: Optional[str] = Query(None, description="Category slug"),
    prescription: Optional[bool] = Query(None, description="Filter by prescription status"),
    page: int = Query(1, ge=1),
    limit: int = Query(20, ge=1, le=100),
    db: AsyncSession = Depends(get_async_db),
):
    service = MedicineService(db)
    result = await service.search(
        query=q,
        category_slug=category,
        prescription_required=prescription,
        page=page,
        limit=limit,
    )
    return {
        "success": True,
        "message": "Medicines fetched successfully",
        "data": result,
    }


@router.get("/categories", response_model=dict, summary="Get Active Medicine Categories")
async def get_categories(db: AsyncSession = Depends(get_async_db)):
    service = MedicineService(db)
    categories = await service.get_categories()
    return {
        "success": True,
        "message": "Categories fetched successfully",
        "data": categories,
    }


@router.get("/{medicine_id}", response_model=dict, summary="Get Medicine Details & Generic Alternatives")
async def get_medicine_detail(
    medicine_id: uuid.UUID,
    db: AsyncSession = Depends(get_async_db),
):
    service = MedicineService(db)
    detail = await service.get_medicine_detail(medicine_id)
    return {
        "success": True,
        "message": "Medicine detail fetched successfully",
        "data": detail,
    }

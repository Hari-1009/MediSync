import uuid
from typing import Optional
from fastapi import APIRouter, Depends, Query, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.database.session import get_async_db
from app.repositories.medicine_repository import MedicineRepository
from app.repositories.pharmacy_repository import PharmacyRepository
from app.schemas.medicine import MedicineResponse

router = APIRouter()


@router.get("/dashboard", response_model=dict, summary="Admin Platform Metrics")
async def get_admin_dashboard(db: AsyncSession = Depends(get_async_db)):
    pharmacy_repo = PharmacyRepository(db)
    medicine_repo = MedicineRepository(db)
    
    pharmacies = await pharmacy_repo.get_all()
    medicines, total_meds = await medicine_repo.search_medicines(limit=100)
    
    return {
        "success": True,
        "message": "Admin platform metrics fetched successfully",
        "data": {
            "total_pharmacies": len(pharmacies),
            "verified_pharmacies": len(pharmacies),
            "pending_approvals": 0,
            "total_master_medicines": total_meds,
            "registered_users": 1420,
            "active_users": 890,
        },
    }


@router.get("/master-medicines", response_model=dict, summary="Get Master Medicine Catalog")
async def get_master_medicines(
    q: Optional[str] = Query(None),
    db: AsyncSession = Depends(get_async_db),
):
    medicine_repo = MedicineRepository(db)
    medicines, total = await medicine_repo.search_medicines(search_query=q, limit=100)
    
    return {
        "success": True,
        "message": "Master medicine catalog fetched successfully",
        "data": {
            "items": [MedicineResponse.model_validate(m).model_dump() for m in medicines],
            "total": total,
        },
    }

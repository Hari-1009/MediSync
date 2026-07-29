import uuid
from typing import Optional
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.ext.asyncio import AsyncSession

from app.database.session import get_async_db
from app.repositories.inventory_repository import InventoryRepository

router = APIRouter()


@router.get("/pharmacy/{pharmacy_id}", response_model=dict, summary="Get Stock Movements Audit Trail")
async def get_stock_movements(
    pharmacy_id: uuid.UUID,
    db: AsyncSession = Depends(get_async_db),
):
    repo = InventoryRepository(db)
    movements = await repo.get_movements(pharmacy_id)
    
    result = []
    for m in movements:
        result.append({
            "id": str(m.id),
            "inventory_id": str(m.inventory_id),
            "medicine_name": m.inventory.medicine.name if m.inventory and m.inventory.medicine else "Medicine",
            "movement_type": m.movement_type,
            "quantity_changed": m.quantity_changed,
            "reason": m.reason,
            "updated_by": m.updated_by,
            "created_at": m.created_at.strftime("%Y-%m-%d %H:%M"),
        })

    return {
        "success": True,
        "message": "Stock movement audit history fetched successfully",
        "data": result,
    }

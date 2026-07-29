import uuid
from typing import Optional, List
from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.database.session import get_async_db
from app.repositories.inventory_repository import InventoryRepository
from app.repositories.medicine_repository import MedicineRepository
from app.schemas.inventory import (
    InventoryItemCreate,
    InventoryItemUpdate,
    InventoryItemResponse,
    BulkUploadRequest,
)

router = APIRouter()


@router.get("/pharmacy/{pharmacy_id}", response_model=dict, summary="Get Pharmacy Inventory")
async def get_pharmacy_inventory(
    pharmacy_id: uuid.UUID,
    db: AsyncSession = Depends(get_async_db),
):
    repo = InventoryRepository(db)
    items = await repo.get_by_pharmacy(pharmacy_id)
    serialized = [InventoryItemResponse.model_validate(item).model_dump() for item in items]
    
    total_stock = sum(i["stock_quantity"] for i in serialized)
    low_stock_count = sum(1 for i in serialized if i["stock_quantity"] < 20)
    
    return {
        "success": True,
        "message": "Pharmacy inventory fetched successfully",
        "data": {
            "items": serialized,
            "total_items": len(serialized),
            "total_stock_count": total_stock,
            "low_stock_count": low_stock_count,
        },
    }


@router.post("", response_model=dict, status_code=status.HTTP_201_CREATED, summary="Add or Update Inventory Item")
async def upsert_inventory_item(
    item_in: InventoryItemCreate,
    db: AsyncSession = Depends(get_async_db),
):
    repo = InventoryRepository(db)
    item = await repo.upsert_inventory_item(item_in)
    return {
        "success": True,
        "message": "Inventory item updated successfully",
        "data": InventoryItemResponse.model_validate(item).model_dump(),
    }


@router.put("/{inventory_id}", response_model=dict, summary="Update Inventory Stock or Price")
async def update_inventory_item(
    inventory_id: uuid.UUID,
    item_in: InventoryItemUpdate,
    db: AsyncSession = Depends(get_async_db),
):
    repo = InventoryRepository(db)
    item = await repo.get_by_id(inventory_id)
    if not item:
        raise HTTPException(status_code=404, detail="Inventory item not found")
    
    updated = await repo.update(item, item_in)
    return {
        "success": True,
        "message": "Stock updated successfully",
        "data": InventoryItemResponse.model_validate(updated).model_dump(),
    }


@router.delete("/{inventory_id}", response_model=dict, summary="Delete Inventory Item")
async def delete_inventory_item(
    inventory_id: uuid.UUID,
    db: AsyncSession = Depends(get_async_db),
):
    repo = InventoryRepository(db)
    item = await repo.get_by_id(inventory_id)
    if not item:
        raise HTTPException(status_code=404, detail="Inventory item not found")
    
    await repo.delete(item)
    return {
        "success": True,
        "message": "Item deleted from pharmacy inventory",
        "data": {"id": str(inventory_id)},
    }


@router.post("/bulk-upload", response_model=dict, summary="Bulk Upload Pharmacy Inventory")
async def bulk_upload_inventory(
    req: BulkUploadRequest,
    db: AsyncSession = Depends(get_async_db),
):
    inv_repo = InventoryRepository(db)
    med_repo = MedicineRepository(db)
    
    processed_count = 0
    for item in req.items:
        # Search for matching medicine in DB
        meds, _ = await med_repo.search_medicines(search_query=item.medicine_name, limit=1)
        if meds:
            med_id = meds[0].id
            await inv_repo.upsert_inventory_item(
                InventoryItemCreate(
                    pharmacy_id=req.pharmacy_id,
                    medicine_id=med_id,
                    stock_quantity=item.stock_quantity,
                    price=item.price,
                    discount_percentage=item.discount_percentage,
                    is_available=item.is_available,
                    expiry_date=item.expiry_date,
                )
            )
            processed_count += 1
            
    return {
        "success": True,
        "message": f"Successfully bulk uploaded {processed_count} inventory records into PostgreSQL",
        "data": {
            "pharmacy_id": str(req.pharmacy_id),
            "processed_count": processed_count,
        },
    }

import uuid
from typing import List, Optional
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from sqlalchemy.orm import selectinload

from app.models.inventory import PharmacyInventory, StockMovement
from app.models.medicine import Medicine
from app.schemas.inventory import InventoryItemCreate, InventoryItemUpdate


class InventoryRepository:
    def __init__(self, db: AsyncSession):
        self.db = db

    async def get_by_id(self, inventory_id: uuid.UUID) -> Optional[PharmacyInventory]:
        stmt = (
            select(PharmacyInventory)
            .where(PharmacyInventory.id == inventory_id)
            .options(selectinload(PharmacyInventory.medicine), selectinload(PharmacyInventory.pharmacy))
        )
        result = await self.db.execute(stmt)
        return result.scalars().first()

    async def get_by_pharmacy(self, pharmacy_id: uuid.UUID) -> List[PharmacyInventory]:
        stmt = (
            select(PharmacyInventory)
            .where(PharmacyInventory.pharmacy_id == pharmacy_id)
            .options(
                selectinload(PharmacyInventory.medicine).selectinload(Medicine.category),
                selectinload(PharmacyInventory.pharmacy),
            )
            .order_by(PharmacyInventory.updated_at.desc())
        )
        result = await self.db.execute(stmt)
        return result.scalars().all()

    async def upsert_inventory_item(self, obj_in: InventoryItemCreate) -> PharmacyInventory:
        stmt = select(PharmacyInventory).where(
            PharmacyInventory.pharmacy_id == obj_in.pharmacy_id,
            PharmacyInventory.medicine_id == obj_in.medicine_id,
        )
        res = await self.db.execute(stmt)
        item = res.scalars().first()

        status_val = "in_stock"
        if obj_in.stock_quantity == 0:
            status_val = "out_of_stock"
        elif obj_in.stock_quantity < 20:
            status_val = "low_stock"

        if item:
            old_qty = item.stock_quantity
            item.stock_quantity = obj_in.stock_quantity
            item.price = obj_in.price
            item.purchase_price = obj_in.purchase_price
            item.discount_percentage = obj_in.discount_percentage
            item.is_available = obj_in.stock_quantity > 0
            item.status = status_val
            if obj_in.batch_number:
                item.batch_number = obj_in.batch_number
            if obj_in.expiry_date:
                item.expiry_date = obj_in.expiry_date
            
            # Log movement
            diff = obj_in.stock_quantity - old_qty
            if diff != 0:
                m = StockMovement(
                    inventory_id=item.id,
                    pharmacy_id=item.pharmacy_id,
                    movement_type="IN" if diff > 0 else "OUT",
                    quantity_changed=abs(diff),
                    reason="Stock Update",
                    updated_by="Pharmacy Admin",
                )
                self.db.add(m)
        else:
            item = PharmacyInventory(
                pharmacy_id=obj_in.pharmacy_id,
                medicine_id=obj_in.medicine_id,
                sku=obj_in.sku or f"SKU-{str(obj_in.medicine_id)[:8].upper()}",
                batch_number=obj_in.batch_number or "BATCH-2026-A1",
                unit=obj_in.unit or "strip",
                stock_quantity=obj_in.stock_quantity,
                purchase_price=obj_in.purchase_price,
                price=obj_in.price,
                discount_percentage=obj_in.discount_percentage,
                is_available=obj_in.stock_quantity > 0,
                status=status_val,
                manufacturing_date=obj_in.manufacturing_date,
                expiry_date=obj_in.expiry_date,
            )
            self.db.add(item)
            await self.db.flush()

            m = StockMovement(
                inventory_id=item.id,
                pharmacy_id=item.pharmacy_id,
                movement_type="IN",
                quantity_changed=item.stock_quantity,
                reason="Initial Stock Addition",
                updated_by="Pharmacy Admin",
            )
            self.db.add(m)

        await self.db.commit()
        await self.db.refresh(item)
        return item

    async def update(self, item: PharmacyInventory, obj_in: InventoryItemUpdate) -> PharmacyInventory:
        if obj_in.stock_quantity is not None:
            diff = obj_in.stock_quantity - item.stock_quantity
            item.stock_quantity = obj_in.stock_quantity
            item.is_available = item.stock_quantity > 0
            if item.stock_quantity == 0:
                item.status = "out_of_stock"
            elif item.stock_quantity < 20:
                item.status = "low_stock"
            else:
                item.status = "in_stock"

            if diff != 0:
                m = StockMovement(
                    inventory_id=item.id,
                    pharmacy_id=item.pharmacy_id,
                    movement_type="IN" if diff > 0 else "OUT",
                    quantity_changed=abs(diff),
                    reason=obj_in.reason or "Stock Adjustment",
                    updated_by="Pharmacy Admin",
                )
                self.db.add(m)

        if obj_in.price is not None:
            item.price = obj_in.price
        if obj_in.purchase_price is not None:
            item.purchase_price = obj_in.purchase_price
        if obj_in.batch_number is not None:
            item.batch_number = obj_in.batch_number
        if obj_in.expiry_date is not None:
            item.expiry_date = obj_in.expiry_date
        if obj_in.status is not None:
            item.status = obj_in.status

        self.db.add(item)
        await self.db.commit()
        await self.db.refresh(item)
        return item

    async def delete(self, item: PharmacyInventory) -> bool:
        await self.db.delete(item)
        await self.db.commit()
        return True

    async def get_movements(self, pharmacy_id: uuid.UUID) -> List[StockMovement]:
        stmt = (
            select(StockMovement)
            .where(StockMovement.pharmacy_id == pharmacy_id)
            .options(selectinload(StockMovement.inventory).selectinload(PharmacyInventory.medicine))
            .order_by(StockMovement.created_at.desc())
            .limit(50)
        )
        res = await self.db.execute(stmt)
        return res.scalars().all()

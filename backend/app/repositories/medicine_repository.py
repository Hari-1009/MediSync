import uuid
from typing import List, Optional, Tuple
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from sqlalchemy.orm import selectinload
from sqlalchemy import or_, func

from app.models.medicine import Medicine, Category, Manufacturer


class MedicineRepository:
    def __init__(self, db: AsyncSession):
        self.db = db

    async def get_by_id(self, medicine_id: uuid.UUID) -> Optional[Medicine]:
        query = (
            select(Medicine)
            .where(Medicine.id == medicine_id)
            .options(selectinload(Medicine.category), selectinload(Medicine.manufacturer))
        )
        result = await self.db.execute(query)
        return result.scalars().first()

    async def search_medicines(
        self,
        search_query: Optional[str] = None,
        category_slug: Optional[str] = None,
        prescription_required: Optional[bool] = None,
        skip: int = 0,
        limit: int = 20,
    ) -> Tuple[List[Medicine], int]:
        stmt = (
            select(Medicine)
            .where(Medicine.is_active == True)
            .options(selectinload(Medicine.category), selectinload(Medicine.manufacturer))
        )

        if search_query:
            q = f"%{search_query.lower()}%"
            stmt = stmt.where(
                or_(
                    func.lower(Medicine.name).like(q),
                    func.lower(Medicine.generic_name).like(q),
                    func.lower(Medicine.composition).like(q),
                    func.lower(Medicine.uses).like(q),
                )
            )

        if category_slug:
            stmt = stmt.join(Medicine.category).where(Category.slug == category_slug)

        if prescription_required is not None:
            stmt = stmt.where(Medicine.is_prescription_required == prescription_required)

        # Count total
        count_stmt = select(func.count()).select_from(stmt.subquery())
        count_res = await self.db.execute(count_stmt)
        total = count_res.scalar_one()

        # Paginated results
        stmt = stmt.offset(skip).limit(limit)
        results = await self.db.execute(stmt)
        return results.scalars().all(), total

    async def get_generic_alternatives(self, medicine: Medicine) -> List[Medicine]:
        """
        Find medicines matching the same composition or generic name
        """
        stmt = (
            select(Medicine)
            .where(
                Medicine.id != medicine.id,
                Medicine.is_active == True,
                or_(
                    func.lower(Medicine.generic_name) == medicine.generic_name.lower(),
                    func.lower(Medicine.composition).like(f"%{medicine.composition.lower()[:15]}%"),
                ),
            )
            .options(selectinload(Medicine.category), selectinload(Medicine.manufacturer))
            .limit(6)
        )
        result = await self.db.execute(stmt)
        return result.scalars().all()

    async def get_all_categories(self) -> List[Category]:
        result = await self.db.execute(select(Category).where(Category.is_active == True))
        return result.scalars().all()

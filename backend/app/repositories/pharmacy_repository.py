import uuid
from typing import List, Optional
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select

from app.models.pharmacy import Pharmacy


class PharmacyRepository:
    def __init__(self, db: AsyncSession):
        self.db = db

    async def get_by_id(self, pharmacy_id: uuid.UUID) -> Optional[Pharmacy]:
        result = await self.db.execute(select(Pharmacy).where(Pharmacy.id == pharmacy_id))
        return result.scalars().first()

    async def get_all(self, city: Optional[str] = None) -> List[Pharmacy]:
        stmt = select(Pharmacy)
        if city:
            stmt = stmt.where(Pharmacy.city.ilike(f"%{city}%"))
        result = await self.db.execute(stmt)
        return result.scalars().all()

import uuid
from typing import Optional
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select

from app.models.user import User, UserRole
from app.schemas.user import UserRegister, UserUpdate
from app.core.security import get_password_hash


class UserRepository:
    def __init__(self, db: AsyncSession):
        self.db = db

    async def get_by_id(self, user_id: uuid.UUID) -> Optional[User]:
        result = await self.db.execute(select(User).where(User.id == user_id))
        return result.scalars().first()

    async def get_by_email(self, email: str) -> Optional[User]:
        result = await self.db.execute(select(User).where(User.email == email.lower()))
        return result.scalars().first()

    async def create(self, obj_in: UserRegister, role: UserRole = UserRole.CUSTOMER) -> User:
        db_user = User(
            email=obj_in.email.lower(),
            password_hash=get_password_hash(obj_in.password),
            full_name=obj_in.full_name,
            phone_number=obj_in.phone_number,
            role=role,
            is_active=True,
        )
        self.db.add(db_user)
        await self.db.commit()
        await self.db.refresh(db_user)
        return db_user

    async def update(self, user: User, obj_in: UserUpdate) -> User:
        if obj_in.full_name is not None:
            user.full_name = obj_in.full_name
        if obj_in.phone_number is not None:
            user.phone_number = obj_in.phone_number
        
        self.db.add(user)
        await self.db.commit()
        await self.db.refresh(user)
        return user

import uuid
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select

from app.database.session import get_async_db
from app.repositories.user_repository import UserRepository
from app.repositories.pharmacy_repository import PharmacyRepository
from app.models.user import User, UserRole
from app.models.pharmacy import Pharmacy
from app.schemas.pharmacy_auth import PharmacyRegister, PharmacyLogin, PharmacyToken
from app.schemas.user import UserResponse, UserRegister
from app.schemas.pharmacy import PharmacyResponse
from app.core.security import verify_password, create_access_token, create_refresh_token, get_password_hash

router = APIRouter()


@router.post("/register-pharmacy", response_model=dict, status_code=status.HTTP_201_CREATED, summary="Register New Pharmacy Store & Owner")
async def register_pharmacy(
    req: PharmacyRegister,
    db: AsyncSession = Depends(get_async_db)
):
    user_repo = UserRepository(db)
    
    # 1. Check if email already registered
    existing = await user_repo.get_by_email(req.email)
    if existing:
        raise HTTPException(
            status_code=400,
            detail="An account with this email address already exists."
        )

    # 2. Create User account with PHARMACY_ADMIN role
    user_in = UserRegister(
        email=req.email,
        password=req.password,
        full_name=req.owner_name,
        phone_number=req.phone,
    )
    user = await user_repo.create(user_in, role=UserRole.PHARMACY_ADMIN)

    # 3. Create linked Pharmacy entity in PostgreSQL
    pharmacy = Pharmacy(
        id=uuid.uuid4(),
        name=req.pharmacy_name,
        address=req.address,
        city=req.city or "Chennai",
        phone=req.phone,
        email=req.email,
        is_open=True,
        opening_hours=req.opening_hours or "08:00 AM - 10:00 PM",
        rating=4.8,
    )
    db.add(pharmacy)
    await db.commit()
    await db.refresh(pharmacy)

    access_token = create_access_token(user.id)
    refresh_token = create_refresh_token(user.id)

    token_data = PharmacyToken(
        access_token=access_token,
        refresh_token=refresh_token,
        token_type="bearer",
        user=UserResponse.model_validate(user),
        pharmacy=PharmacyResponse.model_validate(pharmacy),
    )

    return {
        "success": True,
        "message": f"Pharmacy '{pharmacy.name}' registered and initialized successfully in PostgreSQL",
        "data": token_data.model_dump(),
    }


@router.post("/pharmacy-login", response_model=dict, summary="Pharmacy Owner & Admin Login")
async def pharmacy_login(
    credentials: PharmacyLogin,
    db: AsyncSession = Depends(get_async_db)
):
    user_repo = UserRepository(db)
    pharmacy_repo = PharmacyRepository(db)

    user = await user_repo.get_by_email(credentials.email)
    if not user or not verify_password(credentials.password, user.password_hash):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password."
        )

    # Find associated pharmacy
    stmt = select(Pharmacy).where(Pharmacy.email == credentials.email)
    res = await db.execute(stmt)
    pharmacy = res.scalars().first()
    if not pharmacy:
        # Fallback to first pharmacy for demo admin
        pharmacies = await pharmacy_repo.get_all()
        pharmacy = pharmacies[0] if pharmacies else None

    access_token = create_access_token(user.id)
    refresh_token = create_refresh_token(user.id)

    token_data = PharmacyToken(
        access_token=access_token,
        refresh_token=refresh_token,
        token_type="bearer",
        user=UserResponse.model_validate(user),
        pharmacy=PharmacyResponse.model_validate(pharmacy) if pharmacy else None,
    )

    return {
        "success": True,
        "message": f"Welcome back, {user.full_name}!",
        "data": token_data.model_dump(),
    }

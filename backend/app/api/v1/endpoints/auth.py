from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.database.session import get_async_db
from app.schemas.user import UserRegister, UserLogin, Token, UserResponse, ForgotPasswordRequest
from app.services.auth_service import AuthService
from app.api.deps import get_current_user
from app.models.user import User

router = APIRouter()


@router.post("/register", response_model=dict, status_code=status.HTTP_201_CREATED, summary="User Registration")
async def register(user_in: UserRegister, db: AsyncSession = Depends(get_async_db)):
    auth_service = AuthService(db)
    token_data = await auth_service.register_user(user_in)
    return {
        "success": True,
        "message": "User registered successfully",
        "data": token_data.model_dump()
    }


@router.post("/login", response_model=dict, summary="User Login")
async def login(credentials: UserLogin, db: AsyncSession = Depends(get_async_db)):
    auth_service = AuthService(db)
    token_data = await auth_service.authenticate_user(credentials)
    return {
        "success": True,
        "message": "Login successful",
        "data": token_data.model_dump()
    }


@router.get("/me", response_model=dict, summary="Get Current Authenticated User")
async def get_me(current_user: User = Depends(get_current_user)):
    return {
        "success": True,
        "message": "User profile fetched successfully",
        "data": UserResponse.model_validate(current_user).model_dump()
    }


@router.post("/forgot-password", response_model=dict, summary="Request Password Reset")
async def forgot_password(req: ForgotPasswordRequest):
    return {
        "success": True,
        "message": "If an account exists with this email, a password reset link has been dispatched.",
        "data": {"email": req.email}
    }

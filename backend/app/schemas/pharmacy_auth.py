import uuid
from typing import Optional
from pydantic import BaseModel, EmailStr, ConfigDict
from app.models.user import UserRole
from app.schemas.pharmacy import PharmacyResponse
from app.schemas.user import UserResponse


class PharmacyRegister(BaseModel):
    pharmacy_name: str
    owner_name: str
    license_number: str
    phone: str
    email: EmailStr
    password: str
    city: Optional[str] = "Chennai"
    address: str
    opening_hours: Optional[str] = "08:00 AM - 10:00 PM"


class PharmacyLogin(BaseModel):
    email: EmailStr
    password: str


class PharmacyToken(BaseModel):
    access_token: str
    refresh_token: str
    token_type: str = "bearer"
    user: UserResponse
    pharmacy: Optional[PharmacyResponse] = None

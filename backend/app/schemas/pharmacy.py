import uuid
from typing import Optional
from pydantic import BaseModel, ConfigDict


class PharmacyResponse(BaseModel):
    id: uuid.UUID
    name: str
    address: str
    city: str
    latitude: Optional[float] = None
    longitude: Optional[float] = None
    phone: str
    email: Optional[str] = None
    is_open: bool
    opening_hours: str
    rating: float
    image_url: Optional[str] = None
    distance_km: Optional[float] = 1.2

    model_config = ConfigDict(from_attributes=True)

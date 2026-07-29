import uuid
from typing import Optional, List
from pydantic import BaseModel, ConfigDict


class CategoryResponse(BaseModel):
    id: uuid.UUID
    name: str
    slug: str
    description: Optional[str] = None
    icon: Optional[str] = None

    model_config = ConfigDict(from_attributes=True)


class ManufacturerResponse(BaseModel):
    id: uuid.UUID
    name: str
    country: Optional[str] = None
    website: Optional[str] = None

    model_config = ConfigDict(from_attributes=True)


class MedicineResponse(BaseModel):
    id: uuid.UUID
    name: str
    generic_name: str
    composition: str
    strength: str
    uses: str
    side_effects: Optional[str] = None
    storage_info: Optional[str] = None
    is_prescription_required: bool
    image_url: Optional[str] = None
    category: Optional[CategoryResponse] = None
    manufacturer: Optional[ManufacturerResponse] = None

    model_config = ConfigDict(from_attributes=True)


class GenericAlternativeResponse(BaseModel):
    original_medicine: MedicineResponse
    generic_alternatives: List[MedicineResponse]
    cost_savings_estimate: str = "Up to 40-70% savings with generic bio-equivalents"


class MedicineSearchParams(BaseModel):
    query: Optional[str] = None
    category_slug: Optional[str] = None
    prescription_required: Optional[bool] = None
    page: int = 1
    limit: int = 20

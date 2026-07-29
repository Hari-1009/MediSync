import uuid
from typing import Optional, List
from pydantic import BaseModel, ConfigDict
from app.schemas.medicine import MedicineResponse
from app.schemas.pharmacy import PharmacyResponse


class InventoryItemCreate(BaseModel):
    pharmacy_id: uuid.UUID
    medicine_id: uuid.UUID
    sku: Optional[str] = None
    batch_number: Optional[str] = "BATCH-2026-A1"
    unit: Optional[str] = "strip"
    stock_quantity: int
    purchase_price: Optional[float] = 0.0
    price: float  # selling price
    discount_percentage: Optional[float] = 0.0
    is_available: Optional[bool] = True
    manufacturing_date: Optional[str] = "2025-01-01"
    expiry_date: Optional[str] = "2027-12-31"


class InventoryItemUpdate(BaseModel):
    sku: Optional[str] = None
    batch_number: Optional[str] = None
    unit: Optional[str] = None
    stock_quantity: Optional[int] = None
    purchase_price: Optional[float] = None
    price: Optional[float] = None
    discount_percentage: Optional[float] = None
    is_available: Optional[bool] = None
    status: Optional[str] = None
    manufacturing_date: Optional[str] = None
    expiry_date: Optional[str] = None
    reason: Optional[str] = "Inventory Update"


class InventoryItemResponse(BaseModel):
    id: uuid.UUID
    pharmacy_id: uuid.UUID
    medicine_id: uuid.UUID
    sku: Optional[str] = None
    batch_number: Optional[str] = None
    unit: str = "strip"
    stock_quantity: int
    purchase_price: float = 0.0
    price: float
    discount_percentage: float = 0.0
    is_available: bool
    status: str = "in_stock"
    manufacturing_date: Optional[str] = None
    expiry_date: Optional[str] = None
    pharmacy: Optional[PharmacyResponse] = None
    medicine: Optional[MedicineResponse] = None

    model_config = ConfigDict(from_attributes=True)


class StockMovementCreate(BaseModel):
    inventory_id: uuid.UUID
    pharmacy_id: uuid.UUID
    movement_type: str  # IN, OUT, ADJUST, EXPIRED
    quantity_changed: int
    reason: str = "Manual Adjustment"
    updated_by: str = "Pharmacy Manager"


class StockMovementResponse(BaseModel):
    id: uuid.UUID
    inventory_id: uuid.UUID
    pharmacy_id: uuid.UUID
    movement_type: str
    quantity_changed: int
    reason: str
    updated_by: str
    created_at: str

    model_config = ConfigDict(from_attributes=True)


class BulkUploadItem(BaseModel):
    medicine_name: str
    stock_quantity: int
    price: float
    discount_percentage: Optional[float] = 0.0
    is_available: Optional[bool] = True
    expiry_date: Optional[str] = "2027-12-31"


class BulkUploadRequest(BaseModel):
    pharmacy_id: uuid.UUID
    items: List[BulkUploadItem]


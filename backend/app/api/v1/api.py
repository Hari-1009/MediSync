from fastapi import APIRouter
from app.api.v1.endpoints import (
    health,
    auth,
    medicines,
    pharmacies,
    prescription,
    inventory,
    stock_movements,
    expiry,
    admin,
    pharmacy_auth,
)

api_router = APIRouter()
api_router.include_router(health.router, tags=["Health Check"])
api_router.include_router(auth.router, prefix="/auth", tags=["Customer Authentication"])
api_router.include_router(pharmacy_auth.router, prefix="/auth", tags=["Pharmacy Authentication"])
api_router.include_router(medicines.router, prefix="/medicines", tags=["Medicines"])
api_router.include_router(pharmacies.router, prefix="/pharmacies", tags=["Pharmacies"])
api_router.include_router(prescription.router, prefix="/prescription", tags=["Prescription OCR"])
api_router.include_router(inventory.router, prefix="/inventory", tags=["Pharmacy Inventory Management"])
api_router.include_router(stock_movements.router, prefix="/stock-movements", tags=["Stock Movement Audit Trail"])
api_router.include_router(expiry.router, prefix="/expiry", tags=["Expiry Risk Management"])
api_router.include_router(admin.router, prefix="/admin", tags=["Admin Master Catalog & Platform"])

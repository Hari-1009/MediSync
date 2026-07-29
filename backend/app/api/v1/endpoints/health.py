from fastapi import APIRouter
from app.core.config import settings

router = APIRouter()


@router.get("/health", summary="API Health Check")
async def health_check():
    return {
        "success": True,
        "message": f"{settings.PROJECT_NAME} API is fully operational",
        "data": {
            "status": "online",
            "version": "1.0.0",
            "api_prefix": settings.API_V1_STR
        }
    }

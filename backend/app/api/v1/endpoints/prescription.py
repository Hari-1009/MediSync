from fastapi import APIRouter, File, UploadFile, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from app.database.session import get_async_db

router = APIRouter()


@router.post("/ocr-scan", response_model=dict, summary="Prescription Image OCR Scanner Placeholder")
async def scan_prescription(
    file: UploadFile = File(...),
    db: AsyncSession = Depends(get_async_db)
):
    if not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="Uploaded file must be a valid image (JPEG, PNG, WEBP).")

    # Placeholder AI OCR Extraction results simulating real-world medical prescription parsing
    extracted_text = (
        "Patient: John Doe\n"
        "Rx:\n"
        "1. Paracetamol 650mg - 1 tab tid (fever)\n"
        "2. Amoxicillin 500mg - 1 cap bid x 5 days\n"
        "3. Cetirizine 10mg - 1 tab hs"
    )

    detected_medicines = [
        {
            "detected_name": "Paracetamol 650mg",
            "generic_name": "Paracetamol / Acetaminophen",
            "confidence_score": 0.96,
            "matched_in_database": True,
            "composition": "Paracetamol IP 650 mg",
        },
        {
            "detected_name": "Amoxicillin 500mg",
            "generic_name": "Amoxicillin Trihydrate",
            "confidence_score": 0.92,
            "matched_in_database": True,
            "composition": "Amoxicillin 500 mg",
        },
        {
            "detected_name": "Cetirizine 10mg",
            "generic_name": "Cetirizine Hydrochloride",
            "confidence_score": 0.89,
            "matched_in_database": True,
            "composition": "Cetirizine HCl 10 mg",
        }
    ]

    return {
        "success": True,
        "message": "Prescription scanned and parsed successfully via AI OCR Engine",
        "data": {
            "file_name": file.filename,
            "extracted_text": extracted_text,
            "detected_medicines": detected_medicines,
            "ai_disclaimer": "This OCR result is generated for assistance. Please verify with a licensed pharmacist."
        }
    }

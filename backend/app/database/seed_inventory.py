import uuid
from sqlalchemy.orm import Session
from sqlalchemy import create_engine

from app.core.config import settings
from app.models import Base, Pharmacy, Medicine, PharmacyInventory
from app.database.seed_data import MOCK_MEDICINES, MOCK_PHARMACIES

def seed_inventory():
    print("Seeding live pharmacy inventories into PostgreSQL...")
    engine = create_engine(settings.SYNC_DATABASE_URL)
    with Session(engine) as session:
        pharmacies = session.query(Pharmacy).all()
        medicines = session.query(Medicine).all()

        if not pharmacies or not medicines:
            print("⚠️ Please seed pharmacies and medicines first.")
            return

        seeded_count = 0
        for ph in pharmacies:
            for med in medicines:
                inv_uuid = uuid.uuid5(uuid.NAMESPACE_DNS, f"{ph.id}-{med.id}")
                existing = session.query(PharmacyInventory).filter_by(id=inv_uuid).first()
                if not existing:
                    # Randomize stock quantity and pricing
                    stock_qty = 120 if "Dolo" in med.name or "Paracetamol" in med.name else 45
                    price_val = 32.50 if "Dolo" in med.name else 115.00 if "Moxikind" in med.name else 45.00
                    inv = PharmacyInventory(
                        id=inv_uuid,
                        pharmacy_id=ph.id,
                        medicine_id=med.id,
                        stock_quantity=stock_qty,
                        price=price_val,
                        discount_percentage=10.0 if "Jan Aushadhi" in ph.name else 0.0,
                        is_available=True,
                        expiry_date="2027-12-31",
                    )
                    session.add(inv)
                    seeded_count += 1

        session.commit()
        print(f"[SUCCESS] Seeded {seeded_count} live pharmacy inventory records into PostgreSQL!")

if __name__ == "__main__":
    seed_inventory()

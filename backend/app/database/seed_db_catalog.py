import asyncio
import uuid
from sqlalchemy.orm import Session
from sqlalchemy import create_engine

from app.core.config import settings
from app.models import Base, User, UserRole, Category, Manufacturer, Medicine, Pharmacy
from app.core.security import get_password_hash
from app.database.seed_data import MOCK_CATEGORIES, MOCK_MEDICINES, MOCK_PHARMACIES

def seed_catalog():
    print("Seeding catalog into PostgreSQL 'medisync_db'...")
    engine = create_engine(settings.SYNC_DATABASE_URL)
    with Session(engine) as session:
        # 1. Seed Demo User
        existing_user = session.query(User).filter_by(email="demo@medisync.com").first()
        if not existing_user:
            demo_user = User(
                id=uuid.UUID("10000000-0000-0000-0000-000000000001"),
                email="demo@medisync.com",
                password_hash=get_password_hash("Password@123"),
                full_name="Dr. Rajesh Kumar",
                phone_number="+91 98765 43210",
                role=UserRole.CUSTOMER,
                is_active=True,
            )
            session.add(demo_user)

        # 2. Seed Pharmacy Admin User
        existing_ph_user = session.query(User).filter_by(email="pharmacy@apollopharmacy.in").first()
        if not existing_ph_user:
            ph_user = User(
                id=uuid.UUID("20000000-0000-0000-0000-000000000002"),
                email="pharmacy@apollopharmacy.in",
                password_hash=get_password_hash("Password@123"),
                full_name="Apollo Pharmacy Admin",
                phone_number="+91 44 2829 0000",
                role=UserRole.PHARMACY_ADMIN,
                is_active=True,
            )
            session.add(ph_user)

        # 3. Seed Platform Admin User
        existing_admin = session.query(User).filter_by(email="admin@medisync.com").first()
        if not existing_admin:
            admin_user = User(
                id=uuid.UUID("30000000-0000-0000-0000-000000000003"),
                email="admin@medisync.com",
                password_hash=get_password_hash("Admin@123"),
                full_name="MediSync Platform Super Admin",
                phone_number="+91 1800 123 456",
                role=UserRole.SUPER_ADMIN,
                is_active=True,
            )
            session.add(admin_user)

        # 4. Seed Categories
        cat_map = {}
        for cat_data in MOCK_CATEGORIES:
            cat = session.query(Category).filter_by(slug=cat_data["slug"]).first()
            if not cat:
                cat = Category(
                    name=cat_data["name"],
                    slug=cat_data["slug"],
                    description=cat_data["description"],
                    icon=cat_data["icon"],
                    is_active=True,
                )
                session.add(cat)
                session.flush()
            cat_map[cat_data["slug"]] = cat.id

        # 5. Seed Manufacturers
        mfg = session.query(Manufacturer).filter_by(name="Micro Labs Ltd").first()
        if not mfg:
            mfg = Manufacturer(
                name="Micro Labs Ltd",
                country="India",
                contact_email="info@microlabs.in",
                website="https://microlabs.in",
            )
            session.add(mfg)
            session.flush()

        # 6. Seed Medicines
        for med_data in MOCK_MEDICINES:
            med_uuid = uuid.UUID(med_data["id"])
            med = session.query(Medicine).filter_by(id=med_uuid).first()
            if not med:
                cat_id = cat_map.get(med_data.get("category_slug"))
                med = Medicine(
                    id=med_uuid,
                    name=med_data["name"],
                    generic_name=med_data["generic_name"],
                    composition=med_data["composition"],
                    strength=med_data["strength"],
                    uses=med_data["uses"],
                    side_effects=med_data.get("side_effects"),
                    storage_info=med_data.get("storage_info"),
                    is_prescription_required=med_data["is_prescription_required"],
                    image_url=med_data.get("image_url"),
                    category_id=cat_id,
                    manufacturer_id=mfg.id,
                    is_active=True,
                )
                session.add(med)

        # 7. Seed Pharmacies
        for ph_data in MOCK_PHARMACIES:
            ph_uuid = uuid.UUID(ph_data["id"])
            ph = session.query(Pharmacy).filter_by(id=ph_uuid).first()
            if not ph:
                ph = Pharmacy(
                    id=ph_uuid,
                    name=ph_data["name"],
                    address=ph_data["address"],
                    city=ph_data["city"],
                    phone=ph_data["phone"],
                    email="pharmacy@apollopharmacy.in" if "Apollo" in ph_data["name"] else ph_data.get("email"),
                    is_open=ph_data["is_open"],
                    opening_hours=ph_data["opening_hours"],
                    rating=ph_data["rating"],
                    image_url=ph_data.get("image_url"),
                )
                session.add(ph)

        session.commit()
        print("[SUCCESS] PostgreSQL database populated with demo pharmacy admin, platform admin, medicines & pharmacies!")

if __name__ == "__main__":
    seed_catalog()

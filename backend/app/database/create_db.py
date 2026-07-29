import asyncio
from sqlalchemy import text, create_engine
from app.core.config import settings
from app.database.base import Base
import app.models  # load models

def init_postgres_db():
    print("Connecting to PostgreSQL server...")
    # Base connection to default 'postgres' db to ensure 'medisync_db' exists
    base_url = f"postgresql://{settings.POSTGRES_USER}:ware%40123@{settings.POSTGRES_SERVER}:{settings.POSTGRES_PORT}/postgres"
    
    try:
        temp_engine = create_engine(base_url, isolation_level="AUTOCOMMIT")
        with temp_engine.connect() as conn:
            # Check if database exists
            res = conn.execute(text("SELECT 1 FROM pg_database WHERE datname='medisync_db'"))
            exists = res.scalar()
            if not exists:
                print("Creating PostgreSQL database 'medisync_db'...")
                conn.execute(text("CREATE DATABASE medisync_db"))
                print("[SUCCESS] Database 'medisync_db' created successfully!")
            else:
                print("[INFO] Database 'medisync_db' already exists.")
    except Exception as e:
        print(f"[WARNING] Could not auto-create database: {e}")

    # Now create all tables using sync_engine
    try:
        print("Creating all 8 normalized database tables...")
        sync_engine = create_engine(settings.SYNC_DATABASE_URL)
        Base.metadata.create_all(bind=sync_engine)
        print("[SUCCESS] All database tables created successfully in PostgreSQL!")
    except Exception as e:
        print(f"[ERROR] Failed to create tables: {e}")

if __name__ == "__main__":
    init_postgres_db()

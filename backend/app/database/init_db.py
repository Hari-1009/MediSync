import asyncio
from sqlalchemy import text
from app.database.session import async_engine


async def check_db_connection():
    try:
        async with async_engine.connect() as conn:
            result = await conn.execute(text("SELECT 1"))
            val = result.scalar()
            if val == 1:
                print("[SUCCESS] PostgreSQL Database connection successful!")
                return True
    except Exception as e:
        print(f"[WARNING] PostgreSQL Database connection check note: {str(e)}")
        print("Note: Please configure POSTGRES_USER, POSTGRES_PASSWORD, and POSTGRES_DB in backend/.env to match your local PostgreSQL server.")
        return False

if __name__ == "__main__":
    asyncio.run(check_db_connection())

# ⚙️ MediSync — FastAPI Backend Server & PostgreSQL Database

The **MediSync Backend** is a high-performance RESTful API service built with Python 3.12, FastAPI, SQLAlchemy 2 (Async ORM), Pydantic v2, and PostgreSQL (`medisync_db`).

---

## 🛠️ Technology Stack

- **Language & Runtime**: Python 3.12+
- **Framework**: FastAPI (Uvicorn ASGI Web Server)
- **Database ORM**: SQLAlchemy 2.0 (Async Session via `asyncpg`, Sync Session via `psycopg2`)
- **Database Engine**: PostgreSQL 15+ (`medisync_db`)
- **Validation**: Pydantic v2
- **Authentication**: PyJWT (JSON Web Tokens), Passlib (bcrypt password hashing)

---

## 🗄️ Database Tables (`medisync_db`)

1. **`users`**: User accounts (Customer, Pharmacy Admin, Super Admin roles).
2. **`categories`**: Medicine classification categories (Analgesics, Antibiotics, Cardiology, Diabetic, Vitamins).
3. **`manufacturers`**: Pharmaceutical manufacturers.
4. **`medicines`**: Master medicine catalog with generic chemical salt composition and strength.
5. **`pharmacies`**: Pharmacy stores with GPS latitude/longitude, phone, rating, opening hours.
6. **`pharmacy_inventories`**: Live pharmacy stock tracking with SKU, batch numbers, units, purchase price, selling price, and expiry dates.
7. **`stock_movements`**: Audit log of stock changes (`IN`, `OUT`, `ADJUST`, `EXPIRED`) with timestamp and reason.
8. **`search_history` & `favorites`**: Customer interaction logs.

---

## 📡 REST API Endpoint Reference

### Authentication
- `POST /api/v1/auth/register` — Register customer account.
- `POST /api/v1/auth/login` — Customer login.
- `POST /api/v1/auth/register-pharmacy` — Register pharmacy store & admin account.
- `POST /api/v1/auth/pharmacy-login` — Pharmacy manager login.

### Medicines & Search
- `GET /api/v1/medicines` — Search medicines by query or category.
- `GET /api/v1/medicines/{id}` — Get medicine details & bio-equivalent generic alternatives.

### Pharmacy Inventory Management
- `GET /api/v1/inventory/pharmacy/{id}` — Fetch live inventory records.
- `POST /api/v1/inventory` — Add or update stock item.
- `PUT /api/v1/inventory/{id}` — Update strip prices & stock quantity.
- `DELETE /api/v1/inventory/{id}` — Delete inventory record.
- `POST /api/v1/inventory/bulk-upload` — Bulk CSV spreadsheet upload.
- `GET /api/v1/stock-movements/pharmacy/{id}` — Stock movement audit history.
- `GET /api/v1/expiry/pharmacy/{id}` — Expiry risk analysis (30/60/90 days).

---

## 🚀 Running Locally

```bash
# 1. Create Virtual Environment
python -m venv venv
venv\Scripts\activate

# 2. Install Dependencies
pip install -r requirements.txt

# 3. Create Tables & Seed Data in PostgreSQL
python -m app.database.create_db
python -m app.database.seed_db_catalog
python -m app.database.seed_inventory

# 4. Start Uvicorn Dev Server
python -m uvicorn app.main:app --reload --port 8000
```
Interactive Swagger Documentation: [http://localhost:8000/api/v1/docs](http://localhost:8000/api/v1/docs)

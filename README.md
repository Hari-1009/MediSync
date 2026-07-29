# 🏥 MediSync Ecosystem — AI-Powered Bio-Equivalent Medicine Finder & Pharmacy Inventory SaaS

**MediSync** is an end-to-end healthcare and pharmacy management platform designed to help patients find nearby medicines, scan prescription OCRs, discover **40%–70% cost-saving bio-equivalent generic alternatives**, and empower pharmacies to manage real-time inventory through a dedicated SaaS web portal backed by PostgreSQL.

---

## 📐 Architecture & Modules Overview

The MediSync workspace is organized into three decoupled top-level projects connected to a shared PostgreSQL database (`medisync_db`):

```text
MediSync/
├── 🌐 frontend/    # Customer Application (Next.js 15, React 19, Tailwind CSS) — Port 3000
├── ⚙️ backend/     # REST API Server (FastAPI, SQLAlchemy 2, Asyncpg, PostgreSQL) — Port 8000
└── 🏬 inventory/   # Pharmacy Inventory SaaS Portal (Next.js 15, React 19) — Port 3001
```

---

## 🌟 Key Platform Features

### 1. 📱 Customer Application (`frontend/`)
- **AI-Powered Medicine & Bio-Equivalent Search**: Instant search by brand name (e.g. *Dolo 650*, *Augmentin 625*) with automatic detection of active generic salts (*Paracetamol 650mg*, *Amoxicillin + Clavulanic Acid*).
- **Generic Cost Savings Comparison Cards**: Displays 40%–70% lower cost generic bio-equivalent alternatives alongside branded medicines.
- **Prescription OCR Scanner**: Image dropzone uploader with simulated AI OCR extraction of prescribed medicine names.
- **24/7 Nearby Pharmacy Finder**: Interactive GPS map radius calculation, phone dialer links, and live stock status lookup.

### 2. 🏬 Pharmacy Inventory SaaS Portal (`inventory/`)
- **Pharmacy Registration & Auth**: Self-service registration for pharmacy owners (`/register`) and JWT authentication (`/login`).
- **Multi-Tenant Stock Isolation**: Stock management, inventory tables, price updates, and expiry risk alerts isolated per pharmacy (`pharmacy_id`).
- **Full Inventory Table**: SKU, Brand Name, Generic Name, Salt Composition, Batch Number, Expiry Date, Stock Quantity, Purchase & Selling Prices.
- **Stock Update & Audit Trail**: Log stock movements (`+ Stock In`, `- Stock Out`, `Audit Adjust`) with who updated, time, and reason logging.
- **Expiry Risk Management**: 30, 60, and 90-day expiry threshold alerts with "Mark Disposed" batch deduction.
- **Reports & Export**: Inventory valuation, stock movement logs, and 1-click **CSV Spreadsheet & PDF Print Export**.
- **Super Admin Portal (`/admin`)**: Master Medicine Catalog manager and pharmacy store registration approval queue.

### 3. ⚙️ FastAPI REST Server & PostgreSQL (`backend/`)
- **PostgreSQL Database (`medisync_db`)**: Fully normalized relational schema with UUID primary keys, foreign key constraints, composite indexes, and SQLAlchemy 2 async ORM models.
- **API Endpoints**: Full suite of REST endpoints for auth, medicine catalog search, nearby pharmacies, OCR scanner, inventory management, stock movement logs, and admin catalog controls.

---

## 🗄️ PostgreSQL Database Configuration

- **Host**: `localhost:5432`
- **Database Name**: `medisync_db`
- **Username**: `postgres`
- **Password**: `ware@123`
- **Database URL (Async)**: `postgresql+asyncpg://postgres:ware%40123@localhost:5432/medisync_db`
- **Database URL (Sync)**: `postgresql://postgres:ware%40123@localhost:5432/medisync_db`

---

## 🔑 Demo Account Credentials

| Portal | Email | Password | Role |
| :--- | :--- | :--- | :--- |
| **Customer App** (`frontend/`) | `demo@medisync.com` | `Password@123` | Customer |
| **Pharmacy SaaS** (`inventory/`) | `pharmacy@apollopharmacy.in` | `Password@123` | Pharmacy Admin |
| **Admin SaaS** (`inventory/`) | `admin@medisync.com` | `Admin@123` | Super Admin |

---

## 🚀 Quick Start Guide

### Step 1: Start FastAPI Backend (Port 8000)
```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt

# Create & Seed PostgreSQL Database
python -m app.database.create_db
python -m app.database.seed_db_catalog
python -m app.database.seed_inventory

# Start Server
python -m uvicorn app.main:app --reload --port 8000
```
- Swagger API Docs: [http://localhost:8000/api/v1/docs](http://localhost:8000/api/v1/docs)

### Step 2: Start Customer Application (Port 3000)
```bash
cd frontend
npm install
npm run dev
```
- Web Application: [http://localhost:3000](http://localhost:3000)

### Step 3: Start Pharmacy Inventory Portal (Port 3001)
```bash
cd inventory
npm install
npm run dev
```
- Pharmacy Inventory Web Portal: [http://localhost:3001](http://localhost:3001)

---

## 📂 Sub-Project Readmes
- 🌐 [Frontend Application README](file:///d:/MCA/Antigravity/MediSync/frontend/README.md)
- ⚙️ [Backend API Server README](file:///d:/MCA/Antigravity/MediSync/backend/README.md)
- 🏬 [Pharmacy Inventory SaaS README](file:///d:/MCA/Antigravity/MediSync/inventory/README.md)

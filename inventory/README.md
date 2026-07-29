# 🏬 MediSync — Pharmacy Inventory Management SaaS Portal

The **MediSync Pharmacy Inventory Portal** is a full-featured SaaS web application designed for pharmacy owners and managers to maintain store inventory, update medicine prices, track stock movements, manage batch expiry risks, export CSV/PDF reports, and sync live data with PostgreSQL for the MediSync Customer Mobile Application.

---

## 🛠️ Technology Stack

- **Framework**: Next.js 15 (App Router), React 19
- **Styling**: Tailwind CSS, Lucide Icons, Tailwind Animate
- **State Management**: React Context API (`AuthContext`)
- **HTTP Client**: Axios with JWT Bearer Interceptor

---

## 📱 Page Modules & Features

| Route | SaaS Module & Features |
| :--- | :--- |
| `/` | **Dashboard**: Summary Cards (Total Medicines, Available Stock, Low Stock, Out of Stock, Expiring Soon, Inventory Valuation), Category breakdown, Recent stock movement feed. |
| `/manage` | **Inventory Management ⭐**: Comprehensive stock table with SKU, Brand Name, Generic Name, Salt Composition, Batch Number, Expiry Date, Stock Qty, Dual Pricing (Purchase & Selling), Status Badges, Column Search, Filters, and **CSV Export**. |
| `/add` | **Add Medicine**: Multi-section SaaS Form covering Basic Info, Stock Batch Details, Pricing, Manufacturer, MFG/Expiry Dates, and Storage Instructions. |
| `/stock-updates` | **Stock Updates & Audit Log**: Quick Stock Adjustments (`+ Stock In`, `- Stock Out`, `Audit Adjust`) with reason tracking and Movement Audit Trail. |
| `/expiry` | **Expiry Risk Tracker**: Batch expiry monitoring with 30, 60, and 90-day filter pills and "Mark Disposed" batch deduction. |
| `/reports` | **Reports & Export**: Inventory Valuation, Stock Movement Trail, Expiry Risk Summaries, and **CSV & PDF Print Export**. |
| `/notifications` | **Notifications**: Low stock, out of stock, and batch expiry warning alerts. |
| `/profile` | **Pharmacy Profile**: Store details, License Number, GST, Address, Phone, Email, Working Hours. |
| `/settings` | **Settings**: Account password change & notification settings. |
| `/admin` | **Super Admin Portal**: Master Medicine Catalog manager & Registered Pharmacy approval queue. |
| `/login` | **Authentication**: JWT Login with **One-Click Demo Pharmacy** & **One-Click Demo Admin** access. |
| `/register` | **Pharmacy Registration**: New store registration creating User & Pharmacy in PostgreSQL. |

---

## 🔑 One-Click Demo Access

| Account Type | Email | Password | Role |
| :--- | :--- | :--- | :--- |
| **Pharmacy Admin** | `pharmacy@apollopharmacy.in` | `Password@123` | Pharmacy Owner |
| **Super Admin** | `admin@medisync.com` | `Admin@123` | Platform Admin |

---

## 🚀 Running Locally

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev
```
Open [http://localhost:3001](http://localhost:3001) in your browser.

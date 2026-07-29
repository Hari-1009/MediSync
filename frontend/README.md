# 🌐 MediSync — Customer Application

The **MediSync Customer Application** is a modern Next.js 15 web application designed to help patients search for medicines, discover cost-saving bio-equivalent generic alternatives, scan prescriptions using AI OCR, locate nearby 24/7 pharmacies, and check live stock availability.

---

## 🛠️ Technology Stack

- **Framework**: Next.js 15.0 (App Router), React 19
- **Styling**: Tailwind CSS, Lucide Icons, Framer Motion
- **State & Data Fetching**: React Context API (`AuthContext`), Axios, React Query
- **Validation**: Zod, React Hook Form
- **Database Backend**: Connected to FastAPI REST Server (`http://localhost:8000/api/v1`)

---

## 📱 Page Modules & Features

| Route | Feature Description |
| :--- | :--- |
| `/` | **Home Page**: AI Search bar, Category shortcuts, Popular medicine carousel, Cost-saving badges, Nearby pharmacies preview cards. |
| `/search` | **Medicine Search & Filter**: Real-time generic chemical salt query parsing, category filter sidebar, prescription status filter. |
| `/medicine/[id]` | **Medicine Details & Generic Comparison**: Full composition, uses, side effects, storage info, nearby stock check, and **Generic Bio-Equivalent Alternatives comparison cards (40%-70% cost savings)**. |
| `/prescription` | **Prescription OCR Scanner**: Image dropzone uploader, simulated AI OCR scanning progress, extracted medicine list. |
| `/pharmacies` | **Nearby Pharmacies**: Open 24/7 filter tag, city filter, distance calculation, direct phone links, GPS map cluster view. |
| `/profile` | **User Profile**: Account details, edit modal, saved favorites grid, search history log. |
| `/(auth)/login` | **Customer Login**: Form login with One-Click Demo Login (`demo@medisync.com`). |
| `/(auth)/register` | **Customer Registration**: New user signup form. |

---

## 🔑 One-Click Demo Login

- **Email**: `demo@medisync.com`
- **Password**: `Password@123`

---

## 🚀 Running Locally

```bash
# 1. Install dependencies
npm install

# 2. Run development server
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

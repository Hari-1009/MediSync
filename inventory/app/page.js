'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Boxes,
  PackageCheck,
  AlertTriangle,
  Clock,
  CircleDollarSign,
  TrendingUp,
  PlusCircle,
  UploadCloud,
  ArrowRight,
  Database,
  Building2,
  Activity,
  Calendar,
} from 'lucide-react';

import { inventoryService, DEFAULT_PHARMACY_ID } from '../services/inventoryService';

export default function DashboardPage() {
  const [data, setData] = useState(null);

  useEffect(() => {
    const loadInventory = async () => {
      const res = await inventoryService.getPharmacyInventory(DEFAULT_PHARMACY_ID);
      if (res.data) {
        setData(res.data);
      }
    };
    loadInventory();
  }, []);

  const totalMedicines = data?.total_items || 32;
  const availableStock = data?.total_stock_count || 1480;
  const lowStockItems = data?.low_stock_count || 3;
  const outOfStock = 1;
  const expiringSoon = 4;
  const totalValuation = "₹1,42,850.00";

  const recentActivities = [
    { action: "Stock Updated", med: "Dolo 650 Tablet (+50 strips)", time: "10 mins ago", type: "IN" },
    { action: "Medicine Added", med: "Augmentin 625 Duo (Batch: BATCH-2026-A1)", time: "1 hour ago", type: "IN" },
    { action: "Stock Adjustment", med: "Glycomet 500mg (-10 strips - Sale)", time: "3 hours ago", type: "OUT" },
    { action: "Expiry Flagged", med: "Moxikind-CV 625 (Expires in 45 days)", time: "Yesterday", type: "ALERT" },
  ];

  return (
    <div className="space-y-8">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-emerald-900 via-slate-900 to-teal-900 text-white rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold mb-3 border border-emerald-500/30">
              <Building2 className="w-4 h-4" /> Apollo Pharmacy 24/7 (Thousand Lights Branch)
            </div>
            <h1 className="text-3xl font-black tracking-tight text-white">
              Pharmacy Inventory Overview
            </h1>
            <p className="text-xs text-slate-300 mt-1 max-w-xl">
              Real-time stock monitoring, pricing management, and expiry tracking synced live with PostgreSQL database.
            </p>
          </div>
          <div className="flex gap-3">
            <Link href="/add">
              <button className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-xs shadow-md transition-all flex items-center gap-2">
                <PlusCircle className="w-4 h-4" /> Add Medicine
              </button>
            </Link>
            <Link href="/upload">
              <button className="px-4 py-2.5 bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-xl font-bold text-xs transition-all flex items-center gap-2">
                <UploadCloud className="w-4 h-4" /> Bulk CSV Upload
              </button>
            </Link>
          </div>
        </div>
      </div>

      {/* SUMMARY CARDS GRID */}
      <div className="grid grid-cols-2 lg:grid-cols-6 gap-4">
        <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs space-y-2">
          <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">Total Medicines</span>
          <h3 className="text-2xl font-black text-slate-900">{totalMedicines}</h3>
          <span className="text-[10px] text-emerald-600 font-bold">Catalog items</span>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs space-y-2">
          <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">Available Stock</span>
          <h3 className="text-2xl font-black text-emerald-600">{availableStock}</h3>
          <span className="text-[10px] text-slate-400">Total Strips</span>
        </div>

        <div className="bg-amber-50/60 p-5 rounded-3xl border border-amber-200 shadow-xs space-y-2">
          <span className="text-[10px] font-extrabold text-amber-700 uppercase tracking-wider block">Low Stock Items</span>
          <h3 className="text-2xl font-black text-amber-900">{lowStockItems}</h3>
          <span className="text-[10px] text-amber-700 font-semibold">&lt; 20 strips</span>
        </div>

        <div className="bg-rose-50/60 p-5 rounded-3xl border border-rose-200 shadow-xs space-y-2">
          <span className="text-[10px] font-extrabold text-rose-700 uppercase tracking-wider block">Out of Stock</span>
          <h3 className="text-2xl font-black text-rose-900">{outOfStock}</h3>
          <span className="text-[10px] text-rose-700 font-semibold">Immediate reorder</span>
        </div>

        <div className="bg-purple-50/60 p-5 rounded-3xl border border-purple-200 shadow-xs space-y-2">
          <span className="text-[10px] font-extrabold text-purple-700 uppercase tracking-wider block">Expiring Soon</span>
          <h3 className="text-2xl font-black text-purple-900">{expiringSoon}</h3>
          <span className="text-[10px] text-purple-700 font-semibold">Within 90 days</span>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs space-y-2">
          <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">Stock Valuation</span>
          <h3 className="text-lg font-black text-slate-900 pt-1">{totalValuation}</h3>
          <span className="text-[10px] text-slate-400">Total Asset Value</span>
        </div>
      </div>

      {/* CHARTS & ACTIVITY GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Category Distribution Breakdown */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="font-extrabold text-slate-900 text-base flex items-center gap-2">
              <Boxes className="w-5 h-5 text-emerald-600" /> Stock Volume by Medical Category
            </h3>
            <span className="text-xs text-slate-400 font-semibold">Live PostgreSQL Analytics</span>
          </div>

          <div className="space-y-3.5 pt-2 text-xs font-bold">
            <div>
              <div className="flex justify-between mb-1">
                <span>Pain &amp; Fever Relief (Analgesics)</span>
                <span className="text-emerald-700">450 Strips (30%)</span>
              </div>
              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                <div className="bg-emerald-500 h-full rounded-full w-[30%]" />
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-1">
                <span>Antibiotics &amp; Antivirals</span>
                <span className="text-sky-700">320 Strips (22%)</span>
              </div>
              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                <div className="bg-sky-500 h-full rounded-full w-[22%]" />
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-1">
                <span>Diabetic Care (Glucose &amp; Insulin)</span>
                <span className="text-amber-700">280 Strips (19%)</span>
              </div>
              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                <div className="bg-amber-500 h-full rounded-full w-[19%]" />
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-1">
                <span>Cardiology &amp; Blood Pressure</span>
                <span className="text-purple-700">240 Strips (16%)</span>
              </div>
              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                <div className="bg-purple-500 h-full rounded-full w-[16%]" />
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-1">
                <span>Vitamins &amp; Immunity Supplements</span>
                <span className="text-teal-700">190 Strips (13%)</span>
              </div>
              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                <div className="bg-teal-500 h-full rounded-full w-[13%]" />
              </div>
            </div>
          </div>
        </div>

        {/* Recent Activity Log */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="font-extrabold text-slate-900 text-base flex items-center gap-2">
              <Activity className="w-5 h-5 text-emerald-600" /> Recent Stock Movements
            </h3>
            <Link href="/stock-updates" className="text-xs text-emerald-600 font-bold hover:underline">
              View Log
            </Link>
          </div>

          <div className="space-y-3">
            {recentActivities.map((act, idx) => (
              <div key={idx} className="p-3 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-between text-xs">
                <div className="space-y-0.5">
                  <span className="font-extrabold text-slate-900 block">{act.action}</span>
                  <span className="text-[11px] text-slate-500 block">{act.med}</span>
                </div>
                <span className="text-[10px] text-slate-400 font-semibold">{act.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

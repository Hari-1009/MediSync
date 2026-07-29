'use client';

import React, { useState } from 'react';
import { Clock, AlertTriangle, Trash2, CheckCircle2, RefreshCw, Calendar } from 'lucide-react';

export default function ExpiryManagementPage() {
  const [filterDays, setFilterDays] = useState(90);
  const [toast, setToast] = useState('');

  const [expiryRecords, setExpiryRecords] = useState([
    { id: 'exp1', medicine_name: 'Moxikind-CV 625', batch: 'BATCH-2026-X4', expiry_date: '2026-08-30', remaining_days: 35, quantity: 45, status: '30_days' },
    { id: 'exp2', medicine_name: 'Augmentin 625 Duo', batch: 'BATCH-2026-A1', expiry_date: '2026-09-15', remaining_days: 51, quantity: 12, status: '60_days' },
    { id: 'exp3', medicine_name: 'Dolo 650 Tablet', batch: 'BATCH-2025-Z9', expiry_date: '2026-05-10', remaining_days: -76, quantity: 8, status: 'expired' },
    { id: 'exp4', medicine_name: 'Telma 40 Tablet', batch: 'BATCH-2026-C2', expiry_date: '2026-10-25', remaining_days: 91, quantity: 60, status: '90_days' },
  ]);

  const handleMarkDisposed = (id, name) => {
    if (confirm(`Are you sure you want to mark '${name}' as disposed? This will deduct the batch from active stock.`)) {
      setExpiryRecords((prev) => prev.filter((item) => item.id !== id));
      setToast(`Batch '${name}' marked as disposed. Inventory adjusted.`);
      setTimeout(() => setToast(''), 3000);
    }
  };

  const filteredRecords = expiryRecords.filter((r) => {
    if (filterDays === 0) return r.remaining_days <= 0;
    if (filterDays === 30) return r.remaining_days > 0 && r.remaining_days <= 30;
    if (filterDays === 60) return r.remaining_days > 0 && r.remaining_days <= 60;
    if (filterDays === 90) return r.remaining_days > 0 && r.remaining_days <= 90;
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Title */}
      <div>
        <h1 className="text-3xl font-black text-slate-900 tracking-tight flex items-center gap-2">
          <Clock className="w-8 h-8 text-purple-600" /> Expiry Management &amp; Risk Tracker
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Monitor batches nearing expiration within 30, 60, and 90-day thresholds to prevent selling expired stock
        </p>
      </div>

      {toast && (
        <div className="p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl text-xs font-bold flex items-center gap-2 shadow-sm">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>{toast}</span>
        </div>
      )}

      {/* FILTER BUTTONS */}
      <div className="bg-white p-4 rounded-3xl border border-slate-200/80 shadow-xs flex flex-wrap gap-2 text-xs font-bold">
        <button
          onClick={() => setFilterDays(90)}
          className={`px-4 py-2 rounded-xl transition-all ${filterDays === 90 ? 'bg-purple-600 text-white shadow-sm' : 'bg-slate-100 text-slate-600'}`}
        >
          All Expiry Risks (&lt;90 Days)
        </button>
        <button
          onClick={() => setFilterDays(30)}
          className={`px-4 py-2 rounded-xl transition-all ${filterDays === 30 ? 'bg-rose-600 text-white shadow-sm' : 'bg-slate-100 text-slate-600'}`}
        >
          Critical (&lt;30 Days)
        </button>
        <button
          onClick={() => setFilterDays(60)}
          className={`px-4 py-2 rounded-xl transition-all ${filterDays === 60 ? 'bg-amber-600 text-white shadow-sm' : 'bg-slate-100 text-slate-600'}`}
        >
          Warning (&lt;60 Days)
        </button>
        <button
          onClick={() => setFilterDays(0)}
          className={`px-4 py-2 rounded-xl transition-all ${filterDays === 0 ? 'bg-slate-900 text-white shadow-sm' : 'bg-slate-100 text-slate-600'}`}
        >
          Expired Batches
        </button>
      </div>

      {/* EXPIRY TABLE */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-900 text-white uppercase text-[10px] font-extrabold tracking-wider">
                <th className="py-3.5 px-4">Medicine Brand</th>
                <th className="py-3.5 px-4">Batch Number</th>
                <th className="py-3.5 px-4">Expiry Date</th>
                <th className="py-3.5 px-4">Remaining Days</th>
                <th className="py-3.5 px-4">Affected Stock</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-semibold">
              {filteredRecords.map((r) => (
                <tr key={r.id} className="hover:bg-slate-50 transition-colors">
                  <td className="py-3.5 px-4 font-extrabold text-slate-900">{r.medicine_name}</td>
                  <td className="py-3.5 px-4 text-slate-600 font-mono text-[11px]">{r.batch}</td>
                  <td className="py-3.5 px-4 text-slate-900 font-bold">{r.expiry_date}</td>
                  <td className="py-3.5 px-4">
                    <span
                      className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold ${
                        r.remaining_days <= 0
                          ? 'bg-rose-100 text-rose-800 border border-rose-300'
                          : r.remaining_days <= 30
                          ? 'bg-rose-100 text-rose-700 border border-rose-200 animate-pulse'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {r.remaining_days <= 0 ? 'EXPIRED' : `${r.remaining_days} Days Left`}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-slate-900 font-bold">{r.quantity} Strips</td>
                  <td className="py-3.5 px-4 text-right space-x-2">
                    <button
                      onClick={() => handleMarkDisposed(r.id, r.medicine_name)}
                      className="px-3 py-1.5 bg-rose-600 hover:bg-rose-700 text-white rounded-lg font-bold text-[11px] inline-flex items-center gap-1 shadow-sm transition-all"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Mark Disposed
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

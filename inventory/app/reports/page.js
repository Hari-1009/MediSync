'use client';

import React, { useState } from 'react';
import { FileSpreadsheet, Download, Printer, CheckCircle2, CircleDollarSign, ShieldCheck } from 'lucide-react';

export default function ReportsPage() {
  const [reportType, setReportType] = useState('inventory');
  const [toast, setToast] = useState('');

  const handleExportCSV = () => {
    setToast('Generating CSV report export from PostgreSQL...');
    setTimeout(() => {
      const csvContent = "data:text/csv;charset=utf-8,Report Type,Generated Date,Total Items,Valuation\nInventory Summary,2026-07-26,32,₹142850.00";
      const encodedUri = encodeURI(csvContent);
      const link = document.createElement("a");
      link.setAttribute("href", encodedUri);
      link.setAttribute("download", `MediSync_Report_${reportType}_${new Date().toISOString().slice(0, 10)}.csv`);
      document.body.appendChild(link);
      link.click();
      setToast('');
    }, 1000);
  };

  const handlePrintPDF = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <FileSpreadsheet className="w-8 h-8 text-emerald-600" /> Inventory Reports &amp; Export
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Generate inventory valuation reports, stock movement audit trails, and expiry summaries in CSV or PDF format
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={handleExportCSV}
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-md transition-all flex items-center gap-2"
          >
            <Download className="w-4 h-4" /> Export CSV Spreadsheet
          </button>
          <button
            onClick={handlePrintPDF}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold shadow-md transition-all flex items-center gap-2"
          >
            <Printer className="w-4 h-4" /> Print / Export PDF
          </button>
        </div>
      </div>

      {toast && (
        <div className="p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl text-xs font-bold flex items-center gap-2 shadow-sm">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>{toast}</span>
        </div>
      )}

      {/* REPORT TYPE SELECTOR */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div
          onClick={() => setReportType('inventory')}
          className={`p-6 rounded-3xl border cursor-pointer transition-all ${
            reportType === 'inventory'
              ? 'bg-emerald-50/80 border-emerald-300 shadow-md'
              : 'bg-white border-slate-200 hover:border-emerald-200 shadow-xs'
          }`}
        >
          <h3 className="font-extrabold text-slate-900 text-sm mb-1">1. Inventory Summary &amp; Valuation</h3>
          <p className="text-xs text-slate-500 leading-relaxed">
            Full breakdown of current medicine stock quantities, purchase costs, and market selling valuations.
          </p>
        </div>

        <div
          onClick={() => setReportType('movements')}
          className={`p-6 rounded-3xl border cursor-pointer transition-all ${
            reportType === 'movements'
              ? 'bg-emerald-50/80 border-emerald-300 shadow-md'
              : 'bg-white border-slate-200 hover:border-emerald-200 shadow-xs'
          }`}
        >
          <h3 className="font-extrabold text-slate-900 text-sm mb-1">2. Stock Movement Audit Trail</h3>
          <p className="text-xs text-slate-500 leading-relaxed">
            Complete audit log of stock restocks (IN), customer sales (OUT), and audit adjustments.
          </p>
        </div>

        <div
          onClick={() => setReportType('expiry')}
          className={`p-6 rounded-3xl border cursor-pointer transition-all ${
            reportType === 'expiry'
              ? 'bg-emerald-50/80 border-emerald-300 shadow-md'
              : 'bg-white border-slate-200 hover:border-emerald-200 shadow-xs'
          }`}
        >
          <h3 className="font-extrabold text-slate-900 text-sm mb-1">3. Expiry Risk Summary</h3>
          <p className="text-xs text-slate-500 leading-relaxed">
            Analysis of batches expiring within 30, 60, and 90 days to prevent inventory loss.
          </p>
        </div>
      </div>

      {/* REPORT PREVIEW CARD */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b pb-4">
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-600 block">Report Preview</span>
            <h3 className="text-xl font-black text-slate-900 capitalize">{reportType} Report Summary</h3>
          </div>
          <span className="text-xs text-slate-400 font-bold">Branch: Apollo Pharmacy 24/7</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
            <span className="text-slate-400 block text-[10px] uppercase font-bold">Report Date</span>
            <span className="font-extrabold text-slate-900">{new Date().toLocaleDateString()}</span>
          </div>
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
            <span className="text-slate-400 block text-[10px] uppercase font-bold">Total Catalog Items</span>
            <span className="font-extrabold text-slate-900">32 Medicines</span>
          </div>
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
            <span className="text-slate-400 block text-[10px] uppercase font-bold">Total Strips Count</span>
            <span className="font-extrabold text-slate-900">1,480 Strips</span>
          </div>
          <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200">
            <span className="text-emerald-800 block text-[10px] uppercase font-bold">Stock Asset Valuation</span>
            <span className="font-black text-emerald-900 text-sm">₹1,42,850.00</span>
          </div>
        </div>
      </div>
    </div>
  );
}

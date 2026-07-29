'use client';

import React, { useState } from 'react';
import {
  UploadCloud,
  FileSpreadsheet,
  CheckCircle2,
  AlertCircle,
  PlusCircle,
  Database,
  ArrowRight,
} from 'lucide-react';

import { inventoryService, DEFAULT_PHARMACY_ID } from '../../services/inventoryService';

export default function BulkUploadPage() {
  const [activeTab, setActiveTab] = useState('single');
  const [successMsg, setSuccessMsg] = useState('');
  const [isUploading, setIsUploading] = useState(false);

  // Single Item State
  const [singleName, setSingleName] = useState('');
  const [singleQty, setSingleQty] = useState(100);
  const [singlePrice, setSinglePrice] = useState(45.0);

  // Bulk File State
  const [file, setFile] = useState(null);
  const [bulkRecords, setBulkRecords] = useState([]);

  const handleSingleSubmit = async (e) => {
    e.preventDefault();
    if (!singleName) return;
    setIsUploading(true);

    // Call service
    await inventoryService.bulkUploadInventory({
      pharmacy_id: DEFAULT_PHARMACY_ID,
      items: [
        {
          medicine_name: singleName,
          generic_name: singleName,
          stock_quantity: singleQty,
          price: singlePrice,
          is_available: true,
        },
      ],
    });

    setIsUploading(false);
    setSuccessMsg(`Successfully added '${singleName}' to PostgreSQL Inventory!`);
    setSingleName('');
    setTimeout(() => setSuccessMsg(''), 4000);
  };

  const handleFileChange = (e) => {
    const selected = e.target.files?.[0];
    if (selected) {
      setFile(selected);
      // Simulate parsed CSV records
      setBulkRecords([
        { medicine_name: 'Dolo 650 Tablet', generic_name: 'Paracetamol', stock_quantity: 200, price: 32.50 },
        { medicine_name: 'Augmentin 625 Duo', generic_name: 'Amoxicillin + Clavulanic', stock_quantity: 45, price: 204.00 },
        { medicine_name: 'Moxikind-CV 625', generic_name: 'Amoxicillin + Clavulanic', stock_quantity: 90, price: 115.00 },
        { medicine_name: 'Telma 40 Tablet', generic_name: 'Telmisartan', stock_quantity: 60, price: 108.00 },
      ]);
    }
  };

  const handleBulkSubmit = async () => {
    if (!bulkRecords.length) return;
    setIsUploading(true);

    await inventoryService.bulkUploadInventory({
      pharmacy_id: DEFAULT_PHARMACY_ID,
      items: bulkRecords,
    });

    setIsUploading(false);
    setSuccessMsg(`Successfully processed and inserted ${bulkRecords.length} records into PostgreSQL database!`);
    setBulkRecords([]);
    setFile(null);
    setTimeout(() => setSuccessMsg(''), 4000);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Title */}
      <div className="text-center max-w-2xl mx-auto">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-600 text-white flex items-center justify-center mx-auto mb-3 shadow-lg">
          <UploadCloud className="w-6 h-6" />
        </div>
        <h1 className="text-3xl font-black text-slate-900 tracking-tight">
          Upload Inventory Stock to PostgreSQL
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Add single medicine stock items or upload CSV bulk spreadsheets to sync inventory with MediSync
        </p>
      </div>

      {successMsg && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl text-xs font-bold flex items-center gap-2 shadow-sm">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Tabs */}
      <div className="flex justify-center gap-3">
        <button
          onClick={() => setActiveTab('single')}
          className={`px-5 py-2.5 rounded-2xl text-xs font-bold transition-all ${
            activeTab === 'single'
              ? 'bg-emerald-600 text-white shadow-md'
              : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
          }`}
        >
          Add Single Stock Item
        </button>
        <button
          onClick={() => setActiveTab('bulk')}
          className={`px-5 py-2.5 rounded-2xl text-xs font-bold transition-all ${
            activeTab === 'bulk'
              ? 'bg-emerald-600 text-white shadow-md'
              : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
          }`}
        >
          Bulk CSV Spreadsheet Upload
        </button>
      </div>

      {/* TAB 1: SINGLE ITEM FORM */}
      {activeTab === 'single' && (
        <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm max-w-xl mx-auto space-y-6">
          <h3 className="text-lg font-bold text-slate-900 border-b pb-3">Single Inventory Record Entry</h3>
          <form onSubmit={handleSingleSubmit} className="space-y-4 text-xs font-bold text-slate-700">
            <div>
              <label className="block mb-1.5 uppercase text-[10px] tracking-wider text-slate-500">Medicine Name</label>
              <input
                type="text"
                required
                value={singleName}
                onChange={(e) => setSingleName(e.target.value)}
                placeholder="e.g. Dolo 650 / Paracetamol"
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block mb-1.5 uppercase text-[10px] tracking-wider text-slate-500">Stock Quantity (Strips)</label>
                <input
                  type="number"
                  required
                  value={singleQty}
                  onChange={(e) => setSingleQty(parseInt(e.target.value) || 0)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block mb-1.5 uppercase text-[10px] tracking-wider text-slate-500">Price per Strip (₹)</label>
                <input
                  type="number"
                  step="0.01"
                  required
                  value={singlePrice}
                  onChange={(e) => setSinglePrice(parseFloat(e.target.value) || 0)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isUploading}
              className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-extrabold text-sm shadow-md transition-all flex items-center justify-center gap-2"
            >
              {isUploading ? 'Syncing with PostgreSQL...' : 'Insert Stock Record into PostgreSQL'}
            </button>
          </form>
        </div>
      )}

      {/* TAB 2: BULK CSV UPLOAD */}
      {activeTab === 'bulk' && (
        <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm max-w-2xl mx-auto space-y-6">
          <input
            type="file"
            id="csv-file-input"
            accept=".csv,.json"
            className="hidden"
            onChange={handleFileChange}
          />

          {!file ? (
            <label
              htmlFor="csv-file-input"
              className="flex flex-col items-center justify-center p-10 border-2 border-dashed border-emerald-300 hover:border-emerald-500 rounded-3xl cursor-pointer bg-emerald-50/40 hover:bg-emerald-50 transition-colors group text-center"
            >
              <FileSpreadsheet className="w-12 h-12 text-emerald-600 group-hover:scale-110 transition-transform mb-3" />
              <span className="text-sm font-bold text-slate-900 mb-1">
                Upload CSV Inventory File Here
              </span>
              <span className="text-xs text-slate-400">Supports CSV, Excel exported data formats</span>
            </label>
          ) : (
            <div className="space-y-4">
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <FileSpreadsheet className="w-8 h-8 text-emerald-600" />
                  <div>
                    <h5 className="font-bold text-slate-900 text-xs">{file.name}</h5>
                    <span className="text-[10px] text-slate-400">Parsed {bulkRecords.length} medicine records</span>
                  </div>
                </div>
                <button
                  onClick={() => setFile(null)}
                  className="text-xs text-rose-600 font-bold hover:underline"
                >
                  Remove File
                </button>
              </div>

              {/* Preview Table */}
              <div className="overflow-x-auto border border-slate-100 rounded-2xl">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-100 text-slate-600 font-bold">
                    <tr>
                      <th className="p-2.5">Medicine</th>
                      <th className="p-2.5">Generic</th>
                      <th className="p-2.5">Qty</th>
                      <th className="p-2.5">Price</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {bulkRecords.map((r, i) => (
                      <tr key={i}>
                        <td className="p-2.5 font-bold">{r.medicine_name}</td>
                        <td className="p-2.5 text-slate-500">{r.generic_name}</td>
                        <td className="p-2.5">{r.stock_quantity}</td>
                        <td className="p-2.5 font-bold">₹{r.price}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <button
                onClick={handleBulkSubmit}
                disabled={isUploading}
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-extrabold text-sm shadow-md transition-all flex items-center justify-center gap-2"
              >
                {isUploading ? 'Executing PostgreSQL Bulk Insertion...' : `Import ${bulkRecords.length} Items into PostgreSQL`}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

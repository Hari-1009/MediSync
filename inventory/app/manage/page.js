'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Search,
  Download,
  Filter,
  Plus,
  Minus,
  Trash2,
  Save,
  CheckCircle2,
  RefreshCcw,
  Boxes,
  Sparkles,
} from 'lucide-react';

import { inventoryService, DEFAULT_PHARMACY_ID } from '../../services/inventoryService';

export default function InventoryManagementPage() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [loading, setLoading] = useState(true);
  const [toastMsg, setToastMsg] = useState('');

  const loadData = async () => {
    setLoading(true);
    const res = await inventoryService.getPharmacyInventory(DEFAULT_PHARMACY_ID);
    if (res.data?.items) {
      setItems(res.data.items);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleQtyChange = (id, delta) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const newQty = Math.max(0, item.stock_quantity + delta);
          let newStatus = "in_stock";
          if (newQty === 0) newStatus = "out_of_stock";
          else if (newQty < 20) newStatus = "low_stock";
          return { ...item, stock_quantity: newQty, is_available: newQty > 0, status: newStatus };
        }
        return item;
      })
    );
  };

  const handlePriceChange = (id, field, val) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          return { ...item, [field]: parseFloat(val) || 0 };
        }
        return item;
      })
    );
  };

  const handleSaveItem = async (item) => {
    setToastMsg(`Saving ${item.medicine?.name || 'stock'} to PostgreSQL...`);
    await inventoryService.updateStock(item.id, {
      stock_quantity: item.stock_quantity,
      price: item.price,
      purchase_price: item.purchase_price,
      batch_number: item.batch_number,
      expiry_date: item.expiry_date,
      is_available: item.stock_quantity > 0,
      status: item.status,
    });
    setTimeout(() => setToastMsg('Updated record successfully in PostgreSQL!'), 800);
    setTimeout(() => setToastMsg(''), 3000);
  };

  const handleDeleteItem = async (id) => {
    if (confirm('Are you sure you want to remove this medicine from inventory?')) {
      await inventoryService.deleteInventoryItem(id);
      setItems((prev) => prev.filter((item) => item.id !== id));
    }
  };

  const handleExportCSV = () => {
    const headers = "SKU,Brand Name,Generic Name,Salt Composition,Strength,Batch Number,Expiry Date,Stock Quantity,Purchase Price,Selling Price,Status\n";
    const rows = items.map(i => 
      `"${i.sku || 'SKU-001'}","${i.medicine?.name || ''}","${i.medicine?.generic_name || ''}","${i.medicine?.composition || ''}","${i.medicine?.strength || ''}","${i.batch_number || 'BATCH-A1'}","${i.expiry_date || ''}",${i.stock_quantity},${i.purchase_price || 0},${i.price},"${i.status}"`
    ).join("\n");
    
    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `MediSync_Inventory_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
  };

  const filteredItems = items.filter((item) => {
    const medName = item.medicine?.name?.toLowerCase() || '';
    const genName = item.medicine?.generic_name?.toLowerCase() || '';
    const saltComp = item.medicine?.composition?.toLowerCase() || '';
    const matchesSearch = medName.includes(search.toLowerCase()) || genName.includes(search.toLowerCase()) || saltComp.includes(search.toLowerCase());

    if (selectedStatus === 'low') return matchesSearch && item.stock_quantity < 20 && item.stock_quantity > 0;
    if (selectedStatus === 'out') return matchesSearch && item.stock_quantity === 0;
    return matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <Boxes className="w-8 h-8 text-emerald-600" /> Inventory Management ⭐
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Complete inventory list with SKU, batch numbers, salt compositions, stock quantities, and dual pricing
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={handleExportCSV}
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-md transition-all flex items-center gap-2"
          >
            <Download className="w-4 h-4" /> Export CSV Spreadsheet
          </button>
          <Link href="/add">
            <button className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold shadow-md transition-all flex items-center gap-2">
              + Add New Medicine
            </button>
          </Link>
        </div>
      </div>

      {toastMsg && (
        <div className="p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl text-xs font-bold flex items-center gap-2 shadow-sm">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* FILTER & SEARCH TOOLBAR */}
      <div className="bg-white p-4 rounded-3xl border border-slate-200/80 shadow-xs flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by brand name (Dolo), generic salt, composition, or SKU..."
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-emerald-500 font-semibold"
          />
        </div>

        <div className="flex items-center gap-2 text-xs font-bold shrink-0">
          <Filter className="w-4 h-4 text-slate-400" />
          <button
            onClick={() => setSelectedStatus('all')}
            className={`px-3 py-1.5 rounded-xl transition-all ${selectedStatus === 'all' ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-600'}`}
          >
            All ({items.length})
          </button>
          <button
            onClick={() => setSelectedStatus('low')}
            className={`px-3 py-1.5 rounded-xl transition-all ${selectedStatus === 'low' ? 'bg-amber-600 text-white' : 'bg-slate-100 text-slate-600'}`}
          >
            Low Stock
          </button>
          <button
            onClick={() => setSelectedStatus('out')}
            className={`px-3 py-1.5 rounded-xl transition-all ${selectedStatus === 'out' ? 'bg-rose-600 text-white' : 'bg-slate-100 text-slate-600'}`}
          >
            Out of Stock
          </button>
        </div>
      </div>

      {/* COMPREHENSIVE MEDICINE TABLE */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-900 text-white uppercase text-[10px] font-extrabold tracking-wider">
                <th className="py-3.5 px-4">SKU / Brand</th>
                <th className="py-3.5 px-4">Generic Salt Composition</th>
                <th className="py-3.5 px-4">Batch Number</th>
                <th className="py-3.5 px-4">Expiry Date</th>
                <th className="py-3.5 px-4 text-center">Stock Quantity</th>
                <th className="py-3.5 px-4">Purchase (₹)</th>
                <th className="py-3.5 px-4">Selling (₹)</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-semibold">
              {filteredItems.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3.5 px-4">
                    <span className="text-[10px] text-slate-400 font-mono block">{item.sku || 'SKU-001'}</span>
                    <span className="font-extrabold text-slate-900 block">{item.medicine?.name}</span>
                  </td>
                  <td className="py-3.5 px-4 text-slate-600">
                    <span className="font-bold text-emerald-700 block">{item.medicine?.generic_name}</span>
                    <span className="text-[11px] text-slate-400 block line-clamp-1">{item.medicine?.composition}</span>
                  </td>
                  <td className="py-3.5 px-4 text-slate-700 font-mono text-[11px]">
                    {item.batch_number || 'BATCH-2026-A1'}
                  </td>
                  <td className="py-3.5 px-4 text-slate-700 text-[11px]">
                    {item.expiry_date || '2027-12-31'}
                  </td>
                  {/* Inline Stock Quantity Controls */}
                  <td className="py-3.5 px-4">
                    <div className="flex items-center justify-center gap-1.5">
                      <button
                        onClick={() => handleQtyChange(item.id, -10)}
                        className="w-6 h-6 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-md flex items-center justify-center font-bold"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-12 text-center font-extrabold text-slate-900 bg-slate-50 py-1 rounded-lg border border-slate-200">
                        {item.stock_quantity}
                      </span>
                      <button
                        onClick={() => handleQtyChange(item.id, 10)}
                        className="w-6 h-6 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-md flex items-center justify-center font-bold"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </td>
                  {/* Purchase Price */}
                  <td className="py-3.5 px-4">
                    <input
                      type="number"
                      value={item.purchase_price || (item.price * 0.7).toFixed(2)}
                      onChange={(e) => handlePriceChange(item.id, 'purchase_price', e.target.value)}
                      className="w-16 px-2 py-1 bg-slate-50 border border-slate-200 rounded-lg text-slate-700 text-xs font-semibold"
                    />
                  </td>
                  {/* Selling Price */}
                  <td className="py-3.5 px-4">
                    <input
                      type="number"
                      value={item.price}
                      onChange={(e) => handlePriceChange(item.id, 'price', e.target.value)}
                      className="w-16 px-2 py-1 bg-emerald-50 border border-emerald-200 rounded-lg font-extrabold text-slate-900 text-xs"
                    />
                  </td>
                  <td className="py-3.5 px-4">
                    <span
                      className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold ${
                        item.stock_quantity === 0
                          ? 'bg-rose-100 text-rose-800 border border-rose-300'
                          : item.stock_quantity < 20
                          ? 'bg-amber-100 text-amber-800 border border-amber-300'
                          : 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                      }`}
                    >
                      {item.stock_quantity === 0 ? 'Out of Stock' : item.stock_quantity < 20 ? 'Low Stock' : 'In Stock'}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right space-x-1.5">
                    <button
                      onClick={() => handleSaveItem(item)}
                      className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-bold text-[11px] inline-flex items-center gap-1 transition-all"
                    >
                      <Save className="w-3 h-3" /> Save
                    </button>
                    <button
                      onClick={() => handleDeleteItem(item.id)}
                      className="p-1 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-lg transition-colors inline-flex items-center"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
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

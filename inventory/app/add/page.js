'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  PlusCircle,
  Pill,
  CheckCircle2,
  Boxes,
  DollarSign,
  Building,
  Calendar,
  FileText,
} from 'lucide-react';

import { inventoryService, DEFAULT_PHARMACY_ID } from '../../services/inventoryService';

export default function AddMedicinePage() {
  const router = useRouter();
  const [success, setSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    brandName: '',
    genericName: '',
    saltComposition: '',
    strength: '650 mg',
    category: 'analgesics',
    batchNumber: 'BATCH-2026-A1',
    quantity: 100,
    unit: 'strip',
    purchasePrice: 20.0,
    sellingPrice: 32.5,
    manufacturer: 'Micro Labs Ltd',
    mfgDate: '2025-01-01',
    expiryDate: '2027-12-31',
    prescriptionRequired: false,
    storageInstructions: 'Store below 30°C in a dry place.',
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    await inventoryService.bulkUploadInventory({
      pharmacy_id: DEFAULT_PHARMACY_ID,
      items: [
        {
          medicine_name: formData.brandName,
          generic_name: formData.genericName,
          stock_quantity: parseInt(formData.quantity) || 0,
          price: parseFloat(formData.sellingPrice) || 0,
          discount_percentage: 0.0,
          is_available: true,
          expiry_date: formData.expiryDate,
        },
      ],
    });

    setIsSubmitting(false);
    setSuccess(true);
    setTimeout(() => {
      setSuccess(false);
      router.push('/manage');
    }, 1500);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Title */}
      <div>
        <h1 className="text-3xl font-black text-slate-900 tracking-tight flex items-center gap-2">
          <PlusCircle className="w-8 h-8 text-emerald-600" /> Add New Medicine Stock
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Enter master composition metadata, batch numbers, dual pricing, and expiry parameters into PostgreSQL
        </p>
      </div>

      {success && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl text-xs font-bold flex items-center gap-2 shadow-sm">
          <CheckCircle2 className="w-5 h-5 text-emerald-600" />
          <span>Medicine added successfully to PostgreSQL Master Catalog and Pharmacy Inventory!</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* SECTION 1: BASIC INFORMATION */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-4">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider border-b pb-2 flex items-center gap-2">
            <Pill className="w-4 h-4 text-emerald-600" /> 1. Basic Medicine Information
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-bold text-slate-700">
            <div>
              <label className="block mb-1 text-slate-500">Brand Name *</label>
              <input
                type="text"
                name="brandName"
                required
                value={formData.brandName}
                onChange={handleChange}
                placeholder="e.g. Dolo 650 Tablet"
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block mb-1 text-slate-500">Generic Name *</label>
              <input
                type="text"
                name="genericName"
                required
                value={formData.genericName}
                onChange={handleChange}
                placeholder="e.g. Paracetamol 650mg"
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block mb-1 text-slate-500">Salt Composition *</label>
              <input
                type="text"
                name="saltComposition"
                required
                value={formData.saltComposition}
                onChange={handleChange}
                placeholder="e.g. Paracetamol IP 650 mg"
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block mb-1 text-slate-500">Strength</label>
                <input
                  type="text"
                  name="strength"
                  value={formData.strength}
                  onChange={handleChange}
                  placeholder="650 mg"
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-emerald-500"
                />
              </div>
              <div>
                <label className="block mb-1 text-slate-500">Category</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-emerald-500"
                >
                  <option value="analgesics">Pain &amp; Fever Relief</option>
                  <option value="antibiotics">Antibiotics &amp; Antivirals</option>
                  <option value="cardiology">Cardiology &amp; BP</option>
                  <option value="diabetic">Diabetic Care</option>
                  <option value="vitamins">Vitamins &amp; Supplements</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 2: STOCK & PRICING */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-4">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider border-b pb-2 flex items-center gap-2">
            <Boxes className="w-4 h-4 text-emerald-600" /> 2. Stock Batch &amp; Dual Pricing
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 text-xs font-bold text-slate-700">
            <div>
              <label className="block mb-1 text-slate-500">Batch Number *</label>
              <input
                type="text"
                name="batchNumber"
                required
                value={formData.batchNumber}
                onChange={handleChange}
                placeholder="BATCH-2026-A1"
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-emerald-500 font-mono"
              />
            </div>

            <div>
              <label className="block mb-1 text-slate-500">Initial Quantity</label>
              <input
                type="number"
                name="quantity"
                value={formData.quantity}
                onChange={handleChange}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block mb-1 text-slate-500">Purchase Price (₹)</label>
              <input
                type="number"
                step="0.01"
                name="purchasePrice"
                value={formData.purchasePrice}
                onChange={handleChange}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block mb-1 text-slate-500">Selling Price (₹) *</label>
              <input
                type="number"
                step="0.01"
                name="sellingPrice"
                required
                value={formData.sellingPrice}
                onChange={handleChange}
                className="w-full px-3.5 py-2 bg-emerald-50 border border-emerald-200 rounded-xl text-slate-900 focus:outline-none focus:border-emerald-500 font-extrabold"
              />
            </div>
          </div>
        </div>

        {/* SECTION 3: DATES & MANUFACTURER */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-4">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider border-b pb-2 flex items-center gap-2">
            <Calendar className="w-4 h-4 text-emerald-600" /> 3. Dates, Manufacturer &amp; Restrictions
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-bold text-slate-700">
            <div>
              <label className="block mb-1 text-slate-500">Manufacturer Company</label>
              <input
                type="text"
                name="manufacturer"
                value={formData.manufacturer}
                onChange={handleChange}
                placeholder="Micro Labs Ltd"
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block mb-1 text-slate-500">Manufacturing Date</label>
              <input
                type="date"
                name="mfgDate"
                value={formData.mfgDate}
                onChange={handleChange}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block mb-1 text-slate-500">Expiry Date *</label>
              <input
                type="date"
                name="expiryDate"
                required
                value={formData.expiryDate}
                onChange={handleChange}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          <div className="pt-2">
            <label className="flex items-center gap-2 cursor-pointer select-none text-xs font-bold text-slate-700">
              <input
                type="checkbox"
                name="prescriptionRequired"
                checked={formData.prescriptionRequired}
                onChange={handleChange}
                className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500"
              />
              <span>Prescription Required (Rx Medicine)</span>
            </label>
          </div>
        </div>

        {/* SUBMIT BUTTON */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl font-black text-sm shadow-lg transition-all flex items-center justify-center gap-2"
        >
          {isSubmitting ? 'Syncing to PostgreSQL...' : 'Save Medicine to PostgreSQL Inventory'}
        </button>
      </form>
    </div>
  );
}

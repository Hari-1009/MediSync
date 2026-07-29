'use client';

import React, { useState } from 'react';
import { ShieldCheck, Building2, Boxes, Users, CheckCircle2, XCircle, AlertCircle, PlusCircle, Search } from 'lucide-react';

export default function AdminPortalPage() {
  const [activeTab, setActiveTab] = useState('catalog');

  const masterMedicines = [
    { id: '1', brand: 'Dolo 650 Tablet', generic: 'Paracetamol 650mg', composition: 'Paracetamol IP 650 mg', strength: '650 mg', category: 'Analgesics', manufacturer: 'Micro Labs Ltd', rx: false },
    { id: '2', brand: 'Augmentin 625 Duo', generic: 'Amoxicillin + Clavulanic', composition: 'Amoxicillin 500 mg + Clavulanic 125 mg', strength: '625 mg', category: 'Antibiotics', manufacturer: 'GSK India', rx: true },
    { id: '3', brand: 'Moxikind-CV 625', generic: 'Amoxicillin + Clavulanic', composition: 'Amoxicillin 500 mg + Clavulanic 125 mg', strength: '625 mg', category: 'Antibiotics', manufacturer: 'Mankind Pharma', rx: true },
    { id: '4', brand: 'Glycomet 500mg', generic: 'Metformin Hydrochloride', composition: 'Metformin HCl 500 mg', strength: '500 mg', category: 'Diabetic Care', manufacturer: 'USV Ltd', rx: true },
  ];

  const pharmaciesList = [
    { id: 'p1', name: 'Apollo Pharmacy 24/7', license: 'TN-MED-2026-8899', city: 'Chennai', status: 'verified', owner: 'Dr. Rajesh Kumar' },
    { id: 'p2', name: 'MedPlus Wellness Pharmacy', license: 'TN-MED-2026-9910', city: 'Chennai', status: 'verified', owner: 'Senthil Nathan' },
    { id: 'p3', name: 'Jan Aushadhi Generic Medical', license: 'GOV-TN-2026-0012', city: 'Chennai', status: 'verified', owner: 'Govt. Dispensary' },
    { id: 'p4', name: 'Wellness Medico & Health', license: 'TN-MED-2026-4412', city: 'Madurai', status: 'pending', owner: 'K. Venkatesh' },
  ];

  return (
    <div className="space-y-8">
      {/* Admin Title */}
      <div className="bg-gradient-to-r from-purple-950 via-slate-900 to-indigo-950 text-white rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 relative z-10">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 text-xs font-bold mb-3 border border-purple-500/30">
              <ShieldCheck className="w-4 h-4 text-purple-400" /> Platform Super Admin Access
            </div>
            <h1 className="text-3xl font-black tracking-tight text-white">
              MediSync Admin Portal &amp; Master Catalog
            </h1>
            <p className="text-xs text-slate-300 mt-1 max-w-xl">
              Maintain standardized master medicine metadata to prevent duplicate typing and approve registered pharmacy stores across the platform.
            </p>
          </div>
        </div>
      </div>

      {/* PLATFORM SUMMARY CARDS */}
      <div className="grid grid-cols-2 lg:grid-cols-6 gap-4">
        <div className="bg-white p-4 rounded-3xl border border-slate-200/80 shadow-xs space-y-1">
          <span className="text-[10px] font-extrabold text-slate-400 uppercase">Total Pharmacies</span>
          <h3 className="text-2xl font-black text-slate-900">4</h3>
        </div>
        <div className="bg-white p-4 rounded-3xl border border-slate-200/80 shadow-xs space-y-1">
          <span className="text-[10px] font-extrabold text-emerald-600 uppercase">Verified Stores</span>
          <h3 className="text-2xl font-black text-emerald-600">3</h3>
        </div>
        <div className="bg-amber-50 p-4 rounded-3xl border border-amber-200 shadow-xs space-y-1">
          <span className="text-[10px] font-extrabold text-amber-700 uppercase">Pending Approvals</span>
          <h3 className="text-2xl font-black text-amber-900">1</h3>
        </div>
        <div className="bg-white p-4 rounded-3xl border border-slate-200/80 shadow-xs space-y-1">
          <span className="text-[10px] font-extrabold text-purple-600 uppercase">Master Medicines</span>
          <h3 className="text-2xl font-black text-purple-900">32</h3>
        </div>
        <div className="bg-white p-4 rounded-3xl border border-slate-200/80 shadow-xs space-y-1">
          <span className="text-[10px] font-extrabold text-slate-400 uppercase">Registered Users</span>
          <h3 className="text-2xl font-black text-slate-900">1,420</h3>
        </div>
        <div className="bg-white p-4 rounded-3xl border border-slate-200/80 shadow-xs space-y-1">
          <span className="text-[10px] font-extrabold text-sky-600 uppercase">Active Patients</span>
          <h3 className="text-2xl font-black text-sky-600">890</h3>
        </div>
      </div>

      {/* TABS */}
      <div className="flex gap-2 border-b pb-3 border-slate-200">
        <button
          onClick={() => setActiveTab('catalog')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'catalog' ? 'bg-purple-600 text-white shadow-sm' : 'bg-white text-slate-600'
          }`}
        >
          Master Medicine Catalog (Standardized Database)
        </button>
        <button
          onClick={() => setActiveTab('pharmacies')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'pharmacies' ? 'bg-purple-600 text-white shadow-sm' : 'bg-white text-slate-600'
          }`}
        >
          Pharmacy Approvals &amp; Management
        </button>
      </div>

      {/* TAB 1: MASTER MEDICINE CATALOG */}
      {activeTab === 'catalog' && (
        <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b pb-3">
            <div>
              <h3 className="text-base font-bold text-slate-900">Standardized Master Medicine Catalog</h3>
              <p className="text-xs text-slate-400">Pharmacies select from this database to add stock and prevent duplicate medicine entries</p>
            </div>
            <button className="px-3.5 py-1.5 bg-purple-600 text-white font-bold text-xs rounded-xl shadow-sm hover:bg-purple-700">
              + Add Master Medicine
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="bg-slate-900 text-white uppercase text-[10px] font-extrabold tracking-wider">
                  <th className="p-3">Brand Name</th>
                  <th className="p-3">Generic Name</th>
                  <th className="p-3">Salt Composition</th>
                  <th className="p-3">Strength</th>
                  <th className="p-3">Category</th>
                  <th className="p-3">Manufacturer</th>
                  <th className="p-3">Rx Req.</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-semibold">
                {masterMedicines.map((m) => (
                  <tr key={m.id} className="hover:bg-slate-50">
                    <td className="p-3 font-black text-slate-900">{m.brand}</td>
                    <td className="p-3 font-bold text-purple-700">{m.generic}</td>
                    <td className="p-3 text-slate-600">{m.composition}</td>
                    <td className="p-3 text-slate-900 font-bold">{m.strength}</td>
                    <td className="p-3 text-slate-500">{m.category}</td>
                    <td className="p-3 text-slate-700">{m.manufacturer}</td>
                    <td className="p-3">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${m.rx ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'}`}>
                        {m.rx ? 'Rx Required' : 'OTC'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: PHARMACY APPROVALS */}
      {activeTab === 'pharmacies' && (
        <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-xs space-y-4">
          <h3 className="text-base font-bold text-slate-900 border-b pb-3">Registered Pharmacy Approval Queue</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="bg-slate-900 text-white uppercase text-[10px] font-extrabold tracking-wider">
                  <th className="p-3">Pharmacy Name</th>
                  <th className="p-3">Drug License</th>
                  <th className="p-3">City</th>
                  <th className="p-3">Owner / Manager</th>
                  <th className="p-3">Status</th>
                  <th className="p-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-semibold">
                {pharmaciesList.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50">
                    <td className="p-3 font-black text-slate-900">{p.name}</td>
                    <td className="p-3 font-mono text-[11px] text-slate-600">{p.license}</td>
                    <td className="p-3 text-slate-700">{p.city}</td>
                    <td className="p-3 text-slate-700">{p.owner}</td>
                    <td className="p-3">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${p.status === 'verified' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>
                        {p.status === 'verified' ? 'Verified' : 'Pending Approval'}
                      </span>
                    </td>
                    <td className="p-3 text-right space-x-2">
                      {p.status === 'pending' ? (
                        <button className="px-3 py-1 bg-emerald-600 text-white font-bold rounded-lg hover:bg-emerald-700">
                          Approve Store
                        </button>
                      ) : (
                        <button className="px-3 py-1 bg-slate-100 text-slate-700 font-bold rounded-lg hover:bg-slate-200">
                          View Details
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

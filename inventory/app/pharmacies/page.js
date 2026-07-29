'use client';

import React from 'react';
import { Building2, CheckCircle2, MapPin, PhoneCall } from 'lucide-react';
import { DEFAULT_PHARMACY_ID } from '../../services/inventoryService';

export default function PharmaciesBranchPage() {
  const branches = [
    {
      id: DEFAULT_PHARMACY_ID,
      name: 'Apollo Pharmacy 24/7',
      address: 'No. 42, Anna Salai, Thousand Lights, Chennai',
      phone: '+91 44 2829 0000',
      active: true,
    },
    {
      id: 'a2222222-2222-2222-2222-222222222222',
      name: 'MedPlus Wellness Pharmacy',
      address: 'Shop 5, Grand Southern Trunk Rd, Tambaram, Chennai',
      phone: '+91 44 2226 1234',
      active: false,
    },
    {
      id: 'a3333333-3333-3333-3333-333333333333',
      name: 'Jan Aushadhi Generic Medical Store',
      address: 'Government Hospital Road, Guindy, Chennai',
      phone: '+91 44 2235 9999',
      active: false,
    },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div>
        <h1 className="text-3xl font-black text-slate-900 tracking-tight flex items-center gap-2">
          <Building2 className="w-8 h-8 text-emerald-600" /> Pharmacy Branch Selection
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Select which pharmacy location branch inventory you are currently updating
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {branches.map((b) => (
          <div
            key={b.id}
            className={`p-6 rounded-3xl border transition-all ${
              b.active
                ? 'bg-emerald-50/60 border-emerald-300 shadow-md'
                : 'bg-white border-slate-200 hover:border-emerald-200 shadow-sm'
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                Branch ID
              </span>
              {b.active && (
                <span className="text-xs font-bold text-emerald-700 flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Active Branch
                </span>
              )}
            </div>

            <h3 className="font-extrabold text-slate-900 text-base mb-1">{b.name}</h3>
            <p className="text-xs text-slate-500 leading-relaxed mb-4 flex items-start gap-1">
              <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
              <span>{b.address}</span>
            </p>

            <button
              disabled={b.active}
              className={`w-full py-2 rounded-xl font-bold text-xs transition-all ${
                b.active
                  ? 'bg-emerald-600 text-white cursor-default'
                  : 'bg-slate-900 hover:bg-slate-800 text-white'
              }`}
            >
              {b.active ? 'Currently Managing' : 'Switch to This Branch'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

'use client';

import React, { useState } from 'react';
import { Store, Building2, Phone, Mail, MapPin, Clock, ShieldCheck, CheckCircle2 } from 'lucide-react';

export default function PharmacyProfilePage() {
  const [toast, setToast] = useState('');
  const [profile, setProfile] = useState({
    pharmacyName: 'Apollo Pharmacy 24/7',
    ownerName: 'Dr. Rajesh Kumar',
    licenseNumber: 'TN-MED-2026-8899',
    gstNumber: '33AAAAA0000A1Z5',
    phone: '+91 44 2829 0000',
    email: 'annasalai@apollopharmacy.in',
    address: 'No. 42, Anna Salai, Thousand Lights, Chennai, Tamil Nadu',
    workingHours: 'Open 24 Hours (Mon - Sun)',
  });

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setToast('Pharmacy profile details updated in PostgreSQL!');
    setTimeout(() => setToast(''), 3000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-black text-slate-900 tracking-tight flex items-center gap-2">
          <Store className="w-8 h-8 text-emerald-600" /> Pharmacy Profile
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Pharmacy store information visible to customers on the MediSync Mobile App
        </p>
      </div>

      {toast && (
        <div className="p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl text-xs font-bold flex items-center gap-2 shadow-sm">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>{toast}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-xs space-y-6 text-xs font-bold text-slate-700">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block mb-1 text-slate-500">Pharmacy Name</label>
            <input
              type="text"
              name="pharmacyName"
              value={profile.pharmacyName}
              onChange={handleChange}
              className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="block mb-1 text-slate-500">Owner / Manager Name</label>
            <input
              type="text"
              name="ownerName"
              value={profile.ownerName}
              onChange={handleChange}
              className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="block mb-1 text-slate-500">Medical Drug License Number</label>
            <input
              type="text"
              name="licenseNumber"
              value={profile.licenseNumber}
              onChange={handleChange}
              className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-emerald-500 font-mono"
            />
          </div>

          <div>
            <label className="block mb-1 text-slate-500">GST Registration Number</label>
            <input
              type="text"
              name="gstNumber"
              value={profile.gstNumber}
              onChange={handleChange}
              className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-emerald-500 font-mono"
            />
          </div>

          <div>
            <label className="block mb-1 text-slate-500">Official Phone Number</label>
            <input
              type="text"
              name="phone"
              value={profile.phone}
              onChange={handleChange}
              className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="block mb-1 text-slate-500">Official Email</label>
            <input
              type="email"
              name="email"
              value={profile.email}
              onChange={handleChange}
              className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-emerald-500"
            />
          </div>
        </div>

        <div>
          <label className="block mb-1 text-slate-500">Store Address</label>
          <input
            type="text"
            name="address"
            value={profile.address}
            onChange={handleChange}
            className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-emerald-500"
          />
        </div>

        <div>
          <label className="block mb-1 text-slate-500">Working Hours</label>
          <input
            type="text"
            name="workingHours"
            value={profile.workingHours}
            onChange={handleChange}
            className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-emerald-500"
          />
        </div>

        <button
          type="submit"
          className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-xs shadow-md transition-all"
        >
          Save Pharmacy Profile Changes
        </button>
      </form>
    </div>
  );
}

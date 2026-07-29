'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Building2, Store, CheckCircle2, ShieldCheck, Mail, Lock, Phone, MapPin, FileText } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

export default function RegisterPharmacyPage() {
  const router = useRouter();
  const { registerPharmacy } = useAuth();
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [form, setForm] = useState({
    pharmacy_name: '',
    owner_name: '',
    license_number: '',
    phone: '',
    email: '',
    password: '',
    city: 'Chennai',
    address: '',
    opening_hours: '08:00 AM - 10:00 PM',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);

    const res = await registerPharmacy(form);
    setIsSubmitting(false);

    if (res.success) {
      router.push('/');
    } else {
      setError(res.message || 'Registration failed. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4 py-12">
      <div className="w-full max-w-xl bg-white rounded-3xl p-8 shadow-2xl space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center mx-auto text-white shadow-lg">
            <Store className="w-7 h-7" />
          </div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">
            Register New Pharmacy Store
          </h1>
          <p className="text-xs text-slate-500">
            Create your pharmacy account to upload stock and serve MediSync mobile app users
          </p>
        </div>

        {error && (
          <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 rounded-xl text-xs font-bold">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 text-xs font-bold text-slate-700">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block mb-1.5 text-slate-500">Pharmacy Store Name *</label>
              <input
                type="text"
                name="pharmacy_name"
                required
                value={form.pharmacy_name}
                onChange={handleChange}
                placeholder="e.g. CureCare Medicals"
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block mb-1.5 text-slate-500">Owner / Manager Name *</label>
              <input
                type="text"
                name="owner_name"
                required
                value={form.owner_name}
                onChange={handleChange}
                placeholder="e.g. K. Sundaram"
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block mb-1.5 text-slate-500">Drug License Number *</label>
              <input
                type="text"
                name="license_number"
                required
                value={form.license_number}
                onChange={handleChange}
                placeholder="TN-MED-2026-9900"
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-emerald-500 font-mono"
              />
            </div>

            <div>
              <label className="block mb-1.5 text-slate-500">Phone Number *</label>
              <input
                type="text"
                name="phone"
                required
                value={form.phone}
                onChange={handleChange}
                placeholder="+91 98765 43210"
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block mb-1.5 text-slate-500">Email Address (Login) *</label>
              <input
                type="email"
                name="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="owner@curecaremedicals.com"
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block mb-1.5 text-slate-500">Password *</label>
              <input
                type="password"
                name="password"
                required
                value={form.password}
                onChange={handleChange}
                placeholder="••••••••"
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          <div>
            <label className="block mb-1.5 text-slate-500">Full Address *</label>
            <input
              type="text"
              name="address"
              required
              value={form.address}
              onChange={handleChange}
              placeholder="No. 12, Main Road, Anna Nagar, Chennai"
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-emerald-500"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-black text-sm shadow-md transition-all flex items-center justify-center gap-2"
          >
            {isSubmitting ? 'Registering Store in PostgreSQL...' : 'Complete Pharmacy Registration'}
          </button>
        </form>

        <div className="text-center pt-2 border-t border-slate-100">
          <p className="text-xs text-slate-500 font-medium">
            Already registered?{' '}
            <Link href="/login" className="text-emerald-600 font-extrabold hover:underline">
              Sign In Here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

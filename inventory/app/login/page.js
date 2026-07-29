'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Building2, Lock, Mail, ArrowRight, ShieldCheck, Store, Sparkles } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);

    const res = await login(email, password);
    setIsSubmitting(false);

    if (res.success) {
      if (res.user?.role === 'super_admin') {
        router.push('/admin');
      } else {
        router.push('/');
      }
    } else {
      setError(res.message || 'Login failed. Please check credentials.');
    }
  };

  const handleDemoPharmacyLogin = async () => {
    setEmail('pharmacy@apollopharmacy.in');
    setPassword('Password@123');
    setIsSubmitting(true);
    const res = await login('pharmacy@apollopharmacy.in', 'Password@123');
    setIsSubmitting(false);
    if (res.success) router.push('/');
  };

  const handleDemoAdminLogin = async () => {
    setEmail('admin@medisync.com');
    setPassword('Admin@123');
    setIsSubmitting(true);
    const res = await login('admin@medisync.com', 'Admin@123');
    setIsSubmitting(false);
    if (res.success) router.push('/admin');
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-3xl p-8 shadow-2xl space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center mx-auto text-white shadow-lg">
            <Building2 className="w-7 h-7" />
          </div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">
            Pharmacy Inventory Portal
          </h1>
          <p className="text-xs text-slate-500">
            Sign in to manage store stock &amp; PostgreSQL live synchronization
          </p>
        </div>

        {error && (
          <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 rounded-xl text-xs font-bold">
            {error}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4 text-xs font-bold text-slate-700">
          <div>
            <label className="block mb-1.5 text-slate-500">Email Address</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="pharmacy@apollopharmacy.in"
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          <div>
            <label className="block mb-1.5 text-slate-500">Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-black text-sm shadow-md transition-all flex items-center justify-center gap-2"
          >
            {isSubmitting ? 'Authenticating...' : 'Sign In to Pharmacy Portal'}
          </button>
        </form>

        {/* DEMO ONE-CLICK BUTTONS */}
        <div className="pt-2 border-t border-slate-100 space-y-2">
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block text-center">
            Instant Demo Logins
          </span>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={handleDemoPharmacyLogin}
              className="py-2.5 px-3 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-all"
            >
              <Store className="w-4 h-4 text-emerald-600" /> Pharmacy Demo
            </button>
            <button
              onClick={handleDemoAdminLogin}
              className="py-2.5 px-3 bg-purple-50 hover:bg-purple-100 text-purple-800 border border-purple-200 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-all"
            >
              <ShieldCheck className="w-4 h-4 text-purple-600" /> Admin Demo
            </button>
          </div>
        </div>

        <div className="text-center pt-2">
          <p className="text-xs text-slate-500 font-medium">
            New Pharmacy Store?{' '}
            <Link href="/register" className="text-emerald-600 font-extrabold hover:underline">
              Register New Pharmacy
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

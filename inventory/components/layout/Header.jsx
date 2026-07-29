'use client';

import React from 'react';
import Link from 'next/link';
import { Store, Bell, Search, LogOut, ShieldCheck, UserCheck } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

export default function Header() {
  const { user, pharmacy, logout, role } = useAuth();

  return (
    <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-8 flex items-center justify-between shadow-xs">
      {/* Search Input */}
      <div className="relative w-72 hidden sm:block">
        <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
        <input
          type="text"
          placeholder="Global stock search (SKU, brand, salt)..."
          className="w-full pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-emerald-500 font-semibold"
        />
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-4">
        {/* Pharmacy Branch Name */}
        <div className="flex items-center gap-2 bg-emerald-50 text-emerald-800 px-3 py-1.5 rounded-xl border border-emerald-200 text-xs font-bold">
          <Store className="w-4 h-4 text-emerald-600" />
          <span>{pharmacy?.name || 'Apollo Pharmacy 24/7'}</span>
        </div>

        {/* Notifications */}
        <Link href="/notifications" className="relative p-2 text-slate-500 hover:text-slate-900 rounded-xl hover:bg-slate-100">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-rose-500 rounded-full border-2 border-white" />
        </Link>

        {/* User Profile & Logout */}
        <div className="flex items-center gap-3 pl-3 border-l border-slate-200">
          <div className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-xl font-extrabold flex items-center justify-center text-xs text-white ${role === 'super_admin' ? 'bg-purple-600' : 'bg-slate-900'}`}>
              {user?.full_name ? user.full_name.slice(0, 2).toUpperCase() : 'PA'}
            </div>
            <div className="hidden sm:flex flex-col text-left">
              <span className="text-xs font-bold text-slate-900 line-clamp-1">{user?.full_name || 'Pharmacy Manager'}</span>
              <span className="text-[10px] text-slate-400 font-semibold uppercase">{role === 'super_admin' ? 'Super Admin' : 'Pharmacy Admin'}</span>
            </div>
          </div>

          <button
            onClick={logout}
            title="Logout"
            className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
}

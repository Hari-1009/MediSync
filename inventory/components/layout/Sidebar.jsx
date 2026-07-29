'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Boxes,
  PlusCircle,
  RefreshCw,
  Clock,
  FileSpreadsheet,
  Bell,
  Store,
  Settings,
  ShieldCheck,
  Building2,
  LogOut,
} from 'lucide-react';

export default function Sidebar() {
  const pathname = usePathname();

  const menuItems = [
    { name: 'Dashboard', href: '/', icon: <LayoutDashboard className="w-4 h-4" /> },
    { name: 'Inventory Management', href: '/manage', icon: <Boxes className="w-4 h-4" /> },
    { name: 'Add Medicine', href: '/add', icon: <PlusCircle className="w-4 h-4" /> },
    { name: 'Stock Updates', href: '/stock-updates', icon: <RefreshCw className="w-4 h-4" /> },
    { name: 'Expiry Management', href: '/expiry', icon: <Clock className="w-4 h-4" /> },
    { name: 'Reports & Export', href: '/reports', icon: <FileSpreadsheet className="w-4 h-4" /> },
    { name: 'Notifications', href: '/notifications', icon: <Bell className="w-4 h-4" /> },
    { name: 'Pharmacy Profile', href: '/profile', icon: <Store className="w-4 h-4" /> },
    { name: 'Settings', href: '/settings', icon: <Settings className="w-4 h-4" /> },
  ];

  return (
    <aside className="w-64 bg-slate-900 text-white min-h-screen p-4 flex flex-col justify-between shrink-0 border-r border-slate-800 hidden md:flex">
      <div className="space-y-6">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-3 px-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center text-white font-black text-xl shadow-md">
            <Building2 className="w-5 h-5" />
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-black tracking-tight text-white flex items-center gap-1">
              Medi<span className="text-emerald-400">Sync</span>
            </span>
            <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider -mt-1">
              Pharmacy SaaS
            </span>
          </div>
        </Link>

        {/* Menu Section */}
        <div className="space-y-1">
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 px-3 block mb-2">
            Main Menu
          </span>
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                  isActive
                    ? 'bg-emerald-600 text-white shadow-md font-extrabold'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                {item.icon}
                <span>{item.name}</span>
              </Link>
            );
          })}
        </div>

        {/* Admin Portal Shortcut */}
        <div className="pt-4 border-t border-slate-800">
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 px-3 block mb-2">
            Platform Admin
          </span>
          <Link
            href="/admin"
            className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
              pathname === '/admin'
                ? 'bg-purple-600 text-white shadow-md'
                : 'text-purple-400 hover:text-white hover:bg-purple-950/50'
            }`}
          >
            <ShieldCheck className="w-4 h-4 text-purple-400" />
            <span>Admin Portal</span>
          </Link>
        </div>
      </div>

      {/* Footer Info */}
      <div className="p-3 bg-slate-800/80 rounded-2xl border border-slate-700 space-y-1">
        <span className="text-[11px] font-bold text-white block">Apollo Pharmacy 24/7</span>
        <span className="text-[10px] text-emerald-400 font-semibold block">● Live PostgreSQL Sync</span>
      </div>
    </aside>
  );
}

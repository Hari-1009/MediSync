'use client';

import React from 'react';
import { Bell, AlertTriangle, Clock, PackageCheck, ShieldCheck } from 'lucide-react';

export default function NotificationsPage() {
  const notifications = [
    { id: 1, title: 'Low Stock Alert', msg: 'Augmentin 625 Duo stock quantity is below threshold (12 strips left).', time: '10 mins ago', type: 'low_stock' },
    { id: 2, title: 'Expiring Soon Warning', msg: 'Moxikind-CV 625 (Batch BATCH-2026-X4) expires within 35 days.', time: '1 hour ago', type: 'expiring' },
    { id: 3, title: 'Out of Stock Alert', msg: 'Cetirizine 10mg Tablet is currently out of stock.', time: 'Yesterday', type: 'out_of_stock' },
    { id: 4, title: 'Database Sync Successful', msg: 'Bulk CSV update of 32 items synced with PostgreSQL database.', time: '2 days ago', type: 'system' },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-black text-slate-900 tracking-tight flex items-center gap-2">
          <Bell className="w-8 h-8 text-emerald-600" /> Notifications &amp; Alerts
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Automated stock warnings, expiry notifications, and PostgreSQL database events
        </p>
      </div>

      <div className="space-y-3">
        {notifications.map((n) => (
          <div key={n.id} className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs flex items-start gap-4">
            <div className={`w-10 h-10 rounded-2xl flex items-center justify-center font-bold text-white shrink-0 ${
              n.type === 'low_stock' ? 'bg-amber-500' : n.type === 'expiring' ? 'bg-purple-600' : n.type === 'out_of_stock' ? 'bg-rose-600' : 'bg-emerald-600'
            }`}>
              {n.type === 'low_stock' ? <AlertTriangle className="w-5 h-5" /> : n.type === 'expiring' ? <Clock className="w-5 h-5" /> : <Bell className="w-5 h-5" />}
            </div>
            <div className="flex-1 space-y-1">
              <div className="flex items-center justify-between">
                <h4 className="font-extrabold text-slate-900 text-sm">{n.title}</h4>
                <span className="text-[10px] text-slate-400 font-semibold">{n.time}</span>
              </div>
              <p className="text-xs text-slate-600">{n.msg}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

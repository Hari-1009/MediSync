'use client';

import React, { useState } from 'react';
import { Settings, Lock, Bell, CheckCircle2 } from 'lucide-react';

export default function SettingsPage() {
  const [toast, setToast] = useState('');
  const [passwords, setPasswords] = useState({ current: '', newPass: '', confirmPass: '' });

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    setToast('Password changed successfully!');
    setPasswords({ current: '', newPass: '', confirmPass: '' });
    setTimeout(() => setToast(''), 3000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-black text-slate-900 tracking-tight flex items-center gap-2">
          <Settings className="w-8 h-8 text-emerald-600" /> Settings &amp; Preferences
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Account security, password changes, and automated stock notification thresholds
        </p>
      </div>

      {toast && (
        <div className="p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl text-xs font-bold flex items-center gap-2 shadow-sm">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>{toast}</span>
        </div>
      )}

      {/* CHANGE PASSWORD CARD */}
      <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-xs space-y-4">
        <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider border-b pb-2 flex items-center gap-2">
          <Lock className="w-4 h-4 text-emerald-600" /> Change Account Password
        </h3>

        <form onSubmit={handlePasswordSubmit} className="space-y-4 text-xs font-bold text-slate-700 max-w-md">
          <div>
            <label className="block mb-1 text-slate-500">Current Password</label>
            <input
              type="password"
              required
              value={passwords.current}
              onChange={(e) => setPasswords({ ...passwords, current: e.target.value })}
              className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="block mb-1 text-slate-500">New Password</label>
            <input
              type="password"
              required
              value={passwords.newPass}
              onChange={(e) => setPasswords({ ...passwords, newPass: e.target.value })}
              className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="block mb-1 text-slate-500">Confirm New Password</label>
            <input
              type="password"
              required
              value={passwords.confirmPass}
              onChange={(e) => setPasswords({ ...passwords, confirmPass: e.target.value })}
              className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-emerald-500"
            />
          </div>

          <button
            type="submit"
            className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold text-xs shadow-md transition-all"
          >
            Update Password
          </button>
        </form>
      </div>
    </div>
  );
}

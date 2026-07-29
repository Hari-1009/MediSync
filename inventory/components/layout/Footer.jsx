import React from 'react';
import { ShieldCheck, Database } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 py-6 border-t border-slate-800 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-slate-300">
          <Database className="w-4 h-4 text-emerald-400" />
          <span>MediSync Pharmacy Inventory System &bull; Connected to PostgreSQL DB</span>
        </div>
        <p>&copy; {new Date().getFullYear()} MediSync SaaS Platform. Pharmacy Management Module.</p>
      </div>
    </footer>
  );
}

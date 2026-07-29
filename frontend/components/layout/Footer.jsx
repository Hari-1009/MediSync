import React from 'react';
import Link from 'next/link';
import { Pill, ShieldCheck, Heart, PhoneCall, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-12 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-slate-800">
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-primary-500 to-emerald-400 flex items-center justify-center text-white font-bold text-lg">
                <Pill className="w-5 h-5 rotate-45" />
              </div>
              <span className="text-xl font-black text-white tracking-tight">
                Medi<span className="text-primary-400">Sync</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              AI-Powered Smart Medicine Availability &amp; Generic Alternative Recommendation Platform. Connecting patients with authentic medicine inventory and local pharmacies.
            </p>
            <div className="flex items-center gap-2 text-xs text-emerald-400 font-semibold bg-emerald-950/60 border border-emerald-800/60 p-2 rounded-xl">
              <ShieldCheck className="w-4 h-4 shrink-0 text-emerald-400" />
              100% Verified Pharmacy Inventory Data
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Quick Navigation</h4>
            <ul className="space-y-2.5 text-xs">
              <li><Link href="/" className="hover:text-primary-400 transition-colors">Home Page</Link></li>
              <li><Link href="/search" className="hover:text-primary-400 transition-colors">Search Medicines</Link></li>
              <li><Link href="/pharmacies" className="hover:text-primary-400 transition-colors">Nearby Pharmacies</Link></li>
              <li><Link href="/prescription" className="hover:text-primary-400 transition-colors">Prescription OCR Scan</Link></li>
              <li><Link href="/profile" className="hover:text-primary-400 transition-colors">My Profile &amp; Saved Medicines</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Popular Categories</h4>
            <ul className="space-y-2.5 text-xs">
              <li><Link href="/search?category=cardiology" className="hover:text-primary-400 transition-colors">Cardiology &amp; BP</Link></li>
              <li><Link href="/search?category=antibiotics" className="hover:text-primary-400 transition-colors">Antibiotics &amp; Antivirals</Link></li>
              <li><Link href="/search?category=analgesics" className="hover:text-primary-400 transition-colors">Pain Relievers &amp; Fever</Link></li>
              <li><Link href="/search?category=diabetic" className="hover:text-primary-400 transition-colors">Diabetic Care</Link></li>
              <li><Link href="/search?category=vitamins" className="hover:text-primary-400 transition-colors">Vitamins &amp; Supplements</Link></li>
            </ul>
          </div>

          {/* Contact & Support */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Emergency &amp; Support</h4>
            <ul className="space-y-3 text-xs">
              <li className="flex items-center gap-2.5 text-slate-300">
                <PhoneCall className="w-4 h-4 text-emerald-400" />
                <span>24/7 Helpline: <strong>1800-123-MEDISYNC</strong></span>
              </li>
              <li className="flex items-center gap-2.5 text-slate-300">
                <Mail className="w-4 h-4 text-primary-400" />
                <span>support@medisync.health</span>
              </li>
              <li className="flex items-center gap-2.5 text-slate-300">
                <MapPin className="w-4 h-4 text-sky-400" />
                <span>Chennai Medical Hub, Tamil Nadu, India</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} MediSync SaaS Platform. MCA Major Project. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-slate-300 transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-slate-300 transition-colors">Terms of Service</Link>
            <Link href="#" className="hover:text-slate-300 transition-colors">Medical Disclaimer</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

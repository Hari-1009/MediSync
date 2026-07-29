'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  Search,
  Pill,
  Sparkles,
  MapPin,
  FileText,
  ShieldCheck,
  ArrowRight,
  HeartPulse,
  Thermometer,
  Activity,
  ShieldAlert,
  Apple,
  Stethoscope,
  PhoneCall,
  CheckCircle2,
} from 'lucide-react';

import { useAuth } from '../contexts/AuthContext';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import MedicineCard from '../components/medicine/MedicineCard';
import { MOCK_MEDICINES, MOCK_PHARMACIES } from '../services/mockData';

export default function HomePage() {
  const router = useRouter();
  const { user, logout } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const categories = [
    { name: 'Cardiology & BP', slug: 'cardiology', icon: <HeartPulse className="w-6 h-6 text-rose-500" />, count: '24+ Medicines' },
    { name: 'Antibiotics & Antivirals', slug: 'antibiotics', icon: <ShieldAlert className="w-6 h-6 text-amber-500" />, count: '18+ Medicines' },
    { name: 'Pain & Fever', slug: 'analgesics', icon: <Thermometer className="w-6 h-6 text-sky-500" />, count: '32+ Medicines' },
    { name: 'Diabetic Care', slug: 'diabetic', icon: <Activity className="w-6 h-6 text-emerald-500" />, count: '15+ Medicines' },
    { name: 'Vitamins & Immunity', slug: 'vitamins', icon: <Apple className="w-6 h-6 text-purple-500" />, count: '40+ Medicines' },
    { name: 'Gastrointestinal', slug: 'gastrointestinal', icon: <Stethoscope className="w-6 h-6 text-teal-500" />, count: '20+ Medicines' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header user={user} onLogout={logout} />

      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="relative pt-12 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-sky-100/70 via-sky-50/40 to-slate-50 overflow-hidden">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary-200/40 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute top-1/2 -left-24 w-80 h-80 bg-emerald-200/40 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-5xl mx-auto text-center relative z-10">
            {/* Greeting & Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 border border-sky-200 text-sky-700 text-xs font-bold shadow-sm mb-6"
            >
              <Sparkles className="w-4 h-4 text-emerald-500 animate-pulse" />
              <span>{user ? `Welcome back, ${user.full_name}! 👋` : 'AI-Powered Healthcare Ecosystem'}</span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-tight mb-6"
            >
              Find Available Medicines &amp; <br />
              <span className="bg-gradient-to-r from-primary-600 via-cyan-600 to-emerald-600 bg-clip-text text-transparent">
                Smart Generic Alternatives
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-slate-600 text-sm sm:text-lg max-w-2xl mx-auto mb-10 leading-relaxed"
            >
              Instantly check medicine stock across verified local pharmacies, compare generic compositions, and save up to 70% with AI recommendations.
            </motion.p>

            {/* Main AI Search Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              className="max-w-3xl mx-auto mb-8"
            >
              <form
                onSubmit={handleSearchSubmit}
                className="glass-card p-2.5 rounded-3xl shadow-2xl border border-sky-100 flex flex-col sm:flex-row gap-2"
              >
                <div className="relative flex-1 flex items-center">
                  <Search className="w-5 h-5 text-sky-600 absolute left-4 pointer-events-none" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by brand (e.g. Dolo 650), generic name (Paracetamol), or disease..."
                    className="w-full pl-12 pr-4 py-3.5 bg-transparent text-slate-900 placeholder:text-slate-400 text-sm sm:text-base focus:outline-none"
                  />
                </div>
                <Button type="submit" variant="primary" size="lg" className="rounded-2xl shrink-0">
                  Search Medicine
                </Button>
              </form>

              {/* Quick Tags */}
              <div className="flex flex-wrap items-center justify-center gap-2 mt-4 text-xs text-slate-500">
                <span className="font-semibold text-slate-700">Popular Searches:</span>
                {['Dolo 650', 'Amoxicillin', 'Telmisartan 40', 'Metformin 500', 'Vitamin C'].map((tag) => (
                  <button
                    key={tag}
                    onClick={() => router.push(`/search?q=${encodeURIComponent(tag)}`)}
                    className="bg-white/80 hover:bg-sky-50 text-slate-600 hover:text-sky-700 px-3 py-1 rounded-full border border-slate-200/80 transition-all font-medium"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Trust Badges */}
            <div className="flex flex-wrap justify-center items-center gap-6 pt-4 text-xs font-semibold text-slate-600 border-t border-slate-200/50 max-w-xl mx-auto">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600" /> Verified Pharmacies
              </span>
              <span className="flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-sky-600" /> Bio-Equivalent Matching
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-primary-600" /> 100% Free Service
              </span>
            </div>
          </div>
        </section>

        {/* QUICK ACTIONS BANNER */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-20 mb-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card hoverEffect className="bg-gradient-to-br from-primary-600 to-sky-700 text-white p-6 border-none shadow-xl">
              <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center mb-4">
                <FileText className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-bold mb-1">Prescription Scan</h3>
              <p className="text-xs text-sky-100 mb-4 leading-relaxed">
                Upload your handwritten prescription image for instant OCR medicine identification.
              </p>
              <Link href="/prescription">
                <Button as="span" variant="secondary" size="sm" rightIcon={<ArrowRight className="w-3.5 h-3.5" />}>
                  Upload Prescription
                </Button>
              </Link>
            </Card>

            <Card hoverEffect className="bg-gradient-to-br from-emerald-600 to-teal-700 text-white p-6 border-none shadow-xl">
              <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center mb-4">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-bold mb-1">Generic Alternatives</h3>
              <p className="text-xs text-emerald-100 mb-4 leading-relaxed">
                Save up to 70% on medical expenses with bio-equivalent generic recommendation matching.
              </p>
              <Link href="/search?category=analgesics">
                <Button as="span" variant="primary" size="sm" className="bg-white text-emerald-800 hover:bg-emerald-50" rightIcon={<ArrowRight className="w-3.5 h-3.5" />}>
                  Find Generic Savings
                </Button>
              </Link>
            </Card>

            <Card hoverEffect className="bg-white p-6 shadow-xl border border-slate-100">
              <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mb-4">
                <MapPin className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-1">Nearby Pharmacies</h3>
              <p className="text-xs text-slate-500 mb-4 leading-relaxed">
                Locate open 24/7 medical stores near your location with direct telephone contact.
              </p>
              <Link href="/pharmacies">
                <Button as="span" variant="outline" size="sm" rightIcon={<ArrowRight className="w-3.5 h-3.5" />}>
                  View Nearby Stores
                </Button>
              </Link>
            </Card>
          </div>
        </section>

        {/* MEDICINE CATEGORIES GRID */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">Explore Categories</h2>
              <p className="text-xs text-slate-500 mt-1">Browse medicines by medical classification</p>
            </div>
            <Link href="/search">
              <Button as="span" variant="ghost" size="sm" rightIcon={<ArrowRight className="w-4 h-4" />}>
                All Categories
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((cat) => (
              <Link key={cat.slug} href={`/search?category=${cat.slug}`}>
                <Card hoverEffect className="flex flex-col items-center text-center p-5 group border border-slate-100 hover:border-sky-200">
                  <div className="w-14 h-14 rounded-2xl bg-slate-50 group-hover:bg-sky-50 flex items-center justify-center mb-3 transition-colors">
                    {cat.icon}
                  </div>
                  <h4 className="text-xs font-bold text-slate-900 group-hover:text-primary-600 transition-colors line-clamp-1 mb-1">
                    {cat.name}
                  </h4>
                  <span className="text-[10px] text-slate-400 font-medium">{cat.count}</span>
                </Card>
              </Link>
            ))}
          </div>
        </section>

        {/* POPULAR MEDICINES CAROUSEL GRID */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
          <div className="flex items-center justify-between mb-8">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-bold mb-1 border border-emerald-200">
                <Sparkles className="w-3.5 h-3.5" /> High Savings Potential
              </div>
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">Popular Medicines &amp; Alternatives</h2>
            </div>
            <Link href="/search">
              <Button as="span" variant="outline" size="sm" rightIcon={<ArrowRight className="w-4 h-4" />}>
                View Full Catalog
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {MOCK_MEDICINES.slice(0, 4).map((med) => (
              <MedicineCard key={med.id} medicine={med} />
            ))}
          </div>
        </section>

        {/* NEARBY PHARMACIES PREVIEW */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
          <div className="bg-slate-900 rounded-3xl p-8 text-white relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-80 h-80 bg-primary-600/20 rounded-full blur-3xl pointer-events-none" />

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 relative z-10 border-b border-slate-800 pb-6">
              <div>
                <Badge variant="emerald" className="mb-2">GPS Location Active: Chennai</Badge>
                <h2 className="text-2xl font-black text-white tracking-tight">Verified Nearby Pharmacies</h2>
                <p className="text-xs text-slate-400 mt-1">Live stock &amp; operating status</p>
              </div>
              <Link href="/pharmacies">
                <Button as="span" variant="primary" size="md" rightIcon={<ArrowRight className="w-4 h-4" />}>
                  Explore Map View
                </Button>
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 relative z-10">
              {MOCK_PHARMACIES.slice(0, 3).map((ph) => (
                <div key={ph.id} className="bg-slate-800/80 backdrop-blur-md rounded-2xl p-4 border border-slate-700/80 flex flex-col justify-between">
                  <div className="space-y-2 mb-3">
                    <div className="flex items-center justify-between">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${ph.is_open ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40' : 'bg-slate-700 text-slate-400'}`}>
                        {ph.opening_hours}
                      </span>
                      <span className="text-xs font-bold text-amber-400">★ {ph.rating}</span>
                    </div>
                    <h4 className="font-bold text-white text-sm line-clamp-1">{ph.name}</h4>
                    <p className="text-xs text-slate-400 line-clamp-2">{ph.address}</p>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-slate-700/60 text-xs">
                    <span className="text-sky-400 font-medium flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" /> {ph.distance_km} km away
                    </span>
                    <a href={`tel:${ph.phone}`} className="text-white hover:text-emerald-400 transition-colors font-semibold flex items-center gap-1">
                      <PhoneCall className="w-3.5 h-3.5" /> Call Store
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

'use client';

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import {
  Pill,
  Sparkles,
  ShieldAlert,
  Info,
  MapPin,
  Building,
  CheckCircle2,
  ArrowLeft,
  Share2,
  Heart,
  AlertTriangle,
} from 'lucide-react';

import Header from '../../../components/layout/Header';
import Footer from '../../../components/layout/Footer';
import Button from '../../../components/ui/Button';
import Card from '../../../components/ui/Card';
import Badge from '../../../components/ui/Badge';
import MedicineCard from '../../../components/medicine/MedicineCard';
import { useAuth } from '../../../contexts/AuthContext';
import { medicineService } from '../../../services/medicineService';
import { MOCK_PHARMACIES } from '../../../services/mockData';

export default function MedicineDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const { user, logout } = useAuth();

  const [medicine, setMedicine] = useState(null);
  const [alternatives, setAlternatives] = useState([]);
  const [costSavings, setCostSavings] = useState('');
  const [loading, setLoading] = useState(true);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const loadDetail = async () => {
      setLoading(true);
      try {
        const res = await medicineService.getMedicineDetail(id);
        if (res.data) {
          setMedicine(res.data.medicine);
          setAlternatives(res.data.generic_alternatives || []);
          setCostSavings(res.data.cost_savings_estimate || '');
        }
      } catch (e) {
        console.error('Failed to load medicine details', e);
      } finally {
        setLoading(false);
      }
    };
    if (id) loadDetail();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center gap-3">
          <Pill className="w-8 h-8 animate-spin text-primary-600" />
          <span className="text-sm font-semibold text-slate-600">Loading Medicine Information...</span>
        </div>
      </div>
    );
  }

  if (!medicine) {
    return (
      <div className="min-h-screen flex flex-col justify-between bg-slate-50">
        <Header user={user} onLogout={logout} />
        <main className="flex-1 flex flex-col items-center justify-center text-center p-6">
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Medicine Not Found</h2>
          <Button variant="primary" onClick={() => router.push('/search')}>
            Back to Search Catalog
          </Button>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header user={user} onLogout={logout} />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Navigation Back Link */}
        <div className="mb-6 flex items-center justify-between">
          <button
            onClick={() => router.back()}
            className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-slate-900 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Results
          </button>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              leftIcon={<Heart className={`w-4 h-4 ${saved ? 'fill-rose-500 text-rose-500' : ''}`} />}
              onClick={() => setSaved(!saved)}
            >
              {saved ? 'Saved' : 'Save to Favorites'}
            </Button>
          </div>
        </div>

        {/* HERO PRODUCT SECTION */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-medical-soft border border-slate-200/80 mb-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Product Image */}
            <div className="lg:col-span-5 relative w-full h-80 rounded-2xl overflow-hidden bg-slate-100 border border-slate-200">
              <Image
                src={medicine.image_url || 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&auto=format&fit=crop&q=80'}
                alt={medicine.name}
                fill
                className="object-cover"
              />
              <div className="absolute top-4 left-4">
                {medicine.is_prescription_required ? (
                  <Badge variant="amber" className="bg-amber-500 text-white border-none shadow-md">
                    Rx Prescription Required
                  </Badge>
                ) : (
                  <Badge variant="emerald" className="bg-emerald-500 text-white border-none shadow-md">
                    OTC Available
                  </Badge>
                )}
              </div>
            </div>

            {/* Right: Key Specifications */}
            <div className="lg:col-span-7 space-y-5">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-1">
                  <Building className="w-4 h-4 text-slate-400" />
                  <span>Manufacturer: {medicine.manufacturer?.name || medicine.manufacturer}</span>
                </div>
                <h1 className="text-3xl font-black text-slate-900 tracking-tight">{medicine.name}</h1>
                <p className="text-sm font-bold text-emerald-700 bg-emerald-50 inline-block px-3 py-1 rounded-xl border border-emerald-200 mt-2">
                  Generic Composition: {medicine.generic_name}
                </p>
              </div>

              {/* Composition Pill */}
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-1">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Active Chemical Composition</span>
                <p className="text-sm font-semibold text-slate-900">{medicine.composition}</p>
                <p className="text-xs text-slate-500">Strength: <strong>{medicine.strength}</strong></p>
              </div>

              {/* Price & Stock */}
              <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                <div>
                  <span className="text-xs text-slate-400 block">Est. Market Price</span>
                  <span className="text-xl font-extrabold text-slate-900">{medicine.price_estimate || '₹32.50'}</span>
                </div>
                <Link href="#nearby-pharmacies">
                  <Button as="span" variant="primary" size="md" leftIcon={<MapPin className="w-4 h-4" />}>
                    Check Pharmacy Stock
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* AI GENERIC ALTERNATIVES RECOMMENDATION BANNER */}
        <section className="mb-12">
          <div className="bg-gradient-to-r from-emerald-900 via-slate-900 to-teal-900 text-white rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6 border-b border-slate-800 pb-6 relative z-10">
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold mb-2 border border-emerald-500/30">
                  <Sparkles className="w-4 h-4" /> AI Smart Matching Engine
                </div>
                <h2 className="text-2xl font-black text-white">Recommended Generic Alternatives</h2>
                <p className="text-xs text-slate-300 mt-1">
                  Bio-equivalent medicines matching chemical composition &amp; therapeutic strength.
                </p>
              </div>
              <div className="bg-emerald-500/10 border border-emerald-500/30 px-4 py-2 rounded-2xl text-emerald-300 text-xs font-bold">
                💰 {costSavings}
              </div>
            </div>

            {alternatives.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
                {alternatives.map((alt) => (
                  <MedicineCard key={alt.id} medicine={alt} />
                ))}
              </div>
            ) : (
              <p className="text-xs text-slate-400 relative z-10">
                This medicine already offers the standard generic pricing tier in this category.
              </p>
            )}
          </div>
        </section>

        {/* CLINICAL DETAILS & SIDE EFFECTS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <Card className="space-y-3">
            <div className="flex items-center gap-2 text-primary-600 font-bold text-base border-b pb-3">
              <Info className="w-5 h-5" /> Medical Indications &amp; Uses
            </div>
            <p className="text-xs text-slate-700 leading-relaxed">{medicine.uses}</p>
          </Card>

          <Card className="space-y-3 bg-amber-50/40 border-amber-200">
            <div className="flex items-center gap-2 text-amber-700 font-bold text-base border-b border-amber-200 pb-3">
              <AlertTriangle className="w-5 h-5" /> Possible Side Effects &amp; Storage
            </div>
            <div className="space-y-2 text-xs text-slate-700">
              <p><strong>Side Effects:</strong> {medicine.side_effects || 'Consult physician if nausea or dizziness persists.'}</p>
              <p><strong>Storage Instructions:</strong> {medicine.storage_info || 'Store below 30°C in a dry place.'}</p>
            </div>
          </Card>
        </div>

        {/* NEARBY PHARMACIES STOCK */}
        <section id="nearby-pharmacies" className="mb-12">
          <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
            <MapPin className="w-5 h-5 text-sky-600" /> Stock Availability in Nearby Pharmacies
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {MOCK_PHARMACIES.map((ph) => (
              <Card key={ph.id} className="p-4 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-900 line-clamp-1">{ph.name}</span>
                  <Badge variant={ph.is_open ? 'emerald' : 'slate'}>{ph.is_open ? 'In Stock' : 'Closed'}</Badge>
                </div>
                <p className="text-[11px] text-slate-500 line-clamp-2">{ph.address}</p>
                <div className="pt-2 border-t flex justify-between items-center text-xs">
                  <span className="text-slate-400">{ph.distance_km} km away</span>
                  <a href={`tel:${ph.phone}`} className="text-primary-600 font-bold hover:underline">Call</a>
                </div>
              </Card>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

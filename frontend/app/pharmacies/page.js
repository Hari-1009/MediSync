'use client';

import React, { useState } from 'react';
import { MapPin, PhoneCall, Clock, Star, Navigation, Search, CheckCircle2, ShieldCheck } from 'lucide-react';

import Header from '../../components/layout/Header';
import Footer from '../../components/layout/Footer';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Input from '../../components/ui/Input';
import { useAuth } from '../../contexts/AuthContext';
import { MOCK_PHARMACIES } from '../../services/mockData';

export default function NearbyPharmaciesPage() {
  const { user, logout } = useAuth();
  const [cityFilter, setCityFilter] = useState('');
  const [openOnly, setOpenOnly] = useState(false);

  const filteredPharmacies = MOCK_PHARMACIES.filter((p) => {
    const matchesCity = cityFilter === '' || p.city.toLowerCase().includes(cityFilter.toLowerCase());
    const matchesOpen = !openOnly || p.is_open;
    return matchesCity && matchesOpen;
  });

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header user={user} onLogout={logout} />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-50 text-sky-700 text-xs font-bold mb-2 border border-sky-200">
              <MapPin className="w-4 h-4 text-sky-600" /> GPS Geolocation Active
            </div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">
              Nearby Verified Pharmacies
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Find open pharmacies near you with verified medicine inventory stock
            </p>
          </div>
        </div>

        {/* Filter Controls */}
        <div className="bg-white p-4 rounded-3xl shadow-medical-soft border border-slate-200/80 mb-8 flex flex-col sm:flex-row gap-4 items-center">
          <div className="flex-1 w-full">
            <Input
              placeholder="Search by city or area (e.g., Chennai, Guindy)..."
              value={cityFilter}
              onChange={(e) => setCityFilter(e.target.value)}
              leftIcon={<Search className="w-4 h-4 text-slate-400" />}
            />
          </div>
          <label className="flex items-center gap-2 cursor-pointer select-none shrink-0 text-xs font-bold text-slate-700">
            <input
              type="checkbox"
              checked={openOnly}
              onChange={(e) => setOpenOnly(e.target.checked)}
              className="w-4 h-4 rounded text-primary-600 focus:ring-primary-500 border-slate-300"
            />
            <span>Open Now Only</span>
          </label>
        </div>

        {/* Main Grid: List + Map View Placeholder */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Pharmacy Cards List */}
          <div className="lg:col-span-7 space-y-4">
            {filteredPharmacies.map((ph) => (
              <Card key={ph.id} hoverEffect className="p-6 space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h3 className="text-lg font-bold text-slate-900">{ph.name}</h3>
                      <Badge variant={ph.is_open ? 'emerald' : 'slate'}>
                        {ph.is_open ? 'Open Now' : 'Closed'}
                      </Badge>
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed">{ph.address}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="flex items-center gap-1 text-amber-500 font-extrabold text-sm justify-end">
                      <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                      <span>{ph.rating}</span>
                    </div>
                    <span className="text-xs font-bold text-sky-600">{ph.distance_km} km away</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between pt-3 border-t border-slate-100 gap-2 text-xs">
                  <span className="text-slate-600 flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-slate-400" /> {ph.opening_hours}
                  </span>
                  <div className="flex items-center gap-2">
                    <a href={`tel:${ph.phone}`}>
                      <Button variant="outline" size="sm" leftIcon={<PhoneCall className="w-3.5 h-3.5" />}>
                        Call Store
                      </Button>
                    </a>
                    <a
                      href={`https://maps.google.com/?q=${encodeURIComponent(ph.name + ' ' + ph.address)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button variant="primary" size="sm" leftIcon={<Navigation className="w-3.5 h-3.5" />}>
                        Directions
                      </Button>
                    </a>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Interactive Map View Placeholder */}
          <div className="lg:col-span-5">
            <div className="bg-slate-900 text-white rounded-3xl p-6 h-96 sm:h-[500px] sticky top-24 shadow-2xl flex flex-col justify-between relative overflow-hidden border border-slate-800">
              <div className="absolute inset-0 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:16px_16px] opacity-20 pointer-events-none" />

              <div className="relative z-10 flex items-center justify-between border-b border-slate-800 pb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-sky-400 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-sky-400" /> Interactive Map View
                </span>
                <Badge variant="blue">{filteredPharmacies.length} Stores Loaded</Badge>
              </div>

              {/* Map Canvas Simulation */}
              <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center p-6 space-y-3">
                <div className="w-16 h-16 rounded-full bg-primary-600/30 border border-primary-400/50 flex items-center justify-center animate-pulse">
                  <MapPin className="w-8 h-8 text-primary-400" />
                </div>
                <h4 className="font-bold text-white text-base">Chennai Live Map Cluster</h4>
                <p className="text-xs text-slate-400 max-w-xs">
                  Showing pharmacy location pins within a 5 km radius of your GPS position.
                </p>
              </div>

              <div className="relative z-10 pt-3 border-t border-slate-800 text-[11px] text-slate-400 flex justify-between">
                <span>Latitude: 13.0604° N</span>
                <span>Longitude: 80.2496° E</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

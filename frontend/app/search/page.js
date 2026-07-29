'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Search, Filter, RefreshCcw, Pill, AlertCircle, ArrowLeft } from 'lucide-react';

import Header from '../../components/layout/Header';
import Footer from '../../components/layout/Footer';
import MedicineCard from '../../components/medicine/MedicineCard';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Skeleton from '../../components/ui/Skeleton';
import { useAuth } from '../../contexts/AuthContext';
import { medicineService } from '../../services/medicineService';
import { MOCK_CATEGORIES } from '../../services/mockData';

function SearchContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { user, logout } = useAuth();

  const initialQuery = searchParams.get('q') || '';
  const initialCategory = searchParams.get('category') || '';

  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [prescriptionOnly, setPrescriptionOnly] = useState(false);
  const [medicines, setMedicines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [totalCount, setTotalCount] = useState(0);

  const fetchMedicines = async () => {
    setLoading(true);
    try {
      const res = await medicineService.searchMedicines({
        q: query,
        category: selectedCategory,
        prescription: prescriptionOnly ? true : undefined,
      });
      if (res.data) {
        setMedicines(res.data.items || []);
        setTotalCount(res.data.total || 0);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMedicines();
  }, [query, selectedCategory, prescriptionOnly]);

  const handleReset = () => {
    setQuery('');
    setSelectedCategory('');
    setPrescriptionOnly(false);
    router.push('/search');
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header user={user} onLogout={logout} />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb / Top Title */}
        <div className="mb-6">
          <h1 className="text-3xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <Pill className="w-7 h-7 text-primary-600" /> Search Medicines &amp; Generic Alternatives
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Browse our complete healthcare catalog or filter by active generic compositions
          </p>
        </div>

        {/* Main Search Bar Input */}
        <div className="bg-white p-4 rounded-3xl shadow-medical-soft border border-slate-200/80 mb-8">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1">
              <Input
                placeholder="Search by brand name (Dolo), generic salt (Paracetamol), or uses..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                leftIcon={<Search className="w-5 h-5 text-primary-600" />}
              />
            </div>
            <Button
              variant="outline"
              size="md"
              onClick={handleReset}
              leftIcon={<RefreshCcw className="w-4 h-4" />}
            >
              Reset Filters
            </Button>
          </div>
        </div>

        {/* Layout: Sidebar Filters + Results Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* SIDEBAR FILTERS */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white p-6 rounded-3xl shadow-medical-card border border-slate-200/80 space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                  <Filter className="w-4 h-4 text-sky-600" /> Filters
                </h3>
                <span className="text-xs text-slate-400 font-semibold">{totalCount} Results</span>
              </div>

              {/* Category Filter */}
              <div>
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-3">
                  Category
                </label>
                <div className="space-y-1.5">
                  <button
                    onClick={() => setSelectedCategory('')}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${
                      selectedCategory === ''
                        ? 'bg-primary-50 text-primary-700 font-bold border border-primary-200'
                        : 'text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    All Categories
                  </button>
                  {MOCK_CATEGORIES.map((cat) => (
                    <button
                      key={cat.slug}
                      onClick={() => setSelectedCategory(cat.slug)}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${
                        selectedCategory === cat.slug
                          ? 'bg-primary-50 text-primary-700 font-bold border border-primary-200'
                          : 'text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Prescription Checkbox Filter */}
              <div className="pt-4 border-t border-slate-100">
                <label className="flex items-center gap-3 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={prescriptionOnly}
                    onChange={(e) => setPrescriptionOnly(e.target.checked)}
                    className="w-4 h-4 rounded text-primary-600 focus:ring-primary-500 border-slate-300"
                  />
                  <span className="text-xs font-semibold text-slate-700">Rx Required Only</span>
                </label>
              </div>
            </div>
          </div>

          {/* RESULTS GRID */}
          <div className="lg:col-span-3">
            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <div key={n} className="bg-white p-5 rounded-2xl border border-slate-100 space-y-4">
                    <Skeleton className="h-40 w-full" />
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-4 w-1/2" />
                    <Skeleton className="h-10 w-full" />
                  </div>
                ))}
              </div>
            ) : medicines.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {medicines.map((med) => (
                  <MedicineCard key={med.id} medicine={med} />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-3xl p-12 text-center border border-slate-200/80 shadow-sm space-y-4">
                <AlertCircle className="w-12 h-12 text-amber-500 mx-auto" />
                <h3 className="text-lg font-bold text-slate-900">No Medicines Found</h3>
                <p className="text-xs text-slate-500 max-w-md mx-auto">
                  We couldn&apos;t find any medicines matching your search parameters. Try searching for generic composition like &quot;Paracetamol&quot; or resetting your filters.
                </p>
                <Button variant="primary" size="sm" onClick={handleReset}>
                  Reset All Filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-slate-50">Loading Search...</div>}>
      <SearchContent />
    </Suspense>
  );
}

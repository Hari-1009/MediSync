'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  User,
  Mail,
  Phone,
  Shield,
  Heart,
  History,
  LogOut,
  Edit,
  CheckCircle2,
  Lock,
  FileText,
  HelpCircle,
} from 'lucide-react';

import Header from '../../components/layout/Header';
import Footer from '../../components/layout/Footer';
import ProtectedRoute from '../../components/auth/ProtectedRoute';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Input from '../../components/ui/Input';
import Modal from '../../components/ui/Modal';
import { useAuth } from '../../contexts/AuthContext';
import MedicineCard from '../../components/medicine/MedicineCard';
import { MOCK_MEDICINES } from '../../services/mockData';

export default function ProfilePage() {
  const { user, logout } = useAuth();
  const router = useRouter();

  const [activeTab, setActiveTab] = useState('favorites');
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [fullName, setFullName] = useState(user?.full_name || '');
  const [phone, setPhone] = useState(user?.phone_number || '');
  const [updateSuccess, setUpdateSuccess] = useState(false);

  const searchHistoryItems = [
    { query: 'Paracetamol 650mg', date: 'Today, 10:30 AM' },
    { query: 'Amoxicillin + Clavulanic Acid', date: 'Yesterday, 04:15 PM' },
    { query: 'Telmisartan 40mg', date: '25 Jul 2026' },
  ];

  const handleUpdateProfile = (e) => {
    e.preventDefault();
    setUpdateSuccess(true);
    setTimeout(() => {
      setUpdateSuccess(false);
      setIsEditModalOpen(false);
    }, 1500);
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen flex flex-col bg-slate-50">
        <Header user={user} onLogout={logout} />

        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Profile Overview Header */}
          <div className="bg-gradient-to-r from-primary-900 via-slate-900 to-emerald-900 text-white rounded-3xl p-6 sm:p-8 shadow-2xl mb-8 relative overflow-hidden">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 relative z-10">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-primary-500 to-emerald-400 flex items-center justify-center text-white font-extrabold text-2xl shadow-lg">
                  {user?.full_name?.charAt(0).toUpperCase() || 'U'}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h1 className="text-2xl font-black text-white">{user?.full_name || 'Valued Patient'}</h1>
                    <Badge variant="emerald" className="capitalize">{user?.role || 'Customer'}</Badge>
                  </div>
                  <p className="text-xs text-slate-300 mt-1 flex items-center gap-3">
                    <span className="flex items-center gap-1"><Mail className="w-3.5 h-3.5 text-primary-400" /> {user?.email}</span>
                    {user?.phone_number && (
                      <span className="flex items-center gap-1"><Phone className="w-3.5 h-3.5 text-emerald-400" /> {user?.phone_number}</span>
                    )}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="bg-white/10 text-white border-white/20 hover:bg-white/20"
                  leftIcon={<Edit className="w-4 h-4" />}
                  onClick={() => setIsEditModalOpen(true)}
                >
                  Edit Profile
                </Button>
                <Button variant="danger" size="sm" leftIcon={<LogOut className="w-4 h-4" />} onClick={logout}>
                  Log Out
                </Button>
              </div>
            </div>
          </div>

          {/* Tabs Navigation */}
          <div className="flex gap-2 mb-6 border-b border-slate-200 pb-3">
            <button
              onClick={() => setActiveTab('favorites')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'favorites'
                  ? 'bg-primary-600 text-white shadow-sm'
                  : 'bg-white text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Heart className="w-4 h-4" /> Saved Favorites
            </button>
            <button
              onClick={() => setActiveTab('history')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'history'
                  ? 'bg-primary-600 text-white shadow-sm'
                  : 'bg-white text-slate-600 hover:bg-slate-100'
              }`}
            >
              <History className="w-4 h-4" /> Search History
            </button>
            <button
              onClick={() => setActiveTab('settings')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'settings'
                  ? 'bg-primary-600 text-white shadow-sm'
                  : 'bg-white text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Shield className="w-4 h-4" /> Account Settings
            </button>
          </div>

          {/* TAB 1: FAVORITES */}
          {activeTab === 'favorites' && (
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-slate-900">Your Saved Medicines</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {MOCK_MEDICINES.slice(0, 3).map((med) => (
                  <MedicineCard key={med.id} medicine={med} />
                ))}
              </div>
            </div>
          )}

          {/* TAB 2: SEARCH HISTORY */}
          {activeTab === 'history' && (
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-slate-900">Recent Search Activity</h3>
              <Card className="divide-y divide-slate-100">
                {searchHistoryItems.map((item, idx) => (
                  <div key={idx} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
                    <div className="space-y-0.5">
                      <p className="font-bold text-slate-900 text-sm">{item.query}</p>
                      <span className="text-xs text-slate-400">{item.date}</span>
                    </div>
                    <Link href={`/search?q=${encodeURIComponent(item.query)}`}>
                      <Button as="span" variant="outline" size="sm">
                        Re-Search
                      </Button>
                    </Link>
                  </div>
                ))}
              </Card>
            </div>
          )}

          {/* TAB 3: SETTINGS & PRIVACY */}
          {activeTab === 'settings' && (
            <div className="max-w-2xl space-y-6">
              <Card className="p-6 space-y-4">
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Shield className="w-5 h-5 text-primary-600" /> Privacy &amp; Data Security
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  MediSync adheres to strict health data encryption guidelines. Your search queries and prescription scan records are protected and never shared with third-party advertisers.
                </p>
                <div className="pt-2 flex flex-col gap-2 text-xs text-slate-500">
                  <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> End-to-End JWT Token Authentication</span>
                  <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> Password Hashing with Bcrypt Algorithm</span>
                  <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> Normalized Database Architecture</span>
                </div>
              </Card>
            </div>
          )}

          {/* EDIT PROFILE MODAL */}
          <Modal isOpen={isEditModalOpen} onClose={() => setIsEditModalOpen(false)} title="Edit Profile Details">
            {updateSuccess && (
              <div className="mb-4 p-3 bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-xl text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Profile updated successfully!
              </div>
            )}
            <form onSubmit={handleUpdateProfile} className="space-y-4">
              <Input
                label="Full Name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                leftIcon={<User className="w-4 h-4" />}
              />
              <Input
                label="Phone Number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                leftIcon={<Phone className="w-4 h-4" />}
              />
              <div className="flex justify-end gap-2 pt-2">
                <Button variant="ghost" size="sm" type="button" onClick={() => setIsEditModalOpen(false)}>
                  Cancel
                </Button>
                <Button variant="primary" size="sm" type="submit">
                  Save Changes
                </Button>
              </div>
            </form>
          </Modal>
        </main>

        <Footer />
      </div>
    </ProtectedRoute>
  );
}

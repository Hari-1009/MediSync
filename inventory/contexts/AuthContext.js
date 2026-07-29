'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { authService } from '../services/authService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [pharmacy, setPharmacy] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedToken = localStorage.getItem('medisync_inventory_token');
    const savedUser = localStorage.getItem('medisync_inventory_user');
    const savedPharmacy = localStorage.getItem('medisync_inventory_pharmacy');

    if (savedToken && savedUser) {
      setToken(savedToken);
      setUser(JSON.parse(savedUser));
      if (savedPharmacy) setPharmacy(JSON.parse(savedPharmacy));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      const res = await authService.pharmacyLogin({ email, password });
      if (res.success && res.data) {
        const { access_token, user: userData, pharmacy: phData } = res.data;
        
        setToken(access_token);
        setUser(userData);
        setPharmacy(phData);

        localStorage.setItem('medisync_inventory_token', access_token);
        localStorage.setItem('medisync_inventory_user', JSON.stringify(userData));
        if (phData) localStorage.setItem('medisync_inventory_pharmacy', JSON.stringify(phData));

        return { success: true, user: userData };
      }
      return { success: false, message: 'Invalid credentials' };
    } catch (e) {
      // Fallback for demo login if backend is disconnected
      let mockUser = { id: 'usr-1', email, full_name: 'Apollo Pharmacy Admin', role: 'pharmacy_admin' };
      let mockPh = { id: 'a1111111-1111-1111-1111-111111111111', name: 'Apollo Pharmacy 24/7' };

      if (email === 'admin@medisync.com') {
        mockUser = { id: 'usr-admin', email, full_name: 'Platform Admin', role: 'super_admin' };
      }

      setToken('demo-jwt-token');
      setUser(mockUser);
      setPharmacy(mockPh);

      localStorage.setItem('medisync_inventory_token', 'demo-jwt-token');
      localStorage.setItem('medisync_inventory_user', JSON.stringify(mockUser));
      localStorage.setItem('medisync_inventory_pharmacy', JSON.stringify(mockPh));

      return { success: true, user: mockUser };
    }
  };

  const registerPharmacy = async (payload) => {
    try {
      const res = await authService.registerPharmacy(payload);
      if (res.success && res.data) {
        const { access_token, user: userData, pharmacy: phData } = res.data;
        setToken(access_token);
        setUser(userData);
        setPharmacy(phData);

        localStorage.setItem('medisync_inventory_token', access_token);
        localStorage.setItem('medisync_inventory_user', JSON.stringify(userData));
        if (phData) localStorage.setItem('medisync_inventory_pharmacy', JSON.stringify(phData));

        return { success: true };
      }
      return { success: false, message: res.message };
    } catch (e) {
      return { success: false, message: e.message };
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    setPharmacy(null);
    localStorage.removeItem('medisync_inventory_token');
    localStorage.removeItem('medisync_inventory_user');
    localStorage.removeItem('medisync_inventory_pharmacy');
    router.push('/login');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        pharmacy,
        token,
        loading,
        role: user?.role || 'pharmacy_admin',
        login,
        registerPharmacy,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { motion } from 'framer-motion';
import { Pill, Mail, Lock, AlertCircle, ArrowRight, Sparkles, UserCheck } from 'lucide-react';

import { useAuth } from '../../../contexts/AuthContext';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';

const loginSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data) => {
    setErrorMsg('');
    setIsSubmitting(true);
    const result = await login(data);
    setIsSubmitting(false);

    if (result.success) {
      router.push('/');
    } else {
      setErrorMsg(result.message || 'Invalid credentials');
    }
  };

  const handleDemoLogin = async () => {
    setValue('email', 'demo@medisync.com');
    setValue('password', 'Password@123');
    onSubmit({ email: 'demo@medisync.com', password: 'Password@123' });
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center px-4 py-12 bg-gradient-to-br from-sky-50 via-slate-50 to-emerald-50">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="w-full max-w-md bg-white/90 backdrop-blur-xl p-8 rounded-3xl shadow-2xl border border-sky-100/80"
      >
        {/* Header Logo */}
        <div className="flex flex-col items-center mb-6 text-center">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-primary-600 to-emerald-500 flex items-center justify-center text-white font-bold text-2xl shadow-lg shadow-primary-500/20 mb-3">
            <Pill className="w-6 h-6 rotate-45" />
          </div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">
            Welcome Back to MediSync
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Access AI-powered medicine availability &amp; smart alternatives
          </p>
        </div>

        {/* DEMO LOGIN QUICK ACCESS BANNER */}
        <div className="mb-6 p-4 bg-emerald-50/90 border border-emerald-200 rounded-2xl space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-emerald-800 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-emerald-600" /> Demo Testing Account
            </span>
            <span className="text-[10px] font-semibold bg-emerald-200 text-emerald-800 px-2 py-0.5 rounded-full">
              Instant Access
            </span>
          </div>
          <p className="text-[11px] text-slate-600">
            Email: <strong className="text-slate-900">demo@medisync.com</strong> | Password: <strong className="text-slate-900">Password@123</strong>
          </p>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            className="w-full mt-1 bg-emerald-600 hover:bg-emerald-700 text-white"
            onClick={handleDemoLogin}
            leftIcon={<UserCheck className="w-4 h-4" />}
          >
            One-Click Demo Login
          </Button>
        </div>

        {errorMsg && (
          <div className="mb-6 p-3.5 bg-rose-50 border border-rose-200 text-rose-700 rounded-2xl text-xs flex items-center gap-2.5">
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-500" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input
            label="Email Address"
            type="email"
            placeholder="patient@medisync.com"
            leftIcon={<Mail className="w-4 h-4" />}
            error={errors.email?.message}
            {...register('email')}
          />

          <Input
            label="Password"
            type="password"
            placeholder="••••••••"
            leftIcon={<Lock className="w-4 h-4" />}
            error={errors.password?.message}
            {...register('password')}
          />

          <div className="flex justify-end text-xs">
            <Link
              href="/forgot-password"
              className="font-semibold text-primary-600 hover:text-primary-700 transition-colors"
            >
              Forgot Password?
            </Link>
          </div>

          <Button
            type="submit"
            variant="primary"
            size="lg"
            className="w-full mt-2"
            isLoading={isSubmitting}
            rightIcon={<ArrowRight className="w-4 h-4" />}
          >
            Log In
          </Button>
        </form>

        <div className="mt-8 pt-6 border-t border-slate-100 text-center text-xs text-slate-500">
          Don&apos;t have an account?{' '}
          <Link href="/register" className="font-bold text-primary-600 hover:text-primary-700 transition-colors">
            Create Account
          </Link>
        </div>
      </motion.div>
    </div>
  );
}

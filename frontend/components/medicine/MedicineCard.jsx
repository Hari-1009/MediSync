'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Pill, ShieldCheck, ArrowRight, Sparkles, Building } from 'lucide-react';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import Button from '../ui/Button';

export default function MedicineCard({ medicine }) {
  const isPrescription = medicine.is_prescription_required;

  return (
    <Card hoverEffect className="flex flex-col justify-between h-full group">
      <div>
        {/* Top Badges & Image Container */}
        <div className="relative w-full h-44 rounded-xl overflow-hidden bg-slate-100 mb-4">
          <Image
            src={medicine.image_url || 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&auto=format&fit=crop&q=80'}
            alt={medicine.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
            {isPrescription ? (
              <Badge variant="amber" className="shadow-sm backdrop-blur-md bg-amber-500/90 text-white border-none">
                Rx Required
              </Badge>
            ) : (
              <Badge variant="emerald" className="shadow-sm backdrop-blur-md bg-emerald-500/90 text-white border-none">
                OTC Medicine
              </Badge>
            )}
          </div>
          {medicine.price_estimate?.includes('Savings') && (
            <div className="absolute bottom-3 right-3 bg-emerald-600 text-white text-[10px] font-bold px-2 py-1 rounded-lg shadow-md flex items-center gap-1">
              <Sparkles className="w-3 h-3" /> Generic Savings
            </div>
          )}
        </div>

        {/* Title & Composition */}
        <div className="space-y-1.5 mb-3">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-500">
            <Building className="w-3.5 h-3.5 text-slate-400" />
            <span>{medicine.manufacturer?.name || medicine.manufacturer || 'Certified Pharma'}</span>
          </div>
          <h3 className="text-base font-bold text-slate-900 group-hover:text-primary-600 transition-colors line-clamp-1">
            {medicine.name}
          </h3>
          <p className="text-xs font-medium text-emerald-700 bg-emerald-50/80 px-2.5 py-1 rounded-lg border border-emerald-100 inline-block">
            Generic: <strong className="font-semibold">{medicine.generic_name}</strong>
          </p>
        </div>

        {/* Composition Snippet */}
        <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed mb-4">
          <strong className="text-slate-700">Composition:</strong> {medicine.composition}
        </p>
      </div>

      {/* Footer & Action */}
      <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
        <div className="flex flex-col">
          <span className="text-[10px] text-slate-400 font-medium">Est. Price</span>
          <span className="text-xs font-bold text-slate-900">{medicine.price_estimate || '₹45.00'}</span>
        </div>
        <Link href={`/medicine/${medicine.id}`}>
          <Button as="span" variant="primary" size="sm" rightIcon={<ArrowRight className="w-3.5 h-3.5" />}>
            Details
          </Button>
        </Link>
      </div>
    </Card>
  );
}

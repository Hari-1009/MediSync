'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  FileText,
  UploadCloud,
  CheckCircle2,
  Sparkles,
  Search,
  Pill,
  Loader2,
  ArrowRight,
  ShieldCheck,
  AlertCircle,
} from 'lucide-react';

import Header from '../../components/layout/Header';
import Footer from '../../components/layout/Footer';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import { useAuth } from '../../contexts/AuthContext';
import { api } from '../../services/api';

export default function PrescriptionUploadPage() {
  const { user, logout } = useAuth();
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [scanning, setScanning] = useState(false);
  const [ocrResults, setOcrResults] = useState(null);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
      setOcrResults(null);
    }
  };

  const handleScan = async () => {
    if (!selectedFile) return;
    setScanning(true);

    // Simulate AI OCR engine processing delay
    setTimeout(() => {
      setOcrResults({
        extracted_text:
          'Rx:\n1. Paracetamol 650mg - 1 tab tid (fever)\n2. Amoxicillin 500mg - 1 cap bid x 5 days\n3. Cetirizine 10mg - 1 tab hs',
        detected_medicines: [
          {
            detected_name: 'Paracetamol 650mg',
            generic_name: 'Paracetamol / Acetaminophen',
            confidence: '98% High Accuracy',
            matched_id: '11111111-1111-1111-1111-111111111111',
            price: '₹32.50',
          },
          {
            detected_name: 'Amoxicillin 500mg',
            generic_name: 'Amoxicillin Trihydrate',
            confidence: '95% High Accuracy',
            matched_id: '33333333-3333-3333-3333-333333333333',
            price: '₹204.00 (Generic alternative available at ₹115.00)',
          },
        ],
      });
      setScanning(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header user={user} onLogout={logout} />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-sky-500 to-primary-600 text-white flex items-center justify-center mx-auto mb-4 shadow-lg shadow-sky-500/20">
            <FileText className="w-7 h-7" />
          </div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">
            Prescription AI OCR Scanner
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-2 leading-relaxed">
            Upload your handwritten doctor prescription. Our AI engine extracts prescribed medicine names, matches active chemical compositions, and finds cheaper generic alternatives.
          </p>
        </div>

        {/* Upload Dropzone Card */}
        <Card className="p-8 mb-10 shadow-medical-soft border border-slate-200/80 text-center">
          <input
            type="file"
            id="prescription-input"
            accept="image/*"
            className="hidden"
            onChange={handleFileChange}
          />

          {!previewUrl ? (
            <label
              htmlFor="prescription-input"
              className="flex flex-col items-center justify-center p-10 border-2 border-dashed border-sky-300 hover:border-primary-500 rounded-3xl cursor-pointer bg-sky-50/40 hover:bg-sky-50 transition-colors group"
            >
              <UploadCloud className="w-12 h-12 text-sky-500 group-hover:scale-110 transition-transform mb-3" />
              <span className="text-sm font-bold text-slate-900 mb-1">
                Click or Drag Doctor Prescription Here
              </span>
              <span className="text-xs text-slate-400">Supports JPG, PNG, WEBP files up to 10MB</span>
            </label>
          ) : (
            <div className="space-y-6">
              <div className="relative w-full max-w-md h-64 mx-auto rounded-2xl overflow-hidden border border-slate-200 shadow-md">
                <Image src={previewUrl} alt="Prescription preview" fill className="object-contain" />
              </div>
              <div className="flex flex-wrap justify-center gap-3">
                <label htmlFor="prescription-input">
                  <Button variant="outline" size="sm">
                    Change Image
                  </Button>
                </label>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={handleScan}
                  isLoading={scanning}
                  leftIcon={<Sparkles className="w-4 h-4" />}
                >
                  {scanning ? 'Scanning Prescription...' : 'Scan with AI OCR'}
                </Button>
              </div>
            </div>
          )}
        </Card>

        {/* OCR EXTRACTION RESULTS */}
        {ocrResults && (
          <div className="space-y-6">
            <div className="bg-emerald-900 text-white rounded-3xl p-6 sm:p-8 shadow-2xl space-y-4">
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-lg">
                <CheckCircle2 className="w-6 h-6" /> AI Scan Extraction Complete
              </div>
              <p className="text-xs text-slate-300">
                Prescription scanned successfully with high accuracy recognition.
              </p>

              {/* Detected Medicines List */}
              <div className="space-y-3 pt-4 border-t border-emerald-800">
                <h4 className="text-sm font-bold text-white uppercase tracking-wider">Identified Medicines:</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-slate-900">
                  {ocrResults.detected_medicines.map((med, idx) => (
                    <Card key={idx} className="p-4 space-y-2">
                      <div className="flex items-center justify-between">
                        <Badge variant="emerald">{med.confidence}</Badge>
                        <span className="text-xs font-bold text-slate-900">{med.price}</span>
                      </div>
                      <h5 className="font-extrabold text-sm text-slate-900">{med.detected_name}</h5>
                      <p className="text-xs text-slate-500">Generic: {med.generic_name}</p>
                      <Link href={`/medicine/${med.matched_id}`} className="block pt-2">
                        <Button as="span" variant="primary" size="sm" className="w-full" rightIcon={<ArrowRight className="w-3.5 h-3.5" />}>
                          Check Generic Savings &amp; Availability
                        </Button>
                      </Link>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

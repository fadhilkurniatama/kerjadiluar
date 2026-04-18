'use client';

import { useState } from 'react';
import { Award } from 'lucide-react';
import { useSertifikat } from '@/hooks/sertifikat/hook';
import { TSertifikatTipe } from '@/hooks/sertifikat/type.d';
import SertifikatFilters from './components/sertifikat-filters';
import SertifikatCard from './components/sertifikat-card';

export default function SertifikatModule() {
  const [tipe, setTipe] = useState<TSertifikatTipe | 'all'>('all');
  const { data, isLoading } = useSertifikat(tipe === 'all' ? undefined : tipe);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-yellow-50">
          <Award className="h-5 w-5 text-yellow-600" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Sertifikat Saya</h1>
          <p className="text-sm text-gray-500">Semua sertifikat yang telah Anda raih</p>
        </div>
      </div>

      <SertifikatFilters active={tipe} onChange={setTipe} />

      {isLoading ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 animate-pulse">
          {[1,2,3].map((i) => <div key={i} className="h-48 rounded-xl bg-gray-200" />)}
        </div>
      ) : data && data.length === 0 ? (
        <p className="py-12 text-center text-sm text-gray-400">Belum ada sertifikat untuk kategori ini.</p>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data?.map((s) => <SertifikatCard key={s.id} item={s} />)}
        </div>
      )}
    </div>
  );
}

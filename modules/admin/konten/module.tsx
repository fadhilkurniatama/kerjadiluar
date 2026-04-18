'use client';

import { useState } from 'react';
import { LayoutPanelLeft } from 'lucide-react';
import { useCaraKerja, useSolusi, useFaqs } from '@/hooks/admin/konten/hook';
import CaraKerjaList from './components/cara-kerja-list';
import SolusiList from './components/solusi-list';
import FaqList from './components/faq-list';

type Tab = 'cara-kerja' | 'solusi' | 'faq';

const TABS: { id: Tab; label: string }[] = [
  { id: 'cara-kerja', label: 'Cara Kerja' },
  { id: 'solusi', label: 'Solusi & Fitur' },
  { id: 'faq', label: 'FAQ' },
];

export default function KontenModule() {
  const [tab, setTab] = useState<Tab>('cara-kerja');

  const caraKerja = useCaraKerja();
  const solusi = useSolusi();
  const faqs = useFaqs();

  const isLoading = caraKerja.isLoading || solusi.isLoading || faqs.isLoading;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-100">
          <LayoutPanelLeft className="h-5 w-5 text-gray-600" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Kelola Konten</h1>
          <p className="text-sm text-gray-500">Kelola konten landing page — cara kerja, solusi, dan FAQ</p>
        </div>
      </div>

      <div className="flex gap-1 rounded-xl border border-gray-200 bg-gray-50 p-1">
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`flex-1 rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
              tab === t.id ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {isLoading && (
        <div className="space-y-3 animate-pulse">
          {[1, 2, 3].map((i) => <div key={i} className="h-16 rounded-xl bg-gray-200" />)}
        </div>
      )}

      {!isLoading && tab === 'cara-kerja' && caraKerja.data && (
        <div className="space-y-4">
          <CaraKerjaList items={caraKerja.data} />
        </div>
      )}

      {!isLoading && tab === 'solusi' && solusi.data && (
        <div className="space-y-4">
          <SolusiList items={solusi.data} />
        </div>
      )}

      {!isLoading && tab === 'faq' && faqs.data && (
        <div className="space-y-4">
          <FaqList items={faqs.data} />
        </div>
      )}
    </div>
  );
}

'use client';

import { useState } from 'react';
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

function ListSkeleton() {
  return (
    <div className="space-y-3 animate-pulse">
      {[1, 2, 3].map((i) => (
        <div key={i} className="h-16 rounded-xl bg-gray-200" />
      ))}
    </div>
  );
}

export default function KontenModule() {
  const [tab, setTab] = useState<Tab>('cara-kerja');

  const caraKerja = useCaraKerja();
  const solusi = useSolusi();
  const faqs = useFaqs();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Kelola Konten</h1>
          <p className="mt-1 text-sm text-gray-500">
            Kelola konten landing page — cara kerja, solusi, dan FAQ
          </p>
        </div>
      </div>

      <div className="flex gap-1 rounded-xl border border-gray-200 bg-gray-50 p-1">
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`flex-1 rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
              tab === t.id
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'cara-kerja' && (
        <>
          {caraKerja.isLoading && <ListSkeleton />}
          {caraKerja.isError && (
            <div className="flex flex-col items-center py-16">
              <p className="text-gray-500">Gagal memuat data cara kerja.</p>
              <button
                onClick={() => caraKerja.refetch()}
                className="mt-3 rounded-lg bg-red-600 px-4 py-2 text-sm text-white hover:bg-red-700"
              >
                Coba Lagi
              </button>
            </div>
          )}
          {caraKerja.data && <CaraKerjaList items={caraKerja.data} />}
        </>
      )}

      {tab === 'solusi' && (
        <>
          {solusi.isLoading && <ListSkeleton />}
          {solusi.isError && (
            <div className="flex flex-col items-center py-16">
              <p className="text-gray-500">Gagal memuat data solusi.</p>
              <button
                onClick={() => solusi.refetch()}
                className="mt-3 rounded-lg bg-red-600 px-4 py-2 text-sm text-white hover:bg-red-700"
              >
                Coba Lagi
              </button>
            </div>
          )}
          {solusi.data && <SolusiList items={solusi.data} />}
        </>
      )}

      {tab === 'faq' && (
        <>
          {faqs.isLoading && <ListSkeleton />}
          {faqs.isError && (
            <div className="flex flex-col items-center py-16">
              <p className="text-gray-500">Gagal memuat data FAQ.</p>
              <button
                onClick={() => faqs.refetch()}
                className="mt-3 rounded-lg bg-red-600 px-4 py-2 text-sm text-white hover:bg-red-700"
              >
                Coba Lagi
              </button>
            </div>
          )}
          {faqs.data && <FaqList items={faqs.data} />}
        </>
      )}
    </div>
  );
}

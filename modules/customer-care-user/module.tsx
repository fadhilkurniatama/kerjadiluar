'use client';

import { useState } from 'react';
import { Headphones, MessageSquare } from 'lucide-react';
import { useTiketsUser, useFaqsUser } from '@/hooks/customer-care-user/hook';
import TiketForm from './components/tiket-form';
import TiketList from './components/tiket-list';
import FaqAccordion from './components/faq-accordion';

type Tab = 'chat' | 'tiket' | 'faq';

const TABS: { id: Tab; label: string }[] = [
  { id: 'chat', label: 'Live Chat' },
  { id: 'tiket', label: 'Tiket Support' },
  { id: 'faq', label: 'FAQ' },
];

export default function CustomerCareUserModule() {
  const [tab, setTab] = useState<Tab>('tiket');
  const { data: tikets, isLoading: loadingTikets } = useTiketsUser();
  const { data: faqs, isLoading: loadingFaqs } = useFaqsUser();

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-50">
          <Headphones className="h-5 w-5 text-orange-600" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Customer Care</h1>
          <p className="text-sm text-gray-500">Bantuan 24/7 untuk peserta Kerjadiluar</p>
        </div>
      </div>

      <div className="flex gap-1 rounded-xl border border-gray-200 bg-gray-50 p-1">
        {TABS.map((t) => (
          <button key={t.id} onClick={() => setTab(t.id)}
            className={`flex-1 rounded-lg px-4 py-2 text-sm font-medium transition-colors ${tab === t.id ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'chat' && (
        <div className="flex flex-col items-center gap-3 rounded-xl border border-gray-200 bg-gray-50 py-16 text-center">
          <MessageSquare className="h-12 w-12 text-gray-300" />
          <p className="font-semibold text-gray-700">Live Chat Segera Hadir</p>
          <p className="max-w-xs text-sm text-gray-400">Fitur chat sedang dipersiapkan. Gunakan tiket untuk pertanyaan urgent saat ini.</p>
          <button onClick={() => setTab('tiket')} className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white">Buka Tiket</button>
        </div>
      )}

      {tab === 'tiket' && (
        <div className="space-y-5">
          <TiketForm />
          <div>
            <p className="mb-3 text-base font-semibold text-gray-900">Riwayat Tiket</p>
            {loadingTikets ? <div className="h-24 animate-pulse rounded-xl bg-gray-200" /> : <TiketList items={tikets ?? []} />}
          </div>
        </div>
      )}

      {tab === 'faq' && (
        loadingFaqs ? <div className="h-48 animate-pulse rounded-xl bg-gray-200" /> : <FaqAccordion items={faqs ?? []} />
      )}
    </div>
  );
}

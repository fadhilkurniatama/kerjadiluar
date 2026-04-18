'use client';

import { useState } from 'react';
import { MessageSquare } from 'lucide-react';
import { TTiketFilters } from '@/hooks/admin/customer-care/type.d';
import TiketTable from './components/tiket-table';
import WellbeingMonitor from './components/wellbeing-monitor';

type Tab = 'chat' | 'tiket' | 'wellbeing';

export default function CustomerCareModule() {
  const [tab, setTab] = useState<Tab>('tiket');
  const [tiketFilters, setTiketFilters] = useState<TTiketFilters>({ page: 1, limit: 10 });
  const [showFollowUpOnly, setShowFollowUpOnly] = useState(false);

  const tabs: { key: Tab; label: string }[] = [
    { key: 'chat', label: 'Live Chat' },
    { key: 'tiket', label: 'Tiket Support' },
    { key: 'wellbeing', label: 'Well-Being Monitor' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Customer Care</h1>
        <p className="mt-1 text-sm text-gray-500">
          Tangani chat peserta, tiket support, dan pantau kondisi peserta di luar negeri
        </p>
      </div>

      <div className="flex gap-1 rounded-lg bg-gray-100 p-1 w-fit">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`rounded-md px-4 py-2 text-sm font-medium transition-colors ${
              tab === t.key ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'chat' && (
        <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-200 py-20">
          <MessageSquare className="h-12 w-12 text-gray-300 mb-4" />
          <p className="text-lg font-medium text-gray-500">Live Chat Segera Hadir</p>
          <p className="mt-2 text-sm text-gray-400 max-w-sm text-center">
            Fitur real-time chat dengan Socket.io akan diaktifkan pada Phase 6. Gunakan tiket support untuk komunikasi saat ini.
          </p>
        </div>
      )}

      {tab === 'tiket' && (
        <div className="space-y-4">
          <TiketTable filters={tiketFilters} onFilterChange={setTiketFilters} />
        </div>
      )}

      {tab === 'wellbeing' && (
        <WellbeingMonitor
          showFollowUpOnly={showFollowUpOnly}
          onToggleFollowUp={setShowFollowUpOnly}
        />
      )}
    </div>
  );
}

'use client';

import { useState } from 'react';
import RepatirasTable from './components/repatriasi-table';
import ExitInterviewList from './components/exit-interview-list';
import AlumniTable from './components/alumni-table';

type Tab = 'kepulangan' | 'exit-interview' | 'alumni';

export default function RepatriasiModule() {
  const [tab, setTab] = useState<Tab>('kepulangan');

  const tabs: { key: Tab; label: string }[] = [
    { key: 'kepulangan', label: 'Kelola Kepulangan' },
    { key: 'exit-interview', label: 'Exit Interview' },
    { key: 'alumni', label: 'Tracking Alumni' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Repatriasi</h1>
        <p className="mt-1 text-sm text-gray-500">
          Kelola kepulangan peserta, exit interview, dan tracking alumni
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

      {tab === 'kepulangan' && <RepatirasTable />}
      {tab === 'exit-interview' && <ExitInterviewList />}
      {tab === 'alumni' && <AlumniTable />}
    </div>
  );
}

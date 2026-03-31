'use client';

import { useState } from 'react';
import PerjalananTable from './components/perjalanan-table';
import AsuransiTable from './components/asuransi-table';

export default function PerjalananModule() {
  const [activeTab, setActiveTab] = useState<'perjalanan' | 'asuransi'>('perjalanan');

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Kelola Perjalanan & Asuransi</h1>
      </div>

      <div className="bg-white rounded-lg shadow">
        <div className="border-b border-gray-200">
          <nav className="flex -mb-px">
            <button
              onClick={() => setActiveTab('perjalanan')}
              className={`px-6 py-4 text-sm font-medium border-b-2 ${
                activeTab === 'perjalanan'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Perjalanan
            </button>
            <button
              onClick={() => setActiveTab('asuransi')}
              className={`px-6 py-4 text-sm font-medium border-b-2 ${
                activeTab === 'asuransi'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Asuransi
            </button>
          </nav>
        </div>
      </div>

      {activeTab === 'perjalanan' && <PerjalananTable />}
      {activeTab === 'asuransi' && <AsuransiTable />}
    </div>
  );
}

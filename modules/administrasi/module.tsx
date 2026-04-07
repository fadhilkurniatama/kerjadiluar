'use client';

import { useState } from 'react';
import { User, Users, FolderOpen, Clock } from 'lucide-react';
import { FormDataPribadi } from './components/form-data-pribadi';
import { FormKeluarga } from './components/form-keluarga';
import { UploadDokumen } from './components/upload-dokumen';
import { RiwayatPerubahan } from './components/riwayat';

type TabType =
  | 'data-pribadi'
  | 'informasi-keluarga'
  | 'dokumen-berkas'
  | 'riwayat-perubahan';

const TABS = [
  {
    id: 'data-pribadi' as TabType,
    label: 'Data Pribadi',
    icon: <User className="h-4 w-4" />,
  },
  {
    id: 'informasi-keluarga' as TabType,
    label: 'Informasi Keluarga',
    icon: <Users className="h-4 w-4" />,
  },
  {
    id: 'dokumen-berkas' as TabType,
    label: 'Dokumen & Berkas',
    icon: <FolderOpen className="h-4 w-4" />,
  },
  {
    id: 'riwayat-perubahan' as TabType,
    label: 'Riwayat Perubahan',
    icon: <Clock className="h-4 w-4" />,
  },
];

export const AdministrasiModule = () => {
  const [activeTab, setActiveTab] = useState<TabType>('data-pribadi');

  const renderContent = () => {
    switch (activeTab) {
      case 'data-pribadi':
        return <FormDataPribadi />;
      case 'informasi-keluarga':
        return <FormKeluarga />;
      case 'dokumen-berkas':
        return <UploadDokumen />;
      case 'riwayat-perubahan':
        return <RiwayatPerubahan />;
    }
  };

  return (
    <div className="min-h-screen" style={{ background: '#f5f3ee' }}>
      {/* Hero Banner */}
      <div
        className="relative overflow-hidden"
        style={{
          background:
            'linear-gradient(135deg, #7f0000 0%, #b91c1c 30%, #c0392b 60%, #9b1c1c 100%)',
        }}
      >
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              'radial-gradient(circle, #fff 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />
        <div
          className="absolute -top-20 -right-20 w-80 h-80 rounded-full opacity-10"
          style={{
            background: 'radial-gradient(circle, #fff 0%, transparent 70%)',
          }}
        />
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-12 max-w-7xl">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-4 rounded-full text-xs font-bold border border-white/30 bg-white/10 text-white uppercase tracking-widest">
            <User className="w-3.5 h-3.5" /> Administrasi
          </div>
          <h1 className="text-3xl md:text-4xl font-black text-white mb-3 drop-shadow-md">
            Data Administrasi
          </h1>
          <p className="text-red-100 text-base max-w-xl">
            Kelola data pribadi, informasi keluarga, dokumen berkas, dan lihat
            riwayat perubahan administrasi kamu.
          </p>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <nav className="flex overflow-x-auto" aria-label="Tabs">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 whitespace-nowrap py-4 px-4 border-b-2 font-medium text-sm transition-colors
                  ${
                    activeTab === tab.id
                      ? 'border-red-600 text-red-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                aria-current={activeTab === tab.id ? 'page' : undefined}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Tab Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 max-w-7xl">
        <div className="bg-white rounded-2xl shadow-sm p-6 md:p-8">
          {renderContent()}
        </div>
      </div>
    </div>
  );
};

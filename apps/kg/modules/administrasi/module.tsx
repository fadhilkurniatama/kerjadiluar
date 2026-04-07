'use client';

import { FC, ReactElement, useState } from 'react';
import { FormDataPribadi } from './components/form-data-pribadi';
import { FormKeluarga } from './components/form-keluarga';
import { UploadDokumen } from './components/upload-dokumen';
import { RiwayatPerubahan } from './components/riwayat';

type TabType =
  | 'data-pribadi'
  | 'informasi-keluarga'
  | 'dokumen-berkas'
  | 'riwayat-perubahan';

export const AdministrasiModule: FC = (): ReactElement => {
  const [activeTab, setActiveTab] = useState<TabType>('data-pribadi');

  const tabs = [
    { id: 'data-pribadi' as TabType, label: 'Data Pribadi' },
    { id: 'informasi-keluarga' as TabType, label: 'Informasi Keluarga' },
    { id: 'dokumen-berkas' as TabType, label: 'Dokumen & Berkas' },
    { id: 'riwayat-perubahan' as TabType, label: 'Riwayat Perubahan' },
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'data-pribadi':
        return <FormDataPribadi />;
      case 'informasi-keluarga':
        return <FormKeluarga />;
      case 'dokumen-berkas':
        return <UploadDokumen />;
      case 'riwayat-perubahan':
        return <RiwayatPerubahan />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-[calc(100vh-192px)] bg-white px-6 pt-2 md:px-14 lg:px-16">
      <div className="max-w-[1440px] mx-auto">
        {/* Hero Section */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-neutral-900 mb-2">
            Administrasi
          </h1>
          <p className="text-neutral-600 text-base">
            Kelola data pribadi, informasi keluarga, dokumen, dan riwayat
            perubahan administrasi Anda
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="border-b border-gray-200 mb-6">
          <nav className="flex space-x-8 overflow-x-auto" aria-label="Tabs">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`
                  whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors
                  ${
                    activeTab === tab.id
                      ? 'border-primary-500 text-primary-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }
                `}
                aria-current={activeTab === tab.id ? 'page' : undefined}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Tab Content */}
        <div className="pb-8">{renderTabContent()}</div>
      </div>
    </div>
  );
};

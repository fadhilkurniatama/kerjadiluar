'use client';

import { useState } from 'react';
import { useSession } from 'next-auth/react';
import { TesSertifikasiHeroSection } from './components';
import { useTesSertifikasiList, useTesHasilList } from '../../hooks/tes-sertifikasi/hook';
import TesList from './components/tes-list';
import TesHasil from './components/tes-hasil';
import SertifikatCard from './components/sertifikat-card';
import PipelineGateCard from '@/components/atoms/pipeline-gate-card';

type Tab = 'tersedia' | 'hasil' | 'sertifikat';

const TABS: { id: Tab; label: string }[] = [
  { id: 'tersedia', label: 'Tersedia' },
  { id: 'hasil', label: 'Hasil Saya' },
  { id: 'sertifikat', label: 'Sertifikat Saya' },
];

export default function TesSertifikasiModule() {
  const [tab, setTab] = useState<Tab>('tersedia');
  const { data, isLoading } = useTesSertifikasiList();
  const { data: session } = useSession();
  const userId = (session?.user as any)?.id ?? '';
  const currentStep = (session?.user as any)?.stepSaatIni ?? 1;
  const { data: hasilResponse, isLoading: hasilLoading } = useTesHasilList(userId);
  const hasilItems = hasilResponse?.data ?? [];
  const sertifikatItems = hasilItems.filter((h: any) => h.status === 'lulus' && h.sertifikatUrl);

  if (currentStep < 6) {
    return <PipelineGateCard requiredStep={6} currentStep={currentStep} />;
  }

  return (
    <div className="max-w-[1440px] mx-auto px-6 md:px-14 lg:px-16 py-8 space-y-6">
      <TesSertifikasiHeroSection />

      <div className="flex gap-1 rounded-xl border border-gray-200 bg-gray-50 p-1 w-fit">
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`rounded-lg px-5 py-2 text-sm font-medium transition-colors ${
              tab === t.id ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {isLoading && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 animate-pulse">
          {[1, 2, 3].map((i) => <div key={i} className="h-48 rounded-xl bg-gray-200" />)}
        </div>
      )}

      {!isLoading && tab === 'tersedia' && data?.data && <TesList items={data.data} />}
      {tab === 'hasil' && (
        hasilLoading
          ? <div className="h-32 rounded-xl bg-gray-200 animate-pulse" />
          : <TesHasil items={hasilItems} />
      )}
      {tab === 'sertifikat' && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {sertifikatItems.length === 0 ? (
            <p className="col-span-full py-10 text-center text-sm text-gray-400">Belum ada sertifikat.</p>
          ) : (
            sertifikatItems.map((h: any) => (
              <SertifikatCard
                key={h.id}
                item={{
                  id: h.id,
                  tesName: h.tesName,
                  issuer: 'Kerjadiluar',
                  tanggal: h.tanggal,
                  downloadUrl: h.sertifikatUrl,
                }}
              />
            ))
          )}
        </div>
      )}
    </div>
  );
}

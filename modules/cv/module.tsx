'use client';

import { FileUser } from 'lucide-react';
import { useCv, usePortofolio } from '@/hooks/cv/hook';
import CvUploadZone from './components/cv-upload-zone';
import PortofolioList from './components/portofolio-list';

export default function CvModule() {
  const { data: cv, isLoading: loadingCv } = useCv();
  const { data: portofolio, isLoading: loadingPortofolio } = usePortofolio();

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50">
          <FileUser className="h-5 w-5 text-blue-600" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">CV & Portofolio</h1>
          <p className="text-sm text-gray-500">Kelola CV dan portofolio untuk proses matching</p>
        </div>
      </div>

      <section className="space-y-3">
        <h2 className="text-base font-semibold text-gray-900">CV Terbaru</h2>
        {loadingCv ? <div className="h-20 animate-pulse rounded-xl bg-gray-200" /> : <CvUploadZone cv={cv ?? null} />}
      </section>

      <section className="space-y-3">
        <h2 className="text-base font-semibold text-gray-900">Portofolio</h2>
        {loadingPortofolio ? (
          <div className="space-y-3 animate-pulse">{[1, 2].map((i) => <div key={i} className="h-20 rounded-xl bg-gray-200" />)}</div>
        ) : (
          <PortofolioList items={portofolio ?? []} />
        )}
      </section>
    </div>
  );
}

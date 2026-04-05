'use client';

import { FC, ReactElement } from 'react';
import { BaseLayout } from '@/components';
import { BookOpen, ExternalLink, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

const StudiKuPage: FC = (): ReactElement => {
  return (
    <BaseLayout>
      <main className="bg-[#FCF9F2] min-h-screen px-4 lg:px-[66px] py-8 pb-[60px]">
        <div className="max-w-4xl mx-auto">
          <Link
            href="/beranda"
            className="flex items-center gap-2 text-sm font-semibold text-neutral-600 hover:text-red-600 transition mb-6"
          >
            <ArrowLeft size={18} />
            Kembali ke Beranda
          </Link>

          <div className="bg-white rounded-2xl p-8 md:p-12 text-center border border-neutral-200 shadow-sm">
            <div className="w-20 h-20 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <BookOpen size={40} className="text-blue-600" />
            </div>

            <h1 className="text-2xl md:text-3xl font-bold text-neutral-900 mb-3">
              Studi-Ku
            </h1>
            <p className="text-neutral-600 mb-8 max-w-lg mx-auto">
              Akses materi pembelajaran, kursus bahasa, dan program persiapan kerja luar negeri Anda melalui platform KampusGratis.
            </p>

            <a
              href="https://kampusgratis.id"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl font-bold hover:from-blue-700 hover:to-blue-800 transition shadow-lg"
            >
              <BookOpen size={20} />
              Buka KampusGratis
              <ExternalLink size={16} />
            </a>
          </div>
        </div>
      </main>
    </BaseLayout>
  );
};

export default StudiKuPage;

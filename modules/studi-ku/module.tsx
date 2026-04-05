'use client';

import { FC, ReactElement } from 'react';
import { useRouter } from 'next/navigation';
import { BaseLayout } from '@/components';
import { useStudiKu } from '@/hooks/program-persiapan/hook';
import {
  BookOpen,
  Clock,
  ArrowRight,
  ArrowLeft,
  Calendar,
} from 'lucide-react';
import Link from 'next/link';

const STATUS_CONFIG: Record<string, { label: string; color: string }> = {
  active: { label: 'Aktif', color: 'bg-green-100 text-green-700 border-green-200' },
  completed: { label: 'Selesai', color: 'bg-amber-100 text-amber-700 border-amber-200' },
  cancelled: { label: 'Dibatalkan', color: 'bg-red-100 text-red-700 border-red-200' },
};

export const StudiKuModule: FC = (): ReactElement => {
  const router = useRouter();
  const { data: response, isLoading } = useStudiKu();
  const pendaftaranList = response?.data || [];

  const activeCount = pendaftaranList.filter((p) => p.status === 'active').length;
  const completedCount = pendaftaranList.filter((p) => p.status === 'completed').length;

  return (
    <BaseLayout>
      <main className="min-h-screen px-4 lg:px-[66px] py-8 pb-[60px]" style={{ background: '#f5f3ee' }}>
        <div className="max-w-5xl mx-auto">
          <Link
            href="/beranda"
            className="flex items-center gap-2 text-sm font-semibold text-neutral-600 hover:text-red-600 transition mb-6"
          >
            <ArrowLeft size={18} />
            Kembali ke Beranda
          </Link>

          {/* Header */}
          <div className="relative overflow-hidden rounded-2xl p-6 md:p-8 mb-8 text-white bg-cover bg-center" style={{ backgroundImage: 'url(/images/kerjadiluar/landingPage/career/career-background.png)' }}>
            <div className="absolute inset-0 bg-black/40" />
            <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(192,57,43,0.5) 0%, rgba(231,76,60,0.2) 40%, rgba(216,27,96,0.3) 100%)' }} />
            <div className="relative">
              <h1 className="text-2xl md:text-3xl font-bold mb-2">Studi-Ku</h1>
              <p className="text-white/80 text-sm md:text-base mb-4">
                Program persiapan yang sedang dan sudah Anda ikuti.
              </p>
              <div className="flex gap-4">
                <div className="bg-white/15 backdrop-blur-sm rounded-xl px-4 py-2">
                  <p className="text-2xl font-black">{activeCount}</p>
                  <p className="text-xs text-white/70">Aktif</p>
                </div>
                <div className="bg-white/15 backdrop-blur-sm rounded-xl px-4 py-2">
                  <p className="text-2xl font-black">{completedCount}</p>
                  <p className="text-xs text-white/70">Selesai</p>
                </div>
              </div>
            </div>
          </div>

          {/* Loading */}
          {isLoading && (
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-white rounded-2xl p-6 animate-pulse border border-neutral-200">
                  <div className="h-6 w-48 bg-gray-200 rounded mb-3" />
                  <div className="h-4 w-32 bg-gray-200 rounded mb-2" />
                  <div className="h-4 w-64 bg-gray-200 rounded" />
                </div>
              ))}
            </div>
          )}

          {/* Program List */}
          {!isLoading && pendaftaranList.length > 0 && (
            <div className="space-y-4">
              {pendaftaranList.map((item: any) => {
                const config = STATUS_CONFIG[item.status] || STATUS_CONFIG.active;
                return (
                  <div
                    key={item.id}
                    className="bg-white rounded-2xl p-6 border border-neutral-200 shadow-sm hover:shadow-md transition"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-14 h-14 bg-red-50 rounded-xl flex items-center justify-center flex-shrink-0">
                        <BookOpen size={24} className="text-red-500" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-3 mb-1">
                          <h3 className="font-bold text-neutral-900 truncate">
                            {item.program.name}
                          </h3>
                          <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-bold border ${config.color} flex-shrink-0`}>
                            {config.label}
                          </span>
                        </div>
                        <p className="text-sm text-neutral-500 line-clamp-1 mb-3">
                          {item.program.description}
                        </p>
                        <div className="flex flex-wrap gap-4 text-xs text-neutral-500">
                          <span className="flex items-center gap-1">
                            <Clock size={14} />
                            {item.program.duration}
                          </span>
                          <span className="flex items-center gap-1">
                            <BookOpen size={14} />
                            {item.program.moduleCount} Modul
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar size={14} />
                            Terdaftar {new Date(item.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Empty State */}
          {!isLoading && pendaftaranList.length === 0 && (
            <div className="bg-white rounded-2xl p-12 text-center border border-neutral-200">
              <BookOpen size={48} className="mx-auto text-neutral-300 mb-4" />
              <h2 className="text-xl font-bold text-neutral-900 mb-2">Belum Ada Program</h2>
              <p className="text-neutral-500 mb-6">
                Anda belum mendaftar program persiapan apapun. Mulai persiapkan karir global Anda sekarang!
              </p>
              <Link
                href="/program-persiapan"
                className="inline-flex items-center gap-2 px-6 py-3 bg-red-600 text-white rounded-xl font-bold hover:bg-red-700 transition"
              >
                Lihat Program <ArrowRight size={16} />
              </Link>
            </div>
          )}
        </div>
      </main>
    </BaseLayout>
  );
};

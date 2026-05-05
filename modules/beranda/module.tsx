'use client';

import { FC, ReactElement, useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { BaseLayout } from '@/components';
import { useLamaranList } from '@/hooks/lowongan-diluar/hook';
import { useConfirmWawancara } from '@/hooks/wawancara-persetujuan/hook';
import { useQueryClient } from '@tanstack/react-query';
import {
  Briefcase,
  Clock,
  CheckCircle2,
  XCircle,
  Eye,
  Video,
  Calendar,
  Building2,
  MapPin,
  ArrowRight,
  BookOpen,
  FileText,
  ExternalLink,
  Check,
} from 'lucide-react';
import Link from 'next/link';
import { PIPELINE_STEPS } from '@/lib/pipeline-gate';

const STATUS_CONFIG: Record<string, { label: string; color: string; icon: any; iconColor: string }> = {
  pending: { label: 'Menunggu', color: 'bg-yellow-100 text-yellow-700 border-yellow-200', icon: Clock, iconColor: 'text-yellow-600' },
  review: { label: 'Ditinjau', color: 'bg-blue-100 text-blue-700 border-blue-200', icon: Eye, iconColor: 'text-blue-600' },
  approved: { label: 'Disetujui', color: 'bg-green-100 text-green-700 border-green-200', icon: CheckCircle2, iconColor: 'text-green-600' },
  rejected: { label: 'Ditolak', color: 'bg-red-100 text-red-700 border-red-200', icon: XCircle, iconColor: 'text-red-600' },
};

export const BerandaModule: FC = (): ReactElement => {
  const { data: session } = useSession();
  const router = useRouter();
  const queryClient = useQueryClient();
  const { data: response, isLoading } = useLamaranList();
  const confirmMutation = useConfirmWawancara();
  const [confirmingId, setConfirmingId] = useState<string | null>(null);

  const lamaranList: any[] = response?.data || [];
  const userName = (session?.user as any)?.fullName || (session?.user as any)?.name || 'Peserta';
  const currentStep = (session?.user as any)?.stepSaatIni ?? 1;

  // Stats
  const totalLamaran = lamaranList.length;
  const menunggu = lamaranList.filter((l) => l.status === 'pending' || l.status === 'review').length;
  const disetujui = lamaranList.filter((l) => l.status === 'approved').length;
  const wawancaraCount = lamaranList.filter((l) => l.wawancara).length;

  // Wawancara yang perlu dikonfirmasi
  const pendingWawancara = lamaranList.filter((l) => l.wawancara?.statusUser === 'waiting');

  // 3 lamaran terbaru
  const recentLamaran = lamaranList.slice(0, 3);

  const handleConfirmWawancara = async (wawancaraId: string, statusUser: 'approved' | 'declined') => {
    setConfirmingId(wawancaraId);
    try {
      await confirmMutation.mutateAsync({ id: wawancaraId, statusUser });
      queryClient.invalidateQueries({ queryKey: ['get-lamaran-list'] });
    } catch (error: any) {
      alert(error.response?.data?.message || 'Gagal mengonfirmasi wawancara');
    } finally {
      setConfirmingId(null);
    }
  };

  const stats = [
    { label: 'Total Lamaran', value: totalLamaran, icon: Briefcase, color: 'bg-blue-500', bgLight: 'bg-blue-50' },
    { label: 'Menunggu', value: menunggu, icon: Clock, color: 'bg-yellow-500', bgLight: 'bg-yellow-50' },
    { label: 'Disetujui', value: disetujui, icon: CheckCircle2, color: 'bg-green-500', bgLight: 'bg-green-50' },
    { label: 'Wawancara', value: wawancaraCount, icon: Video, color: 'bg-purple-500', bgLight: 'bg-purple-50' },
  ];

  const quickLinks = [
    { label: 'Cari Lowongan', href: '/lowongan-diluar', icon: Briefcase, color: 'from-red-500 to-red-600' },
    { label: 'Program Persiapan', href: '/program-persiapan', icon: BookOpen, color: 'from-blue-500 to-blue-600' },
    { label: 'Riwayat Lamaran', href: '/lowongan-diluar/riwayat', icon: FileText, color: 'from-green-500 to-green-600' },
  ];

  return (
    <BaseLayout>
      <main className="min-h-screen py-8 pb-16" style={{ background: '#f5f3ee' }}>
        <div className="container mx-auto px-4 max-w-7xl">
          {/* Welcome */}
          <div className="bg-gradient-to-r from-[#AC1F18] to-[#8C1712] rounded-2xl p-6 md:p-8 mb-8 text-white">
            <h1 className="text-2xl md:text-3xl font-bold mb-2">
              Selamat datang, {userName}!
            </h1>
            <p className="text-red-100 text-sm md:text-base">
              Pantau perkembangan lamaran dan persiapan karir internasional Anda di sini.
            </p>
          </div>

          {/* Pipeline Stepper */}
          <div className="bg-white rounded-2xl p-5 mb-8 overflow-x-auto">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-4">Tahap Perjalanan Anda</p>
            <div className="flex items-center gap-0 min-w-max">
              {PIPELINE_STEPS.map((s, idx) => {
                const done = currentStep > s.step;
                const active = currentStep === s.step;
                return (
                  <div key={s.step} className="flex items-center">
                    {done ? (
                      <Link href={s.path} title={s.label}
                        className="flex flex-col items-center gap-1 group">
                        <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center">
                          <Check size={14} className="text-white" />
                        </div>
                        <span className="text-[10px] text-green-600 font-medium max-w-[56px] text-center leading-tight">{s.step}</span>
                      </Link>
                    ) : active ? (
                      <div className="flex flex-col items-center gap-1">
                        <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center ring-4 ring-blue-100 animate-pulse">
                          <span className="text-[11px] font-bold text-white">{s.step}</span>
                        </div>
                        <span className="text-[10px] text-blue-600 font-semibold max-w-[56px] text-center leading-tight">{s.label}</span>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center gap-1">
                        <div className="w-8 h-8 rounded-full border-2 border-dashed border-gray-300 flex items-center justify-center">
                          <span className="text-[11px] text-gray-400">{s.step}</span>
                        </div>
                        <span className="text-[10px] text-gray-400 max-w-[56px] text-center leading-tight">{s.step}</span>
                      </div>
                    )}
                    {idx < PIPELINE_STEPS.length - 1 && (
                      <div className={`w-6 h-0.5 mx-1 ${done ? 'bg-green-400' : 'bg-gray-200'}`} />
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Stat Cards */}
          {isLoading ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="bg-white rounded-2xl p-5 animate-pulse">
                  <div className="h-10 w-10 bg-gray-200 rounded-xl mb-3" />
                  <div className="h-8 w-12 bg-gray-200 rounded mb-1" />
                  <div className="h-4 w-20 bg-gray-200 rounded" />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              {stats.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div key={stat.label} className="bg-white rounded-2xl p-5 border border-neutral-200 shadow-sm">
                    <div className={`w-10 h-10 ${stat.bgLight} rounded-xl flex items-center justify-center mb-3`}>
                      <Icon size={20} className={stat.color.replace('bg-', 'text-')} />
                    </div>
                    <p className="text-2xl font-black text-neutral-900">{stat.value}</p>
                    <p className="text-xs font-semibold text-neutral-500">{stat.label}</p>
                  </div>
                );
              })}
            </div>
          )}

          {/* Wawancara Pending */}
          {pendingWawancara.length > 0 && (
            <div className="mb-8">
              <h2 className="text-lg font-bold text-neutral-900 mb-4">Wawancara Perlu Dikonfirmasi</h2>
              <div className="space-y-4">
                {pendingWawancara.map((lamaran: any) => (
                  <div key={lamaran.id} className="bg-yellow-50 rounded-2xl p-5 border border-yellow-200">
                    <div className="flex items-start gap-4 mb-3">
                      <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center text-lg font-bold text-yellow-700 flex-shrink-0">
                        {lamaran.lowongan?.perusahaan?.charAt(0) || '?'}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-neutral-900">{lamaran.lowongan?.judul}</h3>
                        <p className="text-sm text-neutral-600">{lamaran.lowongan?.perusahaan}</p>
                        <div className="flex flex-wrap gap-3 mt-2 text-sm text-yellow-700">
                          <span className="flex items-center gap-1">
                            <Calendar size={14} />
                            {new Date(lamaran.wawancara.tanggal).toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock size={14} />
                            {lamaran.wawancara.waktu}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleConfirmWawancara(lamaran.wawancara.id, 'approved')}
                        disabled={confirmingId === lamaran.wawancara.id}
                        className="flex-1 flex items-center justify-center gap-1.5 px-4 py-2.5 bg-green-600 text-white rounded-lg text-sm font-bold hover:bg-green-700 transition disabled:opacity-50"
                      >
                        <CheckCircle2 size={16} />
                        {confirmingId === lamaran.wawancara.id ? 'Memproses...' : 'Setuju'}
                      </button>
                      <button
                        onClick={() => handleConfirmWawancara(lamaran.wawancara.id, 'declined')}
                        disabled={confirmingId === lamaran.wawancara.id}
                        className="flex-1 flex items-center justify-center gap-1.5 px-4 py-2.5 border-2 border-red-300 text-red-600 rounded-lg text-sm font-bold hover:bg-red-50 transition disabled:opacity-50"
                      >
                        <XCircle size={16} />
                        Tolak
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Lamaran Terbaru */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-neutral-900">Lamaran Terbaru</h2>
              {totalLamaran > 3 && (
                <Link href="/lowongan-diluar/riwayat" className="text-sm font-semibold text-red-600 hover:text-red-700 flex items-center gap-1">
                  Lihat Semua <ArrowRight size={14} />
                </Link>
              )}
            </div>

            {isLoading ? (
              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="bg-white rounded-2xl p-5 animate-pulse">
                    <div className="h-5 w-48 bg-gray-200 rounded mb-2" />
                    <div className="h-4 w-32 bg-gray-200 rounded" />
                  </div>
                ))}
              </div>
            ) : recentLamaran.length > 0 ? (
              <div className="space-y-3">
                {recentLamaran.map((lamaran: any) => {
                  const config = STATUS_CONFIG[lamaran.status] || STATUS_CONFIG.pending;
                  const StatusIcon = config.icon;
                  return (
                    <div
                      key={lamaran.id}
                      onClick={() => router.push('/lowongan-diluar/riwayat')}
                      className="bg-white rounded-2xl p-5 border border-neutral-200 shadow-sm hover:shadow-md transition cursor-pointer"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center text-lg font-bold text-red-600 flex-shrink-0">
                          {lamaran.lowongan?.perusahaan?.charAt(0) || '?'}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-bold text-neutral-900 truncate">{lamaran.lowongan?.judul}</h3>
                          <div className="flex items-center gap-2 text-sm text-neutral-500">
                            <Building2 size={14} />
                            <span className="truncate">{lamaran.lowongan?.perusahaan}</span>
                            <span className="text-neutral-300">|</span>
                            <MapPin size={14} />
                            <span className="truncate">{lamaran.lowongan?.kota}, {lamaran.lowongan?.negara}</span>
                          </div>
                        </div>
                        <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border ${config.color} flex-shrink-0`}>
                          <StatusIcon size={14} className={config.iconColor} />
                          {config.label}
                        </span>
                      </div>

                      {/* Wawancara approved — show zoom link */}
                      {lamaran.wawancara?.statusUser === 'approved' && lamaran.wawancara?.linkZoom && (
                        <div className="mt-3 bg-green-50 rounded-lg p-3 border border-green-200">
                          <a
                            href={lamaran.wawancara.linkZoom}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-2 text-sm font-bold text-green-700 hover:text-green-800"
                          >
                            <Video size={14} />
                            Buka Link Zoom
                            <ExternalLink size={12} />
                          </a>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="bg-white rounded-2xl p-8 text-center border border-neutral-200">
                <Briefcase size={40} className="mx-auto text-neutral-300 mb-3" />
                <p className="text-neutral-600 mb-4">Belum ada lamaran. Mulai cari lowongan sekarang!</p>
                <Link
                  href="/lowongan-diluar"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-red-600 text-white rounded-xl font-bold hover:bg-red-700 transition"
                >
                  Cari Lowongan <ArrowRight size={16} />
                </Link>
              </div>
            )}
          </div>

          {/* Quick Links */}
          <div>
            <h2 className="text-lg font-bold text-neutral-900 mb-4">Akses Cepat</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {quickLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`bg-gradient-to-r ${link.color} rounded-2xl p-5 text-white hover:opacity-90 transition group`}
                  >
                    <Icon size={24} className="mb-3" />
                    <p className="font-bold text-lg">{link.label}</p>
                    <div className="flex items-center gap-1 text-sm mt-1 opacity-80 group-hover:opacity-100">
                      Buka <ArrowRight size={14} />
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </main>
    </BaseLayout>
  );
};

'use client';
import React from 'react';
import { useRouter } from 'next/navigation';
import { Wallet, TrendingUp, Shield, Users } from 'lucide-react';
import { usePembiayaan } from '../../hooks/pembiayaan/hook';
import { PembiayaanCard, FAQAccordion, CTAKonsultasi } from './components';

const STATS = [
    { value: '3', label: 'Skema Pembiayaan', icon: <Wallet className="w-8 h-8 text-blue-400" /> },
    { value: '0%', label: 'Bunga Terendah', icon: <TrendingUp className="w-8 h-8 text-green-400" /> },
    { value: '100%', label: 'Beasiswa Tersedia', icon: <Shield className="w-8 h-8 text-purple-400" /> },
    { value: '500+', label: 'Peserta Terbantu', icon: <Users className="w-8 h-8 text-orange-400" /> },
];

export const PembiayaanModule = () => {
    const router = useRouter();
    const { schemes, loading } = usePembiayaan();

    const handleApply = (schemeId: string) => {
        router.push(`/pembiayaan/${schemeId}/ajukan`);
    };

    return (
        <div className="min-h-screen" style={{ background: '#f5f3ee' }}>
            {/* ═══════════════════════════════════
                HERO SECTION — Pembiayaan
            ═══════════════════════════════════ */}
            <div className="relative overflow-hidden bg-cover bg-center" style={{ backgroundImage: 'url(/images/kerjadiluar/landingPage/career/career-background.png)' }}>
                {/* Overlay */}
                <div className="absolute inset-0 bg-black/40" />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(192,57,43,0.4) 0%, rgba(231,76,60,0.2) 40%, rgba(216,27,96,0.3) 100%)' }} />

                <div className="relative container mx-auto px-4 py-16 md:py-24 max-w-7xl">
                    <div className="max-w-3xl">
                        {/* Eyebrow Label */}
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 rounded-full text-sm font-semibold border border-white/40 bg-white/10 backdrop-blur-sm text-white">
                            <Wallet className="w-4 h-4" /> Solusi Pembiayaan
                        </div>

                        {/* Title */}
                        <h1 className="text-3xl md:text-[44px] md:leading-[54px] font-bold uppercase text-white mb-6 drop-shadow-md">
                            Wujudkan Impian Karir Global <br />
                            dengan Pembiayaan Fleksibel
                        </h1>

                        {/* Description */}
                        <p className="text-base md:text-[22px] md:leading-[32px] text-gold-base max-w-2xl font-bold mb-12 drop-shadow-md">
                            Berbagai pilihan skema pembiayaan untuk memudahkan Anda mengikuti
                            program persiapan kerja luar negeri tanpa khawatir biaya.
                        </p>

                        {/* Stats pills */}
                        <div className="flex flex-wrap lg:flex-nowrap gap-4">
                            {STATS.map((stat, idx) => (
                                <div key={idx} className="flex-1 min-w-[200px] flex items-center gap-4 bg-black/20 backdrop-blur-md border border-white/20 hover:bg-black/30 transition-colors rounded-[24px] px-6 py-4 shadow-xl">
                                    <div className="text-3xl flex-shrink-0">
                                        {stat.icon}
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-white font-black text-xl leading-none mb-1 shadow-sm">{stat.value}</span>
                                        <span className="text-white/80 text-[10px] sm:text-[11px] font-semibold leading-none tracking-widest uppercase">{stat.label}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* ════════════════════════════════════
              SKEMA PEMBIAYAAN CARDS
          ════════════════════════════════════ */}
            <div className="container mx-auto px-4 py-12 max-w-7xl">
                {/* Section Header */}
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                        Pilih Skema Pembiayaan yang Sesuai
                    </h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Kami menyediakan berbagai pilihan pembiayaan yang dapat disesuaikan dengan kebutuhan dan kemampuan finansial Anda
                    </p>
                </div>

                {/* Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {loading ? (
                        Array.from({ length: 3 }).map((_, i) => (
                            <div key={i} className="bg-white rounded-2xl h-64 animate-pulse border-2 border-gray-100" />
                        ))
                    ) : schemes.map((scheme) => (
                        <PembiayaanCard
                            key={scheme.id}
                            scheme={scheme}
                            onApply={handleApply}
                        />
                    ))}
                </div>

                {/* Info Box */}
                <div className="mt-12 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 border-2 border-blue-200">
                    <div className="flex flex-col md:flex-row gap-6 items-start">
                        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                            <Shield className="w-8 h-8 text-blue-600" />
                        </div>
                        <div className="flex-1">
                            <h3 className="text-xl font-bold text-gray-900 mb-3">Proses Pengajuan Mudah & Aman</h3>
                            <p className="text-gray-700 mb-4 leading-relaxed">
                                Semua data Anda dijamin keamanannya. Proses pengajuan dilakukan secara online dan akan diproses dalam waktu maksimal 3 hari kerja.
                            </p>
                            <ul className="space-y-2 text-sm text-gray-700">
                                <li className="flex items-center gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                                    <span>Pengajuan 100% online, tanpa perlu datang ke kantor</span>
                                </li>
                                <li className="flex items-center gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                                    <span>Proses verifikasi cepat maksimal 3 hari kerja</span>
                                </li>
                                <li className="flex items-center gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                                    <span>Data pribadi dijamin aman dan terenkripsi</span>
                                </li>
                                <li className="flex items-center gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                                    <span>Tim support siap membantu 24/7</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* FAQ Section */}
                <div className="mt-16">
                    <div className="text-center mb-10">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                            Pertanyaan yang Sering Diajukan
                        </h2>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                            Temukan jawaban untuk pertanyaan umum seputar pembiayaan program
                        </p>
                    </div>
                    <FAQAccordion />
                </div>

                {/* CTA Konsultasi */}
                <div className="mt-12">
                    <CTAKonsultasi />
                </div>
            </div>
        </div>
    );
};

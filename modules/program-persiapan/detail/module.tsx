'use client';
import Link from 'next/link';
import React from 'react';
import { Clock, BookOpen, Globe, Languages, Settings, Lightbulb, Calendar } from 'lucide-react';
import { useProgramPersiapanDetail } from '../../../hooks/program-persiapan/hook';

const categoryConfig: Record<string, { bg: string; tag: string; pill: string }> = {
    bahasa: {
        bg: 'from-[#c0392b] to-[#d81b60]',
        tag: '言語',
        pill: 'bg-red-100 text-[#c0392b]',
    },
    teknis: {
        bg: 'from-[#c0392b] to-[#d81b60]',
        tag: '技術',
        pill: 'bg-red-100 text-[#c0392b]',
    },
    softskill: {
        bg: 'from-[#c0392b] to-[#d81b60]',
        tag: 'スキル',
        pill: 'bg-red-100 text-[#c0392b]',
    },
};

const SILABUS_DUMMY = [
    { week: 1, title: 'Pengenalan & Orientasi Program', desc: 'Memahami tujuan program, metode belajar, dan pengenalan instruktur.' },
    { week: 2, title: 'Materi Inti 1 — Dasar-Dasar', desc: 'Mempelajari fondasi utama yang diperlukan sebelum masuk ke materi lanjutan.' },
    { week: 3, title: 'Materi Inti 2 — Pengembangan Skill', desc: 'Pendalaman skill teknis/bahasa melalui latihan dan studi kasus nyata.' },
    { week: 4, title: 'Praktek & Simulasi', desc: 'Simulasi kondisi nyata di lapangan kerja luar negeri.' },
    { week: 5, title: 'Evaluasi & Ujian Tengah Program', desc: 'Penilaian pemahaman peserta terhadap materi yang telah dipelajari.' },
    { week: 6, title: 'Ujian Akhir & Sertifikasi', desc: 'Ujian komprehensif dan penerbitan sertifikat kelulusan program.' },
];

const PERKS = [
    { icon: '🎓', title: 'Sertifikat Resmi', desc: 'Diakui oleh mitra perusahaan di Jepang & Korea' },
    { icon: '👨‍🏫', title: 'Instruktur Berpengalaman', desc: 'Diajarkan langsung oleh praktisi yang pernah bekerja di luar negeri' },
    { icon: '📱', title: 'Belajar Online Fleksibel', desc: 'Akses materi kapan saja & di mana saja dari smartphone atau laptop' },
    { icon: '🤝', title: 'Jaringan Alumni', desc: 'Bergabung dengan komunitas 10.000+ alumni KerjaDiluar di seluruh dunia' },
];

interface DetailModuleProps {
    id: string;
}

export const ProgramPersiapanDetailModule: React.FC<DetailModuleProps> = ({ id }) => {
    const { data: response, isLoading } = useProgramPersiapanDetail(id);
    const program = response?.data;

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="animate-pulse space-y-4 w-full max-w-md px-4">
                    <div className="h-8 bg-gray-200 rounded w-2/3" />
                    <div className="h-64 bg-gray-200 rounded-2xl" />
                </div>
            </div>
        );
    }

    if (!program) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-gray-50">
                <div className="text-6xl">😕</div>
                <h1 className="text-2xl font-bold text-gray-800">Program Tidak Ditemukan</h1>
                <p className="text-gray-500">Program yang kamu cari tidak tersedia atau sudah dihapus.</p>
                <Link
                    href="/program-persiapan"
                    className="mt-2 px-6 py-3 rounded-full text-white font-bold text-sm"
                    style={{ background: 'linear-gradient(135deg, #c0392b, #d81b60)' }}
                >
                    ← Kembali ke Daftar Program
                </Link>
            </div>
        );
    }

const silabus: Array<{ week: number; title: string; desc: string }> =
  Array.isArray((program as any).silabus) && (program as any).silabus.length > 0
    ? (program as any).silabus
    : SILABUS_DUMMY;
  const cfg = categoryConfig[program.category] ?? categoryConfig['bahasa'];

    return (
        <div className="min-h-screen bg-gray-50">

            {/* ── Hero Banner ── */}
            <div className="relative overflow-hidden bg-cover bg-center" style={{ backgroundImage: 'url(/images/kerjadiluar/landingPage/career/career-background.png)' }}>
                {/* Overlay - sama dengan halaman list */}
                <div className="absolute inset-0 bg-black/30" />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(192,57,43,0.3) 0%, rgba(231,76,60,0.1) 40%, rgba(216,27,96,0.2) 100%)' }} />
                
                {/* Decorative circles */}
                <div className="absolute top-0 right-0 w-80 h-80 rounded-full opacity-10" style={{ background: 'radial-gradient(circle, #fff 0%, transparent 70%)' }} />
                <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full opacity-10" style={{ background: 'radial-gradient(circle, #fff 0%, transparent 70%)' }} />
                
                {/* Polka dot pattern */}
                <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle, #fff 1.5px, transparent 1.5px)', backgroundSize: '32px 32px' }} />

                <div className="relative container mx-auto px-4 py-12 max-w-7xl">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                        {/* Left Content */}
                        <div>
                            {/* Breadcrumb */}
                            <div className="flex items-center gap-2 text-red-100 text-sm mb-6">
                                <Link href="/" className="hover:text-white transition-colors">Beranda</Link>
                                <span>/</span>
                                <Link href="/program-persiapan" className="hover:text-white transition-colors">Program Persiapan</Link>
                                <span>/</span>
                                <span className="text-white font-medium truncate max-w-xs">{program.name}</span>
                            </div>

                            {/* Badges */}
                            <div className="flex flex-wrap gap-2 mb-5">
                                <span className="px-3 py-1.5 bg-white/15 backdrop-blur-sm border border-white/30 rounded-full text-xs font-bold uppercase tracking-wider text-white">
                                    {program.category}
                                </span>
                                <span className={`px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider ${program.isFree ? 'bg-emerald-500 text-white' : 'bg-amber-500 text-white'}`}>
                                    {program.isFree ? 'GRATIS' : 'BERBAYAR'}
                                </span>
                            </div>

                            {/* Title */}
                            <h1 className="text-3xl md:text-[44px] md:leading-[54px] font-bold uppercase text-white mb-6 drop-shadow-md">
                                {program.name}
                            </h1>
                            
                            {/* Description */}
                            <p className="text-base md:text-[22px] md:leading-[32px] text-amber-300 max-w-3xl font-bold mb-8 drop-shadow-md">
                                {program.description}
                            </p>

                            {/* Stats - Glassmorphism horizontal */}
                            <div className="flex flex-wrap gap-3">
                                {[
                                    { icon: <Clock className="w-5 h-5" />, label: 'Durasi', value: program.duration },
                                    { icon: <BookOpen className="w-5 h-5" />, label: `${program.moduleCount} Modul`, value: program.level },
                                    { icon: <Globe className="w-5 h-5" />, label: 'Mode', value: 'Online' },
                                ].map((stat, idx) => (
                                    <div key={idx} className="flex items-center gap-3 bg-white/15 backdrop-blur-sm border border-white/25 rounded-2xl px-5 py-3">
                                        <span className="text-white text-2xl">{stat.icon}</span>
                                        <div>
                                            <p className="text-white font-black text-base leading-none">{stat.value}</p>
                                            <p className="text-red-200 text-xs leading-none mt-1">{stat.label}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Right Image/Illustration */}
                        <div className="hidden lg:flex items-center justify-center">
                            <div className="relative w-full max-w-md">
                                {/* Main illustration card - HD VERSION */}
                                <div className="relative bg-white/20 backdrop-blur-md border border-white/30 rounded-3xl p-8 shadow-2xl">
                                    <div className="flex flex-col items-center text-center gap-6">
                                        {/* Large Icon with gradient background */}
                                        <div className="relative">
                                            <div className="absolute inset-0 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-3xl blur-xl opacity-50" />
                                            <div className="relative w-32 h-32 rounded-3xl bg-gradient-to-br from-white to-gray-100 flex items-center justify-center shadow-2xl">
                                                {program.category === 'bahasa' ? (
                                                    <Languages className="w-16 h-16 text-red-600" />
                                                ) : program.category === 'teknis' ? (
                                                    <Settings className="w-16 h-16 text-red-600" />
                                                ) : (
                                                    <Lightbulb className="w-16 h-16 text-red-600" />
                                                )}
                                            </div>
                                        </div>
                                        
                                        {/* Stats Cards - More HD */}
                                        <div className="w-full space-y-4">
                                            <div className="bg-white rounded-2xl p-5 shadow-lg">
                                                <p className="text-gray-500 text-sm font-bold mb-2">Total Peserta</p>
                                                <p className="text-4xl font-black bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">10,000+</p>
                                            </div>
                                            <div className="bg-white rounded-2xl p-5 shadow-lg">
                                                <p className="text-gray-500 text-sm font-bold mb-2">Tingkat Kepuasan</p>
                                                <p className="text-4xl font-black bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent">95%</p>
                                            </div>
                                            <div className="bg-white rounded-2xl p-5 shadow-lg">
                                                <p className="text-gray-500 text-sm font-bold mb-2">Sertifikat Resmi</p>
                                                <div className="flex items-center justify-center gap-2">
                                                    <span className="text-3xl">✓</span>
                                                    <p className="text-2xl font-black text-emerald-600">Tersedia</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Straight bottom edge - no curve */}
                <div className="absolute bottom-0 left-0 right-0 h-2 bg-gray-50" />
            </div>

            {/* ── Main Content ── */}
            <div className="container mx-auto px-4 py-10 max-w-5xl">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* LEFT — Silabus + Perks */}
                    <div className="lg:col-span-2 flex flex-col gap-8">

                        {/* Apa yang akan kamu pelajari */}
                        <section className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                            <h2 className="text-xl font-bold text-gray-900 mb-5">📖 Apa yang Akan Kamu Pelajari</h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                {[
                                    'Memahami materi secara teori dan praktik',
                                    'Latihan soal & simulasi tes kerja',
                                    'Komunikasi efektif di lingkungan kerja asing',
                                    'Persiapan dokumen & administrasi keberangkatan',
                                    'Teknik wawancara dengan perusahaan luar negeri',
                                    'Adaptasi budaya & etos kerja internasional',
                                ].map((item, i) => (
                                    <div key={i} className="flex items-start gap-2.5 text-sm text-gray-700">
                                        <span className="mt-0.5 w-5 h-5 flex-shrink-0 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-xs font-bold">✓</span>
                                        {item}
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* Silabus */}
                        <section className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                            <h2 className="text-xl font-bold text-gray-900 mb-5 flex items-center gap-2">
                                <Calendar className="w-6 h-6 text-red-600" />
                                Silabus Program
                            </h2>
                            <div className="flex flex-col gap-4">
                                {silabus.map((item, i) => (
                                    <div key={i} className="flex gap-4">
                                        <div className="flex flex-col items-center">
                                            <div className={`w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-black flex-shrink-0 bg-gradient-to-br ${cfg.bg}`}>
                                                {item.week}
                                            </div>
                                            {i < silabus.length - 1 && <div className="w-px flex-grow bg-gray-200 my-1" />}
                                        </div>
                                        <div className="pb-4">
                                            <p className="font-semibold text-gray-800 text-sm">{item.title}</p>
                                            <p className="text-gray-500 text-xs mt-1 leading-relaxed">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* Keuntungan */}
                        <section className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                            <h2 className="text-xl font-bold text-gray-900 mb-5">🎁 Keuntungan Bergabung</h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {PERKS.map((perk) => (
                                    <div key={perk.title} className="flex items-start gap-3 p-4 rounded-xl bg-gray-50 border border-gray-100">
                                        <span className="text-2xl flex-shrink-0">{perk.icon}</span>
                                        <div>
                                            <p className="font-bold text-gray-800 text-sm">{perk.title}</p>
                                            <p className="text-gray-500 text-xs mt-0.5 leading-relaxed">{perk.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    </div>

                    {/* RIGHT — CTA Card sticky */}
                    <div className="lg:col-span-1">
                        <div className="sticky top-24 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
                            {/* Card header */}
                            <div className={`h-3 w-full bg-gradient-to-r ${cfg.bg}`} />
                            <div className="p-6 flex flex-col gap-4">
                                <div>
                                    <p className="text-gray-400 text-xs font-semibold uppercase tracking-wider mb-1">Program</p>
                                    <h3 className="text-lg font-bold text-gray-900 leading-snug">{program.name}</h3>
                                </div>

                                <div className="flex flex-col gap-2.5 text-sm text-gray-700">
                                    {[
                                        { label: 'Durasi', value: program.duration },
                                        { label: 'Modul', value: `${program.moduleCount} Modul` },
                                        { label: 'Level', value: program.level },
                                        { label: 'Mode Belajar', value: 'Online (Fleksibel)' },
                                        { label: 'Harga', value: program.isFree ? '🎉 Gratis!' : 'Hubungi tim kami' },
                                    ].map((row) => (
                                        <div key={row.label} className="flex justify-between items-center py-2 border-b border-gray-50 last:border-0">
                                            <span className="text-gray-500 text-xs">{row.label}</span>
                                            <span className={`font-semibold text-xs ${row.label === 'Harga' && program.isFree ? 'text-emerald-600' : 'text-gray-800'}`}>{row.value}</span>
                                        </div>
                                    ))}
                                </div>

                                <Link
                                    href={`/program-persiapan/${id}/daftar`}
                                    className={`w-full py-3.5 rounded-xl text-white text-sm font-black bg-gradient-to-r ${cfg.bg} hover:opacity-90 active:scale-[0.98] transition-all shadow-lg tracking-wide block text-center`}
                                >
                                    Daftar Sekarang →
                                </Link>

                                <Link
                                    href="/program-persiapan"
                                    className="block text-center text-xs text-gray-400 hover:text-gray-700 transition-colors"
                                >
                                    ← Kembali ke daftar program
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

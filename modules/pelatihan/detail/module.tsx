'use client';
import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ChevronRight, Clock, Calendar, Users, DollarSign, User, ArrowLeft, X, CheckCircle } from 'lucide-react';
import { usePelatihanDetail } from '../../../hooks/pelatihan/hook';

interface PelatihanDetailModuleProps {
    id: string;
}

const categoryInfo: Record<string, { label: string; color: string }> = {
    bahasa: { label: 'Bahasa', color: 'bg-blue-100 text-blue-700' },
    teknis: { label: 'Teknis', color: 'bg-purple-100 text-purple-700' },
    budaya: { label: 'Budaya', color: 'bg-green-100 text-green-700' },
};

export const PelatihanDetailModule: React.FC<PelatihanDetailModuleProps> = ({ id }) => {
    const router = useRouter();
    const { data: response, isLoading } = usePelatihanDetail(id);
    const pelatihan = response?.data;

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center" style={{ background: '#f5f3ee' }}>
                <div className="animate-pulse text-gray-400">Memuat...</div>
            </div>
        );
    }

    if (!pelatihan) {
        return (
            <div className="min-h-screen flex items-center justify-center" style={{ background: '#f5f3ee' }}>
                <div className="text-center">
                    <h1 className="text-2xl font-bold text-gray-900 mb-4">Pelatihan Tidak Ditemukan</h1>
                    <Link href="/pelatihan" className="text-red-600 hover:text-red-700 font-semibold">
                        Kembali ke Daftar Pelatihan
                    </Link>
                </div>
            </div>
        );
    }

    const category = categoryInfo[pelatihan.kategori?.toLowerCase()] || categoryInfo['bahasa'];
    const biaya = pelatihan.is_free ? 'Gratis' : `Rp ${pelatihan.harga.toLocaleString('id-ID')}`;

    return (
        <div className="min-h-screen" style={{ background: '#f5f3ee' }}>
            <div className="container mx-auto px-4 py-8 max-w-6xl">

                {/* Breadcrumb */}
                <nav className="flex items-center gap-2 text-sm mb-6">
                    <Link href="/pelatihan" className="text-gray-600 hover:text-red-600 transition-colors">
                        Pelatihan
                    </Link>
                    <ChevronRight className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-900 font-semibold">{pelatihan.judul}</span>
                </nav>

                {/* Detail Header */}
                <div className="bg-white rounded-2xl overflow-hidden shadow-lg mb-6">
                    <div className="grid md:grid-cols-2 gap-6">
                        {/* Thumbnail */}
                        <div className="relative aspect-video md:aspect-square">
                            <img
                                src={pelatihan.thumbnail || '/images/kerjadiluar/landingPage/career/career-background.png'}
                                alt={pelatihan.judul}
                                className="w-full h-full object-cover"
                                onError={(e) => {
                                    e.currentTarget.src = '/images/kerjadiluar/landingPage/career/career-background.png';
                                }}
                            />
                            <div className="absolute top-4 left-4">
                                {pelatihan.is_free ? (
                                    <span className="px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white text-sm font-bold rounded-full shadow-lg uppercase">
                                        Gratis
                                    </span>
                                ) : (
                                    <span className="px-4 py-2 bg-gradient-to-r from-red-600 to-pink-600 text-white text-sm font-bold rounded-full shadow-lg uppercase">
                                        Berbayar
                                    </span>
                                )}
                            </div>
                        </div>

                        {/* Info */}
                        <div className="p-6 flex flex-col justify-center">
                            <div className="mb-4">
                                <span className={`inline-block px-3 py-1 ${category.color} text-xs font-bold rounded-full`}>
                                    {category.label}
                                </span>
                            </div>
                            <h1 className="text-3xl font-bold text-gray-900 mb-4">{pelatihan.judul}</h1>
                            <p className="text-gray-600 text-lg mb-6">{pelatihan.deskripsi}</p>
                        </div>
                    </div>
                </div>

                {/* Info Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                    <div className="bg-white rounded-xl p-5 shadow-md">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                                <Clock className="w-5 h-5 text-blue-600" />
                            </div>
                            <span className="text-sm text-gray-500 font-semibold">Durasi</span>
                        </div>
                        <p className="text-xl font-bold text-gray-900">{pelatihan.durasi}</p>
                    </div>

                    <div className="bg-white rounded-xl p-5 shadow-md">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                                <Calendar className="w-5 h-5 text-green-600" />
                            </div>
                            <span className="text-sm text-gray-500 font-semibold">Jadwal</span>
                        </div>
                        <p className="text-sm font-bold text-gray-900">
                            {pelatihan.jadwal ? new Date(pelatihan.jadwal).toLocaleDateString('id-ID') : 'Segera'}
                        </p>
                    </div>

                    <div className="bg-white rounded-xl p-5 shadow-md">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                                <Users className="w-5 h-5 text-purple-600" />
                            </div>
                            <span className="text-sm text-gray-500 font-semibold">Kapasitas</span>
                        </div>
                        <p className="text-xl font-bold text-gray-900">{pelatihan.kapasitas} peserta</p>
                    </div>

                    <div className="bg-white rounded-xl p-5 shadow-md">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
                                <DollarSign className="w-5 h-5 text-yellow-600" />
                            </div>
                            <span className="text-sm text-gray-500 font-semibold">Biaya</span>
                        </div>
                        <p className="text-xl font-bold text-gray-900">{biaya}</p>
                    </div>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                    <div className="md:col-span-1">
                        <div className="bg-white rounded-xl p-6 shadow-md">
                            <h2 className="text-lg font-bold text-gray-900 mb-4">Instruktur</h2>
                            <div className="flex items-center gap-4 mb-4">
                                <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-pink-500 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                                    {pelatihan.instruktur.charAt(0)}
                                </div>
                                <div>
                                    <p className="font-bold text-gray-900">{pelatihan.instruktur}</p>
                                    <span className="inline-flex items-center gap-1 px-2 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full mt-1">
                                        <User className="w-3 h-3" />
                                        Pengajar
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="md:col-span-2">
                        <div className="bg-white rounded-xl p-6 shadow-md">
                            <h2 className="text-lg font-bold text-gray-900 mb-4">Deskripsi Lengkap</h2>
                            <p className="text-gray-700 leading-relaxed mb-4">{pelatihan.deskripsi}</p>
                            <h3 className="text-md font-bold text-gray-900 mb-2">Yang Akan Anda Pelajari:</h3>
                            <ul className="list-disc list-inside space-y-2 text-gray-700 mb-4">
                                <li>Materi fundamental yang komprehensif</li>
                                <li>Praktik langsung dengan studi kasus nyata</li>
                                <li>Sertifikat resmi setelah menyelesaikan pelatihan</li>
                                <li>Akses ke komunitas alumni</li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* CTA Buttons */}
                <div className="mt-8 flex flex-col sm:flex-row gap-4">
                    <button
                        onClick={() => router.push('/pelatihan')}
                        className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-white border-2 border-gray-300 text-gray-700 rounded-xl font-bold hover:bg-gray-50 transition-all"
                    >
                        <ArrowLeft className="w-5 h-5" />
                        Kembali
                    </button>
                    <button
                        onClick={() => router.push(`/pelatihan/${id}/daftar`)}
                        className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-bold transition-all text-white bg-gradient-to-r from-red-600 via-pink-600 to-red-500 hover:scale-105 shadow-lg hover:shadow-xl"
                    >
                        <CheckCircle className="w-5 h-5" />
                        Daftar Pelatihan
                    </button>
                </div>
            </div>
        </div>
    );
};

'use client';
import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ChevronRight, Clock, Calendar, Users, DollarSign, User, ArrowLeft, Flame, X, Star, CheckCircle } from 'lucide-react';
import { DUMMY_PELATIHAN } from '../../../hooks/pelatihan/constant';

interface PelatihanDetailModuleProps {
    id: string;
}

// Category info
const categoryInfo: Record<string, { label: string; color: string }> = {
    bahasa: { label: 'Bahasa', color: 'bg-blue-100 text-blue-700' },
    teknis: { label: 'Teknis', color: 'bg-purple-100 text-purple-700' },
    budaya: { label: 'Budaya', color: 'bg-green-100 text-green-700' },
};

export const PelatihanDetailModule: React.FC<PelatihanDetailModuleProps> = ({ id }) => {
    const router = useRouter();
    const pelatihan = DUMMY_PELATIHAN.find((p) => p.id === id);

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

    const category = categoryInfo[pelatihan.category] || categoryInfo['bahasa'];
    const enrollmentPercentage = (pelatihan.enrolled / pelatihan.capacity) * 100;
    const isFull = pelatihan.enrolled >= pelatihan.capacity;
    const isAlmostFull = enrollmentPercentage >= 90;

    // Progress bar color
    const getProgressColor = () => {
        if (enrollmentPercentage >= 90) return 'bg-red-500';
        if (enrollmentPercentage >= 70) return 'bg-orange-500';
        return 'bg-green-500';
    };

    // Biaya
    const biaya = pelatihan.isFree ? 'Gratis' : 'Rp 1.500.000';

    return (
        <div className="min-h-screen" style={{ background: '#f5f3ee' }}>
            <div className="container mx-auto px-4 py-8 max-w-6xl">
                
                {/* Breadcrumb */}
                <nav className="flex items-center gap-2 text-sm mb-6">
                    <Link href="/pelatihan" className="text-gray-600 hover:text-red-600 transition-colors">
                        Pelatihan
                    </Link>
                    <ChevronRight className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-900 font-semibold">{pelatihan.name}</span>
                </nav>

                {/* Detail Header */}
                <div className="bg-white rounded-2xl overflow-hidden shadow-lg mb-6">
                    <div className="grid md:grid-cols-2 gap-6">
                        {/* Thumbnail */}
                        <div className="relative aspect-video md:aspect-square">
                            <img 
                                src={pelatihan.thumbnail} 
                                alt={pelatihan.name}
                                className="w-full h-full object-cover"
                                onError={(e) => {
                                    e.currentTarget.src = '/images/kerjadiluar/landingPage/career/career-background.png';
                                }}
                            />
                            {/* Overlay badges */}
                            <div className="absolute top-4 left-4">
                                {pelatihan.isFree ? (
                                    <span className="px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white text-sm font-bold rounded-full shadow-lg uppercase">
                                        Gratis
                                    </span>
                                ) : (
                                    <span className="px-4 py-2 bg-gradient-to-r from-red-600 to-pink-600 text-white text-sm font-bold rounded-full shadow-lg uppercase">
                                        Berbayar
                                    </span>
                                )}
                            </div>
                            {isAlmostFull && !isFull && (
                                <div className="absolute bottom-4 left-4">
                                    <span className="inline-flex items-center gap-2 px-4 py-2 bg-red-600 text-white text-sm font-bold rounded-full shadow-lg animate-pulse">
                                        <Flame className="w-4 h-4" />
                                        Hampir Penuh
                                    </span>
                                </div>
                            )}
                            {isFull && (
                                <div className="absolute bottom-4 left-4">
                                    <span className="inline-flex items-center gap-2 px-4 py-2 bg-gray-800 text-white text-sm font-bold rounded-full shadow-lg">
                                        <X className="w-4 h-4" />
                                        Penuh
                                    </span>
                                </div>
                            )}
                        </div>

                        {/* Info */}
                        <div className="p-6 flex flex-col justify-center">
                            <div className="mb-4">
                                <span className={`inline-block px-3 py-1 ${category.color} text-xs font-bold rounded-full`}>
                                    {category.label}
                                </span>
                            </div>
                            <h1 className="text-3xl font-bold text-gray-900 mb-4">
                                {pelatihan.name}
                            </h1>
                            <p className="text-gray-600 text-lg mb-6">
                                {pelatihan.description}
                            </p>
                            <div className="flex items-center gap-2 text-sm text-gray-500">
                                <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                                <span className="font-semibold">{pelatihan.rating}</span>
                                <span>•</span>
                                <span>{pelatihan.participants} peserta telah mengikuti</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Info Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                    {/* Durasi */}
                    <div className="bg-white rounded-xl p-5 shadow-md hover:shadow-lg transition-shadow">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                                <Clock className="w-5 h-5 text-blue-600" />
                            </div>
                            <span className="text-sm text-gray-500 font-semibold">Durasi</span>
                        </div>
                        <p className="text-xl font-bold text-gray-900">{pelatihan.duration}</p>
                    </div>

                    {/* Jadwal */}
                    <div className="bg-white rounded-xl p-5 shadow-md hover:shadow-lg transition-shadow">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                                <Calendar className="w-5 h-5 text-green-600" />
                            </div>
                            <span className="text-sm text-gray-500 font-semibold">Jadwal</span>
                        </div>
                        <p className="text-sm font-bold text-gray-900">{pelatihan.schedule}</p>
                    </div>

                    {/* Kapasitas */}
                    <div className="bg-white rounded-xl p-5 shadow-md hover:shadow-lg transition-shadow">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                                <Users className="w-5 h-5 text-purple-600" />
                            </div>
                            <span className="text-sm text-gray-500 font-semibold">Kapasitas</span>
                        </div>
                        <p className="text-xl font-bold text-gray-900 mb-2">
                            {pelatihan.enrolled}/{pelatihan.capacity}
                        </p>
                        {/* Mini Progress Bar */}
                        <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                            <div 
                                className={`h-full ${getProgressColor()} transition-all duration-500`}
                                style={{ width: `${enrollmentPercentage}%` }}
                            />
                        </div>
                    </div>

                    {/* Biaya */}
                    <div className="bg-white rounded-xl p-5 shadow-md hover:shadow-lg transition-shadow">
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
                    {/* Left Column - Instruktur */}
                    <div className="md:col-span-1">
                        <div className="bg-white rounded-xl p-6 shadow-md">
                            <h2 className="text-lg font-bold text-gray-900 mb-4">Instruktur</h2>
                            <div className="flex items-center gap-4 mb-4">
                                <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-pink-500 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                                    {pelatihan.instructor.charAt(0)}
                                </div>
                                <div>
                                    <p className="font-bold text-gray-900">{pelatihan.instructor}</p>
                                    <span className="inline-flex items-center gap-1 px-2 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full mt-1">
                                        <User className="w-3 h-3" />
                                        Pengajar
                                    </span>
                                </div>
                            </div>
                            <p className="text-sm text-gray-600">
                                Instruktur berpengalaman dengan track record mengajar lebih dari 100+ peserta.
                            </p>
                        </div>
                    </div>

                    {/* Right Column - Deskripsi */}
                    <div className="md:col-span-2">
                        <div className="bg-white rounded-xl p-6 shadow-md">
                            <h2 className="text-lg font-bold text-gray-900 mb-4">Deskripsi Lengkap</h2>
                            <div className="prose prose-sm max-w-none">
                                <p className="text-gray-700 leading-relaxed mb-4">
                                    {pelatihan.description}
                                </p>
                                <h3 className="text-md font-bold text-gray-900 mb-2">Yang Akan Anda Pelajari:</h3>
                                <ul className="list-disc list-inside space-y-2 text-gray-700 mb-4">
                                    <li>Materi fundamental yang komprehensif</li>
                                    <li>Praktik langsung dengan studi kasus nyata</li>
                                    <li>Sertifikat resmi setelah menyelesaikan pelatihan</li>
                                    <li>Akses ke komunitas alumni</li>
                                    <li>Konsultasi dengan instruktur</li>
                                </ul>
                                <h3 className="text-md font-bold text-gray-900 mb-2">Persyaratan:</h3>
                                <ul className="list-disc list-inside space-y-2 text-gray-700">
                                    <li>Minimal pendidikan SMA/sederajat</li>
                                    <li>Memiliki motivasi tinggi untuk belajar</li>
                                    <li>Laptop/komputer untuk mengikuti pelatihan online</li>
                                    <li>Koneksi internet yang stabil</li>
                                </ul>
                            </div>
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
                        onClick={() => !isFull && router.push(`/pelatihan/${id}/daftar`)}
                        disabled={isFull}
                        className={`flex-1 inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-bold transition-all text-white ${
                            isFull 
                                ? 'bg-gray-400 cursor-not-allowed' 
                                : 'bg-gradient-to-r from-red-600 via-pink-600 to-red-500 hover:from-red-700 hover:via-pink-700 hover:to-red-600 hover:scale-105 shadow-lg hover:shadow-xl'
                        }`}
                    >
                        {isFull ? (
                            <>
                                <X className="w-5 h-5" />
                                Pelatihan Penuh
                            </>
                        ) : (
                            <>
                                <CheckCircle className="w-5 h-5" />
                                Daftar Pelatihan
                            </>
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
};

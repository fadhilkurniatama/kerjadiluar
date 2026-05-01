'use client';
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { CheckCircle, Mail, Phone, BookOpen, Rocket, Lightbulb, MessageCircle, Copy, Star, Sparkles, PartyPopper, Zap, Calendar, User } from 'lucide-react';
import { usePelatihanDetail } from '../../../../hooks/pelatihan/hook';

interface Props {
    id: string;
}

export const PelatihanDaftarSuksesModule: React.FC<Props> = ({ id }) => {
    const router = useRouter();
    const { data: response } = usePelatihanDetail(id);
    const pelatihan = response?.data;
    const [countdown, setCountdown] = useState(20);
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        const timer = setInterval(() => {
            setCountdown((prev) => {
                if (prev <= 1) {
                    clearInterval(timer);
                    router.push('/pelatihan');
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, [router]);

    if (!pelatihan) {
        return null;
    }

    const handleCopyEmail = () => {
        navigator.clipboard.writeText('kontak@kerjadiluar.com');
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="min-h-screen relative overflow-hidden" style={{ background: '#faf6f0' }}>
            {/* Animated Background Elements */}
            <div className="absolute inset-0 overflow-hidden opacity-20">
                {/* Floating Circles */}
                <div className="absolute top-10 left-10 w-32 h-32 bg-red-200 rounded-full opacity-30 animate-bounce" style={{ animationDelay: '0s', animationDuration: '3s' }}></div>
                <div className="absolute top-40 right-20 w-24 h-24 bg-pink-200 rounded-full opacity-30 animate-bounce" style={{ animationDelay: '0.5s', animationDuration: '4s' }}></div>
                <div className="absolute bottom-20 left-1/4 w-40 h-40 bg-orange-200 rounded-full opacity-30 animate-bounce" style={{ animationDelay: '1s', animationDuration: '5s' }}></div>
                <div className="absolute bottom-40 right-1/3 w-28 h-28 bg-yellow-200 rounded-full opacity-30 animate-bounce" style={{ animationDelay: '1.5s', animationDuration: '3.5s' }}></div>
                
                {/* Confetti-like elements */}
                <div className="absolute top-20 left-1/3 w-4 h-4 bg-red-300 rotate-45 animate-ping" style={{ animationDelay: '0.2s' }}></div>
                <div className="absolute top-32 right-1/4 w-3 h-3 bg-pink-300 rotate-12 animate-ping" style={{ animationDelay: '0.4s' }}></div>
                <div className="absolute bottom-32 left-1/2 w-5 h-5 bg-orange-300 rotate-45 animate-ping" style={{ animationDelay: '0.6s' }}></div>
                <div className="absolute top-1/2 right-20 w-4 h-4 bg-yellow-300 rotate-12 animate-ping" style={{ animationDelay: '0.8s' }}></div>
                
                {/* Stars */}
                <div className="absolute top-16 right-1/3 animate-pulse" style={{ animationDelay: '0s' }}>
                    <Star className="w-10 h-10 text-red-300 fill-red-300" />
                </div>
                <div className="absolute top-1/3 left-20 animate-pulse" style={{ animationDelay: '0.5s' }}>
                    <Sparkles className="w-8 h-8 text-pink-300 fill-pink-300" />
                </div>
                <div className="absolute bottom-1/4 right-16 animate-pulse" style={{ animationDelay: '1s' }}>
                    <PartyPopper className="w-12 h-12 text-orange-300 fill-orange-300" />
                </div>
                <div className="absolute top-1/4 right-10 animate-pulse" style={{ animationDelay: '1.5s' }}>
                    <Zap className="w-8 h-8 text-yellow-300 fill-yellow-300" />
                </div>
                <div className="absolute bottom-16 left-16 animate-pulse" style={{ animationDelay: '2s' }}>
                    <Star className="w-10 h-10 text-red-400 fill-red-400" />
                </div>
            </div>
            
            <div className="relative container mx-auto px-4 py-16 max-w-4xl">
                {/* Success Animation */}
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-emerald-400 to-green-500 shadow-2xl mb-6 animate-bounce">
                        <CheckCircle className="w-12 h-12 text-white" strokeWidth={3} />
                    </div>
                    <h1 className="text-3xl md:text-[44px] font-bold uppercase text-gray-900 mb-3 drop-shadow-sm flex items-center justify-center gap-3">
                        Pendaftaran Berhasil! <PartyPopper className="w-10 h-10 md:w-12 md:h-12 text-red-600" />
                    </h1>
                    <p className="text-base md:text-[22px] text-gray-700 max-w-2xl mx-auto font-bold drop-shadow-sm">
                        Selamat! Anda telah berhasil mendaftar pelatihan
                    </p>
                    <p className="text-xl md:text-2xl font-bold text-red-600 mt-2 drop-shadow-sm">
                        {pelatihan.judul}
                    </p>
                </div>

                {/* Main Card */}
                <div className="bg-white rounded-3xl shadow-2xl overflow-hidden mb-8 border-4 border-white/40 backdrop-blur-sm">
                    {/* Header with gradient */}
                    <div className="bg-gradient-to-r from-red-600 via-pink-600 to-red-500 p-8 text-white relative overflow-hidden">
                        {/* Decorative elements */}
                        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
                        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-12 -mb-12"></div>
                        
                        <div className="relative flex items-center gap-3 mb-4">
                            <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                                <Mail className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <h2 className="text-xl font-bold">Email Konfirmasi Terkirim</h2>
                                <p className="text-white/90 text-sm">Cek inbox atau folder spam Anda</p>
                            </div>
                        </div>
                    </div>

                    {/* Content */}
                    <div className="p-8">
                        {/* Pelatihan Info */}
                        <div className="bg-gradient-to-br from-red-50 to-pink-50 rounded-2xl p-6 mb-6 border-2 border-red-100">
                            <h3 className="font-bold text-gray-900 mb-4 text-lg flex items-center gap-2">
                                <BookOpen className="w-5 h-5 text-red-600" />
                                Detail Pelatihan
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                                <div className="flex items-start gap-3">
                                    <Calendar className="w-5 h-5 text-red-600 mt-0.5" />
                                    <div>
                                        <p className="text-gray-500 text-xs">Jadwal</p>
                                        <p className="font-bold text-gray-900">{pelatihan.jadwal ? new Date(pelatihan.jadwal).toLocaleDateString('id-ID') : 'Segera'}</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <User className="w-5 h-5 text-red-600 mt-0.5" />
                                    <div>
                                        <p className="text-gray-500 text-xs">Instruktur</p>
                                        <p className="font-bold text-gray-900">{pelatihan.instruktur}</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Next Steps */}
                        <div className="mb-6">
                            <h3 className="font-bold text-gray-900 mb-4 text-lg flex items-center gap-2">
                                <Rocket className="w-5 h-5 text-red-600" />
                                Langkah Selanjutnya
                            </h3>
                            <div className="space-y-3">
                                {[
                                    { icon: <Mail className="w-5 h-5" />, text: 'Cek email konfirmasi yang telah kami kirimkan', color: 'bg-blue-100 text-blue-700' },
                                    { icon: <Phone className="w-5 h-5" />, text: 'Tim kami akan menghubungi Anda dalam 1x24 jam', color: 'bg-green-100 text-green-700' },
                                    { icon: <BookOpen className="w-5 h-5" />, text: 'Siapkan materi dan peralatan yang diperlukan', color: 'bg-purple-100 text-purple-700' },
                                    { icon: <Lightbulb className="w-5 h-5" />, text: 'Bergabung dengan grup WhatsApp peserta', color: 'bg-yellow-100 text-yellow-700' },
                                ].map((step, idx) => (
                                    <div key={idx} className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                                        <div className={`w-10 h-10 rounded-full ${step.color} flex items-center justify-center flex-shrink-0`}>
                                            {step.icon}
                                        </div>
                                        <p className="text-gray-700 font-medium pt-2">{step.text}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Contact Info */}
                        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border-2 border-blue-100">
                            <h3 className="font-bold text-gray-900 mb-4 text-lg flex items-center gap-2">
                                <MessageCircle className="w-5 h-5 text-blue-600" />
                                Butuh Bantuan?
                            </h3>
                            <p className="text-gray-700 mb-4 text-sm">
                                Jika ada pertanyaan, jangan ragu untuk menghubungi kami:
                            </p>
                            <div className="space-y-3">
                                <a
                                    href="mailto:kontak@kerjadiluar.com"
                                    className="flex items-center gap-3 p-3 bg-white rounded-xl hover:bg-blue-50 transition-colors group"
                                >
                                    <Mail className="w-5 h-5 text-blue-600" />
                                    <span className="text-gray-900 font-semibold flex-1 group-hover:text-blue-600 transition-colors">kontak@kerjadiluar.com</span>
                                    <button
                                        onClick={(e) => {
                                            e.preventDefault();
                                            handleCopyEmail();
                                        }}
                                        className="px-3 py-1.5 bg-blue-100 hover:bg-blue-200 text-blue-700 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1"
                                    >
                                        <Copy className="w-3 h-3" />
                                        {copied ? 'Tersalin!' : 'Salin'}
                                    </button>
                                </a>
                                <a
                                    href="tel:+6281744817180"
                                    className="flex items-center gap-3 p-3 bg-white rounded-xl hover:bg-green-50 transition-colors group"
                                >
                                    <Phone className="w-5 h-5 text-green-600" />
                                    <span className="text-gray-900 font-semibold group-hover:text-green-600 transition-colors">+62 817-4481-7180</span>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 mb-8">
                    <Link
                        href="/pelatihan"
                        className="flex-1 px-8 py-5 bg-white border-2 border-gray-300 text-gray-700 rounded-2xl font-bold hover:bg-gray-50 hover:border-gray-400 transition-all text-center text-lg"
                    >
                        Lihat Pelatihan Lainnya
                    </Link>
                    <Link
                        href="/beranda"
                        className="flex-1 px-8 py-5 bg-gradient-to-r from-red-600 via-pink-600 to-red-500 text-white rounded-2xl font-bold hover:shadow-2xl hover:scale-105 transition-all text-center text-lg shadow-xl"
                    >
                        Kembali ke Beranda
                    </Link>
                </div>

                {/* Auto Redirect Info */}
                <div className="text-center">
                    <div className="inline-flex items-center gap-3 px-6 py-3 bg-white/80 backdrop-blur-sm rounded-full shadow-lg border-2 border-gray-200">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-red-500 to-pink-500 flex items-center justify-center text-white font-bold text-sm">
                            {countdown}
                        </div>
                        <p className="text-sm text-gray-700 font-semibold">
                            Otomatis kembali ke halaman pelatihan dalam {countdown} detik
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

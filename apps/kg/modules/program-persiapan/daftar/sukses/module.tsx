'use client';
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { CheckCircle, Mail, Phone, BookOpen, Rocket, Lightbulb, MessageCircle, Copy, Star, Sparkles, PartyPopper, Zap } from 'lucide-react';
import { DUMMY_PROGRAM_PERSIAPAN } from '../../../../hooks/program-persiapan/constant';

interface Props {
    id: string;
}

export const ProgramPersiapanSuksesModule: React.FC<Props> = ({ id }) => {
    const router = useRouter();
    const program = DUMMY_PROGRAM_PERSIAPAN.find((p) => p.id === id);
    const [countdown, setCountdown] = useState(20);

    useEffect(() => {
        const timer = setInterval(() => {
            setCountdown((prev) => {
                if (prev <= 1) {
                    clearInterval(timer);
                    router.push('/program-persiapan');
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, [router]);

    if (!program) {
        return null;
    }

    return (
        <div className="min-h-screen relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)' }}>
            {/* Animated Background Elements */}
            <div className="absolute inset-0 overflow-hidden">
                {/* Floating Circles */}
                <div className="absolute top-10 left-10 w-32 h-32 bg-yellow-300 rounded-full opacity-20 animate-bounce" style={{ animationDelay: '0s', animationDuration: '3s' }}></div>
                <div className="absolute top-40 right-20 w-24 h-24 bg-pink-300 rounded-full opacity-20 animate-bounce" style={{ animationDelay: '0.5s', animationDuration: '4s' }}></div>
                <div className="absolute bottom-20 left-1/4 w-40 h-40 bg-blue-300 rounded-full opacity-20 animate-bounce" style={{ animationDelay: '1s', animationDuration: '5s' }}></div>
                <div className="absolute bottom-40 right-1/3 w-28 h-28 bg-green-300 rounded-full opacity-20 animate-bounce" style={{ animationDelay: '1.5s', animationDuration: '3.5s' }}></div>
                
                {/* Confetti-like elements */}
                <div className="absolute top-20 left-1/3 w-4 h-4 bg-red-400 rotate-45 animate-ping" style={{ animationDelay: '0.2s' }}></div>
                <div className="absolute top-32 right-1/4 w-3 h-3 bg-yellow-400 rotate-12 animate-ping" style={{ animationDelay: '0.4s' }}></div>
                <div className="absolute bottom-32 left-1/2 w-5 h-5 bg-green-400 rotate-45 animate-ping" style={{ animationDelay: '0.6s' }}></div>
                <div className="absolute top-1/2 right-20 w-4 h-4 bg-blue-400 rotate-12 animate-ping" style={{ animationDelay: '0.8s' }}></div>
                
                {/* Stars */}
                <div className="absolute top-16 right-1/3 animate-pulse" style={{ animationDelay: '0s' }}>
                    <Star className="w-10 h-10 text-yellow-300 fill-yellow-300" />
                </div>
                <div className="absolute top-1/3 left-20 animate-pulse" style={{ animationDelay: '0.5s' }}>
                    <Sparkles className="w-8 h-8 text-yellow-200 fill-yellow-200" />
                </div>
                <div className="absolute bottom-1/4 right-16 animate-pulse" style={{ animationDelay: '1s' }}>
                    <PartyPopper className="w-12 h-12 text-pink-300 fill-pink-300" />
                </div>
                <div className="absolute top-1/4 right-10 animate-pulse" style={{ animationDelay: '1.5s' }}>
                    <Zap className="w-8 h-8 text-purple-300 fill-purple-300" />
                </div>
                <div className="absolute bottom-16 left-16 animate-pulse" style={{ animationDelay: '2s' }}>
                    <Star className="w-10 h-10 text-yellow-400 fill-yellow-400" />
                </div>
            </div>

            {/* Background Image with Overlay */}
            <div className="absolute inset-0 bg-cover bg-center opacity-5" style={{ backgroundImage: 'url(/images/kerjadiluar/landingPage/career/career-background.png)' }} />
            
            <div className="relative container mx-auto px-4 py-16 max-w-4xl">
                {/* Success Animation */}
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-emerald-400 to-green-500 shadow-2xl mb-6 animate-bounce">
                        <CheckCircle className="w-12 h-12 text-white" strokeWidth={3} />
                    </div>
                    <h1 className="text-3xl md:text-[44px] font-bold uppercase text-white mb-3 drop-shadow-lg flex items-center justify-center gap-3">
                        Pendaftaran Berhasil! <PartyPopper className="w-10 h-10 md:w-12 md:h-12 text-yellow-300" />
                    </h1>
                    <p className="text-base md:text-[22px] text-yellow-200 max-w-2xl mx-auto font-bold drop-shadow-md">
                        Selamat! Anda telah berhasil mendaftar program
                    </p>
                    <p className="text-xl md:text-2xl font-bold text-white mt-2 drop-shadow-lg">
                        {program.name}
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
                                <p className="text-white/80 text-sm">Cek inbox atau folder spam Anda</p>
                            </div>
                        </div>
                    </div>

                    {/* Content */}
                    <div className="p-8">
                        <h3 className="text-lg font-bold text-gray-900 mb-4">Langkah Selanjutnya:</h3>
                        
                        <div className="space-y-4 mb-8">
                            {[
                                {
                                    step: '1',
                                    icon: <Mail className="w-5 h-5" />,
                                    title: 'Cek Email Anda',
                                    desc: 'Kami telah mengirimkan email konfirmasi dengan detail program dan informasi pembayaran (jika berbayar).',
                                    color: 'from-red-500 to-pink-500'
                                },
                                {
                                    step: '2',
                                    icon: <Phone className="w-5 h-5" />,
                                    title: 'Tim Kami Akan Menghubungi',
                                    desc: 'Dalam 1x24 jam, tim KerjaDiluar akan menghubungi Anda via WhatsApp atau telepon untuk konfirmasi lebih lanjut.',
                                    color: 'from-pink-500 to-red-500'
                                },
                                {
                                    step: '3',
                                    icon: <BookOpen className="w-5 h-5" />,
                                    title: 'Akses Materi Program',
                                    desc: 'Setelah verifikasi selesai, Anda akan mendapatkan akses ke dashboard dan materi pembelajaran.',
                                    color: 'from-red-600 to-pink-600'
                                },
                                {
                                    step: '4',
                                    icon: <Rocket className="w-5 h-5" />,
                                    title: 'Mulai Belajar!',
                                    desc: 'Ikuti jadwal yang telah ditentukan dan raih impian karir global Anda!',
                                    color: 'from-pink-600 to-red-600'
                                }
                            ].map((item) => (
                                <div key={item.step} className="flex gap-4 p-5 rounded-2xl bg-white/60 backdrop-blur-sm border border-red-100 hover:shadow-lg hover:border-red-200 transition-all">
                                    <div className={`flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center text-white font-black shadow-lg`}>
                                        {item.step}
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2 mb-1">
                                            <div className="text-red-600">{item.icon}</div>
                                            <h4 className="font-bold text-gray-900">{item.title}</h4>
                                        </div>
                                        <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Info Box */}
                        <div className="bg-gradient-to-r from-red-50 to-pink-50 border-2 border-red-200 rounded-2xl p-6 mb-6">
                            <div className="flex gap-3">
                                <Lightbulb className="w-8 h-8 text-red-600 flex-shrink-0" />
                                <div>
                                    <h4 className="font-bold text-red-900 mb-2">Tips Sambil Menunggu:</h4>
                                    <ul className="text-sm text-red-800 space-y-1.5">
                                        <li>• Siapkan dokumen yang mungkin diperlukan (KTP, CV, Ijazah)</li>
                                        <li>• Join grup WhatsApp alumni KerjaDiluar untuk networking</li>
                                        <li>• Mulai pelajari dasar-dasar budaya kerja negara tujuan</li>
                                        <li>• Pastikan koneksi internet stabil untuk pembelajaran online</li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        {/* Contact Support */}
                        <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-red-100">
                            <div className="flex items-center gap-2 mb-4">
                                <MessageCircle className="w-5 h-5 text-red-600" />
                                <h4 className="font-bold text-gray-900">Butuh Bantuan?</h4>
                            </div>
                            <div className="flex flex-col gap-3">
                                <a
                                    href="https://wa.me/6285183004001"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center justify-center gap-2 px-4 py-3 bg-green-500 hover:bg-green-600 text-white rounded-xl font-semibold transition-all shadow-md hover:shadow-lg"
                                >
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                                    </svg>
                                    Hubungi WhatsApp
                                </a>
                                
                                <div className="flex gap-3">
                                    <a
                                        href={`mailto:kerjadiluar@gmail.com?subject=Konfirmasi Pendaftaran - ${encodeURIComponent(program.name)}&body=Halo Tim KerjaDiluar,%0D%0A%0D%0ASaya telah menyelesaikan pendaftaran untuk program:%0D%0A${encodeURIComponent(program.name)}%0D%0A%0D%0AMohon informasi lebih lanjut mengenai:%0D%0A- Jadwal program%0D%0A- Metode pembayaran (jika berbayar)%0D%0A- Akses materi pembelajaran%0D%0A%0D%0ATerima kasih.%0D%0A%0D%0ASalam,%0D%0A[Nama Anda]`}
                                        className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-gray-700 hover:bg-gray-800 text-white rounded-xl font-semibold transition-all shadow-md hover:shadow-lg"
                                    >
                                        <Mail className="w-5 h-5" />
                                        Kirim Email
                                    </a>
                                    
                                    <button
                                        onClick={() => {
                                            navigator.clipboard.writeText('kerjadiluar@gmail.com');
                                            alert('Email berhasil disalin!\n\nkerjadiluar@gmail.com\n\nSilakan paste di aplikasi email Anda.');
                                        }}
                                        className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700 text-white rounded-xl font-semibold transition-all shadow-md hover:shadow-lg"
                                    >
                                        <Copy className="w-5 h-5" />
                                        Salin Email
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 mb-6">
                    <Link
                        href={`/program-persiapan/${id}`}
                        className="flex-1 px-6 py-4 bg-white border-2 border-white text-gray-700 rounded-xl font-bold hover:bg-gray-50 hover:scale-105 transition-all text-center shadow-lg"
                    >
                        Lihat Detail Program
                    </Link>
                    <Link
                        href="/program-persiapan"
                        className="flex-1 px-6 py-4 bg-gradient-to-r from-red-600 via-pink-600 to-red-500 text-white rounded-xl font-bold hover:from-red-700 hover:via-pink-700 hover:to-red-600 hover:scale-105 transition-all shadow-xl text-center"
                    >
                        Lihat Program Lainnya
                    </Link>
                </div>

                {/* Auto redirect notice */}
                <div className="text-center bg-white/90 backdrop-blur-sm rounded-2xl p-4 shadow-lg">
                    <p className="text-sm text-gray-700 font-semibold">
                        Anda akan diarahkan ke halaman program dalam <span className="font-bold text-red-600 text-lg">{countdown} detik</span>
                    </p>
                    <button
                        onClick={() => router.push('/program-persiapan')}
                        className="text-sm text-red-600 hover:text-red-700 font-semibold mt-2 underline"
                    >
                        Atau klik di sini untuk langsung kembali
                    </button>
                </div>
            </div>
        </div>
    );
};

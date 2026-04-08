'use client';

import { FC, ReactElement, useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { CheckCircle2, ArrowRight, Home, FileText, Mail } from 'lucide-react';
import confetti from 'canvas-confetti';

export const ApplySuccessModule: FC = (): ReactElement => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [countdown, setCountdown] = useState(10);

  const jobTitle = searchParams.get('job') || 'Lowongan';
  const company = searchParams.get('company') || 'Perusahaan';

  useEffect(() => {
    // Trigger confetti animation
    const duration = 3000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    function randomInRange(min: number, max: number) {
      return Math.random() * (max - min) + min;
    }

    const interval: ReturnType<typeof setInterval> = setInterval(function () {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
      });
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
      });
    }, 250);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // Countdown timer
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      router.push('/lowongan-diluar/riwayat');
    }
  }, [countdown, router]);

  return (
    <main className="bg-gradient-to-br from-[#FCF9F2] via-white to-green-50 min-h-screen flex items-center justify-center px-4 py-12">
      <div className="max-w-2xl w-full">
        {/* Success Card */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 text-center relative overflow-hidden">
          {/* Decorative Background */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-green-100 rounded-full blur-3xl opacity-30 -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-100 rounded-full blur-3xl opacity-30 translate-y-1/2 -translate-x-1/2"></div>

          {/* Content */}
          <div className="relative z-10">
            {/* Success Icon */}
            <div className="flex justify-center mb-6">
              <div className="relative">
                <div className="absolute inset-0 bg-green-400 rounded-full blur-xl animate-pulse"></div>
                <div className="relative w-24 h-24 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center shadow-lg">
                  <CheckCircle2
                    className="w-14 h-14 text-white"
                    strokeWidth={3}
                  />
                </div>
              </div>
            </div>

            {/* Title */}
            <h1 className="text-3xl md:text-4xl font-extrabold text-neutral-900 mb-4">
              Lamaran Berhasil Dikirim! 🎉
            </h1>

            {/* Description */}
            <p className="text-lg text-neutral-600 mb-2">
              Terima kasih telah melamar untuk posisi
            </p>
            <p className="text-xl font-bold text-[#C33149] mb-1">{jobTitle}</p>
            <p className="text-lg text-neutral-600 mb-8">di {company}</p>

            {/* Info Box */}
            <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-2xl p-6 mb-8 border border-blue-100">
              <h3 className="font-bold text-neutral-900 mb-4 flex items-center justify-center gap-2">
                <Mail className="w-5 h-5 text-blue-600" />
                Langkah Selanjutnya
              </h3>
              <ul className="space-y-3 text-left max-w-md mx-auto">
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-white text-xs font-bold">1</span>
                  </div>
                  <p className="text-sm text-neutral-700">
                    Tim HR akan meninjau lamaran Anda dalam 3-5 hari kerja
                  </p>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-white text-xs font-bold">2</span>
                  </div>
                  <p className="text-sm text-neutral-700">
                    Kami akan menghubungi Anda via email untuk tahap selanjutnya
                  </p>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-white text-xs font-bold">3</span>
                  </div>
                  <p className="text-sm text-neutral-700">
                    Pastikan email Anda aktif dan cek folder spam secara berkala
                  </p>
                </li>
              </ul>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <button
                onClick={() => router.push('/lowongan-diluar')}
                className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-[#AC1F18] to-[#8C1712] text-white rounded-xl font-bold hover:to-[#6B100C] transition-all shadow-lg hover:shadow-xl active:scale-95"
              >
                <Home className="w-5 h-5" />
                Lihat Lowongan Lain
              </button>
              <button
                onClick={() => router.push('/lowongan-diluar/riwayat')}
                className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-white border-2 border-neutral-300 text-neutral-700 rounded-xl font-bold hover:bg-neutral-50 transition-all active:scale-95"
              >
                <FileText className="w-5 h-5" />
                Lihat Riwayat Lamaran
              </button>
            </div>

            {/* Auto Redirect Info */}
            <div className="flex items-center justify-center gap-2 text-sm text-neutral-500">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <p>
                Otomatis kembali ke halaman riwayat lamaran dalam{' '}
                <span className="font-bold text-[#C33149]">{countdown}</span>{' '}
                detik
              </p>
            </div>
          </div>
        </div>

        {/* Additional Tips */}
        <div className="mt-8 bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-neutral-200">
          <h3 className="font-bold text-neutral-900 mb-3 flex items-center gap-2">
            <span className="text-xl">💡</span>
            Tips Sambil Menunggu
          </h3>
          <ul className="space-y-2 text-sm text-neutral-600">
            <li className="flex items-start gap-2">
              <ArrowRight className="w-4 h-4 text-[#C33149] flex-shrink-0 mt-0.5" />
              <span>
                Persiapkan diri untuk interview dengan mempelajari budaya kerja
                di {company}
              </span>
            </li>
            <li className="flex items-start gap-2">
              <ArrowRight className="w-4 h-4 text-[#C33149] flex-shrink-0 mt-0.5" />
              <span>
                Tingkatkan kemampuan bahasa Jepang/Korea untuk meningkatkan
                peluang
              </span>
            </li>
            <li className="flex items-start gap-2">
              <ArrowRight className="w-4 h-4 text-[#C33149] flex-shrink-0 mt-0.5" />
              <span>
                Jelajahi lowongan lain yang sesuai dengan keahlian Anda
              </span>
            </li>
          </ul>
        </div>
      </div>
    </main>
  );
};

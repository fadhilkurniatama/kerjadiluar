'use client';

import { Calendar, CheckCircle, Clock, Award, Mic } from 'lucide-react';
import { TInterview } from '@/hooks/interview-awal/type.d';

type Props = { interviews: TInterview[] };

export default function InterviewHero({ interviews }: Props) {
  const total = interviews.length;
  const upcoming = interviews.filter(
    (i) => i.status === 'scheduled' || i.status === 'confirmed'
  ).length;
  const completed = interviews.filter((i) => i.status === 'completed').length;
  const passed = interviews.filter((i) => i.result === 'passed').length;

  const stats = [
    {
      label: 'Total Interview',
      value: total,
      icon: <Calendar className="w-8 h-8 text-blue-400" />,
    },
    {
      label: 'Upcoming',
      value: upcoming,
      icon: <Clock className="w-8 h-8 text-yellow-400" />,
    },
    {
      label: 'Selesai',
      value: completed,
      icon: <CheckCircle className="w-8 h-8 text-green-400" />,
    },
    {
      label: 'Lulus',
      value: passed,
      icon: <Award className="w-8 h-8 text-orange-400" />,
    },
  ];

  return (
    <div
      className="relative overflow-hidden bg-cover bg-center"
      style={{
        backgroundImage:
          'url(/images/kerjadiluar/landingPage/invitation/poster-1.png)',
      }}
    >
      <div className="absolute inset-0 bg-black/40" />
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(135deg, rgba(192,57,43,0.4) 0%, rgba(231,76,60,0.2) 40%, rgba(216,27,96,0.3) 100%)',
        }}
      />
      <div className="relative container mx-auto px-4 py-16 md:py-24 max-w-7xl">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 rounded-full text-sm font-semibold border border-white/40 bg-white/10 backdrop-blur-sm text-white">
            <Mic className="w-4 h-4" /> Interview Kerja Luar Negeri
          </div>
          <h1 className="text-3xl md:text-[44px] md:leading-[54px] font-bold uppercase text-white mb-6 drop-shadow-md">
            Jadwal & Hasil <br />
            Interview Awal
          </h1>
          <p className="text-base md:text-[22px] md:leading-[32px] text-white/80 max-w-2xl font-bold mb-12 drop-shadow-md">
            Pantau jadwal interview, konfirmasi kehadiran, dan lihat hasil
            interview kamu di sini.
          </p>
          <div className="flex flex-wrap lg:flex-nowrap gap-4">
            {stats.map((stat, idx) => (
              <div
                key={idx}
                className="flex-1 min-w-[160px] flex items-center gap-4 bg-black/20 backdrop-blur-md border border-white/20 hover:bg-black/30 transition-colors rounded-[24px] px-6 py-4 shadow-xl"
              >
                <div className="flex-shrink-0">{stat.icon}</div>
                <div className="flex flex-col">
                  <span className="text-white font-black text-xl leading-none mb-1">
                    {stat.value}
                  </span>
                  <span className="text-white/80 text-[10px] sm:text-[11px] font-semibold leading-none tracking-widest uppercase">
                    {stat.label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

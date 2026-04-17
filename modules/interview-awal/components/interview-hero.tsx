'use client';

import {
  Calendar,
  CheckCircle,
  Clock,
  Award,
  Mic,
  ChevronRight,
} from 'lucide-react';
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
      icon: <Calendar className="w-6 h-6" />,
      color: 'from-red-500 to-rose-600',
    },
    {
      label: 'Upcoming',
      value: upcoming,
      icon: <Clock className="w-6 h-6" />,
      color: 'from-orange-500 to-amber-500',
    },
    {
      label: 'Selesai',
      value: completed,
      icon: <CheckCircle className="w-6 h-6" />,
      color: 'from-emerald-500 to-teal-500',
    },
    {
      label: 'Lulus',
      value: passed,
      icon: <Award className="w-6 h-6" />,
      color: 'from-violet-500 to-purple-600',
    },
  ];

  return (
    <div
      className="relative overflow-hidden"
      style={{
        background:
          'linear-gradient(135deg, #7f0000 0%, #b91c1c 30%, #c0392b 60%, #9b1c1c 100%)',
      }}
    >
      {/* Decorative circles */}
      <div
        className="absolute -top-24 -right-24 w-96 h-96 rounded-full opacity-10"
        style={{
          background: 'radial-gradient(circle, #fff 0%, transparent 70%)',
        }}
      />
      <div
        className="absolute -bottom-16 -left-16 w-72 h-72 rounded-full opacity-10"
        style={{
          background: 'radial-gradient(circle, #fff 0%, transparent 70%)',
        }}
      />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-5"
        style={{
          background: 'radial-gradient(circle, #fff 0%, transparent 70%)',
        }}
      />

      {/* Dot pattern overlay */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />

      <div className="relative container mx-auto px-4 py-14 md:py-20 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* LEFT — Text content */}
          <div>
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-5 rounded-full text-xs font-bold border border-white/30 bg-white/10 backdrop-blur-sm text-white uppercase tracking-widest">
              <Mic className="w-3.5 h-3.5" /> Interview Kerja Luar Negeri
            </div>

            <h1 className="text-4xl md:text-5xl font-black text-white leading-tight mb-4 drop-shadow-lg">
              Jadwal &amp; Hasil
              <br />
              <span className="text-red-200">Interview Awal</span>
            </h1>

            <p className="text-red-100 text-base md:text-lg leading-relaxed mb-8 max-w-lg">
              Pantau semua jadwal interview kamu, konfirmasi kehadiran, dan
              lihat hasil evaluasi dari perusahaan mitra.
            </p>

            {/* CTA hint */}
            <div className="flex items-center gap-2 text-sm text-red-200 font-medium">
              <ChevronRight className="w-4 h-4" />
              <span>Scroll ke bawah untuk melihat jadwal interview kamu</span>
            </div>
          </div>

          {/* RIGHT — Stats grid */}
          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat, idx) => (
              <div
                key={idx}
                className="relative overflow-hidden rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 p-5 hover:bg-white/15 transition-all group"
              >
                {/* Icon bg */}
                <div
                  className={`inline-flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-br ${stat.color} text-white mb-3 shadow-lg`}
                >
                  {stat.icon}
                </div>
                <p className="text-3xl font-black text-white mb-1">
                  {stat.value}
                </p>
                <p className="text-red-200 text-xs font-semibold uppercase tracking-wider">
                  {stat.label}
                </p>

                {/* Decorative corner */}
                <div className="absolute -bottom-3 -right-3 w-16 h-16 rounded-full bg-white/5 group-hover:bg-white/10 transition-all" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

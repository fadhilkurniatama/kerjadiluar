'use client';

import { Calendar, CheckCircle, Clock, Award } from 'lucide-react';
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
      icon: Calendar,
      color: 'bg-white/20',
    },
    { label: 'Upcoming', value: upcoming, icon: Clock, color: 'bg-white/20' },
    {
      label: 'Selesai',
      value: completed,
      icon: CheckCircle,
      color: 'bg-white/20',
    },
    { label: 'Lulus', value: passed, icon: Award, color: 'bg-white/20' },
  ];

  return (
    <section className="bg-gradient-to-r from-blue-600 to-indigo-700 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">
            Interview Awal
          </h1>
          <p className="text-blue-100 text-base md:text-lg max-w-2xl mx-auto">
            Pantau jadwal interview, konfirmasi kehadiran, dan lihat hasil
            interview kamu di sini.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map(({ label, value, icon: Icon, color }) => (
            <div
              key={label}
              className={`${color} backdrop-blur-sm rounded-xl p-4 text-center border border-white/20`}
            >
              <div className="flex justify-center mb-2">
                <Icon className="h-6 w-6 text-white" />
              </div>
              <p className="text-2xl font-bold text-white">{value}</p>
              <p className="text-blue-100 text-sm">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

'use client';

import React from 'react';
import { useDashboard } from '@/hooks/admin/dashboard/hook';
import StatCard from './components/stat-card';
import PipelineFunnel from './components/pipeline-funnel';
import RecentParticipants from './components/recent-participants';
import AlertPanel from './components/alert-panel';

function DashboardSkeleton() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-32 rounded-xl bg-gray-200" />
        ))}
      </div>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="h-96 rounded-xl bg-gray-200 lg:col-span-2" />
        <div className="h-96 rounded-xl bg-gray-200" />
      </div>
      <div className="h-64 rounded-xl bg-gray-200" />
    </div>
  );
}

const DashboardModule = () => {
  const { data, isLoading, isError, refetch } = useDashboard();

  if (isLoading) return <DashboardSkeleton />;

  if (isError || !data) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <p className="text-gray-500">Gagal memuat data dashboard.</p>
        <button
          onClick={() => refetch()}
          className="mt-3 rounded-lg bg-red-600 px-4 py-2 text-sm text-white hover:bg-red-700"
        >
          Coba Lagi
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="mt-1 text-gray-500">Selamat datang di panel admin Kerjadiluar</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {data.stats.map((stat) => (
          <StatCard key={stat.id} {...stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <PipelineFunnel stages={data.pipeline} />
        </div>
        <div>
          <AlertPanel alerts={data.alerts} />
        </div>
      </div>

      <RecentParticipants participants={data.recentParticipants} />
    </div>
  );
};

export default DashboardModule;

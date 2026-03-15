'use client';

import { Users, Briefcase, FileText, Plane } from 'lucide-react';
import { TStatCard } from '../../../hooks/dashboard/type.d';

const ICON_MAP: Record<string, React.ElementType> = {
  Users,
  Briefcase,
  FileText,
  Plane,
};

export default function StatCard({ label, value, change, icon }: TStatCard) {
  const Icon = ICON_MAP[icon] || Users;
  const isPositive = change >= 0;

  return (
    <div className="rounded-xl bg-white p-6 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-50">
          <Icon className="h-6 w-6 text-red-500" />
        </div>
        <span
          className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium ${
            isPositive
              ? 'bg-green-50 text-green-600'
              : 'bg-red-50 text-red-600'
          }`}
        >
          {isPositive ? '↑' : '↓'} {Math.abs(change)}%
        </span>
      </div>
      <p className="mt-4 text-2xl font-bold text-gray-900">
        {value.toLocaleString('id-ID')}
      </p>
      <p className="mt-1 text-sm text-gray-500">{label}</p>
    </div>
  );
}

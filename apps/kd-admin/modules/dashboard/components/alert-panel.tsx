'use client';

import { Info, AlertTriangle, CheckCircle, XCircle } from 'lucide-react';
import { TAlert } from '../../../hooks/dashboard/type.d';

const ALERT_CONFIG: Record<
  TAlert['type'],
  { icon: React.ElementType; bg: string; border: string; iconColor: string }
> = {
  info: { icon: Info, bg: 'bg-blue-50', border: 'border-blue-400', iconColor: 'text-blue-500' },
  warning: { icon: AlertTriangle, bg: 'bg-yellow-50', border: 'border-yellow-400', iconColor: 'text-yellow-500' },
  success: { icon: CheckCircle, bg: 'bg-green-50', border: 'border-green-400', iconColor: 'text-green-500' },
  error: { icon: XCircle, bg: 'bg-red-50', border: 'border-red-400', iconColor: 'text-red-500' },
};

function formatTime(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default function AlertPanel({ alerts }: { alerts: TAlert[] }) {
  return (
    <div className="rounded-xl bg-white p-6 shadow-sm">
      <h2 className="mb-4 text-lg font-semibold text-gray-900">Notifikasi</h2>
      <div className="flex flex-col gap-3">
        {alerts.map((alert) => {
          const config = ALERT_CONFIG[alert.type];
          const Icon = config.icon;
          return (
            <div
              key={alert.id}
              className={`flex gap-3 rounded-lg border-l-4 p-4 ${config.bg} ${config.border}`}
            >
              <Icon className={`h-5 w-5 shrink-0 mt-0.5 ${config.iconColor}`} />
              <div className="flex-1 min-w-0">
                <p className="font-medium text-gray-900">{alert.title}</p>
                <p className="mt-0.5 text-sm text-gray-600">{alert.message}</p>
                <p className="mt-1 text-xs text-gray-400">{formatTime(alert.timestamp)}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

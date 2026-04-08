'use client';

import { TVisaApplication } from '@/hooks/admin/visa';
import { CheckCircle, Clock, FileText, XCircle } from 'lucide-react';

interface VisaTimelineProps {
  application: TVisaApplication;
}

export default function VisaTimeline({ application }: VisaTimelineProps) {
  const timeline = [
    {
      status: 'submitted',
      label: 'Diajukan',
      date: application.submittedAt,
      icon: FileText,
      active: true,
    },
    {
      status: 'in-process',
      label: 'Diproses',
      date: application.status !== 'pending' ? application.reviewedAt : undefined,
      icon: Clock,
      active: ['in-process', 'approved', 'rejected'].includes(application.status),
    },
    {
      status: 'completed',
      label: application.status === 'approved' ? 'Disetujui' : application.status === 'rejected' ? 'Ditolak' : 'Selesai',
      date: ['approved', 'rejected'].includes(application.status) ? application.reviewedAt : undefined,
      icon: application.status === 'approved' ? CheckCircle : application.status === 'rejected' ? XCircle : CheckCircle,
      active: ['approved', 'rejected'].includes(application.status),
    },
  ];

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-6">Timeline</h2>
      <div className="space-y-6">
        {timeline.map((item, index) => {
          const Icon = item.icon;
          return (
            <div key={item.status} className="relative">
              {index < timeline.length - 1 && (
                <div
                  className={`absolute left-4 top-10 w-0.5 h-12 ${
                    item.active ? 'bg-blue-600' : 'bg-gray-200'
                  }`}
                />
              )}
              <div className="flex items-start gap-4">
                <div
                  className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                    item.active
                      ? application.status === 'rejected' && item.status === 'completed'
                        ? 'bg-red-100'
                        : 'bg-blue-100'
                      : 'bg-gray-100'
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 ${
                      item.active
                        ? application.status === 'rejected' && item.status === 'completed'
                          ? 'text-red-600'
                          : 'text-blue-600'
                        : 'text-gray-400'
                    }`}
                  />
                </div>
                <div className="flex-1">
                  <p
                    className={`text-sm font-medium ${
                      item.active ? 'text-gray-900' : 'text-gray-400'
                    }`}
                  >
                    {item.label}
                  </p>
                  {item.date && (
                    <p className="text-xs text-gray-500 mt-1">
                      {new Date(item.date).toLocaleDateString('id-ID', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </p>
                  )}
                  {item.active && application.reviewedBy && item.status !== 'submitted' && (
                    <p className="text-xs text-gray-500 mt-1">oleh {application.reviewedBy}</p>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
      {application.notes && (
        <div className="mt-6 pt-6 border-t border-gray-200">
          <p className="text-sm font-medium text-gray-900 mb-2">Catatan</p>
          <p className="text-sm text-gray-600">{application.notes}</p>
        </div>
      )}
    </div>
  );
}

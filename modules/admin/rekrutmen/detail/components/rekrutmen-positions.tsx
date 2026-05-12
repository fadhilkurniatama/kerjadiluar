'use client';

import { Briefcase, DollarSign, Clock, Users, CheckCircle } from 'lucide-react';
import { TRekrutmenPosition } from '@/hooks/admin/rekrutmen';

type RekrutmenPositionsProps = {
  positions: TRekrutmenPosition[];
};

export function RekrutmenPositions({ positions = [] }: RekrutmenPositionsProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        Posisi Tersedia ({positions.length})
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {positions.map((position, idx) => (
          <div key={position.id ?? idx} className="border border-gray-200 rounded-lg p-4 space-y-3">
            <div className="flex items-start justify-between">
              <div>
                <h4 className="font-semibold text-gray-900">{position.title}</h4>
                <div className="flex items-center gap-2 mt-1 text-sm text-gray-600">
                  <DollarSign className="w-4 h-4" />
                  <span>{position.salary ?? '-'}</span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm text-gray-600">Slots</div>
                <div className="font-semibold text-gray-900">
                  {position.filledSlots ?? 0}/{position.availableSlots ?? (position as any).slots ?? 0}
                </div>
              </div>
            </div>

            {position.contractDuration && (
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Clock className="w-4 h-4" />
                <span>{position.contractDuration}</span>
              </div>
            )}

            {position.requirements?.length > 0 && (
              <div>
                <div className="text-sm font-medium text-gray-700 mb-2">Requirements:</div>
                <ul className="space-y-1">
                  {position.requirements.map((req, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                      <span className="text-red-500 mt-0.5">•</span>
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {position.benefits?.length > 0 && (
              <div>
                <div className="text-sm font-medium text-gray-700 mb-2">Benefits:</div>
                <ul className="space-y-1">
                  {position.benefits.map((benefit, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                      <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="pt-3 border-t border-gray-200">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Progress</span>
                <span className="font-medium text-gray-900">
                  {(position.availableSlots ?? (position as any).slots) ? Math.round(((position.filledSlots ?? 0) / (position.availableSlots ?? (position as any).slots ?? 1)) * 100) : 0}%
                </span>
              </div>
              <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-red-600 via-pink-600 to-red-500 h-2 rounded-full transition-all"
                  style={{
                    width: `${(position.availableSlots ?? (position as any).slots) ? ((position.filledSlots ?? 0) / (position.availableSlots ?? (position as any).slots ?? 1)) * 100 : 0}%`,
                  }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

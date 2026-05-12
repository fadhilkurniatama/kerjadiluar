'use client';

import { Calendar, Building2, MapPin, Briefcase, DollarSign, Clock } from 'lucide-react';
import { TLowonganDetail } from '@/hooks/admin/lowongan';
import { COUNTRIES } from '@/types/common';

type LowonganInfoProps = {
  lowongan: TLowonganDetail;
};

export function LowonganInfo({ lowongan }: LowonganInfoProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <div className="flex items-start justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">{lowongan.title}</h2>
          <div className="flex items-center gap-4 text-gray-600">
            <div className="flex items-center gap-2">
              <Building2 className="w-4 h-4" />
              <span>{lowongan.company}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-lg">{COUNTRIES[lowongan.country as keyof typeof COUNTRIES]?.flag ?? "🌐"}</span>
              <span>{COUNTRIES[lowongan.country as keyof typeof COUNTRIES]?.label ?? lowongan.country}</span>
            </div>
          </div>
        </div>
        <span
          className={`px-3 py-1 text-sm font-medium rounded-full ${
            lowongan.status === 'open'
              ? 'bg-green-100 text-green-800'
              : 'bg-red-100 text-red-800'
          }`}
        >
          {lowongan.status === 'open' ? 'Open' : 'Closed'}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
          <Briefcase className="w-5 h-5 text-gray-600" />
          <div>
            <div className="text-sm text-gray-600">Tipe</div>
            <div className="font-medium text-gray-900">
              {lowongan.type === 'full-time' ? 'Full-time' : 'Contract'}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
          <DollarSign className="w-5 h-5 text-gray-600" />
          <div>
            <div className="text-sm text-gray-600">Gaji</div>
            <div className="font-medium text-gray-900">{lowongan.salary}</div>
          </div>
        </div>

        <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
          <Clock className="w-5 h-5 text-gray-600" />
          <div>
            <div className="text-sm text-gray-600">Deadline</div>
            <div className="font-medium text-gray-900">
              {new Date(lowongan.deadline).toLocaleDateString('id-ID', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-3">Deskripsi</h3>
        <p className="text-gray-600 leading-relaxed">{lowongan.description}</p>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-3">Requirements</h3>
        <ul className="space-y-2">
          {lowongan.requirements.map((req, index) => (
            <li key={index} className="flex items-start gap-2 text-gray-600">
              <span className="text-red-500 mt-1">•</span>
              <span>{req}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 pt-6 border-t border-gray-200 text-sm text-gray-500">
        Diposting pada{' '}
        {new Date(lowongan.postedAt).toLocaleDateString('id-ID', {
          day: 'numeric',
          month: 'long',
          year: 'numeric',
        })}
      </div>
    </div>
  );
}

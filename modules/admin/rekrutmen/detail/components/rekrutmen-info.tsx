'use client';

import { Building2, MapPin, Briefcase, Mail, User, Calendar } from 'lucide-react';
import { TRekrutmenDetail } from '@/hooks/admin/rekrutmen';
import { COUNTRIES } from '@/types/common';

type RekrutmenInfoProps = {
  rekrutmen: TRekrutmenDetail;
};

export function RekrutmenInfo({ rekrutmen }: RekrutmenInfoProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <div className="flex items-start justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">{rekrutmen.name}</h2>
          <div className="flex items-center gap-4 text-gray-600">
            <div className="flex items-center gap-2">
              <span className="text-lg">{COUNTRIES[rekrutmen.country as keyof typeof COUNTRIES]?.flag ?? "🌐"}</span>
              <span>{COUNTRIES[rekrutmen.country as keyof typeof COUNTRIES]?.label ?? rekrutmen.country}</span>
            </div>
            <div className="flex items-center gap-2">
              <Briefcase className="w-4 h-4" />
              <span>{rekrutmen.industry}</span>
            </div>
          </div>
        </div>
        <span
          className={`px-3 py-1 text-sm font-medium rounded-full ${
            rekrutmen.status === 'active'
              ? 'bg-green-100 text-green-800'
              : 'bg-red-100 text-red-800'
          }`}
        >
          {rekrutmen.status === 'active' ? 'Active' : 'Closed'}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
          <User className="w-5 h-5 text-gray-600" />
          <div>
            <div className="text-sm text-gray-600">Contact Person</div>
            <div className="font-medium text-gray-900">{rekrutmen.contactPerson}</div>
          </div>
        </div>

        <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
          <Mail className="w-5 h-5 text-gray-600" />
          <div>
            <div className="text-sm text-gray-600">Email</div>
            <div className="font-medium text-gray-900">{rekrutmen.contactEmail}</div>
          </div>
        </div>
      </div>

      <div className="mt-6 pt-6 border-t border-gray-200 text-sm text-gray-500">
        Ditambahkan pada{' '}
        {new Date(rekrutmen.createdAt).toLocaleDateString('id-ID', {
          day: 'numeric',
          month: 'long',
          year: 'numeric',
        })}
      </div>
    </div>
  );
}

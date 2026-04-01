'use client';

import { Users, MessageSquare, Calendar } from 'lucide-react';
import { TKomunitasDetail } from '../../../../../hooks/admin/komunitas';

interface Props {
  komunitas: TKomunitasDetail;
}

function getCountryBadge(country: string) {
  const styles = {
    jp: 'bg-red-100 text-red-800',
    kr: 'bg-blue-100 text-blue-800',
    all: 'bg-green-100 text-green-800',
  };

  const labels = {
    jp: 'Jepang',
    kr: 'Korea',
    all: 'Semua',
  };

  return (
    <span
      className={`px-2 py-1 rounded-full text-xs font-medium ${
        styles[country as keyof typeof styles]
      }`}
    >
      {labels[country as keyof typeof labels]}
    </span>
  );
}

function getStatusBadge(status: string) {
  const styles = {
    active: 'bg-green-100 text-green-800',
    inactive: 'bg-gray-100 text-gray-800',
  };

  const labels = {
    active: 'Aktif',
    inactive: 'Tidak Aktif',
  };

  return (
    <span
      className={`px-2 py-1 rounded-full text-xs font-medium ${
        styles[status as keyof typeof styles]
      }`}
    >
      {labels[status as keyof typeof labels]}
    </span>
  );
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });
}

export function KomunitasInfo({ komunitas }: Props) {
  return (
    <div className="bg-white rounded-lg border p-6">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            {komunitas.name}
          </h1>
          <div className="flex items-center space-x-3 mb-3">
            {getCountryBadge(komunitas.country)}
            {getStatusBadge(komunitas.status)}
          </div>
          <p className="text-gray-600">{komunitas.description}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-blue-100 rounded-lg">
            <Users className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <div className="text-2xl font-bold text-gray-900">
              {komunitas.memberCount.toLocaleString()}
            </div>
            <div className="text-sm text-gray-600">Total Members</div>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <div className="p-2 bg-green-100 rounded-lg">
            <MessageSquare className="w-5 h-5 text-green-600" />
          </div>
          <div>
            <div className="text-2xl font-bold text-gray-900">
              {komunitas.posts.length}
            </div>
            <div className="text-sm text-gray-600">Total Posts</div>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <div className="p-2 bg-purple-100 rounded-lg">
            <Calendar className="w-5 h-5 text-purple-600" />
          </div>
          <div>
            <div className="text-lg font-bold text-gray-900">
              {formatDate(komunitas.createdAt)}
            </div>
            <div className="text-sm text-gray-600">Dibuat</div>
          </div>
        </div>
      </div>

      {/* Post Status Summary */}
      <div className="mt-6 pt-6 border-t">
        <h3 className="text-lg font-medium text-gray-900 mb-3">Status Posts</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-green-50 p-3 rounded-lg">
            <div className="text-xl font-bold text-green-600">
              {komunitas.posts.filter((p) => p.status === 'published').length}
            </div>
            <div className="text-sm text-green-700">Published</div>
          </div>
          <div className="bg-yellow-50 p-3 rounded-lg">
            <div className="text-xl font-bold text-yellow-600">
              {komunitas.posts.filter((p) => p.status === 'flagged').length}
            </div>
            <div className="text-sm text-yellow-700">Flagged</div>
          </div>
          <div className="bg-gray-50 p-3 rounded-lg">
            <div className="text-xl font-bold text-gray-600">
              {komunitas.posts.filter((p) => p.status === 'hidden').length}
            </div>
            <div className="text-sm text-gray-700">Hidden</div>
          </div>
        </div>
      </div>
    </div>
  );
}

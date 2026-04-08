'use client';

import { TPelatihanDetail } from '@/hooks/admin/pelatihan/type.d';
import {
  Calendar,
  Clock,
  Users,
  DollarSign,
  User,
  Image as ImageIcon,
} from 'lucide-react';

type Props = {
  pelatihan: TPelatihanDetail;
};

function formatPrice(price: number, isFree: boolean): string {
  if (isFree) return 'Gratis';
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(price);
}

function getStatusBadgeColor(status: string): string {
  if (status === 'published') return 'bg-green-100 text-green-700';
  if (status === 'draft') return 'bg-gray-100 text-gray-700';
  return 'bg-red-100 text-red-700';
}

export default function PelatihanInfo({ pelatihan }: Props) {
  return (
    <div className="rounded-xl bg-white p-6 shadow-sm">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">{pelatihan.name}</h2>
          <div className="mt-2 flex items-center gap-2">
            <span className="inline-block rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-700">
              {pelatihan.categoryLabel}
            </span>
            <span
              className={`inline-block rounded-full px-3 py-1 text-sm font-medium ${getStatusBadgeColor(
                pelatihan.status
              )}`}
            >
              {pelatihan.status}
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="flex items-center gap-3 rounded-lg border border-gray-200 p-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100">
            <User className="h-5 w-5 text-blue-600" />
          </div>
          <div>
            <p className="text-xs text-gray-500">Instruktur</p>
            <p className="font-medium text-gray-900">{pelatihan.instructor}</p>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-lg border border-gray-200 p-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-100">
            <Clock className="h-5 w-5 text-green-600" />
          </div>
          <div>
            <p className="text-xs text-gray-500">Durasi</p>
            <p className="font-medium text-gray-900">{pelatihan.duration}</p>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-lg border border-gray-200 p-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-100">
            <Calendar className="h-5 w-5 text-purple-600" />
          </div>
          <div>
            <p className="text-xs text-gray-500">Jadwal</p>
            <p className="font-medium text-gray-900">{pelatihan.schedule}</p>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-lg border border-gray-200 p-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-100">
            <Users className="h-5 w-5 text-orange-600" />
          </div>
          <div>
            <p className="text-xs text-gray-500">Kapasitas</p>
            <p className="font-medium text-gray-900">
              {pelatihan.enrolled}/{pelatihan.capacity} peserta
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-lg border border-gray-200 p-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-yellow-100">
            <DollarSign className="h-5 w-5 text-yellow-600" />
          </div>
          <div>
            <p className="text-xs text-gray-500">Harga</p>
            <p className="font-medium text-gray-900">
              {formatPrice(pelatihan.price, pelatihan.isFree)}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-lg border border-gray-200 p-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-100">
            <ImageIcon className="h-5 w-5 text-gray-600" />
          </div>
          <div>
            <p className="text-xs text-gray-500">Thumbnail</p>
            <p className="font-medium text-gray-900 text-xs truncate">
              {pelatihan.thumbnail}
            </p>
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-sm font-medium text-gray-700 mb-2">Deskripsi</h3>
        <p className="text-sm text-gray-600 leading-relaxed">
          {pelatihan.description}
        </p>
      </div>
    </div>
  );
}

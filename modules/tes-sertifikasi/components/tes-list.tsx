'use client';

import { Calendar, Clock, CheckCircle } from 'lucide-react';
import { TTesSertifikasiItem } from '@/hooks/tes-sertifikasi/type.d';

const TYPE_COLORS: Record<TTesSertifikasiItem['type'], string> = {
  bahasa: 'bg-blue-100 text-blue-700',
  teknis: 'bg-orange-100 text-orange-700',
  keahlian: 'bg-purple-100 text-purple-700',
};

export default function TesList({ items }: { items: TTesSertifikasiItem[] }) {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <div key={item.id} className="rounded-xl border border-gray-200 bg-white p-5 flex flex-col gap-3">
          <div className="flex items-start justify-between gap-2">
            <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${TYPE_COLORS[item.type]}`}>
              {item.type.charAt(0).toUpperCase() + item.type.slice(1)}
            </span>
            {item.is_required && (
              <span className="rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-semibold text-red-700">Wajib</span>
            )}
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 leading-snug">{item.name}</h3>
            <p className="mt-1.5 text-sm text-gray-500 line-clamp-2">{item.description}</p>
          </div>

          <div className="space-y-1.5 text-xs text-gray-500">
            <div className="flex items-center gap-1.5"><CheckCircle className="h-3.5 w-3.5 text-green-500" /> Level: {item.level}</div>
            <div className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" /> Durasi: {item.duration}</div>
            <div className="flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5" /> Jadwal berikutnya: {item.next_schedule}</div>
          </div>

          <div className="mt-auto flex items-center justify-between pt-2 border-t border-gray-100">
            <span className="text-sm font-semibold text-gray-900">{item.fee}</span>
            <button className="rounded-lg bg-red-600 px-4 py-1.5 text-xs font-medium text-white hover:bg-red-700">
              Daftar
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

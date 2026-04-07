'use client';

import { Clock } from 'lucide-react';

type RiwayatItem = {
  id: string;
  tanggal: string;
  field: string;
  nilaiLama: string;
  nilaiBaru: string;
  diubahOleh: string;
};

const MOCK_RIWAYAT: RiwayatItem[] = [
  {
    id: '1',
    tanggal: '2026-04-05T10:30:00Z',
    field: 'Nomor HP',
    nilaiLama: '081234567890',
    nilaiBaru: '081298765432',
    diubahOleh: 'Pengguna',
  },
  {
    id: '2',
    tanggal: '2026-04-03T14:15:00Z',
    field: 'Alamat',
    nilaiLama: 'Jl. Lama No. 1, Jakarta',
    nilaiBaru: 'Jl. Baru No. 10, Bandung',
    diubahOleh: 'Pengguna',
  },
  {
    id: '3',
    tanggal: '2026-03-28T09:00:00Z',
    field: 'Nama Ayah',
    nilaiLama: '-',
    nilaiBaru: 'Budi Santoso',
    diubahOleh: 'Pengguna',
  },
  {
    id: '4',
    tanggal: '2026-03-20T16:45:00Z',
    field: 'Pekerjaan Ayah',
    nilaiLama: '-',
    nilaiBaru: 'Wiraswasta',
    diubahOleh: 'Pengguna',
  },
  {
    id: '5',
    tanggal: '2026-03-15T11:20:00Z',
    field: 'Foto Formal',
    nilaiLama: 'foto-lama.jpg',
    nilaiBaru: 'foto-baru.jpg',
    diubahOleh: 'Pengguna',
  },
  {
    id: '6',
    tanggal: '2026-03-10T08:00:00Z',
    field: 'Tanggal Lahir',
    nilaiLama: '1998-05-10',
    nilaiBaru: '1998-05-15',
    diubahOleh: 'Admin',
  },
];

function formatDate(d: string) {
  return new Date(d).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export const RiwayatPerubahan = () => {
  if (MOCK_RIWAYAT.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <Clock className="h-12 w-12 text-gray-300 mb-3" />
        <h3 className="text-base font-semibold text-gray-600">
          Belum Ada Riwayat
        </h3>
        <p className="text-sm text-gray-400 mt-1">
          Perubahan data administrasi akan tercatat di sini.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-lg font-bold text-gray-900">Riwayat Perubahan</h2>
        <p className="text-sm text-gray-500 mt-0.5">
          Log semua perubahan data administrasi kamu.
        </p>
      </div>

      <div className="overflow-x-auto rounded-xl border border-gray-200">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="px-4 py-3 font-semibold text-gray-600">Tanggal</th>
              <th className="px-4 py-3 font-semibold text-gray-600">Field</th>
              <th className="px-4 py-3 font-semibold text-gray-600">
                Nilai Lama
              </th>
              <th className="px-4 py-3 font-semibold text-gray-600">
                Nilai Baru
              </th>
              <th className="px-4 py-3 font-semibold text-gray-600">
                Diubah Oleh
              </th>
            </tr>
          </thead>
          <tbody>
            {MOCK_RIWAYAT.map((item, idx) => (
              <tr
                key={item.id}
                className={`border-b last:border-0 ${
                  idx % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'
                }`}
              >
                <td className="px-4 py-3 text-gray-500 whitespace-nowrap">
                  <div className="flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-gray-400 shrink-0" />
                    {formatDate(item.tanggal)}
                  </div>
                </td>
                <td className="px-4 py-3">
                  <span className="rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-medium text-blue-700">
                    {item.field}
                  </span>
                </td>
                <td
                  className="px-4 py-3 text-gray-400 max-w-[160px] truncate"
                  title={item.nilaiLama}
                >
                  {item.nilaiLama || '-'}
                </td>
                <td
                  className="px-4 py-3 text-gray-800 font-medium max-w-[160px] truncate"
                  title={item.nilaiBaru}
                >
                  {item.nilaiBaru}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                      item.diubahOleh === 'Admin'
                        ? 'bg-orange-100 text-orange-700'
                        : 'bg-green-100 text-green-700'
                    }`}
                  >
                    {item.diubahOleh}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

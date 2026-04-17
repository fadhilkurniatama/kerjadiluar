'use client';

import { Clock } from 'lucide-react';

const MOCK = [
  {
    id: '1',
    tanggal: '2026-04-05T10:30:00Z',
    field: 'Nomor HP',
    lama: '081234567890',
    baru: '081298765432',
    oleh: 'Pengguna',
  },
  {
    id: '2',
    tanggal: '2026-04-03T14:15:00Z',
    field: 'Alamat',
    lama: 'Jl. Lama No. 1, Jakarta',
    baru: 'Jl. Baru No. 10, Bandung',
    oleh: 'Pengguna',
  },
  {
    id: '3',
    tanggal: '2026-03-28T09:00:00Z',
    field: 'Nama Ayah',
    lama: '-',
    baru: 'Budi Santoso',
    oleh: 'Pengguna',
  },
  {
    id: '4',
    tanggal: '2026-03-20T16:45:00Z',
    field: 'Pekerjaan Ayah',
    lama: '-',
    baru: 'Wiraswasta',
    oleh: 'Pengguna',
  },
  {
    id: '5',
    tanggal: '2026-03-15T11:20:00Z',
    field: 'Foto Formal',
    lama: 'foto-lama.jpg',
    baru: 'foto-baru.jpg',
    oleh: 'Pengguna',
  },
  {
    id: '6',
    tanggal: '2026-03-10T08:00:00Z',
    field: 'Tanggal Lahir',
    lama: '1998-05-10',
    baru: '1998-05-15',
    oleh: 'Admin',
  },
];

function formatDate(d: string) {
  return new Date(d).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export const RiwayatPerubahan = () => (
  <div className="space-y-4">
    <div>
      <h2 className="text-lg font-bold text-gray-900">Riwayat Perubahan</h2>
      <p className="text-sm text-gray-500 mt-0.5">
        Log semua perubahan data administrasi kamu.
      </p>
    </div>

    {MOCK.length === 0 ? (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <Clock className="h-12 w-12 text-gray-300 mb-3" />
        <p className="text-gray-500">Belum ada riwayat perubahan.</p>
      </div>
    ) : (
      <div className="overflow-x-auto rounded-xl border border-gray-200">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              {[
                'Tanggal',
                'Field',
                'Nilai Lama',
                'Nilai Baru',
                'Diubah Oleh',
              ].map((h) => (
                <th
                  key={h}
                  className="px-4 py-3 font-semibold text-gray-600 whitespace-nowrap"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {MOCK.map((item, i) => (
              <tr
                key={item.id}
                className={`border-b last:border-0 ${
                  i % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'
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
                  className="px-4 py-3 text-gray-400 max-w-[140px] truncate"
                  title={item.lama}
                >
                  {item.lama}
                </td>
                <td
                  className="px-4 py-3 font-medium text-gray-800 max-w-[140px] truncate"
                  title={item.baru}
                >
                  {item.baru}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                      item.oleh === 'Admin'
                        ? 'bg-orange-100 text-orange-700'
                        : 'bg-green-100 text-green-700'
                    }`}
                  >
                    {item.oleh}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )}
  </div>
);

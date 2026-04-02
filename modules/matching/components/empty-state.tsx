import { Search } from 'lucide-react';

export default function EmptyState() {
  return (
    <div className="bg-white rounded-lg shadow p-12 text-center">
      <div className="flex justify-center mb-4">
        <div className="bg-gray-100 p-6 rounded-full">
          <Search className="w-12 h-12 text-gray-400" />
        </div>
      </div>
      <h3 className="text-xl font-semibold text-gray-900 mb-2">Belum Ada Match</h3>
      <p className="text-gray-600 mb-6">
        Sistem belum menemukan lowongan yang cocok dengan profil Anda.
        <br />
        Lengkapi profil Anda atau coba apply ke lowongan yang tersedia.
      </p>
      <a
        href="/lowongan-diluar"
        className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
      >
        Lihat Lowongan
      </a>
    </div>
  );
}

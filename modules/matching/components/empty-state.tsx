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
      <p className="text-gray-600 mb-6 max-w-md mx-auto">
        Saat ini belum ada lowongan yang cocok dengan profil Anda. Lengkapi profil Anda atau coba
        ubah filter pencarian.
      </p>
      <button className="px-6 py-2 bg-red-base text-white rounded-lg hover:bg-crimson-base transition-colors">
        Lengkapi Profil
      </button>
    </div>
  );
}

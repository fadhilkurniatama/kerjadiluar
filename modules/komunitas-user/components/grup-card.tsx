'use client';

import { Users } from 'lucide-react';
import { TGrupKomunitas } from '@/hooks/komunitas-user/type.d';
import { useJoinGrup } from '@/hooks/komunitas-user/hook';

const FLAG: Record<string, string> = { jp: '🇯🇵', kr: '🇰🇷', Jepang: '🇯🇵', Korea: '🇰🇷', all: '🌏' };

export default function GrupCard({ grup, onSelect, active }: { grup: TGrupKomunitas; onSelect: (id: string) => void; active: boolean }) {
  const { mutate: join, isLoading } = useJoinGrup();

  return (
    <div onClick={() => onSelect(grup.id)}
      className={`cursor-pointer rounded-xl border p-4 transition-all ${active ? 'border-blue-500 bg-blue-50' : 'border-gray-200 bg-white hover:border-gray-300'}`}>
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="text-2xl">{FLAG[grup.negara] ?? '🌏'}</span>
          <p className="font-semibold text-gray-900 text-sm">{grup.nama}</p>
        </div>
        <button
          onClick={(e) => { e.stopPropagation(); join(grup.id); }}
          disabled={isLoading}
          className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium transition-colors ${
            grup.joined ? 'bg-gray-100 text-gray-600 hover:bg-red-50 hover:text-red-600' : 'bg-blue-600 text-white hover:bg-blue-700'
          }`}
        >
          {grup.joined ? 'Keluar' : 'Bergabung'}
        </button>
      </div>
      <p className="mt-1.5 text-xs text-gray-500">{grup.deskripsi}</p>
      <p className="mt-2 flex items-center gap-1 text-xs text-gray-400">
        <Users className="h-3 w-3" /> {(grup.jumlah_anggota ?? 0).toLocaleString()} anggota
      </p>
    </div>
  );
}

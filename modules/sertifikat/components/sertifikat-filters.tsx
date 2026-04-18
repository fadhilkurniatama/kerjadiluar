'use client';

import { TSertifikatTipe } from '@/hooks/sertifikat/type.d';
import { TIPE_LABELS } from '@/hooks/sertifikat/constant';

const TIPES: (TSertifikatTipe | 'all')[] = ['all', 'pelatihan', 'tes', 'pembekalan', 'pengalaman-kerja'];

type Props = { active: TSertifikatTipe | 'all'; onChange: (t: TSertifikatTipe | 'all') => void };

export default function SertifikatFilters({ active, onChange }: Props) {
  return (
    <div className="flex flex-wrap gap-2">
      {TIPES.map((t) => (
        <button key={t} onClick={() => onChange(t)}
          className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
            active === t ? 'bg-blue-600 text-white' : 'border border-gray-300 bg-white text-gray-600 hover:border-gray-400'
          }`}>
          {t === 'all' ? 'Semua' : TIPE_LABELS[t]}
        </button>
      ))}
    </div>
  );
}

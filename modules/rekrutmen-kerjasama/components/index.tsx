import { FC, ReactElement } from 'react';
import { TRekrutmenKerjasamaItem } from '@/hooks/rekrutmen-kerjasama/type';
import { Building2, MapPin, Briefcase, Calendar, CheckCircle2, XCircle } from 'lucide-react';

export const RekrutmenKerjasamaHeroSection: FC = (): ReactElement => {
  return (
    <div className="bg-gradient-to-r from-red-600 to-red-800 rounded-2xl p-8 md:p-12 text-white">
      <h1 className="text-2xl md:text-4xl font-bold mb-4">Rekrutmen &amp; Kerjasama</h1>
      <p className="text-base md:text-lg text-white/80 max-w-2xl">
        Informasi rekrutmen dan kerjasama dengan perusahaan di luar negeri
      </p>
    </div>
  );
};

export const RekrutmenKerjasamaCard: FC<{ item: TRekrutmenKerjasamaItem }> = ({ item }): ReactElement => {
  const isActive = item.status === 'active';

  return (
    <div className="bg-white rounded-xl shadow-sm border border-neutral-200 p-6 hover:shadow-md transition-shadow flex flex-col h-full">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="font-semibold text-lg text-neutral-900 mb-1">{item.name}</h3>
          <p className="text-sm text-neutral-500 mb-1">{item.company}</p>
          <div className="flex items-center gap-2 text-sm text-neutral-600">
            <MapPin className="w-4 h-4" />
            <span>{item.country}</span>
          </div>
        </div>
        <div className={`px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1 ${
          isActive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
        }`}>
          {isActive ? <CheckCircle2 className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
          {isActive ? 'Aktif' : 'Ditutup'}
        </div>
      </div>

      {/* Sector */}
      <div className="flex items-center gap-2 text-sm text-neutral-600 mb-3">
        <Building2 className="w-4 h-4" />
        <span>{item.sector}</span>
      </div>

      {/* Quota & Deadline */}
      <div className="space-y-2 mb-4">
        <div className="flex items-center gap-2 text-sm text-neutral-600">
          <Briefcase className="w-4 h-4" />
          <span>Kuota: {item.quota} orang</span>
        </div>
        {item.deadline && (
          <div className="flex items-center gap-2 text-sm text-neutral-600">
            <Calendar className="w-4 h-4" />
            <span>Deadline: {new Date(item.deadline).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
          </div>
        )}
      </div>

      {/* Requirements Preview */}
      {item.requirements?.length > 0 && (
        <div className="mt-auto pt-4 border-t border-neutral-100">
          <p className="text-xs font-medium text-neutral-700 mb-2">Persyaratan:</p>
          <ul className="text-xs text-neutral-600 space-y-1">
            {item.requirements.slice(0, 2).map((req, idx) => (
              <li key={idx} className="flex items-start gap-1">
                <span className="text-red-600 mt-0.5">•</span>
                <span className="line-clamp-1">{req}</span>
              </li>
            ))}
            {item.requirements.length > 2 && (
              <li className="text-red-600 font-medium">+{item.requirements.length - 2} lainnya</li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
};

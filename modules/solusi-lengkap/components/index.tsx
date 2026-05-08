'use client';

import { FC, ReactElement } from 'react';
import { FileText, GraduationCap, Plane, Briefcase, Shield, Users } from 'lucide-react';
import { TSolusiLengkapItem } from '../../../hooks/solusi-lengkap/type.d';

export const SolutionCard: FC<TSolusiLengkapItem> = ({
  title,
  description,
  category,
}): ReactElement => {
  const getIcon = () => {
    switch (category) {
      case 'dokumen': return <FileText className="w-8 h-8" />;
      case 'pelatihan': return <GraduationCap className="w-8 h-8" />;
      case 'penempatan': return <Plane className="w-8 h-8" />;
      case 'persiapan': return <Briefcase className="w-8 h-8" />;
      case 'perlindungan': return <Shield className="w-8 h-8" />;
      case 'komunitas': return <Users className="w-8 h-8" />;
      default: return <FileText className="w-8 h-8" />;
    }
  };

  const getCategoryStyles = () => {
    switch (category) {
      case 'dokumen':
        return { badge: 'bg-blue-100 text-blue-700 border-blue-200', iconBg: 'bg-blue-100 text-blue-600' };
      case 'pelatihan':
        return { badge: 'bg-emerald-100 text-emerald-700 border-emerald-200', iconBg: 'bg-emerald-100 text-emerald-600' };
      case 'penempatan':
        return { badge: 'bg-amber-100 text-amber-700 border-amber-200', iconBg: 'bg-amber-100 text-amber-600' };
      case 'persiapan':
        return { badge: 'bg-purple-100 text-purple-700 border-purple-200', iconBg: 'bg-purple-100 text-purple-600' };
      case 'perlindungan':
        return { badge: 'bg-red-100 text-red-700 border-red-200', iconBg: 'bg-red-100 text-red-600' };
      default:
        return { badge: 'bg-gray-100 text-gray-700 border-gray-200', iconBg: 'bg-gray-100 text-gray-600' };
    }
  };

  const styles = getCategoryStyles();

  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 border border-neutral-200 overflow-hidden group">
      <div className="p-6 md:p-8">
        <div className={`w-16 h-16 rounded-full ${styles.iconBg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
          {getIcon()}
        </div>
        <div className="mb-4">
          <h3 className="text-xl font-bold mb-3 text-neutral-900 leading-tight">{title}</h3>
          <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${styles.badge}`}>
            {category}
          </span>
        </div>
        <p className="text-neutral-600 text-base leading-relaxed">{description}</p>
      </div>
    </div>
  );
};

export const SolutionCardSkeleton: FC = (): ReactElement => {
  return (
    <div className="bg-white rounded-2xl shadow-md border border-neutral-200 overflow-hidden animate-pulse">
      <div className="p-6 md:p-8">
        <div className="w-16 h-16 rounded-full bg-neutral-200 mb-6" />
        <div className="h-6 bg-neutral-200 rounded mb-3 w-3/4" />
        <div className="h-5 bg-neutral-200 rounded mb-4 w-24" />
        <div className="h-4 bg-neutral-200 rounded mb-2 w-full" />
        <div className="h-4 bg-neutral-200 rounded w-5/6" />
      </div>
    </div>
  );
};

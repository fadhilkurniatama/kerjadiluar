'use client';
import React from 'react';
import { LucideIcon, Info } from 'lucide-react';

interface EmptyStateProps {
  title: string;
  description: string;
  icon: LucideIcon;
  suggestedComponents: string[];
}

export const EmptyState: React.FC<EmptyStateProps> = ({ title, description, icon: Icon, suggestedComponents }) => {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-12 flex flex-col items-center text-center max-w-2xl mx-auto shadow-sm">
      <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6">
        <Icon size={32} />
      </div>
      <h2 className="text-xl font-bold text-slate-800 mb-2">{title}</h2>
      <p className="text-slate-500 mb-8">{description}</p>
      
      <div className="w-full bg-slate-50 rounded-lg p-6 border border-slate-100 text-left">
        <div className="flex items-center gap-2 text-blue-600 font-bold text-xs uppercase tracking-wider mb-4">
          <Info size={14} />
          <span>Informasi Developer (Magang)</span>
        </div>
        <p className="text-sm text-slate-600 mb-4">
          Silakan gunakan komponen berikut dari <code>@/components/admin</code> atau <code>@/components/atoms</code> untuk membangun halaman ini:
        </p>
        <div className="flex flex-wrap gap-2">
          {suggestedComponents.map((comp) => (
            <span key={comp} className="px-2 py-1 bg-white border border-slate-200 rounded text-xs font-mono text-slate-700">
              {comp}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

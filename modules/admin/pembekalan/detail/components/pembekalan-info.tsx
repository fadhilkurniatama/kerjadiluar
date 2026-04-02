'use client';

import { TPembekalanDetail } from '@/hooks/admin/pembekalan/type.d';
import { BookOpen, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';

type Props = {
  pembekalan: TPembekalanDetail;
};

function getStatusBadgeColor(status: string): string {
  if (status === 'published') return 'bg-green-100 text-green-700';
  if (status === 'draft') return 'bg-gray-100 text-gray-700';
  return 'bg-red-100 text-red-700';
}

export default function PembekalanInfo({ pembekalan }: Props) {
  const [expandedModules, setExpandedModules] = useState<Set<string>>(
    new Set()
  );

  const toggleModule = (moduleId: string) => {
    setExpandedModules((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(moduleId)) {
        newSet.delete(moduleId);
      } else {
        newSet.add(moduleId);
      }
      return newSet;
    });
  };

  return (
    <div className="space-y-6">
      <div className="rounded-xl bg-white p-6 shadow-sm">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              {pembekalan.title}
            </h2>
            <div className="mt-2 flex items-center gap-2">
              <span
                className={`inline-block rounded-full px-3 py-1 text-sm font-medium ${getStatusBadgeColor(
                  pembekalan.status
                )}`}
              >
                {pembekalan.status}
              </span>
              <span className="inline-block rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-700">
                {pembekalan.modules.length} Modul
              </span>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-medium text-gray-700 mb-2">Deskripsi</h3>
          <p className="text-sm text-gray-600 leading-relaxed">
            {pembekalan.description}
          </p>
        </div>
      </div>

      <div className="rounded-xl bg-white p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <BookOpen className="h-5 w-5 text-blue-600" />
          <h3 className="text-lg font-bold text-gray-900">
            Daftar Modul ({pembekalan.modules.length})
          </h3>
        </div>

        <div className="space-y-3">
          {pembekalan.modules.map((module) => {
            const isExpanded = expandedModules.has(module.id);
            return (
              <div
                key={module.id}
                className="rounded-lg border border-gray-200 overflow-hidden"
              >
                <button
                  onClick={() => toggleModule(module.id)}
                  className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">
                      {module.order}
                    </span>
                    <div className="text-left">
                      <p className="font-medium text-gray-900">
                        {module.title}
                      </p>
                      <p className="text-xs text-gray-500">{module.duration}</p>
                    </div>
                  </div>
                  {isExpanded ? (
                    <ChevronUp className="h-5 w-5 text-gray-400" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-gray-400" />
                  )}
                </button>
                {isExpanded && (
                  <div className="border-t bg-gray-50 px-4 py-3">
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {module.description}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

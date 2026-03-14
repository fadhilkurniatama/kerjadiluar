'use client';

import { FC, ReactElement, useState } from 'react';
import { ChevronDown, FileText, GraduationCap, Plane } from 'lucide-react';
import { TSolusiLengkap } from '../../../hooks/solusi-lengkap/constant';

export const SolutionCard: FC<TSolusiLengkap> = ({
  title,
  description,
  category,
  steps,
}): ReactElement => {
  const [isExpanded, setIsExpanded] = useState(false);

  // Get icon based on category
  const getIcon = () => {
    switch (category) {
      case 'dokumen':
        return <FileText className="w-8 h-8" />;
      case 'pelatihan':
        return <GraduationCap className="w-8 h-8" />;
      case 'penempatan':
        return <Plane className="w-8 h-8" />;
      default:
        return <FileText className="w-8 h-8" />;
    }
  };

  // Get category styles
  const getCategoryStyles = () => {
    switch (category) {
      case 'dokumen':
        return {
          badge:
            'bg-blue-100 text-blue-700 border-blue-200 dark:bg-blue-900 dark:text-blue-300 dark:border-blue-800',
          iconBg:
            'bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-400',
        };
      case 'pelatihan':
        return {
          badge:
            'bg-emerald-100 text-emerald-700 border-emerald-200 dark:bg-emerald-900 dark:text-emerald-300 dark:border-emerald-800',
          iconBg:
            'bg-emerald-100 text-emerald-600 dark:bg-emerald-900 dark:text-emerald-400',
        };
      case 'penempatan':
        return {
          badge:
            'bg-amber-100 text-amber-700 border-amber-200 dark:bg-amber-900 dark:text-amber-300 dark:border-amber-800',
          iconBg:
            'bg-amber-100 text-amber-600 dark:bg-amber-900 dark:text-amber-400',
        };
      default:
        return {
          badge: 'bg-gray-100 text-gray-700 border-gray-200',
          iconBg: 'bg-gray-100 text-gray-600',
        };
    }
  };

  const styles = getCategoryStyles();
  const previewSteps = steps.slice(0, 3);
  const hasMoreSteps = steps.length > 3;

  return (
    <div className="bg-white dark:bg-neutral-800 rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 border border-neutral-200 dark:border-neutral-700 overflow-hidden group">
      <div className="p-6 md:p-8">
        {/* Icon Circle */}
        <div
          className={`w-16 h-16 rounded-full ${styles.iconBg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
        >
          {getIcon()}
        </div>

        {/* Title & Badge */}
        <div className="mb-4">
          <h3 className="text-2xl font-bold mb-3 text-neutral-900 dark:text-neutral-50 leading-tight">
            {title}
          </h3>
          <span
            className={`inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${styles.badge}`}
          >
            {category}
          </span>
        </div>

        {/* Description */}
        <p className="text-neutral-600 dark:text-neutral-400 text-base leading-relaxed mb-6 line-clamp-3">
          {description}
        </p>

        {/* Preview Steps (First 3) */}
        <div className="space-y-3 mb-4">
          {previewSteps.map((step, index) => (
            <div key={index} className="flex items-start gap-3">
              <div className="flex-shrink-0 w-6 h-6 rounded-full bg-neutral-200 dark:bg-neutral-700 flex items-center justify-center">
                <span className="text-xs font-bold text-neutral-700 dark:text-neutral-300">
                  {index + 1}
                </span>
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-50">
                  {step.title}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Expand Button */}
        {hasMoreSteps && (
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="w-full flex items-center justify-between px-4 py-3 rounded-lg bg-neutral-50 dark:bg-neutral-700/50 hover:bg-neutral-100 dark:hover:bg-neutral-700 transition-colors text-sm font-semibold text-neutral-900 dark:text-neutral-50"
          >
            <span>
              {isExpanded
                ? 'Sembunyikan detail'
                : `Lihat ${steps.length} langkah selengkapnya`}
            </span>
            <ChevronDown
              className={`w-5 h-5 transition-transform duration-300 ${
                isExpanded ? 'rotate-180' : ''
              }`}
            />
          </button>
        )}

        {/* Expanded Steps (All Steps in Timeline) */}
        {isExpanded && (
          <div className="mt-6 pt-6 border-t border-neutral-200 dark:border-neutral-700 animate-fadeIn">
            <div className="relative">
              {steps.map((step, index) => (
                <div key={index} className="flex gap-4 pb-6 last:pb-0">
                  {/* Timeline */}
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-8 h-8 rounded-full ${styles.iconBg} flex items-center justify-center flex-shrink-0 z-10`}
                    >
                      <span className="text-sm font-bold">{index + 1}</span>
                    </div>
                    {index < steps.length - 1 && (
                      <div className="w-0.5 h-full bg-neutral-200 dark:bg-neutral-700 border-l-2 border-dashed border-neutral-300 dark:border-neutral-600 mt-2"></div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex-1 pt-1">
                    <h4 className="text-base font-bold text-neutral-900 dark:text-neutral-50 mb-1">
                      {step.title}
                    </h4>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// Loading Skeleton Component
export const SolutionCardSkeleton: FC = (): ReactElement => {
  return (
    <div className="bg-white dark:bg-neutral-800 rounded-2xl shadow-md border border-neutral-200 dark:border-neutral-700 overflow-hidden animate-pulse">
      <div className="p-6 md:p-8">
        <div className="w-16 h-16 rounded-full bg-neutral-200 dark:bg-neutral-700 mb-6"></div>
        <div className="h-8 bg-neutral-200 dark:bg-neutral-700 rounded mb-3 w-3/4"></div>
        <div className="h-6 bg-neutral-200 dark:bg-neutral-700 rounded mb-4 w-24"></div>
        <div className="h-4 bg-neutral-200 dark:bg-neutral-700 rounded mb-2 w-full"></div>
        <div className="h-4 bg-neutral-200 dark:bg-neutral-700 rounded mb-6 w-5/6"></div>
        <div className="space-y-3">
          <div className="h-6 bg-neutral-200 dark:bg-neutral-700 rounded w-full"></div>
          <div className="h-6 bg-neutral-200 dark:bg-neutral-700 rounded w-full"></div>
          <div className="h-6 bg-neutral-200 dark:bg-neutral-700 rounded w-full"></div>
        </div>
      </div>
    </div>
  );
};

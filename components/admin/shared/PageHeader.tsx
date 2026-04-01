'use client';
import React from 'react';
import { ChevronRight } from 'lucide-react';
import Link from 'next/link';

interface PageHeaderProps {
  title: string;
  breadcrumbs: { label: string; href?: string }[];
}

export const PageHeader: React.FC<PageHeaderProps> = ({ title, breadcrumbs }) => {
  return (
    <div className="mb-8">
      <nav className="flex items-center gap-2 text-xs font-medium text-slate-500 mb-2">
        {breadcrumbs.map((bc, i) => (
          <React.Fragment key={i}>
            {bc.href ? (
              <Link href={bc.href} className="hover:text-blue-600 transition-colors">
                {bc.label}
              </Link>
            ) : (
              <span>{bc.label}</span>
            )}
            {i < breadcrumbs.length - 1 && <ChevronRight size={12} />}
          </React.Fragment>
        ))}
      </nav>
      <h1 className="text-2xl font-bold text-slate-800">{title}</h1>
    </div>
  );
};

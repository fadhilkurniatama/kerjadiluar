'use client';

import React from 'react';
import { PageHeader } from '@/components/admin/shared/PageHeader';
import { EmptyState } from '@/components/admin/shared/EmptyState';
import { LayoutPanelLeft } from 'lucide-react';

const pengaturanModule = () => {
  return (
    <section className="w-full">
      <PageHeader 
        title="Pengaturan" 
        breadcrumbs={[
          { label: 'Admin', href: '/admin/dashboard' },
          { label: 'Pengaturan' }
        ]} 
      />
      
      <EmptyState 
        title="Halaman Pengaturan Segera Hadir" 
        description="Halaman ini sedang dalam proses pengembangan oleh tim magang."
        icon={LayoutPanelLeft}
        suggestedComponents={['Card', 'Table', 'Button', 'Input', 'Badge']}
      />
    </section>
  );
};

export default pengaturanModule;

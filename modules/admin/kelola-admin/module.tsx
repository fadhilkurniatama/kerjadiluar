'use client';

import React from 'react';
import { PageHeader } from '@/components/admin/shared/PageHeader';
import { EmptyState } from '@/components/admin/shared/EmptyState';
import { LayoutPanelLeft } from 'lucide-react';

const kelola_adminModule = () => {
  return (
    <section className="w-full">
      <PageHeader 
        title="Kelola Admin" 
        breadcrumbs={[
          { label: 'Admin', href: '/admin/dashboard' },
          { label: 'Kelola Admin' }
        ]} 
      />
      
      <EmptyState 
        title="Halaman Kelola Admin Segera Hadir" 
        description="Halaman ini sedang dalam proses pengembangan oleh tim magang."
        icon={LayoutPanelLeft}
        suggestedComponents={['Card', 'Table', 'Button', 'Input', 'Badge']}
      />
    </section>
  );
};

export default kelola_adminModule;

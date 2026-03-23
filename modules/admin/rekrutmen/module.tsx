'use client';

import React from 'react';
import { PageHeader } from '@/components/admin/shared/PageHeader';
import { EmptyState } from '@/components/admin/shared/EmptyState';
import { LayoutPanelLeft } from 'lucide-react';

const RekrutmenModule = () => {
  return (
    <section className="w-full">
      <PageHeader 
        title="Rekrutmen Mitra" 
        breadcrumbs={[
          { label: 'Admin', href: '/admin/dashboard' },
          { label: 'Rekrutmen Mitra' }
        ]} 
      />
      
      <EmptyState 
        title="Halaman Rekrutmen Mitra Segera Hadir" 
        description="Halaman ini sedang dalam proses pengembangan oleh tim magang."
        icon={LayoutPanelLeft}
        suggestedComponents={['Card', 'Table', 'Button', 'Input', 'Badge']}
      />
    </section>
  );
};

export default RekrutmenModule;

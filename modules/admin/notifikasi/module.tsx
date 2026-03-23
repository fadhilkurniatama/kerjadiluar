'use client';

import React from 'react';
import { PageHeader } from '@/components/admin/shared/PageHeader';
import { EmptyState } from '@/components/admin/shared/EmptyState';
import { LayoutPanelLeft } from 'lucide-react';

const notifikasiModule = () => {
  return (
    <section className="w-full">
      <PageHeader 
        title="Notifikasi Broadcast" 
        breadcrumbs={[
          { label: 'Admin', href: '/admin/dashboard' },
          { label: 'Notifikasi Broadcast' }
        ]} 
      />
      
      <EmptyState 
        title="Halaman Notifikasi Broadcast Segera Hadir" 
        description="Halaman ini sedang dalam proses pengembangan oleh tim magang."
        icon={LayoutPanelLeft}
        suggestedComponents={['Card', 'Table', 'Button', 'Input', 'Badge']}
      />
    </section>
  );
};

export default notifikasiModule;

'use client';

import React from 'react';
import { PageHeader } from '@/components/admin/shared/PageHeader';
import { EmptyState } from '@/components/admin/shared/EmptyState';
import { LayoutPanelLeft } from 'lucide-react';

const paketModule = () => {
  return (
    <section className="w-full">
      <PageHeader 
        title="Paket & Pembayaran" 
        breadcrumbs={[
          { label: 'Admin', href: '/admin/dashboard' },
          { label: 'Paket & Pembayaran' }
        ]} 
      />
      
      <EmptyState 
        title="Halaman Paket & Pembayaran Segera Hadir" 
        description="Halaman ini sedang dalam proses pengembangan oleh tim magang."
        icon={LayoutPanelLeft}
        suggestedComponents={['Card', 'Table', 'Button', 'Input', 'Badge']}
      />
    </section>
  );
};

export default paketModule;

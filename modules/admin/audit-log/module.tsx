'use client';

import React from 'react';
import { PageHeader } from '@/components/admin/shared/PageHeader';
import { EmptyState } from '@/components/admin/shared/EmptyState';
import { LayoutPanelLeft } from 'lucide-react';

const Audit_logModule = () => {
  return (
    <section className="w-full">
      <PageHeader 
        title="Audit Log" 
        breadcrumbs={[
          { label: 'Admin', href: '/admin/dashboard' },
          { label: 'Audit Log' }
        ]} 
      />
      
      <EmptyState 
        title="Halaman Audit Log Segera Hadir" 
        description="Halaman ini sedang dalam proses pengembangan oleh tim magang."
        icon={LayoutPanelLeft}
        suggestedComponents={['Card', 'Table', 'Button', 'Input', 'Badge']}
      />
    </section>
  );
};

export default Audit_logModule;

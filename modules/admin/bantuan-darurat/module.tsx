'use client';

import React from 'react';
import { PageHeader } from '@/components/admin/shared/PageHeader';
import { EmptyState } from '@/components/admin/shared/EmptyState';
import { LayoutPanelLeft } from 'lucide-react';

const Bantuan_daruratModule = () => {
  return (
    <section className="w-full">
      <PageHeader 
        title="Bantuan Darurat" 
        breadcrumbs={[
          { label: 'Admin', href: '/admin/dashboard' },
          { label: 'Bantuan Darurat' }
        ]} 
      />
      
      <EmptyState 
        title="Halaman Bantuan Darurat Segera Hadir" 
        description="Halaman ini sedang dalam proses pengembangan oleh tim magang."
        icon={LayoutPanelLeft}
        suggestedComponents={['Card', 'Table', 'Button', 'Input', 'Badge']}
      />
    </section>
  );
};

export default Bantuan_daruratModule;

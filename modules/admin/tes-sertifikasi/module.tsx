'use client';

import React from 'react';
import { PageHeader } from '@/components/admin/shared/PageHeader';
import { EmptyState } from '@/components/admin/shared/EmptyState';
import { LayoutPanelLeft } from 'lucide-react';

const Tes_sertifikasiModule = () => {
  return (
    <section className="w-full">
      <PageHeader 
        title="Tes & Sertifikasi" 
        breadcrumbs={[
          { label: 'Admin', href: '/admin/dashboard' },
          { label: 'Tes & Sertifikasi' }
        ]} 
      />
      
      <EmptyState 
        title="Halaman Tes & Sertifikasi Segera Hadir" 
        description="Halaman ini sedang dalam proses pengembangan oleh tim magang."
        icon={LayoutPanelLeft}
        suggestedComponents={['Card', 'Table', 'Button', 'Input', 'Badge']}
      />
    </section>
  );
};

export default Tes_sertifikasiModule;

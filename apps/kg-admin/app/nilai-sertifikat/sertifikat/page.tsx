import BaseLayout from '../../../modules/base/BaseLayout';
import React from 'react';
import { SertifikatModule } from '../../../modules/nilai & sertifikat/sertifikat';
import { BreadCrumb } from '@kampus-gratis/components/atoms';
export default function SertifikatPage() {
  const items = [
    { name: 'Nilai & Sertifikat', link: '/nilai-sertifikat' },
    { name: 'Sertifikat', link: '/sertifikat' },
  ];
  return (
    <BaseLayout>
      <div className="h-[515px]">
        <BreadCrumb style={{ paddingLeft: '0 !important' }} items={items} />
        <SertifikatModule />
      </div>
    </BaseLayout>
  );
}

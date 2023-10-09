import BaseLayout from '../../../modules/base/BaseLayout';
import React from 'react';
import { SertifikatModule } from '../../../modules/nilai & sertifikat/sertifikat';

export default function SertifikatPage() {
  return (
    <BaseLayout>
      <div className="h-[515px]">
        <SertifikatModule />
      </div>
    </BaseLayout>
  );
}

'use client';

import PembiayaanModule from '@/modules/admin/pembiayaan/module';
import BaseLayout from '@/modules/admin/base/BaseLayout';

export default function PembiayaanPage() {
  return (
    <BaseLayout>
      <PembiayaanModule />
    </BaseLayout>
  );
}

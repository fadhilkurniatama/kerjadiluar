'use client';

import KontrakModule from '@/modules/admin/kontrak/module';
import BaseLayout from '@/modules/admin/base/BaseLayout';

export default function KontrakPage() {
  return (
    <BaseLayout>
      <KontrakModule />
    </BaseLayout>
  );
}

'use client';

import PesertaDetailModule from '@/modules/admin/peserta/detail/module';
import BaseLayout from '@/modules/admin/base/BaseLayout';

export default function PesertaDetailPage({ params }: { params: { id: string } }) {
  return (
    <BaseLayout>
      <PesertaDetailModule id={params.id} />
    </BaseLayout>
  );
}

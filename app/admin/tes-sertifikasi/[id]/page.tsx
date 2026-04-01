'use client';

import TesSertifikasiDetailModule from '@/modules/admin/tes-sertifikasi/detail/module';
import BaseLayout from '@/modules/admin/base/BaseLayout';

export default function TesSertifikasiDetailPage({
  params,
}: {
  params: { id: string };
}) {
  return (
    <BaseLayout>
      <TesSertifikasiDetailModule id={params.id} />
    </BaseLayout>
  );
}

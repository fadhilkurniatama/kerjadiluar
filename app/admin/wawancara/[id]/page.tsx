'use client';

import WawancaraDetailModule from '@/modules/admin/wawancara/detail/module';
import BaseLayout from '@/modules/admin/base/BaseLayout';

export default function WawancaraDetailPage({
  params,
}: {
  params: { id: string };
}) {
  return (
    <BaseLayout>
      <WawancaraDetailModule id={params.id} />
    </BaseLayout>
  );
}

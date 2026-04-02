'use client';

import KontrakDetailModule from '@/modules/admin/kontrak/detail/module';
import BaseLayout from '@/modules/admin/base/BaseLayout';

export default function KontrakDetailPage({
  params,
}: {
  params: { id: string };
}) {
  return (
    <BaseLayout>
      <KontrakDetailModule id={params.id} />
    </BaseLayout>
  );
}

'use client';

import KontrakDetailModule from '@/modules/admin/kontrak/detail/module';

export default function KontrakDetailPage({
  params,
}: {
  params: { id: string };
}) {
  return <KontrakDetailModule id={params.id} />;
}

'use client';

import WawancaraDetailModule from '@/modules/admin/wawancara/detail/module';

export default function WawancaraDetailPage({
  params,
}: {
  params: { id: string };
}) {
  return <WawancaraDetailModule id={params.id} />;
}

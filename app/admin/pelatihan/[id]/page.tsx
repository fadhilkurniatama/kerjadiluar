'use client';

import PelatihanDetailModule from '@/modules/admin/pelatihan/detail/module';

export default function PelatihanDetailPage({
  params,
}: {
  params: { id: string };
}) {
  return <PelatihanDetailModule id={params.id} />;
}

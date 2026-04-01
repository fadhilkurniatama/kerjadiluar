'use client';

import PembekalanDetailModule from '@/modules/admin/pembekalan/detail/module';

export default function PembekalanDetailPage({
  params,
}: {
  params: { id: string };
}) {
  return <PembekalanDetailModule id={params.id} />;
}

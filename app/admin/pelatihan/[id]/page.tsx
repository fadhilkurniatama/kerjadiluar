'use client';

import { use } from 'react';
import PelatihanDetailModule from '@/modules/admin/pelatihan/detail/module';

export default function PelatihanDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  return <PelatihanDetailModule id={id} />;
}

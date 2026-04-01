'use client';

import { use } from 'react';
import PembekalanDetailModule from '@/modules/admin/pembekalan/detail/module';

export default function PembekalanDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  return <PembekalanDetailModule id={id} />;
}

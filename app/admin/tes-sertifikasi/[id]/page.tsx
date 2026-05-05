'use client';

import TesSertifikasiDetailModule from '@/modules/admin/tes-sertifikasi/detail/module';

export default function TesSertifikasiDetailPage({
  params,
}: {
  params: { id: string };
}) {
  return <TesSertifikasiDetailModule id={params.id} />;
}

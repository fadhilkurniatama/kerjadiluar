'use client';

import PesertaDetailModule from '@/modules/admin/peserta/detail/module';

export default function PesertaDetailPage({ params }: { params: { id: string } }) {
  return <PesertaDetailModule id={params.id} />;
}

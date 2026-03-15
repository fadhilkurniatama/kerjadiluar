'use client';

import PesertaDetailModule from '../../../modules/peserta/detail/module';
import BaseLayout from '../../../modules/base/BaseLayout';

export default function PesertaDetailPage({ params }: { params: { id: string } }) {
  return (
    <BaseLayout>
      <PesertaDetailModule id={params.id} />
    </BaseLayout>
  );
}

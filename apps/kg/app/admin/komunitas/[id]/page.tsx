import KomunitasDetailModule from '../../../../modules/admin/komunitas/detail/module';
import BaseLayout from '../../../../modules/admin/base/BaseLayout';

interface Props {
  params: {
    id: string;
  };
}

export default function KomunitasDetailPage({ params }: Props) {
  return (
    <BaseLayout>
      <KomunitasDetailModule id={params.id} />
    </BaseLayout>
  );
}

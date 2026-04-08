import BantuanDaruratDetailModule from '../../../../modules/admin/bantuan-darurat/detail/module';
import BaseLayout from '../../../../modules/admin/base/BaseLayout';

interface Props {
  params: {
    id: string;
  };
}

export default function BantuanDaruratDetailPage({ params }: Props) {
  return (
    <BaseLayout>
      <BantuanDaruratDetailModule id={params.id} />
    </BaseLayout>
  );
}

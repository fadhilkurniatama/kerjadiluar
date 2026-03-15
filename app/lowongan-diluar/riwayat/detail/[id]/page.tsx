import { Metadata, NextPage } from 'next';
import { BaseLayout } from '../../../../../components/layouts/base/section';
import { DetailLamaranModule } from '../../../../../modules/lowongan-diluar/riwayat/detail';

export const metadata: Metadata = {
  title: 'Detail Lamaran - Kerjadiluar.id',
  description: 'Detail lamaran pekerjaan Anda',
};

const DetailLamaranPage: NextPage = () => {
  return (
    <BaseLayout title="Detail Lamaran">
      <DetailLamaranModule />
    </BaseLayout>
  );
};

export default DetailLamaranPage;

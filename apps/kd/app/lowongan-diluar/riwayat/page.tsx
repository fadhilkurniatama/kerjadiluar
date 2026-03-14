import { Metadata, NextPage } from 'next';
import { BaseLayout } from '../../../components/layouts/base/section';
import { RiwayatLamaranModule } from '../../../modules/lowongan-diluar/riwayat';

export const metadata: Metadata = {
  title: 'Riwayat Lamaran - Kerjadiluar.id',
  description: 'Lihat riwayat lamaran pekerjaan Anda',
};

const RiwayatLamaranPage: NextPage = () => {
  return (
    <BaseLayout title="Riwayat Lamaran">
      <RiwayatLamaranModule />
    </BaseLayout>
  );
};

export default RiwayatLamaranPage;

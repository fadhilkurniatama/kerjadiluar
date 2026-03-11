import { Metadata, NextPage } from 'next';
import { BaseLayout } from '../../../../components/layouts/base/section';
import { LowonganDiluarDetailModule } from '../../../../modules/lowongan-diluar/detail';

export const metadata: Metadata = {
  title: 'Detail Lowongan - Kerjadiluar.id',
  description: 'Detail informasi lowongan kerja di Jepang dan Korea',
};

const LowonganDiluarDetailPage: NextPage = () => {
  return (
    <BaseLayout title="Detail Lowongan">
      <LowonganDiluarDetailModule />
    </BaseLayout>
  );
};

export default LowonganDiluarDetailPage;
